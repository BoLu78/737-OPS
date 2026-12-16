# 737 OPS

PWA per il B737 (bolu78.github.io/737-OPS): FuelCk, Trip Info B737, brake cooling.
L'utente è un comandante B737 Neos, non un programmatore: rispondi in italiano, in modo semplice.

## Pubblicazione

- **Pubblicare in autonomia** (`git commit` + `git push` su `main`): l'utente l'ha chiesto il 16 dic 2026
  per tutte le versioni future. Prima di pubblicare: prova nel browser (Playwright) che tutto funzioni.
- A ogni rilascio la versione deve essere uguale ovunque: `APP_VERSION` in `service-worker.js` e `app.js`,
  in `index.html` (meta `app-version`, `module-version-badge`, `home-version`) e `"version"` in `manifest.json`.
- Commit con autore "Luca Bortolot".

## Trip Info: DOW/DOI

- Le tabelle DOW/DOI (`TRIP_INFO_B737_DOW_TABLES`, `..._OVERWATER`) e le date di efficacia
  (`TRIP_INFO_B737_DOW_TABLE_EFFECTIVITY`) vengono dalle schede Engineering "Form ne028D".
  Quando arriva una scheda nuova si aggiornano tabella e data insieme.
- EI-JIN ha pantry proprie (Z, SH2, SH4, MH) e ruota di scorta MLG + NOSE.
- I-NEOU e I-NEOZ: la ruota di scorta è carico extra in stiva 2 (NAC 036-25), nessuna correzione DOW/DOI.
- EI-RZA: nessuna scheda per ora (aereo fermo), DOW/DOI a mano.
- Ogni utente può caricare una scheda PDF sul proprio telefono (Trip Info → "Load DOW/DOI sheet").
  La legge `dow-sheet.mjs` con pdf.js (`vendor/pdfjs/`), con controllo dei passi equipaggio (+85/+75).
  Resta solo su quel telefono (localStorage). Si usa la scheda più recente già in vigore alla data del volo;
  le schede caricate più vecchie di quelle dell'app vengono eliminate da sole.
  Scelta dell'utente: nessun archivio condiviso, troppo rischioso per i pesi.
