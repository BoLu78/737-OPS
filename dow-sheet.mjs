// Reads an Engineering "DOW and DOI" sheet (Form ne028D, PDF) on the device.
// Returns { registration, overwater, effectivity, table: { pantry: { "pilots+cabin": [DOW, "DOI"] } } }
// or throws an Error with a clear message. Nothing leaves the phone.

const CREW_RE = /^\d\+\d$/;
const DOW_RE = /^\d{5}$/;
const DOI_RE = /^\d{1,2}(?:[.,]\d{1,2})?$/;

// Rebuild words from text runs: pdf.js may cut a word in several pieces ("I" "-" "NEOU", "1" "6" "/12/26").
// Pieces on the same line that touch are joined; spaces split words.
function tokens(items, viewport, pdfjs) {
  const runs = items
    .filter((it) => (it.str ?? "") !== "")
    .map((it) => {
      const t = pdfjs.Util.transform(viewport.transform, it.transform);
      return { str: it.str, x: t[4], y: t[5], w: (it.width ?? 0) * viewport.scale };
    })
    .sort((a, b) => (Math.abs(a.y - b.y) < 2 ? a.x - b.x : a.y - b.y));
  const lines = [];
  for (const r of runs) {
    const line = lines[lines.length - 1];
    const last = line?.runs[line.runs.length - 1];
    if (last && Math.abs(last.y - r.y) < 2) line.runs.push(r);
    else lines.push({ y: r.y, runs: [r] });
  }
  const words = [];
  const lineTexts = [];
  for (const line of lines) {
    let text = "";
    let cur = null;
    for (const r of line.runs) {
      const prev = line.runs[line.runs.indexOf(r) - 1];
      const gap = prev ? r.x - (prev.x + prev.w) : 0;
      if (prev && gap > 1.2) text += " ";
      text += r.str;
      // words with the x where they start
      const parts = r.str.split(/(\s+)/);
      let offset = 0;
      for (const part of parts) {
        const px = r.x + (r.w * offset) / Math.max(1, r.str.length);
        if (!part.trim()) cur = null;
        else if (cur && (prev && gap <= 1.2 || offset > 0) && cur.endX !== null && px - cur.endX <= 1.2) {
          cur.text += part;
          cur.endX = px + (r.w * part.length) / Math.max(1, r.str.length);
        } else {
          cur = { text: part, x: px, y: line.y, endX: px + (r.w * part.length) / Math.max(1, r.str.length) };
          words.push(cur);
        }
        offset += part.length;
      }
    }
    lineTexts.push(text);
  }
  return { words, text: lineTexts.join("\n") };
}

const toDate = (dmy) => {
  const m = /^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/.exec(dmy ?? "");
  if (!m) return null;
  return `${m[1]}/${m[2]}/${m[3].slice(-2)}`;
};

export async function parseDowSheet(pdfjs, data) {
  const doc = await pdfjs.getDocument({ data }).promise;
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 1 });
  const content = await page.getTextContent();
  const { words, text } = tokens(content.items, viewport, pdfjs);

  if (!/DRY OPERATING WEIGHT/i.test(text)) {
    throw new Error("This PDF is not a DOW/DOI sheet (Form ne028D).");
  }

  const registration = (/(EI-[A-Z]{3}|I-NEO[A-Z])/.exec(text) || [])[1];
  if (!registration) throw new Error("Aircraft registration not found in the sheet.");
  const overwater = /OVERWATER/i.test(text);
  const effectivity = toDate((/EFFECTIVITY\s+DATE:?\s*(\d{2}\/\d{2}\/\d{2,4})/i.exec(text) || [])[1]);
  if (!effectivity) throw new Error("Effectivity date not found in the sheet.");

  const crews = words.filter((w) => CREW_RE.test(w.text));
  if (crews.length < 20) throw new Error("DOW/DOI table not found in the sheet.");
  // header rows "PANTRY ... PANTRY": left and right headers can differ by a fraction of a point
  const heads = [];
  for (const y of words.filter((w) => w.text === "PANTRY").map((w) => w.y).sort((a, b) => a - b)) {
    if (!heads.length || y - heads[heads.length - 1] > 3) heads.push(y);
  }
  const xs = crews.map((c) => c.x);
  const split = (Math.min(...xs) + Math.max(...xs)) / 2;
  const order = /\bSH2\b/.test(text) ? ["Z", "SH2", "SH4", "MH"] : ["Z", "A", "B", "C", "D"];
  const numbers = words.filter((w) => DOW_RE.test(w.text) || DOI_RE.test(w.text));

  const table = {};
  for (const c of crews) {
    const row = numbers
      .filter((n) => Math.abs(n.y - c.y) < 4 && n.x > c.x && n.x - c.x < 230)
      .sort((a, b) => a.x - b.x);
    const dow = row.find((n) => DOW_RE.test(n.text));
    const doi = row.find((n) => n !== dow && DOI_RE.test(n.text) && n.x > (dow?.x ?? 0));
    if (!dow || !doi) throw new Error(`Row ${c.text} could not be read.`);
    const block = heads.filter((h) => h < c.y).length - 1;
    const pantry = order[block * 2 + (c.x < split ? 0 : 1)];
    if (!pantry) throw new Error("Pantry layout not recognised.");
    table[pantry] ??= {};
    table[pantry][c.text] = [Number(dow.text), doi.text.replace(",", ".")];
  }

  // checks: every pantry present, same crew list, crew weight steps (+85 pilot, +75 cabin)
  const crewKeys = Object.keys(table[order[0]] ?? {});
  for (const p of order) {
    const rows = table[p];
    if (!rows || Object.keys(rows).length !== crewKeys.length) throw new Error(`Pantry ${p} is incomplete.`);
    const base = rows["2+0"]?.[0];
    if (!base) throw new Error(`Pantry ${p}: crew 2+0 missing.`);
    for (const [crew, [dow]] of Object.entries(rows)) {
      const [pilots, cabin] = crew.split("+").map(Number);
      if (dow !== base + (pilots - 2) * 85 + cabin * 75) {
        throw new Error(`Pantry ${p}, crew ${crew}: DOW ${dow} does not match the crew weights. Sheet not loaded.`);
      }
    }
  }

  return { registration, overwater, effectivity, table };
}
