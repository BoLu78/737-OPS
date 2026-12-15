// Increment sequentially for every functional release.
const APP_VERSION = "4.11";
const LBS_TO_KG = 0.45359237;
const US_GALLON_TO_LITERS = 3.785411784;
const INVALID_ALERT_MESSAGE = "Complete valid fuel data before final comparison.";
const FUEL_STORAGE_KEY = "737OpsFuelState";
const FUEL_ESTIMATE_DENSITY_KG_PER_L = 0.8;
const FUEL_DEFAULT_MAIN_TANK_KG = 3800;
const FUEL_CAPACITY_BY_FAMILY = {
  NG: {
    label: "B737 NG",
    mainTankMax: 3915,
    centerMax: 13066,
    totalMax: 20896,
  },
  MAX: {
    label: "B737 MAX",
    mainTankMax: 3869,
    centerMax: 12990,
    totalMax: 20728,
  },
};
const FUEL_DEFAULT_AIRCRAFT_TYPE = "NG";
const FUEL_TANK_KEYS = ["left", "center", "right"];
const FUEL_TANK_LABELS = {
  left: "Tank 1/L",
  center: "Tank CTR",
  right: "Tank 2/R",
};
const ACN_AIRCRAFT_DATA = {
  "B737 NG": {
    label: "B737 NG",
    referenceLabel: "B737-800",
    maxWeightKg: 79242,
    emptyWeightKg: 41413,
    tirePsi: 204,
    rigid: {
      A: { max: 49, empty: 23 },
      B: { max: 52, empty: 24 },
      C: { max: 54, empty: 25 },
      D: { max: 56, empty: 27 },
    },
    flexible: {
      A: { max: 43, empty: 20 },
      B: { max: 45, empty: 21 },
      C: { max: 50, empty: 22 },
      D: { max: 55, empty: 26 },
    },
  },
  "B737 MAX": {
    label: "B737 MAX",
    referenceLabel: "B737 MAX 8",
    maxWeightKg: 82417,
    emptyWeightKg: 43091,
    tirePsi: 210,
    rigid: {
      A: { max: 52, empty: 24 },
      B: { max: 54, empty: 25 },
      C: { max: 57, empty: 27 },
      D: { max: 59, empty: 28 },
    },
    flexible: {
      A: { max: 45, empty: 21 },
      B: { max: 48, empty: 22 },
      C: { max: 53, empty: 23 },
      D: { max: 58, empty: 27 },
    },
  },
};
const PAVEMENT_LABELS = {
  R: "Rigid",
  F: "Flexible",
};
const SUBGRADE_LABELS = {
  A: "High",
  B: "Medium",
  C: "Low",
  D: "Ultra Low",
};
const TIRE_CODE_DETAILS = {
  W: {
    label: "Unlimited",
    limitPsi: Number.POSITIVE_INFINITY,
  },
  X: {
    label: "High (max 254 psi)",
    limitPsi: 254,
  },
  Y: {
    label: "Medium (max 181 psi)",
    limitPsi: 181,
  },
  Z: {
    label: "Low (max 73 psi)",
    limitPsi: 73,
  },
};
const EVALUATION_LABELS = {
  T: "Technical",
  U: "Using aircraft experience",
};
const PAVEMENT_TABLE_KEYS = {
  R: "rigid",
  F: "flexible",
};
const ACN_DEFAULTS = {
  pcnNumber: "",
  pavementType: "R",
  subgrade: "B",
  tireCode: "X",
  evaluationMethod: "T",
  aircraftType: "B737 NG",
  weightUnit: "KGS",
  actualWeight: "",
};
const BRAKE_AIRCRAFT_CONFIG = {
  "I-NEOU": {
    aircraftGroup: "NG",
    aircraftModel: "B737-800 NG",
    engineModel: "737-800W/CFM56-7B26",
    brakeType: "STEEL",
    coolingTableKey: "NG_STEEL",
    sourceTable: "737-800W/CFM56-7B26 — Category C Steel Brakes",
  },
  "I-NEOZ": {
    aircraftGroup: "NG",
    aircraftModel: "B737-800 NG",
    engineModel: "737-800W/CFM56-7B26",
    brakeType: "STEEL",
    coolingTableKey: "NG_STEEL",
    sourceTable: "737-800W/CFM56-7B26 — Category C Steel Brakes",
  },
  "EI-HIL": {
    aircraftGroup: "NG",
    aircraftModel: "B737-800 NG",
    engineModel: "737-800WSFP1/CFM56-7B26",
    brakeType: "CARBON",
    coolingTableKey: "NG_CARBON",
    sourceTable: "737-800WSFP1/CFM56-7B26 — Category N Carbon Brakes",
  },
  "EI-HIM": {
    aircraftGroup: "NG",
    aircraftModel: "B737-800 NG",
    engineModel: "737-800WSFP1/CFM56-7B26",
    brakeType: "CARBON",
    coolingTableKey: "NG_CARBON",
    sourceTable: "737-800WSFP1/CFM56-7B26 — Category N Carbon Brakes",
  },
  "EI-JIN": {
    aircraftGroup: "NG",
    aircraftModel: "B737-800 NG",
    engineModel: "737-800WSFP1/CFM56-7B26",
    brakeType: "CARBON",
    coolingTableKey: "NG_CARBON",
    sourceTable: "737-800WSFP1/CFM56-7B26 — Category N Carbon Brakes",
  },
  "EI-RZA": {
    aircraftGroup: "MAX",
    aircraftModel: "B737-8 MAX",
    engineModel: "737-8/LEAP-1B27",
    brakeType: "CARBON",
    coolingTableKey: "MAX",
    sourceTable: "737-8/LEAP-1B27 — Carbon Brakes — MAX Cooling Time Table",
  },
  "EI-RZB": null,
  "EI-RZC": null,
  "EI-RZD": null,
  "EI-RZE": null,
  "EI-RZF": null,
  "EI-RZG": null,
  "EI-RZH": null,
};
[
  "EI-RZB",
  "EI-RZC",
  "EI-RZD",
  "EI-RZE",
  "EI-RZF",
  "EI-RZG",
  "EI-RZH",
].forEach((registration) => {
  BRAKE_AIRCRAFT_CONFIG[registration] = {
    ...BRAKE_AIRCRAFT_CONFIG["EI-RZA"],
  };
});
const BRAKE_COOLING_TABLES = {
  NG_STEEL: {
    label: "Category C Steel Brakes",
    noSpecialEnergy: 16,
    cautionEnergy: 32,
    fusePlugEnergy: 49,
    points: [
      { energy: 16, groundMinutes: 0, inflightMinutes: null },
      { energy: 17, groundMinutes: 10, inflightMinutes: 1 },
      { energy: 20, groundMinutes: 20, inflightMinutes: 2 },
      { energy: 23, groundMinutes: 30, inflightMinutes: 3 },
      { energy: 25, groundMinutes: 40, inflightMinutes: 4 },
      { energy: 28, groundMinutes: 50, inflightMinutes: 5 },
      { energy: 32, groundMinutes: 60, inflightMinutes: 6 },
    ],
  },
  NG_CARBON: {
    label: "Category N Carbon Brakes",
    noSpecialEnergy: 16,
    cautionEnergy: 29.4,
    fusePlugEnergy: 41,
    points: [
      { energy: 16, groundMinutes: 0, inflightMinutes: null },
      { energy: 17, groundMinutes: 6.7, inflightMinutes: 1 },
      { energy: 19, groundMinutes: 16.0, inflightMinutes: 4 },
      { energy: 20.9, groundMinutes: 24.1, inflightMinutes: 5 },
      { energy: 23.5, groundMinutes: 34.2, inflightMinutes: 6 },
      { energy: 26.9, groundMinutes: 45.9, inflightMinutes: 7 },
      { energy: 29.4, groundMinutes: 53.3, inflightMinutes: 7.6 },
    ],
  },
  MAX: {
    label: "MAX Cooling Time Table",
    noSpecialEnergy: 16.4,
    cautionEnergy: 28.2,
    fusePlugEnergy: 41,
    points: [
      { energy: 16.4, groundMinutes: 0, inflightMinutes: null },
      { energy: 17, groundMinutes: 6.6, inflightMinutes: 1.0 },
      { energy: 19, groundMinutes: 16.1, inflightMinutes: 4.0 },
      { energy: 20.9, groundMinutes: 24.2, inflightMinutes: 5.0 },
      { energy: 22.4, groundMinutes: 30, inflightMinutes: 5.6 },
      { energy: 23.5, groundMinutes: 34.3, inflightMinutes: 6.0 },
      { energy: 25.1, groundMinutes: 40, inflightMinutes: 6.5 },
      { energy: 26.9, groundMinutes: 45.8, inflightMinutes: 7.0 },
      { energy: 28.2, groundMinutes: 50, inflightMinutes: 7.3 },
    ],
  },
};
const BRAKE_TAXI_ENERGY_RULES = {
  NG: { standard: 1.0 },
  MAX: { standard: 2.0, extremeOat: 3.0 },
};
const STATUTE_MILE_METERS = 1609.344;
const NAUTICAL_MILE_METERS = 1852;
const FEET_PER_NM = 6076.12;
const METERS_PER_NM = 1852;
const FEET_PER_STATUTE_MILE = 5280;
const NM_TO_STATUTE_MILE = 1.150779448;
const KM_PER_STATUTE_MILE = 1.609344;
// Manual checks: I-NEOU -> STEEL/Cat C/+1.0; EI-HIL -> CARBON/Cat N/+1.0;
// EI-RZA -> MAX family with CARBON brakes/+2.0 normally or +3.0 when OAT is below -25 C or above 30 C.
const TRIP_INFO_B737_STORAGE_KEY = "737-ops-trip-info-b737-v1";
const TRIP_INFO_LOGO_SRC = "./assets/tripinfo-logo-neos.png";
const TRIP_INFO_EXPORT_WIDTH = 1500;
const TRIP_INFO_EXPORT_HEIGHT = 2100;
const TRIP_INFO_LAYOUT = (() => {
  const page = {
    widthMm: 100,
    heightMm: 140,
  };
  const pageLeft = 5;
  const pageRight = 95;
  const valueLift = 0.65;
  const topRows = (() => {
    const yStart = 17;
    const rowStep = 6.15;
    const lineOffset = 1.1;
    const valueBaselineOffset = 0.9;
    const row1Y = yStart;
    const row2Y = yStart + rowStep;
    const row3Y = yStart + (rowStep * 2);

    return {
      yStart,
      rowStep,
      lineOffset,
      flightNumber: {
        labelX: pageLeft,
        labelY: row1Y,
        lineStartX: 29.9,
        lineEndX: 51.6,
        lineY: row1Y + lineOffset,
        valueCenterX: 40.75,
        valueX: 40.75,
        valueY: row1Y + lineOffset - valueBaselineOffset,
        valueAnchor: "middle",
      },
      from: {
        labelX: 52.6,
        labelY: row1Y,
        lineStartX: 63.6,
        lineEndX: 76.1,
        lineY: row1Y + lineOffset,
        valueCenterX: 69.85,
        valueY: row1Y + lineOffset - valueBaselineOffset,
      },
      to: {
        labelX: 76.2,
        labelY: row1Y,
        lineStartX: 81.2,
        lineEndX: pageRight,
        lineY: row1Y + lineOffset,
        valueCenterX: 88.1,
        valueY: row1Y + lineOffset - valueBaselineOffset,
      },
      date: {
        labelX: pageLeft,
        labelY: row2Y,
        lineStartX: 16.6,
        lineEndX: 40.6,
        lineY: row2Y + lineOffset,
        valueCenterX: 28.6,
        valueY: row2Y + lineOffset - valueBaselineOffset,
      },
      crew: {
        labelX: 48.8,
        labelY: row2Y,
        lineStartX: 61,
        lineEndX: 84.2,
        lineY: row2Y + lineOffset,
        valueCenterX: 72.6,
        valueY: row2Y + lineOffset - valueBaselineOffset,
      },
      registration: {
        labelX: pageLeft,
        labelY: row3Y,
        lineStartX: 32.3,
        lineEndX: 64.2,
        lineY: row3Y + lineOffset,
        valueCenterX: 48.25,
        valueX: 48.25,
        valueY: row3Y + lineOffset - valueBaselineOffset,
        valueAnchor: "middle",
      },
      aircraftType: {
        labelX: 66.2,
        labelY: row3Y,
        lineStartX: 79.8,
        lineEndX: 94.2,
        lineY: row3Y + lineOffset,
        valueCenterX: 87,
        valueX: 80.4,
        valueY: row3Y + lineOffset - valueBaselineOffset,
        valueAnchor: "start",
      },
    };
  })();
  const header = {
    x: pageLeft,
    y: 2,
    width: pageRight - pageLeft,
    height: 9,
    titleCenterX: 50,
    titleBaselineY: 7.95,
    logoX: 6.8,
    logoY: 3.6,
    logoWidth: 17.8,
    logoHeight: 6.3,
    metadataRightX: 94,
    metadataLine1Y: 3.9,
    metadataLine2Y: 5.7,
    metadataLine3Y: 7.5,
    metadataLine4Y: 9.3,
  };
  const bottomBoxes = {
    remarks: {
      x: pageLeft,
      y: 118,
      width: 47,
      height: 20,
      labelX: 6.4,
      labelY: 121.9,
    },
    signature: {
      x: 52,
      y: 118,
      width: 43,
      height: 20,
      labelX: 53.4,
      labelY: 121.9,
      imageX: 53.1,
      imageY: 122.6,
      imageWidth: 40.8,
      imageHeight: 13.8,
    },
  };
  const noteBox = {
    x: pageLeft,
    y: 35,
    width: 22,
    height: bottomBoxes.remarks.y - 35,
    labelX: 6.2,
    labelY: 38.9,
  };
  const mainArea = {
    x: noteBox.x + noteBox.width,
    y: 40.2,
    width: pageRight - (noteBox.x + noteBox.width),
    rightX: pageRight,
    labelX: noteBox.x + noteBox.width + 1.3,
    lineRightX: pageRight - 0.6,
    rowStep: 7.7,
    fieldLineOffset: 1.1,
    valueLift,
    inlineUnitBaselineOffset: 0.15,
  };
  const buildRow = (index, config) => {
    const y = mainArea.y + (mainArea.rowStep * index);
    const lineEndX = config.lineEndX ?? mainArea.lineRightX;
    const lineY = y + mainArea.fieldLineOffset;

    return {
      y,
      labelX: config.labelX ?? mainArea.labelX,
      lineStartX: config.lineStartX,
      lineEndX,
      lineY,
      valueCenterX: config.valueCenterX ?? ((config.lineStartX + lineEndX) / 2),
      valueX: config.valueX,
      valueY: config.valueY ?? (lineY - mainArea.valueLift),
      valueAnchor: config.valueAnchor,
    };
  };
  const alignedValueX = mainArea.lineRightX - 0.4;
  const rows = {
    captainName: buildRow(0, {
      lineStartX: 48.7,
    }),
    dow: buildRow(1, {
      lineStartX: 35.1,
      lineEndX: 63.1,
      valueX: 49.1,
      valueAnchor: "middle",
    }),
    doi: buildRow(1, {
      labelX: 65.8,
      lineStartX: 70.6,
      lineEndX: 88.8,
      valueX: 79.7,
      valueAnchor: "middle",
    }),
    maxZfw: buildRow(2, {
      lineStartX: 43.8,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    maxTow: buildRow(3, {
      lineStartX: 62.2,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    maxLdw: buildRow(4, {
      lineStartX: 62.2,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    tripFuel: buildRow(5, {
      lineStartX: 43.8,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    takeOffFuel: buildRow(6, {
      lineStartX: 56.8,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    taxiFuel: buildRow(7, {
      lineStartX: 43.7,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    blockFuel: buildRow(8, {
      lineStartX: 47.3,
      valueX: alignedValueX,
      valueAnchor: "end",
    }),
    eet: (() => {
      const y = mainArea.y + (mainArea.rowStep * 9);
      const hoursLineY = y + mainArea.fieldLineOffset;
      const minutesLineY = hoursLineY;
      const hoursLineStartX = 35.6;
      const hoursLineEndX = 52.8;
      const hoursGap = 4.8;
      const minutesLineStartX = hoursLineEndX + hoursGap;
      const minutesLineEndX = 89.6;

      return {
        y,
        labelX: mainArea.labelX,
        hoursLineStartX,
        hoursLineEndX,
        hoursLineY,
        hoursValueCenterX: (hoursLineStartX + hoursLineEndX) / 2,
        hoursValueY: hoursLineY - mainArea.valueLift,
        hrsLabelX: (hoursLineEndX + minutesLineStartX) / 2,
        hrsLabelY: hoursLineY - mainArea.inlineUnitBaselineOffset,
        minutesLineStartX,
        minutesLineEndX,
        minutesLineY,
        minutesValueCenterX: (minutesLineStartX + minutesLineEndX) / 2,
        minutesValueY: minutesLineY - mainArea.valueLift,
        minLabelX: (minutesLineEndX + mainArea.lineRightX) / 2,
        minLabelY: minutesLineY - mainArea.inlineUnitBaselineOffset,
      };
    })(),
  };

  return {
    page,
    header,
    topRows,
    noteBox,
    mainArea,
    rows,
    bottomBoxes,
  };
})();
const TRIP_INFO_PAGE_WIDTH_MM = TRIP_INFO_LAYOUT.page.widthMm;
const TRIP_INFO_PAGE_HEIGHT_MM = TRIP_INFO_LAYOUT.page.heightMm;
const TRIP_INFO_PAGE_WIDTH_PT = (TRIP_INFO_LAYOUT.page.widthMm / 25.4) * 72;
const TRIP_INFO_PAGE_HEIGHT_PT = (TRIP_INFO_LAYOUT.page.heightMm / 25.4) * 72;
const TRIP_INFO_MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
const TRIP_INFO_B737_PANTRY_OPTIONS = [
  { value: "Z", label: "Z - No Catering" },
  { value: "A", label: "Group A" },
  { value: "B", label: "Group B" },
  { value: "C", label: "Group C" },
  { value: "D", label: "Group D" },
];
// EI-JIN — DOW/DOI table (Form ne028D, dated 14/12/2026, effective 16/12/26).
// Values include both spare wheels (MLG + NOSE) in the FWD cargo, which is the standard.
// Key: pantry -> "pilots+cabin" -> [DOW kg, DOI].
const TRIP_INFO_B737_DOW_TABLES = {
  "EI-JIN": {
    Z: { "2+0": [41809, "44.65"], "3+0": [41894, "43.17"], "2+4": [42109, "44.52"], "3+4": [42194, "43.04"], "2+5": [42184, "45.50"], "3+5": [42269, "44.01"], "2+6": [42259, "46.47"] },
    SH2: { "2+0": [42170, "46.2"], "3+0": [42255, "44.7"], "2+4": [42470, "46.0"], "3+4": [42555, "44.6"], "2+5": [42545, "47.0"], "3+5": [42630, "45.5"], "2+6": [42620, "48.0"] },
    SH4: { "2+0": [42351, "46.4"], "3+0": [42436, "44.9"], "2+4": [42651, "46.2"], "3+4": [42736, "44.8"], "2+5": [42726, "47.2"], "3+5": [42811, "45.7"], "2+6": [42801, "48.2"] },
    MH: { "2+0": [42678, "47.4"], "3+0": [42763, "45.9"], "2+4": [42978, "47.3"], "3+4": [43063, "45.8"], "2+5": [43053, "48.3"], "3+5": [43138, "46.8"], "2+6": [43128, "49.2"] },
  },
};
// Pantry codes used by the EI-JIN table (other aircraft keep the standard list).
const TRIP_INFO_B737_TABLE_PANTRY_OPTIONS = [
  { value: "Z", label: "Z - No Catering" },
  { value: "SH2", label: "SH2" },
  { value: "SH4", label: "SH4" },
  { value: "MH", label: "MH" },
];
// EI-JIN carries a spare MLG wheel AND a spare NOSE wheel (both standard).
// Same Form ne028D notes: corrections when one or both are removed from the FWD cargo.
const TRIP_INFO_B737_SPARE_NOSE_AIRCRAFT = ["EI-JIN"];
const TRIP_INFO_B737_SPARE_WHEEL_CORRECTIONS = {
  mlg: { dowKg: -150, doiValue: 0.8, note: "NO SPARE MLG CORR." },
  nose: { dowKg: -35, doiValue: 0.2, note: "NO SPARE NOSE CORR." },
  both: { dowKg: -185, doiValue: 1, note: "NO SPARE MLG+NOSE CORR." },
};
const TRIP_INFO_B737_PANTRY_CODES = [...TRIP_INFO_B737_PANTRY_OPTIONS, ...TRIP_INFO_B737_TABLE_PANTRY_OPTIONS]
  .map((option) => option.value)
  .filter((value, index, list) => list.indexOf(value) === index)
  .filter(Boolean);
const TRIP_INFO_B737_REMARKS_PRESETS = [];
const TRIP_INFO_B737_SPARE_MLG_NOTE_LINES = [
  "NO SPARE WHEEL CORR.",
];
// NAC 036-25 Rev 01: on I-NEOU / I-NEOZ the spare main wheel is extra load in hold 2,
// not part of DOW/DOI. Spare MLG checked -> remark only; unchecked -> nothing.
const TRIP_INFO_B737_SPARE_MLG_LOADED_NOTE_LINES = [
  "SPARE WHEELS LOADED, 150KG, HOLD 2",
];
const TRIP_INFO_B737_SPARE_MLG_AIRCRAFT = ["I-NEOU", "I-NEOZ"];
const TRIP_INFO_B737_SPARE_MLG_LOADED_KG = 150;
const TRIP_INFO_B737_SPARE_MLG_CORRECTION = {
  dowKg: -150,
  doiValue: 0.8,
};
const TRIP_INFO_B737_AIRCRAFT_FLEET = [
  {
    groupLabel: "NG",
    aircraftId: "I-NEOU",
    registration: "I-NEOU",
    family: "NG",
    variantLabel: "B737-800 NG",
    MZFW: "61688",
    MTOW: "78925",
    MLD: "66224",
  },
  {
    groupLabel: "NG",
    aircraftId: "I-NEOZ",
    registration: "I-NEOZ",
    family: "NG",
    variantLabel: "B737-800 NG",
    MZFW: "61688",
    MTOW: "78925",
    MLD: "66224",
  },
  {
    groupLabel: "NG",
    aircraftId: "EI-HIL",
    registration: "EI-HIL",
    family: "NG",
    variantLabel: "B737-800 NG",
    MZFW: "61688",
    MTOW: "79015",
    MLD: "66360",
  },
  {
    groupLabel: "NG",
    aircraftId: "EI-HIM",
    registration: "EI-HIM",
    family: "NG",
    variantLabel: "B737-800 NG",
    MZFW: "61688",
    MTOW: "79015",
    MLD: "66360",
  },
  {
    groupLabel: "NG",
    aircraftId: "EI-JIN",
    registration: "EI-JIN",
    family: "NG",
    variantLabel: "B737-800 NG",
    MZFW: "61688",
    MTOW: "79015",
    MLD: "66360",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZA",
    registration: "EI-RZA",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZB",
    registration: "EI-RZB",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZC",
    registration: "EI-RZC",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZD",
    registration: "EI-RZD",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZE",
    registration: "EI-RZE",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZF",
    registration: "EI-RZF",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZG",
    registration: "EI-RZG",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
  {
    groupLabel: "MAX",
    aircraftId: "EI-RZH",
    registration: "EI-RZH",
    family: "MAX",
    variantLabel: "B737-8 MAX",
    MZFW: "65952",
    MTOW: "82190",
    MLD: "69308",
  },
];
const TRIP_INFO_B737_AIRCRAFT_BY_ID = Object.fromEntries(
  TRIP_INFO_B737_AIRCRAFT_FLEET.map((aircraft) => [aircraft.aircraftId, aircraft])
);
const TRIP_INFO_B737_AIRCRAFT_BY_REGISTRATION = Object.fromEntries(
  TRIP_INFO_B737_AIRCRAFT_FLEET.map((aircraft) => [aircraft.registration, aircraft])
);
const TRIP_INFO_B737_REGISTRATIONS = TRIP_INFO_B737_AIRCRAFT_FLEET.map(
  (aircraft) => aircraft.registration
);
const TRIP_INFO_B737_DEFAULTS = {
  flightNumber: "",
  from: "",
  to: "",
  date: "",
  aircraftId: "I-NEOU",
  crew: {
    pilots: 2,
    cabin: 4,
  },
  crewBag: "",
  crewBagWeight: "",
  pantry: "Z",
  includeSpareMlg: true,
  includeSpareNose: true,
  flightType: "",
  remarksFreeText: "",
  remarksPresetSelections: [],
  aircraftRegistration: "I-NEOU",
  aircraftType: "B737-800 NG",
  captainName: "",
  dow: "",
  doi: "",
  maxZfw: "61688",
  maxTow: "78925",
  maxLdw: "66224",
  tripFuel: "",
  taxiFuel: "",
  blockFuel: "",
  eetHours: "",
  eetMinutes: "",
};


const homeView = document.getElementById("homeView");
const brakeCoolingView = document.getElementById("brakeCoolingView");
const fuelView = document.getElementById("fuelView");
const tripInfoB737View = document.getElementById("tripInfoB737View");
const acnView = document.getElementById("acnView");
const vdpView = document.getElementById("vdpView");
const descentView = document.getElementById("descentView");
const openBrakeCoolingBtn = document.getElementById("openBrakeCoolingBtn");
const openFuelBtn = document.getElementById("openFuelBtn");
const openAcnBtn = document.getElementById("openAcnBtn");
const openTripInfoBtn = document.getElementById("openTripInfoBtn");
const openVdpBtn = document.getElementById("openVdpBtn");
const openDescentBtn = document.getElementById("openDescentBtn");
const backFromBrakeCoolingBtn = document.getElementById("backFromBrakeCoolingBtn");
const backFromFuelBtn = document.getElementById("backFromFuelBtn");
const backFromAcnBtn = document.getElementById("backFromAcnBtn");
const backFromTripInfoB737Btn = document.getElementById("backFromTripInfoB737Btn");
const backFromVdpBtn = document.getElementById("backFromVdpBtn");
const backFromDescentBtn = document.getElementById("backFromDescentBtn");
const form = document.getElementById("fuel-form");
const inputScreen = document.getElementById("input-screen");
const resultsScreen = document.getElementById("results-screen");
const clearButton = document.getElementById("clear-button");
const tlbClearButton = document.getElementById("tlb-clear-button");
const fuelRemainedTransferButton = document.getElementById(
  "fuel-remained-transfer-button"
);
const banner = document.getElementById("results-banner");
const bannerLabel = document.getElementById("banner-label");
const bannerTitle = document.getElementById("banner-title");
const bannerSubtitle = document.getElementById("banner-subtitle");
const fuelResultSection = document.getElementById("fuel-result-section");
const fuelResultsList = document.getElementById("fuel-results-list");
const fuelValidationMessage = document.getElementById("fuel-validation-message");
const fuelVolumeConverted = document.getElementById("fuel-volume-converted");
const fuelDensityConverted = document.getElementById("fuel-density-converted");
const fuelCalculatedKgs = document.getElementById("fuel-calculated-kgs");
const fuelOutputNodes = {
  upliftLeft: document.getElementById("fuel-uplift-left"),
  upliftCenter: document.getElementById("fuel-uplift-center"),
  upliftRight: document.getElementById("fuel-uplift-right"),
  totalBefore: document.getElementById("fuel-total-before"),
  totalUplift: document.getElementById("fuel-total-uplift"),
  totalDepart: document.getElementById("fuel-total-depart"),
  burnedTotal: document.getElementById("fuel-burned-total"),
  remainedTotal: document.getElementById("fuel-remained-total"),
  estimatedUpliftLitres: document.getElementById("fuel-estimated-litres"),
  plannedUplift: document.getElementById("fuel-planned-uplift"),
};
const acnForm = document.getElementById("acn-form");
const acnValidationMessage = document.getElementById("acn-validation-message");
const acnClearButton = document.getElementById("acn-clear-button");
const acnResultPanel = document.getElementById("acn-result-panel");
const acnResultsBanner = document.getElementById("acn-results-banner");
const acnBannerLabel = document.getElementById("acn-banner-label");
const acnBannerTitle = document.getElementById("acn-banner-title");
const acnBannerSubtitle = document.getElementById("acn-banner-subtitle");
const acnBannerGuidance = document.getElementById("acn-banner-guidance");
const acnResultChip = document.getElementById("acn-result-chip");
const acnReportSection = document.getElementById("acn-report-section");
const acnDetailsList = document.getElementById("acn-details-list");
const acnOverloadNote = document.getElementById("acn-overload-note");
const acnComparisonDetail = document.getElementById("acn-comparison-detail");
const brakeCoolingForm = document.getElementById("brake-cooling-form");
const brakeCoolingValidationMessage = document.getElementById("brake-cooling-validation-message");
const brakeCoolingClearButton = document.getElementById("brake-cooling-clear-button");
const brakeCoolingResultSection = document.getElementById("brake-cooling-result-section");
const brakeCoolingResultsBanner = document.getElementById("brake-cooling-results-banner");
const brakeCoolingStatusTitle = document.getElementById("brake-cooling-status-title");
const brakeCoolingStatusSubtitle = document.getElementById("brake-cooling-status-subtitle");
const brakeCoolingResultsList = document.getElementById("brake-cooling-results-list");
const brakeCoolingWarning = document.getElementById("brake-cooling-warning");
const brakeCoolingSource = document.getElementById("brake-cooling-source");
const vdpForm = document.getElementById("vdp-form");
const vdpValidationMessage = document.getElementById("vdp-validation-message");
const vdpClearButton = document.getElementById("vdp-clear-button");
const vdpResultSection = document.getElementById("vdp-result-section");
const vdpResultsList = document.getElementById("vdp-results-list");
const vdpDiagram = document.getElementById("vdp-diagram");
const descentForm = document.getElementById("descent-form");
const descentValidationMessage = document.getElementById("descent-validation-message");
const descentClearButton = document.getElementById("descent-clear-button");
const descentResultSection = document.getElementById("descent-result-section");
const descentResultsList = document.getElementById("descent-results-list");
const tripInfoB737Form = document.getElementById("tripInfoB737-form");
const tripInfoB737ValidationMessage = document.getElementById("tripInfoB737-validation-message");
const tripInfoB737ResetButton = document.getElementById("tripInfoB737-reset-button");
const tripInfoB737PreviewSection = document.getElementById("tripInfoB737-preview-section");
const tripInfoB737PreviewMount = document.getElementById("tripInfoB737-preview-mount");
const tripInfoB737DownloadPdfButton = document.getElementById("tripInfoB737-download-pdf-button");
const tripInfoB737DownloadPngButton = document.getElementById("tripInfoB737-download-png-button");
const tripInfoB737ShareButton = document.getElementById("tripInfoB737-share-button");
const tripInfoB737SignatureCanvas = document.getElementById("tripInfoB737-signature-canvas");
const tripInfoB737ClearSignatureButton = document.getElementById("tripInfoB737-clear-signature-button");
const tripInfoB737TakeOffFuelInput = document.getElementById("tripInfoB737-takeoff-fuel");
const tripInfoB737ExportCanvas = document.getElementById("tripInfoB737-export-canvas");

let tripInfoB737State = {
  generatedData: null,
  signatureDataUrl: "",
  crewBagManualOverride: false,
  crewBagWeightManualOverride: false,
};
let fuelManualOverrides = {
  beforeLeft: false,
  beforeCenter: false,
  beforeRight: false,
  departLeft: false,
  departCenter: false,
  departRight: false,
};
let tripInfoLogoDataUrl = "";
let tripInfoB737SignaturePointerId = null;
let tripInfoB737SignatureDrawing = false;
let tripInfoB737SignatureResizeFrameId = null;
let tripInfoB737SignatureResizeDeferred = false;
let tripInfoB737SignatureDrawGeneration = 0;
let appBootstrapStarted = false;
const moduleInitializationStates = new Map();

bootstrapApp();

function bootstrapApp() {
  if (appBootstrapStarted) {
    return;
  }

  appBootstrapStarted = true;

  try {
    attachNumericInputSelection();
    attachHomeEventListeners();
    initializeApp();
    scheduleServiceWorkerRegistration();
    markApplicationReady();
  } catch (error) {
    showStartupRecovery(error);
  }
}

function attachNumericInputSelection() {
  document.addEventListener("focusin", handleNumericInputFocus);
}

function handleNumericInputFocus(event) {
  const field = event.target;

  if (!isEditableNumericInput(field) || field.value === "") {
    return;
  }

  window.setTimeout(() => {
    if (document.activeElement !== field || field.value === "") {
      return;
    }

    field.select();
  }, 0);
}

function isEditableNumericInput(field) {
  if (
    !(field instanceof HTMLInputElement) ||
    field.disabled ||
    field.readOnly ||
    field.type === "hidden"
  ) {
    return false;
  }

  return (
    field.classList.contains("number-input") ||
    field.type === "number" ||
    field.inputMode === "numeric" ||
    field.inputMode === "decimal"
  );
}

function showStartupRecovery(error) {
  if (typeof window.show737OpsStartupRecovery === "function") {
    window.show737OpsStartupRecovery(error, true);
    return;
  }

  console.error("737 OPS startup failed:", error);
  const recoveryView = document.getElementById("startupRecoveryView");

  document.querySelectorAll(".app-view").forEach((view) => {
    const isHomeFallback = !recoveryView && view.id === "homeView";
    view.hidden = !isHomeFallback;
    view.setAttribute("aria-hidden", isHomeFallback ? "false" : "true");
  });

  if (recoveryView) {
    recoveryView.hidden = false;
    recoveryView.setAttribute("aria-hidden", "false");

    const reloadButton = document.getElementById("reloadApplicationButton");
    if (reloadButton && reloadButton.dataset.reloadBound !== "true") {
      reloadButton.dataset.reloadBound = "true";
      reloadButton.addEventListener("click", () => {
        window.location.reload();
      });
    }
    return;
  }

  if (!homeView) {
    return;
  }

  if (!document.getElementById("startup-error-message")) {
    const message = document.createElement("p");
    message.id = "startup-error-message";
    message.className = "inline-message";
    message.textContent = "The application could not start safely.";
    homeView.appendChild(message);
  }

  if (!document.getElementById("reloadApplicationButton")) {
    const reloadButton = document.createElement("button");
    reloadButton.id = "reloadApplicationButton";
    reloadButton.className = "button primary";
    reloadButton.type = "button";
    reloadButton.textContent = "Reload Application";
    reloadButton.addEventListener("click", () => {
      window.location.reload();
    });
    homeView.appendChild(reloadButton);
  }
}

function markApplicationReady() {
  if (typeof window.mark737OpsApplicationReady === "function") {
    window.mark737OpsApplicationReady();
    return;
  }

  document.documentElement.dataset.appReady = "true";
}

function attachHomeEventListeners() {
  openFuelBtn.addEventListener("click", () => {
    if (initializeModuleOnce("fuel", initializeFuelModule) === null) {
      return;
    }
    showInputScreen();
    showFuelView();
  });

  openAcnBtn.addEventListener("click", () => {
    if (initializeModuleOnce("acn", initializeAcnModule) === null) {
      return;
    }
    showAcnView();
    clearAcnModule();
  });

  openBrakeCoolingBtn.addEventListener("click", () => {
    if (initializeModuleOnce("brakeCooling", initializeBrakeCoolingModule) === null) {
      return;
    }
    showBrakeCoolingView();
  });

  openTripInfoBtn.addEventListener("click", () => {
    const initializedNow = initializeModuleOnce("tripInfo", initializeTripInfoB737Module);
    if (initializedNow === null) {
      return;
    }
    if (!initializedNow) {
      tripInfoB737RestoreState();
    }
    showTripInfoB737View();
  });

  openVdpBtn.addEventListener("click", () => {
    if (initializeModuleOnce("vdp", initializeVdpModule) === null) {
      return;
    }
    showVdpView();
  });

  openDescentBtn.addEventListener("click", () => {
    if (initializeModuleOnce("descent", initializeDescentModule) === null) {
      return;
    }
    showDescentView();
  });
}

function initializeModuleOnce(moduleName, initializer) {
  const state = moduleInitializationStates.get(moduleName);

  if (state === "ready") {
    return false;
  }

  if (state === "initializing" || state === "failed") {
    const stateError = new Error(
      `${moduleName} module initialization is ${state}. Reload the application.`
    );
    showStartupRecovery(stateError);
    return null;
  }

  moduleInitializationStates.set(moduleName, "initializing");

  try {
    initializer();
    moduleInitializationStates.set(moduleName, "ready");
    return true;
  } catch (error) {
    moduleInitializationStates.set(moduleName, "failed");
    console.error(`737 OPS ${moduleName} module initialization failed:`, error);
    showStartupRecovery(error);
    return null;
  }
}

function initializeFuelModule() {
  backFromFuelBtn.addEventListener("click", showHomeView);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateFuelCheck();
  });

  form.addEventListener("input", handleFuelFormInput);
  form.addEventListener("change", handleFuelFormChange);

  tlbClearButton.addEventListener("click", clearTlbFuelData);
  fuelRemainedTransferButton.addEventListener("click", transferFuelRemainedToTlb);

  clearButton.addEventListener("click", () => {
    resetFuelManualOverrides();
    form.reset();
    form.elements.fuelAircraftType.value = FUEL_DEFAULT_AIRCRAFT_TYPE;
    form.elements.densityUnit.value = "kg/L";
    form.elements.volumeUnit.value = "L";
    clearFuelCheckStoredState();
    updateToleranceText();
    updateFuelCheck({ persist: false });
    form.elements.burnedLeft.focus();
  });

  updateToleranceText();
  restoreFuelCheckState();
  updateFuelCheck({ persist: false });
}

function attachAcnEventListeners() {
  backFromAcnBtn.addEventListener("click", showHomeView);

  acnForm.addEventListener("submit", (event) => {
    event.preventDefault();
    evaluateAcnModule();
  });

  acnClearButton.addEventListener("click", clearAcnModule);
}

function attachBrakeCoolingEventListeners() {
  backFromBrakeCoolingBtn.addEventListener("click", showHomeView);

  brakeCoolingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    evaluateBrakeCoolingModule();
  });

  brakeCoolingForm.addEventListener("input", clearBrakeCoolingValidation);
  brakeCoolingForm.addEventListener("change", clearBrakeCoolingValidation);

  brakeCoolingClearButton.addEventListener("click", () => {
    resetBrakeCoolingModule(true);
  });
}

function attachVdpEventListeners() {
  backFromVdpBtn.addEventListener("click", showHomeView);

  vdpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    evaluateVdpModule();
  });

  vdpForm.addEventListener("input", handleVdpFormChange);
  vdpForm.addEventListener("change", handleVdpFormChange);

  vdpClearButton.addEventListener("click", () => {
    resetVdpModule(true);
  });
}

function attachTripInfoEventListeners() {
  backFromTripInfoB737Btn.addEventListener("click", showHomeView);

  tripInfoB737Form.addEventListener("submit", (event) => {
    event.preventDefault();
    generateTripInfoB737Preview();
  });

  tripInfoB737Form.addEventListener("input", handleTripInfoB737FormInput);
  tripInfoB737Form.addEventListener("change", handleTripInfoB737FormChange);

  tripInfoB737ResetButton.addEventListener("click", () => {
    resetTripInfoB737Module(true);
  });

  tripInfoB737ClearSignatureButton.addEventListener("click", () => {
    clearTripInfoB737Signature();
  });

  tripInfoB737DownloadPdfButton.addEventListener("click", () => {
    void tripInfoB737DownloadPdf();
  });

  tripInfoB737DownloadPngButton.addEventListener("click", () => {
    void tripInfoB737DownloadPng();
  });

  tripInfoB737ShareButton.addEventListener("click", () => {
    void tripInfoB737Share();
  });

  window.addEventListener("resize", scheduleTripInfoB737SignatureResize);
}

function initializeApp() {
  showHomeView();
}

const appUpdateBtn = document.getElementById("appUpdateBtn");
const appUpdateStatus = document.getElementById("appUpdateStatus");

function setAppUpdateStatus(text) {
  if (appUpdateStatus) {
    appUpdateStatus.textContent = text;
  }
}

function waitForWorkerInstalled(worker) {
  return new Promise((resolve) => {
    if (worker.state === "installed" || worker.state === "activated") {
      resolve(true);
      return;
    }

    const timer = window.setTimeout(() => resolve(false), 60000);
    worker.addEventListener("statechange", () => {
      if (worker.state === "installed" || worker.state === "activated") {
        window.clearTimeout(timer);
        resolve(true);
      } else if (worker.state === "redundant") {
        window.clearTimeout(timer);
        resolve(false);
      }
    });
  });
}

async function serverHasNewerVersion() {
  const response = await fetch(`./manifest.json?check=${Date.now()}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Manifest check failed (${response.status}).`);
  }

  const manifest = await response.json();
  return manifest.version !== APP_VERSION;
}

async function forceCleanReinstall() {
  // Online-only last resort: drop this app's caches and worker, reload from network.
  const cacheNames = await caches.keys();
  await Promise.all(
    cacheNames
      .filter((name) => name.startsWith("737-ops-"))
      .map((name) => caches.delete(name))
  );
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(registrations.map((registration) => registration.unregister()));
  window.location.reload();
}

async function handleAppUpdateClick() {
  if (!("serviceWorker" in navigator)) {
    setAppUpdateStatus("Updates not supported here.");
    return;
  }

  if (!navigator.onLine) {
    setAppUpdateStatus("Offline: connect to update.");
    return;
  }

  appUpdateBtn.disabled = true;
  setAppUpdateStatus("Checking...");

  try {
    const isNewer = await serverHasNewerVersion();
    const registration = await navigator.serviceWorker.getRegistration("./");

    if (!registration) {
      await forceCleanReinstall();
      return;
    }

    await registration.update();
    let worker = registration.waiting || registration.installing;

    if (!worker && !isNewer) {
      setAppUpdateStatus(`Up to date (v${APP_VERSION}).`);
      appUpdateBtn.disabled = false;
      return;
    }

    if (worker) {
      setAppUpdateStatus("Downloading update...");
      const installed = await waitForWorkerInstalled(worker);
      worker = registration.waiting;

      if (installed && worker) {
        setAppUpdateStatus("Installing...");
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => window.location.reload(),
          { once: true }
        );
        worker.postMessage({ type: "SKIP_WAITING" });
        window.setTimeout(() => window.location.reload(), 4000);
        return;
      }
    }

    // Server has a newer version but the worker could not install it: clean reinstall.
    setAppUpdateStatus("Reinstalling...");
    await forceCleanReinstall();
  } catch (error) {
    console.warn("Manual app update failed:", error);
    setAppUpdateStatus("Update failed. Try again online.");
    appUpdateBtn.disabled = false;
  }
}

if (appUpdateBtn) {
  appUpdateBtn.addEventListener("click", handleAppUpdateClick);
}

function scheduleServiceWorkerRegistration() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  const register = () => {
    window.setTimeout(registerServiceWorker, 0);
  };

  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}

async function registerServiceWorker() {
  try {
    const workerUrl = new URL("./service-worker.js", window.location.href).href;
    const existingRegistration =
      await navigator.serviceWorker.getRegistration("./");
    const existingWorkers = existingRegistration
      ? [
        existingRegistration.installing,
        existingRegistration.waiting,
        existingRegistration.active,
      ].filter(Boolean)
      : [];
    const usesStableWorkerUrl = existingWorkers.some(
      (worker) => worker.scriptURL === workerUrl
    );
    let registration = existingRegistration;
    let shouldCheckForUpdate = false;

    if (!registration || !usesStableWorkerUrl) {
      registration = await navigator.serviceWorker.register(
        "./service-worker.js",
        { updateViaCache: "none" }
      );
    } else {
      shouldCheckForUpdate =
        !registration.installing && !registration.waiting;
    }

    const activeWorker =
      navigator.serviceWorker.controller || registration.active;

    if (activeWorker) {
      activeWorker.postMessage({ type: "APP_READY" });
    }

    if (shouldCheckForUpdate) {
      await registration.update();
    }
  } catch (error) {
    console.warn("Service worker registration failed:", error);
  }
}

function calculateAndRender() {
  const parsed = readInputValues();

  if (!parsed) {
    updateFuelCheck();
    return;
  }

  const result = calculateFuelCheck(parsed);
  renderResults(result);
}

function updateToleranceText() {
  const el = document.getElementById("toleranceText");
  el.textContent = "Tolerance: MAX(3%, 200 kg)";
}

function handleFuelFormInput(event) {
  mirrorFuelRemainedAndBefore(event.target);
  prepareFuelAutomaticSync(event.target);
  markFuelManualOverride(event.target);
  updateFuelCheck();
}

function handleFuelFormChange(event) {
  mirrorFuelRemainedAndBefore(event.target);
  prepareFuelAutomaticSync(event.target);
  markFuelManualOverride(event.target);
  updateFuelCheck();
}

// Fuel Remained e TLB "Before" sono lo stesso dato: scrivere in uno lo copia nell'altro.
const FUEL_REMAINED_BEFORE_PAIRS = [
  ["remainedLeft", "beforeLeft"],
  ["remainedCenter", "beforeCenter"],
  ["remainedRight", "beforeRight"],
];

function mirrorFuelRemainedAndBefore(target) {
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  FUEL_REMAINED_BEFORE_PAIRS.forEach(([remainedName, beforeName]) => {
    if (target.name === remainedName) {
      form.elements[beforeName].value = target.value;
      fuelManualOverrides[beforeName] = true;
    } else if (target.name === beforeName) {
      form.elements[remainedName].value = target.value;
    }
  });
}

function prepareFuelAutomaticSync(target) {
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (target.name === "blockFuel") {
    fuelManualOverrides.departLeft = false;
    fuelManualOverrides.departCenter = false;
    fuelManualOverrides.departRight = false;
  }
}

function markFuelManualOverride(target) {
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (Object.prototype.hasOwnProperty.call(fuelManualOverrides, target.name)) {
    fuelManualOverrides[target.name] = true;
  }
}

function resetFuelManualOverrides() {
  fuelManualOverrides = {
    beforeLeft: false,
    beforeCenter: false,
    beforeRight: false,
    departLeft: false,
    departCenter: false,
    departRight: false,
  };
}

function clearTlbFuelData() {
  form.elements.blockFuel.value = "";

  [
    "beforeLeft",
    "beforeCenter",
    "beforeRight",
    "departLeft",
    "departCenter",
    "departRight",
    "remainedLeft",
    "remainedCenter",
    "remainedRight",
  ].forEach((fieldName) => {
    form.elements[fieldName].value = "";
  });

  fuelManualOverrides.beforeLeft = true;
  fuelManualOverrides.beforeCenter = true;
  fuelManualOverrides.beforeRight = true;
  fuelManualOverrides.departLeft = false;
  fuelManualOverrides.departCenter = false;
  fuelManualOverrides.departRight = false;
  updateFuelCheck();
  form.elements.blockFuel.focus();
}

function transferFuelRemainedToTlb() {
  [
    ["remainedLeft", "beforeLeft"],
    ["remainedCenter", "beforeCenter"],
    ["remainedRight", "beforeRight"],
  ].forEach(([sourceName, targetName]) => {
    form.elements[targetName].value = form.elements[sourceName].value;
    fuelManualOverrides[targetName] = true;
  });

  updateFuelCheck();
  form.elements.blockFuel.focus();
}

function readInputValues() {
  const state = readFuelCheckState();

  if (!state.canCompare) {
    return null;
  }

  return state.values;
}

function readFuelCheckState() {
  syncDerivedFuelFields();

  const densityUnit = form.elements.densityUnit.value;
  const volumeUnit = form.elements.volumeUnit.value;
  const fuelCapacity = getFuelCapacityForSelectedAircraft();
  const blockFuel = parseFuelNumberState(form.elements.blockFuel.value, {
    positive: false,
    integer: true,
  });
  const blockFuelValue = blockFuel.empty ? 0 : blockFuel.value;
  const tanks = [
    {
      key: "left",
      beforeField: form.elements.beforeLeft,
      departField: form.elements.departLeft,
      upliftNode: fuelOutputNodes.upliftLeft,
    },
    {
      key: "center",
      beforeField: form.elements.beforeCenter,
      departField: form.elements.departCenter,
      upliftNode: fuelOutputNodes.upliftCenter,
    },
    {
      key: "right",
      beforeField: form.elements.beforeRight,
      departField: form.elements.departRight,
      upliftNode: fuelOutputNodes.upliftRight,
    },
  ];
  const parsedTanks = tanks.map((tank) => {
    const before = parseFuelNumberState(tank.beforeField.value, { positive: false });
    const depart = parseFuelNumberState(tank.departField.value, { positive: false });
    const beforeValue = before.empty ? 0 : before.value;
    const departValue = depart.empty ? 0 : depart.value;
    const uplift =
      beforeValue !== null && departValue !== null ? departValue - beforeValue : null;

    return {
      ...tank,
      before,
      beforeValue,
      depart,
      departValue,
      uplift,
    };
  });
  const actualVolume = parseFuelNumberState(form.elements.actualVolume.value, {
    positive: true,
  });
  const densityValue = parseFuelNumberState(form.elements.densityValue.value, {
    positive: true,
  });
  const beforeValues = parsedTanks.map((tank) => tank.beforeValue);
  const departValues = parsedTanks.map((tank) => tank.departValue);
  const upliftValues = parsedTanks.map((tank) => tank.uplift);
  const totalBefore = beforeValues.every((value) => value !== null)
    ? beforeValues.reduce((sum, value) => sum + value, 0)
    : null;
  const totalDepart = departValues.every((value) => value !== null)
    ? departValues.reduce((sum, value) => sum + value, 0)
    : null;
  const totalUplift = upliftValues.every((value) => value !== null)
    ? upliftValues.reduce((sum, value) => sum + value, 0)
    : null;
  const totalUpliftCrosscheck =
    totalBefore !== null && totalDepart !== null ? totalDepart - totalBefore : null;
  const normalizedDensityValue =
    densityValue.value === null ? null : normalizeFuelDensityValue(densityValue.value, densityUnit);
  const densityKgPerL =
    normalizedDensityValue === null
      ? null
      : densityUnit === "kg/L"
        ? normalizedDensityValue
        : (normalizedDensityValue * LBS_TO_KG) / US_GALLON_TO_LITERS;
  const actualVolumeLiters =
    actualVolume.value === null
      ? null
      : volumeUnit === "L"
        ? actualVolume.value
        : actualVolume.value * US_GALLON_TO_LITERS;
  const calculatedKgs =
    actualVolumeLiters !== null && densityKgPerL !== null
      ? actualVolumeLiters * densityKgPerL
      : null;
  const hasIncompleteFields = actualVolume.empty || densityValue.empty;
  const hasInvalidFields =
    parsedTanks.some((tank) => tank.before.invalid || tank.depart.invalid) ||
    blockFuel.invalid ||
    actualVolume.invalid ||
    densityValue.invalid;
  const hasNegativeTankUplift = parsedTanks.some(
    (tank) => tank.uplift !== null && tank.uplift < 0
  );
  const departTankLimitErrors = parsedTanks
    .filter(
      (tank) =>
        tank.depart.value !== null &&
        tank.depart.value > getFuelTankMax(tank.key, fuelCapacity)
    )
    .map(
      (tank) =>
        `${FUEL_TANK_LABELS[tank.key]} Depart exceeds ${formatFuelKg(
          getFuelTankMax(tank.key, fuelCapacity)
        )}.`
    );
  const blockFuelOverMax =
    !blockFuel.invalid &&
    blockFuelValue > fuelCapacity.totalMax;
  const totalDepartOverMax = totalDepart !== null && totalDepart > fuelCapacity.totalMax;
  const hasPositiveTlbUplift = totalUplift !== null && totalUplift > 0;
  const totalUpliftMatchesDepartMinusBefore =
    totalUplift !== null &&
    totalUpliftCrosscheck !== null &&
    Math.abs(totalUplift - totalUpliftCrosscheck) < 0.000001;
  const errors = [];

  if (
    parsedTanks.some((tank) => tank.before.invalid || tank.depart.invalid) ||
    actualVolume.invalid ||
    densityValue.invalid
  ) {
    errors.push("Enter valid positive receipt values and non-negative tank values.");
  }

  if (blockFuel.invalid) {
    errors.push("Block Fuel must be a valid whole kg value.");
  }

  if (blockFuelOverMax) {
    errors.push(
      `Block Fuel exceeds ${fuelCapacity.label} usable fuel capacity of ${formatFuelKg(
        fuelCapacity.totalMax
      )}.`
    );
  }

  if (departTankLimitErrors.length > 0) {
    errors.push(...departTankLimitErrors);
  }

  if (totalDepartOverMax) {
    errors.push(
      `Total Depart exceeds ${fuelCapacity.label} usable fuel capacity of ${formatFuelKg(
        fuelCapacity.totalMax
      )}.`
    );
  }

  if (hasNegativeTankUplift) {
    errors.push("Depart fuel is lower than the current fuel on board in one or more tanks.");
  }

  if (!hasIncompleteFields && !hasInvalidFields && !hasPositiveTlbUplift) {
    errors.push("TLB Total Uplift must be greater than zero.");
  }

  if (
    !hasIncompleteFields &&
    !hasInvalidFields &&
    !totalUpliftMatchesDepartMinusBefore
  ) {
    errors.push("TLB Total Uplift does not match Total Depart minus Total Before.");
  }

  return {
    tanks: parsedTanks,
    hasIncompleteFields,
    errors,
    canCompare:
      !hasIncompleteFields &&
      errors.length === 0 &&
      calculatedKgs !== null &&
      totalUplift !== null,
    values: {
      densityUnit,
      volumeUnit,
      blockFuelState: blockFuel,
      blockFuelOverMax,
      blockFuel: blockFuelValue,
      totalDepartOverMax,
      fuelCapacity,
      actualVolumeState: actualVolume,
      actualVolume: actualVolume.value,
      actualVolumeLiters,
      densityValueState: densityValue,
      densityValue: densityValue.value,
      densityKgPerL,
      calculatedKgs,
      totalBefore,
      totalDepart,
      totalUplift,
      totalUpliftCrosscheck,
    },
  };
}

function parseFuelNumberState(value, { positive, integer = false }) {
  const normalizedValue = normalizeNumericInput(value);

  if (normalizedValue === null) {
    return {
      value: null,
      empty: true,
      invalid: false,
    };
  }

  const parsed = Number(normalizedValue);
  const invalid =
    !Number.isFinite(parsed) ||
    parsed < 0 ||
    (positive && parsed <= 0) ||
    (integer && !Number.isInteger(parsed));

  return {
    value: invalid ? null : parsed,
    empty: false,
    invalid,
  };
}

function normalizeFuelDensityValue(value, densityUnit) {
  return densityUnit === "kg/L" && value >= 100 ? value / 1000 : value;
}

function updateFuelCheck({ persist = true } = {}) {
  const state = readFuelCheckState();
  renderFuelCheckInputs(state);
  renderArrivalFuelTotals(state);

  if (persist) {
    saveFuelCheckState();
  }

  if (!state.canCompare) {
    banner.hidden = true;
    fuelResultSection.hidden = true;
    fuelResultSection.classList.remove("fail");
    fuelResultsList.textContent = "";

    if (state.errors.length > 0) {
      fuelValidationMessage.hidden = false;
      fuelValidationMessage.textContent = state.errors.join(" ");
    } else {
      fuelValidationMessage.hidden = true;
      fuelValidationMessage.textContent = "";
    }

    return;
  }

  fuelValidationMessage.hidden = true;
  fuelValidationMessage.textContent = "";
  renderResults(calculateFuelCheck(state.values));
}

function renderFuelCheckInputs(state) {
  state.tanks.forEach((tank) => {
    const hasNegativeUplift = tank.uplift !== null && tank.uplift < 0;
    const tankOverMax =
      tank.depart.value !== null &&
      tank.depart.value > getFuelTankMax(tank.key, state.values.fuelCapacity);
    setFuelFieldValidity(tank.beforeField, tank.before.invalid);
    setFuelFieldValidity(
      tank.departField,
      tank.depart.invalid || hasNegativeUplift || tankOverMax
    );
    renderFuelOutput(tank.upliftNode, tank.uplift, {
      negative: hasNegativeUplift,
    });
  });

  renderFuelOutput(fuelOutputNodes.totalBefore, state.values.totalBefore, {
    total: true,
  });
  renderFuelOutput(fuelOutputNodes.totalDepart, state.values.totalDepart, {
    total: true,
  });
  renderFuelOutput(fuelOutputNodes.totalUplift, state.values.totalUplift, {
    total: true,
    negative: state.values.totalUplift !== null && state.values.totalUplift < 0,
  });
  setFuelFieldValidity(
    form.elements.blockFuel,
    state.values.blockFuelState.invalid || state.values.blockFuelOverMax
  );
  setFuelFieldValidity(form.elements.actualVolume, state.values.actualVolumeState.invalid);
  setFuelFieldValidity(form.elements.densityValue, state.values.densityValueState.invalid);

  fuelVolumeConverted.textContent =
    state.values.actualVolumeLiters !== null && state.values.volumeUnit === "US gal"
      ? `Converted: ${formatFuelLiters(state.values.actualVolumeLiters)}`
      : "";
  fuelDensityConverted.textContent =
    state.values.densityKgPerL !== null && state.values.densityUnit === "lb/US gal"
      ? `Converted: ${formatFuelDensityConverted(state.values.densityKgPerL)}`
      : "";
  fuelCalculatedKgs.textContent =
    state.values.calculatedKgs === null ? "--" : formatFuelKg(state.values.calculatedKgs);

  const arrivalState = readArrivalFuelState();
  const hasValidBlockFuel =
    !state.values.blockFuelState.invalid && !state.values.blockFuelOverMax;
  const plannedUplift =
    hasValidBlockFuel &&
    arrivalState.totalRemained !== null
      ? state.values.blockFuel - arrivalState.totalRemained
      : null;
  const estimatedUpliftLitres =
    plannedUplift === null
      ? null
      : plannedUplift / FUEL_ESTIMATE_DENSITY_KG_PER_L;

  fuelOutputNodes.plannedUplift.textContent =
    plannedUplift === null ? "--" : formatFuelKg(plannedUplift);
  fuelOutputNodes.estimatedUpliftLitres.textContent =
    estimatedUpliftLitres === null ? "--" : formatFuelLiters(estimatedUpliftLitres);
}

function syncDerivedFuelFields() {
  syncFuelDepartFromBlockFuel();
}

function syncFuelDepartFromBlockFuel() {
  const blockFuel = parseFuelNumberState(form.elements.blockFuel.value, {
    positive: false,
    integer: true,
  });
  const fuelCapacity = getFuelCapacityForSelectedAircraft();
  const distribution =
    blockFuel.empty ||
    blockFuel.invalid ||
    blockFuel.value > fuelCapacity.totalMax
      ? null
      : calculateBlockFuelDistribution(blockFuel.value);

  [
    ["departLeft", "left"],
    ["departCenter", "center"],
    ["departRight", "right"],
  ].forEach(([fieldName, distributionKey]) => {
    if (fuelManualOverrides[fieldName]) {
      return;
    }

    form.elements[fieldName].value = distribution ? String(distribution[distributionKey]) : "";
  });
}

function getFuelCapacityForSelectedAircraft() {
  const selectedFamily = form.elements.fuelAircraftType.value;

  return (
    FUEL_CAPACITY_BY_FAMILY[selectedFamily] ||
    FUEL_CAPACITY_BY_FAMILY[FUEL_DEFAULT_AIRCRAFT_TYPE]
  );
}

function getFuelTankMax(tankKey, fuelCapacity) {
  return tankKey === "center" ? fuelCapacity.centerMax : fuelCapacity.mainTankMax;
}

function calculateBlockFuelDistribution(blockFuel) {
  const centerFuel = blockFuel - (FUEL_DEFAULT_MAIN_TANK_KG * 2);

  if (centerFuel < 0) {
    return {
      left: Math.ceil(blockFuel / 2),
      center: 0,
      right: Math.floor(blockFuel / 2),
    };
  }

  return {
    left: FUEL_DEFAULT_MAIN_TANK_KG,
    center: centerFuel,
    right: FUEL_DEFAULT_MAIN_TANK_KG,
  };
}

function readArrivalFuelState() {
  const burnedLeft = parseFuelNumberState(form.elements.burnedLeft.value, {
    positive: false,
  });
  const burnedRight = parseFuelNumberState(form.elements.burnedRight.value, {
    positive: false,
  });
  const remainedLeft = parseFuelNumberState(form.elements.remainedLeft.value, {
    positive: false,
  });
  const remainedCenter = parseFuelNumberState(form.elements.remainedCenter.value, {
    positive: false,
  });
  const remainedRight = parseFuelNumberState(form.elements.remainedRight.value, {
    positive: false,
  });
  const burnedValues = [burnedLeft, burnedRight];
  const remainedValues = [remainedLeft, remainedCenter, remainedRight];
  const totalBurned = burnedValues.every((field) => !field.invalid)
    ? burnedValues.reduce((sum, field) => sum + (field.empty ? 0 : field.value), 0)
    : null;
  const totalRemained = remainedValues.every((field) => !field.invalid)
    ? remainedValues.reduce((sum, field) => sum + (field.empty ? 0 : field.value), 0)
    : null;

  return {
    fields: {
      burnedLeft,
      burnedRight,
      remainedLeft,
      remainedCenter,
      remainedRight,
    },
    totalBurned,
    totalRemained,
  };
}

function renderArrivalFuelTotals() {
  const arrivalState = readArrivalFuelState();

  setFuelFieldValidity(form.elements.burnedLeft, arrivalState.fields.burnedLeft.invalid);
  setFuelFieldValidity(form.elements.burnedRight, arrivalState.fields.burnedRight.invalid);
  setFuelFieldValidity(form.elements.remainedLeft, arrivalState.fields.remainedLeft.invalid);
  setFuelFieldValidity(
    form.elements.remainedCenter,
    arrivalState.fields.remainedCenter.invalid
  );
  setFuelFieldValidity(form.elements.remainedRight, arrivalState.fields.remainedRight.invalid);
  renderFuelOutput(fuelOutputNodes.burnedTotal, arrivalState.totalBurned);
  renderFuelOutput(fuelOutputNodes.remainedTotal, arrivalState.totalRemained);
}

function getFuelCheckStoredValues() {
  return {
    fuelAircraftType: form.elements.fuelAircraftType.value,
    blockFuel: form.elements.blockFuel.value,
    beforeLeft: form.elements.beforeLeft.value,
    beforeCenter: form.elements.beforeCenter.value,
    beforeRight: form.elements.beforeRight.value,
    departLeft: form.elements.departLeft.value,
    departCenter: form.elements.departCenter.value,
    departRight: form.elements.departRight.value,
    manualOverrides: { ...fuelManualOverrides },
    actualVolume: form.elements.actualVolume.value,
    volumeUnit: form.elements.volumeUnit.value,
    densityValue: form.elements.densityValue.value,
    densityUnit: form.elements.densityUnit.value,
    burnedLeft: form.elements.burnedLeft.value,
    burnedRight: form.elements.burnedRight.value,
    remainedLeft: form.elements.remainedLeft.value,
    remainedCenter: form.elements.remainedCenter.value,
    remainedRight: form.elements.remainedRight.value,
  };
}

function saveFuelCheckState() {
  try {
    localStorage.setItem(FUEL_STORAGE_KEY, JSON.stringify(getFuelCheckStoredValues()));
  } catch {
    // Keep the app stable if storage is unavailable.
  }
}

function restoreFuelCheckState() {
  try {
    const rawState = localStorage.getItem(FUEL_STORAGE_KEY);

    if (!rawState) {
      return;
    }

    const storedValues = JSON.parse(rawState);

    if (!storedValues || typeof storedValues !== "object") {
      return;
    }

    form.elements.fuelAircraftType.value =
      storedValues.fuelAircraftType === "MAX" ? "MAX" : FUEL_DEFAULT_AIRCRAFT_TYPE;

    if (storedValues.manualOverrides && typeof storedValues.manualOverrides === "object") {
      Object.keys(fuelManualOverrides).forEach((key) => {
        fuelManualOverrides[key] = Boolean(storedValues.manualOverrides[key]);
      });
    }

    Object.entries(storedValues).forEach(([key, value]) => {
      if (key === "manualOverrides" || key === "fuelAircraftType" || key === "requestedFuel") {
        return;
      }

      const field = form.elements[key];

      if (!field || typeof value !== "string") {
        return;
      }

      field.value = value;
    });

    if (
      typeof storedValues.blockFuel !== "string" &&
      typeof storedValues.requestedFuel === "string"
    ) {
      form.elements.blockFuel.value = storedValues.requestedFuel;
    }
  } catch {
    // Ignore malformed stored data and keep the module usable.
  }
}

function clearFuelCheckStoredState() {
  try {
    localStorage.removeItem(FUEL_STORAGE_KEY);
  } catch {
    // Ignore storage removal issues to preserve app stability.
  }
}

function setFuelFieldValidity(field, invalid) {
  if (invalid) {
    field.setAttribute("aria-invalid", "true");
    return;
  }

  field.removeAttribute("aria-invalid");
}

function renderFuelOutput(node, value, { negative = false } = {}) {
  node.textContent = value === null ? "--" : formatFuelInteger(value);
  node.classList.toggle("fuel-negative", negative);
}

function calculateFuelCheck(values) {
  const tolerance = Math.max(0.03 * values.totalUplift, 200);
  const differenceKg = values.calculatedKgs - values.totalUplift;
  const absoluteDifferenceKg = Math.abs(differenceKg);
  const pass = absoluteDifferenceKg <= tolerance;

  return {
    ...values,
    differenceKg,
    absoluteDifferenceKg,
    tolerance,
    pass,
  };
}

function formatSignedFuelKg(value) {
  const rounded = Math.round(value);
  const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
  return `${sign}${formatFuelInteger(Math.abs(rounded))} kg`;
}

function renderResults(result) {
  const comparisonRows = [
    ["Actual Volume", formatFuelLiters(result.actualVolumeLiters)],
    ["Calculated Fuel (receipt)", formatFuelKg(result.calculatedKgs)],
    ["Indicated Uplift (gauges)", formatFuelKg(result.totalUplift)],
    ["Discrepancy", formatSignedFuelKg(result.differenceKg), !result.pass],
    ["Allowed Tolerance", `±${formatFuelInteger(result.tolerance)} kg`],
  ];
  const densityGuidance = getFuelDensityGuidance(result);

  if (!result.pass && densityGuidance) {
    comparisonRows.push(
      ["Accepted Density Range", formatFuelDensityRange(densityGuidance.minimum, densityGuidance.maximum), true],
      ["Nearest Valid Density", densityGuidance.nearestDisplay, true]
    );
  }

  banner.hidden = false;
  fuelResultSection.hidden = false;
  banner.classList.toggle("pass", result.pass);
  banner.classList.toggle("fail", !result.pass);
  bannerLabel.textContent = "Uplift check · OM-A 8.2.1.3";
  bannerTitle.textContent = result.pass ? "PASS" : "OUT OF TOLERANCE";
  bannerSubtitle.textContent = "";
  bannerSubtitle.hidden = true;
  fuelResultSection.classList.toggle("fail", !result.pass);

  renderKeyValueList(fuelResultsList, comparisonRows);
}

function getFuelDensityGuidance(result) {
  if (
    result.pass ||
    !Number.isFinite(result.totalUplift) ||
    !Number.isFinite(result.actualVolumeLiters) ||
    !Number.isFinite(result.tolerance) ||
    !Number.isFinite(result.densityKgPerL) ||
    result.actualVolumeLiters === 0
  ) {
    return null;
  }

  const minimumAcceptableFuel = result.totalUplift - result.tolerance;
  const maximumAcceptableFuel = result.totalUplift + result.tolerance;
  const minimum = minimumAcceptableFuel / result.actualVolumeLiters;
  const maximum = maximumAcceptableFuel / result.actualVolumeLiters;
  const nearest = result.densityKgPerL < minimum ? minimum : maximum;
  const nearestDisplay =
    result.densityUnit === "lb/US gal"
      ? {
          value: formatFuelDensityConverted(nearest),
          note: `Equivalent: ${formatFuelDensityLbPerGallon(nearest)}`,
        }
      : formatFuelDensityConverted(nearest);

  return {
    minimum,
    maximum,
    nearestDisplay,
  };
}

function normalizeNumericInput(value) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().replace(/,/g, ".");
  return normalized === "" ? null : normalized;
}

function parseNonNegativeNumber(value) {
  const normalizedValue = normalizeNumericInput(value);

  if (normalizedValue === null) {
    return null;
  }

  const parsed = Number(normalizedValue);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

function parsePositiveNumber(value) {
  const parsed = parseNonNegativeNumber(value);
  if (parsed === null || parsed <= 0) {
    return null;
  }
  return parsed;
}

function renderKeyValueList(container, rows) {
  container.textContent = "";

  rows.forEach(([key, value, isFail, rowClass, valueClass]) => {
    const row = document.createElement("div");
    row.className = "kv-row";
    if (isFail) {
      row.classList.add("fail");
    }
    if (rowClass) {
      row.classList.add(rowClass);
    }

    const keyNode = document.createElement("span");
    keyNode.className = "kv-key";
    keyNode.textContent = key;

    const valueNode = document.createElement("span");
    valueNode.className = "kv-value";
    if (valueClass) {
      valueNode.classList.add(valueClass);
    }

    if (value && typeof value === "object" && !Array.isArray(value)) {
      valueNode.classList.add("kv-value-wrap");
      const mainValue = document.createElement("span");
      mainValue.textContent = value.value;
      valueNode.appendChild(mainValue);

      if (value.note) {
        const note = document.createElement("span");
        note.className = "kv-note";
        note.textContent = value.note;
        valueNode.appendChild(note);
      }
    } else {
      valueNode.textContent = value;
    }

    row.append(keyNode, valueNode);
    container.appendChild(row);
  });
}

function showAppView(activeView) {
  [homeView, brakeCoolingView, fuelView, tripInfoB737View, acnView, vdpView, descentView].forEach((view) => {
    const isActive = view === activeView;
    view.hidden = !isActive;
    view.setAttribute("aria-hidden", String(!isActive));
  });
  window.scrollTo(0, 0);
}

function showHomeView() {
  showAppView(homeView);
}

function showFuelView() {
  showAppView(fuelView);
}

function showBrakeCoolingView() {
  showAppView(brakeCoolingView);
}

function showAcnView() {
  showAppView(acnView);
}

function showVdpView() {
  showAppView(vdpView);
}

function showDescentView() {
  showAppView(descentView);
}


function showTripInfoB737View() {
  showAppView(tripInfoB737View);
  tripInfoB737ResizeSignatureCanvas(true);
}

function initializeVdpModule() {
  attachVdpEventListeners();
  resetVdpModule(false);
}

function resetVdpModule(shouldFocus) {
  vdpForm.reset();
  vdpForm.elements.papiAngle.value = "3.0";
  clearVdpValidation();
  hideVdpResult();

  if (shouldFocus) {
    vdpForm.elements.procedurePathAngle.focus();
  }
}

function evaluateVdpModule() {
  clearVdpValidation();

  const values = readVdpInputValues(false);
  if (!values) {
    hideVdpResult();
    return;
  }

  renderVdpResult(calculateVdpResult(values));
}

function handleVdpFormChange() {
  clearVdpValidation();

  if (vdpResultSection.hidden) {
    return;
  }

  const values = readVdpInputValues(true);
  if (!values) {
    hideVdpResult();
    return;
  }

  renderVdpResult(calculateVdpResult(values));
}

function readVdpInputValues(silent) {
  const procedurePathAngle = parsePositiveNumber(vdpForm.elements.procedurePathAngle.value);
  const mdhFt = parsePositiveNumber(vdpForm.elements.mdhFt.value);
  const papiAngle = parsePositiveNumber(vdpForm.elements.papiAngle.value);

  if (procedurePathAngle === null) {
    if (!silent) {
      showVdpValidation("Enter a valid procedure descent path greater than 0.");
    }
    return null;
  }

  if (mdhFt === null) {
    if (!silent) {
      showVdpValidation("Enter a valid MDH / height greater than 0.");
    }
    return null;
  }

  if (papiAngle === null) {
    if (!silent) {
      showVdpValidation("Enter a valid PAPI angle greater than 0.");
    }
    return null;
  }

  return {
    procedurePathAngle,
    mdhFt,
    papiAngle,
  };
}

function calculateVdpResult(values) {
  const procedureFeetPerNm = feetPerNm(values.procedurePathAngle);
  const procedureVdpNm = values.mdhFt / procedureFeetPerNm;
  const procedureVisibilityMeters = procedureVdpNm * METERS_PER_NM;

  return {
    ...values,
    procedureVdpNm,
    procedureVisibilityMeters,
  };
}

function feetPerNm(angleDeg) {
  return Math.tan((angleDeg * Math.PI) / 180) * FEET_PER_NM;
}

function renderVdpResult(result) {
  vdpResultSection.hidden = false;

  renderKeyValueList(vdpResultsList, [
    ["Procedure VDP", formatVdpNm(result.procedureVdpNm)],
    ["Procedure visibility", formatVdpVisibility(result.procedureVisibilityMeters)],
  ]);
  renderVdpDiagram(result);
}

function hideVdpResult() {
  vdpResultSection.hidden = true;
  vdpResultsList.textContent = "";
  vdpDiagram.textContent = "";
}

function showVdpValidation(message) {
  vdpValidationMessage.textContent = message;
  vdpValidationMessage.hidden = false;
}

function clearVdpValidation() {
  vdpValidationMessage.textContent = "";
  vdpValidationMessage.hidden = true;
}

function initializeDescentModule() {
  descentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    evaluateDescentModule();
  });
  descentForm.addEventListener("input", handleDescentFormChange);
  descentForm.addEventListener("change", handleDescentFormChange);
  descentClearButton.addEventListener("click", () => resetDescentModule(true));
  backFromDescentBtn.addEventListener("click", showHomeView);
  resetDescentModule(false);
}

function resetDescentModule(shouldFocus) {
  descentForm.reset();
  clearDescentValidation();
  hideDescentResult();

  if (shouldFocus) {
    descentForm.elements.altitudeFt.focus();
  }
}

function evaluateDescentModule() {
  clearDescentValidation();

  const values = readDescentInputValues(false);
  if (!values) {
    hideDescentResult();
    return;
  }

  renderDescentResult(calculateDescentResult(values));
}

function handleDescentFormChange() {
  clearDescentValidation();

  if (descentResultSection.hidden) {
    return;
  }

  const values = readDescentInputValues(true);
  if (!values) {
    hideDescentResult();
    return;
  }

  renderDescentResult(calculateDescentResult(values));
}

function readDescentInputValues(silent) {
  const fields = [
    ["altitudeFt", "altitude to lose"],
    ["distanceNm", "distance"],
    ["groundSpeedKt", "ground speed"],
  ];
  const values = {};

  for (const [name, label] of fields) {
    const value = parsePositiveNumber(descentForm.elements[name].value);
    if (value === null) {
      if (!silent) {
        showDescentValidation(`Enter a valid ${label} greater than 0.`);
      }
      return null;
    }
    values[name] = value;
  }

  return values;
}

function calculateDescentResult(values) {
  const minutes = (values.distanceNm / values.groundSpeedKt) * 60;
  const feetPerMinute = values.altitudeFt / minutes;
  const feetPerNmRequired = values.altitudeFt / values.distanceNm;
  const angleDeg = (Math.atan(feetPerNmRequired / FEET_PER_NM) * 180) / Math.PI;

  return { ...values, minutes, feetPerMinute, feetPerNmRequired, angleDeg };
}

function renderDescentResult(result) {
  descentResultSection.hidden = false;

  const totalSeconds = Math.round(result.minutes * 60);
  const mm = Math.floor(totalSeconds / 60);
  const ss = String(totalSeconds % 60).padStart(2, "0");

  renderKeyValueList(descentResultsList, [
    ["Required V/S", `${Math.round(result.feetPerMinute)} ft/min`],
    ["Time to go", `${mm}:${ss} min`],
    ["Gradient", `${Math.round(result.feetPerNmRequired)} ft/NM`],
    ["Path angle", `${result.angleDeg.toFixed(1)}°`],
  ]);
}

function hideDescentResult() {
  descentResultSection.hidden = true;
  descentResultsList.textContent = "";
}

function showDescentValidation(message) {
  descentValidationMessage.textContent = message;
  descentValidationMessage.hidden = false;
}

function clearDescentValidation() {
  descentValidationMessage.textContent = "";
  descentValidationMessage.hidden = true;
}

function formatVdpAngle(value) {
  return value.toFixed(2);
}

function formatVdpNm(value) {
  return `${value.toFixed(1)} NM`;
}

function formatVdpVisibility(valueMeters) {
  const roundedMeters = Math.round(valueMeters / 10) * 10;
  return `${formatNumber(roundedMeters, 0)} m`;
}

function placeVdpSegmentLabel(x1, y1, x2, y2, options = {}) {
  const {
    offset = 24,
    along = 0,
    halfWidth = 38,
    halfHeight = 7,
  } = options;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const tangentX = dx / length;
  const tangentY = dy / length;
  const normalX = dy / length;
  const normalY = -dx / length;
  const midpointX = (x1 + x2) / 2;
  const midpointY = (y1 + y2) / 2;
  const padding = 4;

  return {
    x: Math.max(halfWidth + padding, Math.min(320 - halfWidth - padding,
      midpointX + tangentX * along + normalX * offset)),
    y: Math.max(halfHeight + padding, Math.min(210 - halfHeight - padding,
      midpointY + tangentY * along + normalY * offset)),
  };
}

function vdpLabelBoxesOverlap(first, second) {
  return (
    Math.abs(first.x - second.x) < first.halfWidth + second.halfWidth + 8
    && Math.abs(first.y - second.y) < first.halfHeight + second.halfHeight + 6
  );
}

function renderVdpDiagram(result) {
  const vdpNmDisplay = formatVdpNm(result.procedureVdpNm);
  const visibilityDisplay = formatVdpVisibility(result.procedureVisibilityMeters);
  const procedureAngleDisplay = `PROC ${formatVdpAngle(result.procedurePathAngle)}°`;
  const papiAngleDisplay = `PAPI ${formatVdpAngle(result.papiAngle)}°`;
  const mdhDisplay = `${formatNumber(result.mdhFt, 0)} ft`;
  const groundY = 132;
  const vdpX = 132;
  const thrX = 268;
  const runwayEndX = 306;
  const diagramScale = 8.5;
  const visualDrop = Math.max(
    34,
    Math.min(74, Math.tan((result.papiAngle * Math.PI) / 180) * (thrX - vdpX) * diagramScale)
  );
  const procRun = 72;
  const procDrop = Math.max(
    24,
    Math.min(58, Math.tan((result.procedurePathAngle * Math.PI) / 180) * procRun * diagramScale)
  );
  const vdpPathY = groundY - visualDrop;
  const aircraftX = vdpX - procRun;
  const aircraftY = Math.max(16, vdpPathY - procDrop);
  const procLabel = {
    ...placeVdpSegmentLabel(aircraftX, aircraftY, vdpX, vdpPathY, { along: 10 }),
    halfWidth: 38,
    halfHeight: 7,
  };
  let papiLabel = {
    ...placeVdpSegmentLabel(vdpX, vdpPathY, thrX, groundY),
    halfWidth: 38,
    halfHeight: 7,
  };

  if (vdpLabelBoxesOverlap(procLabel, papiLabel)) {
    papiLabel = {
      ...placeVdpSegmentLabel(vdpX, vdpPathY, thrX, groundY, { offset: -24 }),
      halfWidth: 38,
      halfHeight: 7,
    };
  }

  vdpDiagram.innerHTML = `
    <svg viewBox="0 0 320 210" role="img" aria-label="VDP side profile diagram">
      <text x="8" y="16" class="vdp-diagram-muted">Height</text>
      <text x="8" y="48" class="vdp-diagram-muted vdp-diagram-mono">${mdhDisplay}</text>
      <line x1="${vdpX}" y1="${vdpPathY}" x2="${vdpX}" y2="${groundY}" class="vdp-diagram-guide"></line>
      <line x1="28" y1="${groundY}" x2="${thrX}" y2="${groundY}" class="vdp-diagram-reference"></line>
      <line x1="${thrX}" y1="${groundY}" x2="${runwayEndX}" y2="${groundY}" class="vdp-diagram-runway"></line>
      <line x1="${aircraftX}" y1="${aircraftY}" x2="${vdpX}" y2="${vdpPathY}" class="vdp-diagram-path"></line>
      <line x1="${vdpX}" y1="${vdpPathY}" x2="${thrX}" y2="${groundY}" class="vdp-diagram-visual-path"></line>
      <circle cx="${aircraftX}" cy="${aircraftY}" r="6" class="vdp-diagram-aircraft"></circle>
      <circle cx="${vdpX}" cy="${vdpPathY}" r="5" class="vdp-diagram-point"></circle>
      <circle cx="${vdpX}" cy="${groundY}" r="5" class="vdp-diagram-point"></circle>
      <circle cx="${thrX}" cy="${groundY}" r="5" class="vdp-diagram-point"></circle>
      <text x="287" y="${groundY - 10}" text-anchor="middle" class="vdp-diagram-muted">RWY</text>
      <text x="${vdpX}" y="158" text-anchor="middle">VDP</text>
      <text x="${thrX}" y="158" text-anchor="middle">THR</text>
      <text x="${procLabel.x}" y="${procLabel.y}" text-anchor="middle" dominant-baseline="middle" class="vdp-diagram-mono">${procedureAngleDisplay}</text>
      <text x="${papiLabel.x}" y="${papiLabel.y}" text-anchor="middle" dominant-baseline="middle" class="vdp-diagram-mono">${papiAngleDisplay}</text>
      <text x="${vdpX}" y="183" text-anchor="middle" class="vdp-diagram-mono">${vdpNmDisplay}</text>
      <text x="${vdpX}" y="201" text-anchor="middle" class="vdp-diagram-mono">VIS ${visibilityDisplay}</text>
    </svg>
  `;
}

function tripInfoGetB737DefaultAircraft() {
  return (
    TRIP_INFO_B737_AIRCRAFT_BY_ID[TRIP_INFO_B737_DEFAULTS.aircraftId]
    || TRIP_INFO_B737_AIRCRAFT_FLEET[0]
  );
}

function tripInfoGetB737AircraftData(aircraftId, registrationFallback = "") {
  const normalizedAircraftId = tripInfoNormalizeText(String(aircraftId || ""));
  const normalizedRegistration = tripInfoNormalizeText(String(registrationFallback || ""));

  return (
    TRIP_INFO_B737_AIRCRAFT_BY_ID[normalizedAircraftId]
    || TRIP_INFO_B737_AIRCRAFT_BY_REGISTRATION[normalizedRegistration]
    || tripInfoGetB737DefaultAircraft()
  );
}

function initializeBrakeCoolingModule() {
  attachBrakeCoolingEventListeners();
  resetBrakeCoolingModule(false);
}

function resetBrakeCoolingModule(shouldFocus) {
  brakeCoolingForm.reset();
  brakeCoolingForm.elements.registration.value = "";
  brakeCoolingForm.elements.taxiDistanceUnit.value = "meters";
  brakeCoolingForm.elements.taxiSpeedKt.value = "10";
  clearBrakeCoolingValidation();
  hideBrakeCoolingResult();

  if (shouldFocus) {
    brakeCoolingForm.elements.registration.focus();
  }
}

function evaluateBrakeCoolingModule() {
  clearBrakeCoolingValidation();
  const values = readBrakeCoolingInputValues();

  if (!values) {
    hideBrakeCoolingResult();
    return;
  }

  const result = calculateBrakeCoolingResult(values);
  renderBrakeCoolingResult(result);
}

function readBrakeCoolingInputValues() {
  const registration = brakeCoolingForm.elements.registration.value;
  const config = BRAKE_AIRCRAFT_CONFIG[registration];

  if (!registration || !config) {
    showBrakeCoolingValidation("Select a valid registration.");
    return null;
  }

  const coolingTable = BRAKE_COOLING_TABLES[config.coolingTableKey];
  const officialGroundCoolingTime = parseBrakeNumberField(
    brakeCoolingForm.elements.officialGroundCoolingTime.value
  );
  const oat = parseBrakeNumberField(brakeCoolingForm.elements.oat.value);

  if (officialGroundCoolingTime === null || officialGroundCoolingTime < 0) {
    showBrakeCoolingValidation("Enter a valid non-negative official ground cooling time.");
    return null;
  }

  if (officialGroundCoolingTime > getBrakeCoolingMaxFiniteGroundTime(coolingTable)) {
    showBrakeCoolingValidation(
      "Official cooling time is outside the finite cooling-time table. Use the official app result directly."
    );
    return null;
  }

  if (oat === null) {
    showBrakeCoolingValidation("Enter a valid OAT.");
    return null;
  }

  const taxiInput = readBrakeTaxiInput();

  if (!taxiInput) {
    return null;
  }

  return {
    registration,
    config,
    coolingTable,
    officialGroundCoolingTime,
    oat,
    ...taxiInput,
  };
}

function readBrakeTaxiInput() {
  const rawTaxiDistance = String(brakeCoolingForm.elements.taxiDistance.value || "").trim();
  const rawTaxiMinutes = String(brakeCoolingForm.elements.taxiMinutes.value || "").trim();
  const taxiDistanceUnit = brakeCoolingForm.elements.taxiDistanceUnit.value;
  const hasTaxiDistance = rawTaxiDistance !== "";
  const hasTaxiMinutes = rawTaxiMinutes !== "";

  if (hasTaxiDistance) {
    const taxiDistance = parseBrakeNumberField(rawTaxiDistance);
    if (taxiDistance === null || taxiDistance < 0) {
      showBrakeCoolingValidation("Enter a valid non-negative taxi distance.");
      return null;
    }

    if (!["meters", "km", "feet", "NM"].includes(taxiDistanceUnit)) {
      showBrakeCoolingValidation("Select meters, km, feet, or NM for taxi distance.");
      return null;
    }

    const taxiMiles = convertBrakeDistanceToStatuteMiles(taxiDistance, taxiDistanceUnit);
    const taxiDistanceDisplay = normalizeNumericInput(rawTaxiDistance) ?? rawTaxiDistance;
    const taxiInputDisplay = formatBrakeTaxiDistanceInput(taxiDistanceDisplay, taxiDistanceUnit);

    return {
      taxiDistance,
      taxiDistanceUnit,
      taxiMiles,
      taxiInputDisplay: hasTaxiMinutes
        ? `${taxiInputDisplay} — distance used, time ignored`
        : taxiInputDisplay,
    };
  }

  if (!hasTaxiMinutes) {
    showBrakeCoolingValidation("Enter taxi time or taxi distance.");
    return null;
  }

  const taxiMinutes = parseBrakeNumberField(rawTaxiMinutes);
  const taxiSpeedKt = parseBrakeNumberField(brakeCoolingForm.elements.taxiSpeedKt.value);

  if (taxiMinutes === null || taxiMinutes < 0) {
    showBrakeCoolingValidation("Enter a valid non-negative taxi time.");
    return null;
  }

  if (taxiSpeedKt === null || taxiSpeedKt < 0) {
    showBrakeCoolingValidation("Enter a valid taxi speed between 0 and 20 kt.");
    return null;
  }

  if (taxiSpeedKt > 20) {
    showBrakeCoolingValidation("Taxi speed cannot exceed 20 kt.");
    return null;
  }

  const distanceNm = taxiSpeedKt * taxiMinutes / 60;

  return {
    taxiMinutes,
    taxiSpeedKt,
    taxiMiles: distanceNm * NM_TO_STATUTE_MILE,
    taxiInputDisplay: `${formatBrakeTaxiMinutes(taxiMinutes)} min at ${formatBrakeTaxiMinutes(taxiSpeedKt)} kt`,
  };
}

function calculateBrakeCoolingResult(values) {
  const aircraftGroup = values.config.aircraftGroup;
  const inferredStartingEnergy = inferBrakeEnergyFromOfficialCoolingTime(
    values.coolingTable,
    values.officialGroundCoolingTime
  );
  const taxiEnergyRate = getBrakeTaxiEnergyRate(aircraftGroup, values.oat);
  const taxiEnergy = values.taxiMiles * taxiEnergyRate;
  const correctedEnergy = inferredStartingEnergy + taxiEnergy;
  const cooling = calculateBrakeCoolingSchedule(values.coolingTable, correctedEnergy);

  return {
    ...values,
    aircraftGroup,
    taxiEnergyRate,
    taxiEnergy,
    correctedEnergy,
    cooling,
  };
}

function getBrakeCoolingMaxFiniteGroundTime(coolingTable) {
  return coolingTable.points[coolingTable.points.length - 1].groundMinutes;
}

function inferBrakeEnergyFromOfficialCoolingTime(coolingTable, officialGroundCoolingTime) {
  if (officialGroundCoolingTime <= 0) {
    return coolingTable.noSpecialEnergy;
  }

  const row = coolingTable.points.find((point) =>
    point.groundMinutes >= officialGroundCoolingTime
  );

  return row.energy;
}

function calculateBrakeCoolingSchedule(coolingTable, energy) {
  if (energy >= coolingTable.fusePlugEnergy) {
    return {
      tableLabel: coolingTable.label,
      groundDisplay: "FUSE PLUG MELT ZONE",
      inflightDisplay: "Extend gear soon for at least 12 min",
      groundMinutes: null,
      status: "FUSE PLUG MELT ZONE",
      tone: "fail",
      warning: "Clear runway immediately. Unless required, do not set parking brake. Do not approach gear or attempt to taxi for one hour. Tire, wheel and brake replacement may be required. If overheat occurs after takeoff, extend gear soon for at least 12 minutes.",
    };
  }

  if (energy > coolingTable.cautionEnergy) {
    return {
      tableLabel: coolingTable.label,
      groundDisplay: "CAUTION",
      inflightDisplay: "Extend gear soon for at least 7 min",
      groundMinutes: null,
      status: "CAUTION",
      tone: "warn",
      warning: "Wheel fuse plugs may melt. Delay takeoff and inspect after one hour. If overheat occurs after takeoff, extend gear soon for at least 7 minutes.",
    };
  }

  const row = coolingTable.points.find((point) => energy <= point.energy)
    ?? coolingTable.points[coolingTable.points.length - 1];

  return {
    tableLabel: coolingTable.label,
    groundDisplay: formatBrakeCoolingTime(row.groundMinutes),
    inflightDisplay: formatBrakeInflightCoolingTime(row.inflightMinutes),
    groundMinutes: row.groundMinutes,
    status: "NORMAL",
    tone: "pass",
    warning: "",
  };
}

function renderBrakeCoolingResult(result) {
  const hasCoolingZoneWarning = result.cooling.tone !== "pass";
  const groundCoolingWarn =
    typeof result.cooling.groundMinutes === "number" && result.cooling.groundMinutes > 40;

  brakeCoolingResultSection.hidden = false;
  brakeCoolingResultsBanner.hidden = !hasCoolingZoneWarning;
  brakeCoolingResultsBanner.classList.toggle("pass", result.cooling.tone === "pass");
  brakeCoolingResultsBanner.classList.toggle("warn", result.cooling.tone === "warn");
  brakeCoolingResultsBanner.classList.toggle("fail", result.cooling.tone === "fail");
  brakeCoolingStatusTitle.textContent = result.cooling.status;
  brakeCoolingStatusSubtitle.textContent = hasCoolingZoneWarning
    ? "Special brake cooling procedure required"
    : "";
  brakeCoolingWarning.hidden = !result.cooling.warning;
  brakeCoolingWarning.textContent = result.cooling.warning;
  brakeCoolingWarning.classList.toggle("warn", result.cooling.tone === "warn");
  brakeCoolingWarning.classList.toggle("fail", result.cooling.tone === "fail");
  renderKeyValueList(brakeCoolingResultsList, [
    ["Registration", result.registration],
    ["Aircraft model", result.config.aircraftModel],
    ["Brake type", result.config.brakeType],
    ["Official Ground Cooling Time", formatBrakeCoolingTime(result.officialGroundCoolingTime)],
    ["Taxi input used", result.taxiInputDisplay],
    [
      "Taxi distance",
      {
        value: `${formatBrakeTaxiKilometers(result.taxiMiles)} km`,
        note: `${formatBrakeTaxiMiles(result.taxiMiles)} statute mi used for Boeing taxi correction`,
      },
    ],
    [
      "Corrected Recommended Ground Cooling Time",
      result.cooling.groundDisplay,
      false,
      "",
      groundCoolingWarn ? "brake-cooling-ground-time-warn" : "",
    ],
    ["Corrected Recommended Inflight Gear Down Cooling Time", result.cooling.inflightDisplay],
  ]);
  brakeCoolingSource.textContent = `Source: ${result.config.sourceTable}`;
}

function hideBrakeCoolingResult() {
  brakeCoolingResultSection.hidden = true;
  brakeCoolingResultsBanner.hidden = true;
  brakeCoolingResultsBanner.classList.remove("pass", "warn", "fail");
  brakeCoolingStatusTitle.textContent = "NORMAL";
  brakeCoolingStatusSubtitle.textContent = "";
  brakeCoolingResultsList.textContent = "";
  brakeCoolingWarning.textContent = "";
  brakeCoolingWarning.hidden = true;
  brakeCoolingWarning.classList.remove("warn", "fail");
  brakeCoolingSource.textContent = "";
}

function showBrakeCoolingValidation(message) {
  brakeCoolingValidationMessage.textContent = message;
  brakeCoolingValidationMessage.hidden = false;
}

function clearBrakeCoolingValidation() {
  brakeCoolingValidationMessage.textContent = "";
  brakeCoolingValidationMessage.hidden = true;
}

function initializeAcnModule() {
  attachAcnEventListeners();
  resetAcnForm(false, false);
}

function clearAcnModule() {
  resetAcnForm(true, true);
}

function evaluateAcnModule() {
  clearAcnValidation();

  const parsed = readAcnInputValues();
  if (!parsed) {
    hideAcnResult();
    return;
  }

  const result = calculateAcnResult(parsed);
  renderAcnResult(result);
}

function readAcnInputValues() {
  const pcnInput = acnForm.elements.pcnNumber.value;
  const pavementType = acnForm.elements.pavementType.value;
  const subgrade = acnForm.elements.subgrade.value;
  const tireCode = acnForm.elements.tireCode.value;
  const evaluationMethod = acnForm.elements.evaluationMethod.value;
  const aircraftType = acnForm.elements.aircraftType.value;
  const weightUnit = acnForm.elements.weightUnit.value;
  const actualWeightInput = acnForm.elements.actualWeight.value;
  const aircraftData = ACN_AIRCRAFT_DATA[aircraftType];
  const trimmedPcnInput = typeof pcnInput === "string" ? pcnInput.trim() : "";
  const parsedWeight = parseAcnWeightInput(actualWeightInput, weightUnit);

  if (trimmedPcnInput === "") {
    showAcnValidation("Enter a PCN number.");
    return null;
  }

  if (!/^\d+$/.test(trimmedPcnInput)) {
    showAcnValidation("PCN number must be a whole number from 1 to 999.");
    return null;
  }

  const pcnNumber = Number(trimmedPcnInput);

  if (!Number.isInteger(pcnNumber) || pcnNumber < 1 || pcnNumber > 999) {
    showAcnValidation("PCN number must be a whole number from 1 to 999.");
    return null;
  }

  if (!PAVEMENT_LABELS[pavementType]) {
    showAcnValidation("Select a valid pavement type.");
    return null;
  }

  if (!SUBGRADE_LABELS[subgrade]) {
    showAcnValidation("Select a valid subgrade category.");
    return null;
  }

  if (!TIRE_CODE_DETAILS[tireCode]) {
    showAcnValidation("Select a valid tire pressure category.");
    return null;
  }

  if (!EVALUATION_LABELS[evaluationMethod]) {
    showAcnValidation("Select a valid evaluation method.");
    return null;
  }

  if (!aircraftData) {
    showAcnValidation("Select a valid aircraft type.");
    return null;
  }

  if (weightUnit !== "KGS" && weightUnit !== "T") {
    showAcnValidation("Select a valid weight unit.");
    return null;
  }

  if (!parsedWeight) {
    showAcnValidation("Enter a valid aircraft weight greater than 0.");
    return null;
  }

  if (parsedWeight.actualWeightKg < aircraftData.emptyWeightKg) {
    showAcnValidation(
      `Weight is below the ${aircraftData.label} empty weight of ${formatWholeKg(
        aircraftData.emptyWeightKg
      )}.`
    );
    return null;
  }

  if (parsedWeight.actualWeightKg > aircraftData.maxWeightKg) {
    showAcnValidation(
      `Weight exceeds the ${aircraftData.label} max table weight of ${formatWholeKg(
        aircraftData.maxWeightKg
      )}.`
    );
    return null;
  }

  return {
    pcnNumber,
    pavementType,
    subgrade,
    tireCode,
    evaluationMethod,
    aircraftType,
    weightUnit,
    enteredWeight: parsedWeight.enteredWeight,
    actualWeightKg: parsedWeight.actualWeightKg,
    displayWeightUnit: parsedWeight.displayWeightUnit,
    displayWeightValue: parsedWeight.displayWeightValue,
    aircraftData,
  };
}

function calculateAcnResult(values) {
  const pavementTableKey = PAVEMENT_TABLE_KEYS[values.pavementType];
  const acnRange = values.aircraftData[pavementTableKey][values.subgrade];
  const tireDetails = TIRE_CODE_DETAILS[values.tireCode];
  const rawAcn =
    acnRange.max
    - ((values.aircraftData.maxWeightKg - values.actualWeightKg)
      / (values.aircraftData.maxWeightKg - values.aircraftData.emptyWeightKg))
      * (acnRange.max - acnRange.empty);
  const roundedAcn = Math.floor(rawAcn);
  const acnPass = roundedAcn <= values.pcnNumber;
  const aircraftTirePsi = values.aircraftData.tirePsi;
  const tirePass =
    values.tireCode === "W" ? true : aircraftTirePsi <= tireDetails.limitPsi;
  const occasionalLimit =
    values.pavementType === "F" ? values.pcnNumber * 1.1 : values.pcnNumber * 1.05;
  const acnBand = getAcnBand(values.pavementType, values.pcnNumber, roundedAcn);
  const status = getAcnOperationalStatus({
    pavementType: values.pavementType,
    pcnNumber: values.pcnNumber,
    roundedAcn,
    tirePass,
  });

  return {
    ...values,
    rawAcn,
    roundedAcn,
    acnPass,
    tirePass,
    aircraftTirePsi,
    occasionalLimit,
    acnBand,
    statusTone: status.tone,
    statusHeadline: status.headline,
    statusChipLabel: status.chipLabel,
    coding: `${values.pcnNumber}/${values.pavementType}/${values.subgrade}/${values.tireCode}/${values.evaluationMethod}`,
    maxAllowableWeight: calculateMaxAllowableWeight(
      values.pcnNumber,
      values.aircraftData,
      acnRange
    ),
    guidanceMaxWeightKg: calculateGuidanceMaxWeight(
      occasionalLimit,
      values.aircraftData,
      acnRange
    ),
    tirePressureLimitLabel: `${values.tireCode} - ${tireDetails.label}`,
    tireCompatibilityLabel: tirePass ? "Compatible" : "Not compatible",
    tireComparison: `Tire ${formatPsi(aircraftTirePsi)} vs code ${values.tireCode}`,
    resultMessage: status.message,
    resultNote: status.note,
  };
}

function calculateMaxAllowableWeight(pcnNumber, aircraftData, acnRange) {
  if (pcnNumber >= acnRange.max) {
    return {
      kind: "weight",
      weightKg: aircraftData.maxWeightKg,
    };
  }

  if (pcnNumber < acnRange.empty) {
    return {
      kind: "belowRange",
    };
  }

  const interpolatedWeightKg =
    aircraftData.maxWeightKg
    - ((acnRange.max - pcnNumber) / (acnRange.max - acnRange.empty))
      * (aircraftData.maxWeightKg - aircraftData.emptyWeightKg);
  const clampedWeightKg = Math.max(
    aircraftData.emptyWeightKg,
    Math.min(aircraftData.maxWeightKg, interpolatedWeightKg)
  );

  return {
    kind: "weight",
    weightKg: Math.round(clampedWeightKg),
  };
}

function calculateGuidanceMaxWeight(targetAcn, aircraftData, acnRange) {
  if (targetAcn >= acnRange.max) {
    return aircraftData.maxWeightKg;
  }

  if (targetAcn < acnRange.empty) {
    return aircraftData.emptyWeightKg;
  }

  const interpolatedWeightKg =
    aircraftData.maxWeightKg
    - ((acnRange.max - targetAcn) / (acnRange.max - acnRange.empty))
      * (aircraftData.maxWeightKg - aircraftData.emptyWeightKg);

  return Math.round(
    Math.max(
      aircraftData.emptyWeightKg,
      Math.min(aircraftData.maxWeightKg, interpolatedWeightKg)
    )
  );
}

function renderAcnResult(result) {
  const isFail = result.statusTone === "fail";
  const guidanceMaxWeightDisplayKg = Math.round(result.guidanceMaxWeightKg);
  const remainingOverloadMarginKg = Math.max(
    0,
    result.guidanceMaxWeightKg - result.actualWeightKg
  );
  const remainingOverloadMarginDisplayKg = Math.round(remainingOverloadMarginKg);
  const showOverloadMargin = result.statusHeadline === "OCCASIONAL OVERLOAD";

  acnResultPanel.hidden = false;
  acnReportSection.classList.toggle("fail", isFail);
  acnResultsBanner.classList.toggle("pass", result.statusTone === "pass");
  acnResultsBanner.classList.toggle("warn", result.statusTone === "warn");
  acnResultsBanner.classList.toggle("fail", isFail);
  acnBannerLabel.textContent = "RESULT";
  acnBannerTitle.textContent = result.statusHeadline;
  acnBannerSubtitle.textContent = result.resultMessage;
  acnBannerGuidance.hidden = !showOverloadMargin;
  acnBannerGuidance.textContent = showOverloadMargin
    ? `Maximum operating weight within guidance: ${formatItalianKgInteger(
        guidanceMaxWeightDisplayKg
      )} kg (+${formatItalianKgInteger(remainingOverloadMarginDisplayKg)})`
    : "";
  acnResultChip.classList.toggle("pass", result.statusTone === "pass");
  acnResultChip.classList.toggle("warn", result.statusTone === "warn");
  acnResultChip.classList.toggle("fail", isFail);
  acnResultChip.textContent = result.statusChipLabel;
  acnOverloadNote.hidden = !result.resultNote;
  acnOverloadNote.textContent = result.resultNote;
  acnOverloadNote.classList.toggle("warn", result.statusTone === "warn");
  acnOverloadNote.classList.toggle("fail", isFail);
  acnComparisonDetail.textContent = `ACN ${result.roundedAcn} vs PCN ${result.pcnNumber}`;

  renderKeyValueList(acnDetailsList, [
    ["Coding", result.coding],
    ["PCN", formatNumber(result.pcnNumber, 0)],
    ["Pavement Type", `${result.pavementType} - ${PAVEMENT_LABELS[result.pavementType]}`],
    ["Subgrade Strength", `${result.subgrade} - ${SUBGRADE_LABELS[result.subgrade]}`],
    ["Tire Pressure Limit", result.tirePressureLimitLabel],
    [
      "Evaluation Method",
      `${result.evaluationMethod} - ${EVALUATION_LABELS[result.evaluationMethod]}`,
    ],
    [
      "Aircraft Weight",
      formatAcnWeight(result.displayWeightValue, result.displayWeightUnit),
    ],
    [
      "ACN",
      `${formatNumber(result.roundedAcn, 0)} (raw ${formatNumber(result.rawAcn, 2)})`,
      result.tirePass && result.roundedAcn > result.occasionalLimit,
    ],
    [
      "Max Allowable Weight",
      formatMaxAllowableWeight(result.maxAllowableWeight, result.weightUnit),
      false,
    ],
    ["Tire Compatibility", result.tireCompatibilityLabel, !result.tirePass],
    ["Tire Comparison", result.tireComparison, !result.tirePass],
  ]);

  highlightAcnMaxAllowableRow(result.acnBand);
}

function resetAcnForm(shouldFocus, clearSelects) {
  acnForm.elements.pcnNumber.value = ACN_DEFAULTS.pcnNumber;
  acnForm.elements.pavementType.value = clearSelects ? "" : ACN_DEFAULTS.pavementType;
  acnForm.elements.subgrade.value = clearSelects ? "" : ACN_DEFAULTS.subgrade;
  acnForm.elements.tireCode.value = clearSelects ? "" : ACN_DEFAULTS.tireCode;
  acnForm.elements.evaluationMethod.value = clearSelects ? "" : ACN_DEFAULTS.evaluationMethod;
  acnForm.elements.aircraftType.value = ACN_DEFAULTS.aircraftType;
  acnForm.elements.weightUnit.value = ACN_DEFAULTS.weightUnit;
  acnForm.elements.actualWeight.value = ACN_DEFAULTS.actualWeight;
  clearAcnValidation();
  hideAcnResult();

  if (shouldFocus) {
    acnForm.elements.pcnNumber.focus();
  }
}

function showAcnValidation(message) {
  acnValidationMessage.textContent = message;
  acnValidationMessage.hidden = false;
}

function clearAcnValidation() {
  acnValidationMessage.textContent = "";
  acnValidationMessage.hidden = true;
}

function hideAcnResult() {
  acnResultPanel.hidden = true;
  acnReportSection.classList.remove("fail");
  acnResultsBanner.classList.remove("pass", "warn", "fail");
  acnResultChip.classList.remove("pass", "warn", "fail");
  acnOverloadNote.textContent = "";
  acnOverloadNote.hidden = true;
  acnOverloadNote.classList.remove("warn", "fail");
  acnBannerGuidance.textContent = "";
  acnBannerGuidance.hidden = true;
  acnComparisonDetail.textContent = "";
  acnDetailsList.textContent = "";
}

function getAcnOperationalStatus({ pavementType, pcnNumber, roundedAcn, tirePass }) {
  if (!tirePass) {
    return {
      tone: "fail",
      headline: "FAIL",
      chipLabel: "FAIL",
      message:
        "Selected tire pressure category is not compatible with the aircraft tire pressure.",
      note:
        "Choose a compatible tire pressure category before evaluating pavement suitability.",
    };
  }

  if (roundedAcn <= pcnNumber) {
    return {
      tone: "pass",
      headline: "PASS",
      chipLabel: "PASS",
      message: "Normal operations suitable on this pavement.",
      note: "",
    };
  }

  const occasionalLimit = pavementType === "F" ? pcnNumber * 1.1 : pcnNumber * 1.05;

  if (roundedAcn <= occasionalLimit) {
    return {
      tone: "warn",
      headline: "OCCASIONAL OVERLOAD",
      chipLabel: "OVERLOAD",
      message:
        pavementType === "F"
          ? "ACN is within 10% above the PCN on a flexible pavement. Occasional minor overloading operations may be acceptable."
          : "ACN is within 5% above the PCN on a rigid pavement. Occasional minor overloading operations may be acceptable.",
      note: "Authority permission may be required.",
    };
  }

  return {
    tone: "fail",
    headline: "FAIL",
    chipLabel: "FAIL",
    message: "ACN exceeds the occasional overload guidance for this pavement.",
    note:
      "For emergency use, further overloading is usually acceptable. Different restrictions may apply.",
  };
}

function getAcnBand(pavementType, pcnNumber, roundedAcn) {
  if (roundedAcn <= pcnNumber) {
    return "pass";
  }

  const occasionalLimit = pavementType === "F" ? pcnNumber * 1.1 : pcnNumber * 1.05;
  return roundedAcn <= occasionalLimit ? "warn" : "fail";
}

function highlightAcnMaxAllowableRow(acnBand) {
  const rows = acnDetailsList.querySelectorAll(".kv-row");
  const maxAllowableRow = Array.from(rows).find((row) => {
    const keyNode = row.querySelector(".kv-key");
    return keyNode?.textContent === "Max Allowable Weight";
  });

  if (!maxAllowableRow) {
    return;
  }

  maxAllowableRow.classList.add("max-allowable-row", `max-allowable-${acnBand}`);
}

function showResultsScreen() {
  if (!resultsScreen) {
    window.scrollTo(0, 0);
    return;
  }

  inputScreen.hidden = true;
  resultsScreen.hidden = false;
  window.scrollTo(0, 0);
}

function showInputScreen() {
  if (resultsScreen) {
    resultsScreen.hidden = true;
  }
  inputScreen.hidden = false;
  window.scrollTo(0, 0);
}

function initializeTripInfoB737Module() {
  attachTripInfoEventListeners();
  tripInfoB737SetupSignaturePad();
  tripInfoB737RestoreState();
  tripInfoB737UpdateTakeOffFuelField();
  tripInfoB737UpdatePreviewVisibility();
  void tripInfoLoadLogoData();
}

function tripInfoGetTodayIsoDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function tripInfoBuildPreviewSvg(data) {
  const titleFontSize = 11 * (25.4 / 72);
  const bodyFontSize = 9 * (25.4 / 72);
  const valueFontSize = 10 * (25.4 / 72);
  const metadataFontSize = 4 * (25.4 / 72);
  const { page, header, topRows, noteBox, rows, bottomBoxes } = TRIP_INFO_LAYOUT;
  const noteBoxContentMarkup = tripInfoBuildNoteBoxContentMarkup(
    noteBox,
    data,
    bodyFontSize,
    valueFontSize
  );
  const remarksBoxContentMarkup = tripInfoBuildRemarksBoxContentMarkup(
    bottomBoxes.remarks,
    data,
    bodyFontSize
  );
  const buildSvgField = (field, value, options = {}) =>
    tripInfoBuildSvgInlineField({
      label: options.label ?? field.label ?? "",
      labelX: field.labelX,
      labelY: field.labelY ?? field.y,
      lineStartX: field.lineStartX,
      lineEndX: field.lineEndX,
      lineY: field.lineY,
      value,
      valueX: field.valueX ?? field.valueCenterX,
      valueY: field.valueY,
      valueAnchor: field.valueAnchor ?? "middle",
      labelFontSize: bodyFontSize,
      valueFontSize: valueFontSize,
      valueFontWeight: 600,
      ...options,
    });
  const aircraftTypeFieldMarkup = Array.isArray(data.aircraftTypeOutputLines)
    && data.aircraftTypeOutputLines.length === 2
    ? `
      ${tripInfoBuildSvgMmText({
        x: topRows.aircraftType.labelX,
        y: topRows.aircraftType.labelY,
        text: "A/C Type",
        fontSize: bodyFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: topRows.aircraftType.valueCenterX,
        y: topRows.aircraftType.valueY - 1.25,
        text: data.aircraftTypeOutputLines[0],
        textAnchor: "middle",
        fontSize: valueFontSize * 0.82,
        fontWeight: 600,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: topRows.aircraftType.valueCenterX,
        y: topRows.aircraftType.valueY + 0.45,
        text: data.aircraftTypeOutputLines[1],
        textAnchor: "middle",
        fontSize: valueFontSize * 0.62,
        fontWeight: 600,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgLine(
        topRows.aircraftType.lineStartX,
        topRows.aircraftType.lineY,
        topRows.aircraftType.lineEndX,
        topRows.aircraftType.lineY
      )}
    `.trim()
    : buildSvgField(topRows.aircraftType, data.aircraftTypeOutputDisplay || data.aircraftType, {
      label: "A/C Type",
    });
  const logoMarkup = tripInfoLogoDataUrl
    ? `<image href="${tripInfoEscapeAttribute(tripInfoLogoDataUrl)}" x="${tripInfoFormatSvgNumber(
        header.logoX
      )}" y="${tripInfoFormatSvgNumber(header.logoY)}" width="${tripInfoFormatSvgNumber(
        header.logoWidth
      )}" height="${tripInfoFormatSvgNumber(
        header.logoHeight
      )}" preserveAspectRatio="xMidYMid meet" />`
    : "";
  const signatureMarkup = data.signatureDataUrl
    ? `<image href="${tripInfoEscapeAttribute(data.signatureDataUrl)}" x="${tripInfoFormatSvgNumber(
        bottomBoxes.signature.imageX
      )}" y="${tripInfoFormatSvgNumber(bottomBoxes.signature.imageY)}" width="${tripInfoFormatSvgNumber(
        bottomBoxes.signature.imageWidth
      )}" height="${tripInfoFormatSvgNumber(
        bottomBoxes.signature.imageHeight
      )}" preserveAspectRatio="xMidYMid meet" />`
    : "";

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${page.widthMm}mm" height="${page.heightMm}mm" viewBox="0 0 ${page.widthMm} ${page.heightMm}" role="img" aria-label="Trip Info preview">
      <rect x="0" y="0" width="${page.widthMm}" height="${page.heightMm}" fill="#ffffff" />
      ${tripInfoBuildSvgRect(header.x, header.y, header.width, header.height)}
      ${logoMarkup}
      ${tripInfoBuildSvgMmText({
        x: header.titleCenterX,
        y: header.titleBaselineY,
        text: "TRIP - INFO",
        textAnchor: "middle",
        fontSize: titleFontSize,
        fontWeight: 700,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: header.metadataRightX,
        y: header.metadataLine1Y,
        text: "SN: FO-FO-008",
        textAnchor: "end",
        fontSize: metadataFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: header.metadataRightX,
        y: header.metadataLine2Y,
        text: "Revision: 03",
        textAnchor: "end",
        fontSize: metadataFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: header.metadataRightX,
        y: header.metadataLine3Y,
        text: "Date: 30 Jun 05",
        textAnchor: "end",
        fontSize: metadataFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgMmText({
        x: header.metadataRightX,
        y: header.metadataLine4Y,
        text: "Edited by: FOPH",
        textAnchor: "end",
        fontSize: metadataFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}

      ${buildSvgField(topRows.flightNumber, tripInfoFitPreviewText(data.flightNumber, 16), {
        label: "Flight Number",
      })}
      ${buildSvgField(topRows.from, data.from, {
        label: "From",
      })}
      ${buildSvgField(topRows.to, data.to, {
        label: "To",
      })}

      ${buildSvgField(topRows.date, data.dateDisplay, {
        label: "Date",
      })}
      ${buildSvgField(topRows.crew, data.crew, {
        label: "Crew",
      })}

      ${buildSvgField(topRows.registration, data.aircraftRegistration, {
        label: "A/C Registration",
      })}
      ${aircraftTypeFieldMarkup}

      ${tripInfoBuildSvgRect(noteBox.x, noteBox.y, noteBox.width, noteBox.height)}
      ${tripInfoBuildSvgMmText({
        x: noteBox.labelX,
        y: noteBox.labelY,
        text: "NOTE:",
        fontSize: bodyFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${noteBoxContentMarkup}

      ${buildSvgField(rows.captainName, tripInfoFitPreviewText(data.captainName, 22), {
        label: "Captain Name",
      })}
      ${buildSvgField(rows.dow, data.correctedDowKgDisplay, {
        label: "DOW",
      })}
      ${buildSvgField(rows.doi, data.correctedDoiDisplay, {
        label: "DOI",
      })}
      ${buildSvgField(rows.maxZfw, data.maxZfwDisplay, {
        label: "Max ZFW",
      })}
      ${buildSvgField(rows.maxTow, data.maxTowDisplay, {
        label: "Max or Restricted TOW",
      })}
      ${buildSvgField(rows.maxLdw, data.maxLdwDisplay, {
        label: "Max or Restricted LDW",
      })}
      ${buildSvgField(rows.tripFuel, data.tripFuelDisplay, {
        label: "Trip Fuel",
      })}
      ${buildSvgField(rows.takeOffFuel, data.takeOffFuelDisplay, {
        label: "Take Off Fuel",
      })}
      ${buildSvgField(rows.taxiFuel, data.taxiFuelDisplay, {
        label: "Taxi Fuel",
      })}
      ${buildSvgField(rows.blockFuel, data.blockFuelDisplay, {
        label: "Block Fuel",
      })}
      ${tripInfoBuildSvgInlineField({
        label: "EET",
        labelX: rows.eet.labelX,
        labelY: rows.eet.y,
        lineStartX: rows.eet.hoursLineStartX,
        lineEndX: rows.eet.hoursLineEndX,
        lineY: rows.eet.hoursLineY,
        value: data.eetHours,
        valueX: rows.eet.hoursValueCenterX,
        valueY: rows.eet.hoursValueY,
        valueAnchor: "middle",
        labelFontSize: bodyFontSize,
        valueFontSize: valueFontSize,
        valueFontWeight: 600,
      })}
      ${tripInfoBuildSvgMmText({
        x: rows.eet.hrsLabelX,
        y: rows.eet.hrsLabelY,
        text: "hrs",
        fontSize: bodyFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${tripInfoBuildSvgInlineField({
        label: "",
        labelX: rows.eet.labelX,
        labelY: rows.eet.y,
        lineStartX: rows.eet.minutesLineStartX,
        lineEndX: rows.eet.minutesLineEndX,
        lineY: rows.eet.minutesLineY,
        value: data.eetMinutes,
        valueX: rows.eet.minutesValueCenterX,
        valueY: rows.eet.minutesValueY,
        valueAnchor: "middle",
        valueFontSize: valueFontSize,
        valueFontWeight: 600,
      })}
      ${tripInfoBuildSvgMmText({
        x: rows.eet.minLabelX,
        y: rows.eet.minLabelY,
        text: "min",
        fontSize: bodyFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}

      ${tripInfoBuildSvgRect(
        bottomBoxes.remarks.x,
        bottomBoxes.remarks.y,
        bottomBoxes.remarks.width,
        bottomBoxes.remarks.height
      )}
      ${tripInfoBuildSvgMmText({
        x: bottomBoxes.remarks.labelX,
        y: bottomBoxes.remarks.labelY - 0.7,
        text: "Remarks",
        fontSize: bodyFontSize * 0.84,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${remarksBoxContentMarkup}

      ${tripInfoBuildSvgRect(
        bottomBoxes.signature.x,
        bottomBoxes.signature.y,
        bottomBoxes.signature.width,
        bottomBoxes.signature.height
      )}
      ${tripInfoBuildSvgMmText({
        x: bottomBoxes.signature.labelX,
        y: bottomBoxes.signature.labelY,
        text: "Captain Signature",
        fontSize: bodyFontSize,
        fontWeight: 400,
        letterSpacing: 0,
      })}
      ${signatureMarkup}
    </svg>
  `.trim();
}

function tripInfoBuildNoteBoxContentMarkup(noteBox, data, bodyFontSize, valueFontSize) {
  const sections = [];

  if (data.showCrewBagNote) {
    sections.push({
      title: "CREW BAG",
      lineStep: 4.1,
      lines: [
        {
          text: data.crewBagDisplay,
          fontSize: valueFontSize,
          fontWeight: 600,
          circled: true,
          circleType: "crewBag",
        },
        ...(data.showCrewBagWeightNote
          ? [{ text: data.crewBagWeightDisplay, fontSize: bodyFontSize * 0.92, fontWeight: 400 }]
          : []),
        { text: data.crewBagHoldText || "HOLD 1", fontSize: bodyFontSize, fontWeight: 400 },
      ],
    });
  }

  if (data.showPantryNote) {
    sections.push({
      title: "PANTRY",
      lines: [
        {
          text: data.pantryCode,
          fontSize: valueFontSize,
          fontWeight: 600,
          circled: true,
          circleType: "pantry",
        },
      ],
    });
  }

  if (data.showFakNote) {
    sections.push({
      title: "FAK",
      lines: [
        {
          text: "802 KG",
          fontSize: valueFontSize,
          fontWeight: 600,
          circled: true,
          circleType: "fakWeight",
        },
        { text: "HOLD 4", fontSize: bodyFontSize, fontWeight: 400 },
      ],
    });
  }

  if (data.showFlightTypeNote) {
    const flightTypeLines = tripInfoBuildFlightTypeNoteLines(data.flightType);
    sections.push({
      title: "",
      lineStartOffset: 0,
      lineStep: 4.35,
      lines: flightTypeLines.map((text) => ({
        text,
        fontSize: bodyFontSize * 0.98,
        fontWeight: 600,
        circled: false,
      })),
    });
  }

  if (sections.length === 0) {
    return "";
  }

  const centerX = noteBox.x + (noteBox.width / 2);
  const separatorText = "======";
  const titleToLineStep = 5.05;
  const baseStartY = noteBox.y + 12.2;
  const separatorCount = sections.length - 1;
  const getSectionLineStartOffset = (section) =>
    section.lineStartOffset ?? (section.title ? titleToLineStep : 0);
  const getSectionLineStep = (section) => section.lineStep ?? titleToLineStep;
  const sectionHeights = sections.map((section) => {
    if (section.lines.length === 0) {
      return 0;
    }

    return getSectionLineStartOffset(section)
      + (getSectionLineStep(section) * (section.lines.length - 1));
  });
  const baseBlockToSeparator = 4.1;
  const baseSeparatorToNextBlock = 4.95;
  const bottomPadding = 9.2;
  const initialSectionOffset = Math.min((4 - sections.length) * 4.2, 12.6);
  const baseContentHeight =
    sectionHeights.reduce((total, height) => total + height, 0)
    + (separatorCount * (baseBlockToSeparator + baseSeparatorToNextBlock));
  const availableExtraSpace = Math.max(
    0,
    (noteBox.y + noteBox.height - bottomPadding) - (baseStartY + initialSectionOffset + baseContentHeight)
  );
  const extraTopOffset = Math.min(availableExtraSpace * 0.28, 4.8);
  const extraGapPerSeparator = separatorCount > 0
    ? Math.min((availableExtraSpace - extraTopOffset) / separatorCount, 3.1)
    : 0;
  const startY = baseStartY + initialSectionOffset + extraTopOffset;
  const blockToSeparator = baseBlockToSeparator + (extraGapPerSeparator * 0.42);
  const separatorToNextBlock = baseSeparatorToNextBlock + (extraGapPerSeparator * 0.58);
  const markup = [];
  let cursorY = startY;

  sections.forEach((section, index) => {
    const lineStartOffset = getSectionLineStartOffset(section);
    const lineStep = getSectionLineStep(section);

    if (section.title) {
      markup.push(
        tripInfoBuildSvgMmText({
          x: centerX,
          y: cursorY,
          text: section.title,
          textAnchor: "middle",
          fontSize: bodyFontSize,
          fontWeight: 600,
          letterSpacing: 0,
        })
      );
    }

    section.lines.forEach((line, lineIndex) => {
      const lineY = cursorY + lineStartOffset + (lineStep * lineIndex);

      if (line.circled) {
        markup.push(
          tripInfoBuildNoteCircleMarkup(centerX, lineY, line.circleType)
        );
      }

      markup.push(
        tripInfoBuildSvgMmText({
          x: centerX,
          y: lineY,
          text: line.text,
          textAnchor: "middle",
          fontSize: line.fontSize,
          fontWeight: line.fontWeight,
          letterSpacing: 0,
        })
      );
    });

    const sectionEndY =
      section.lines.length > 0
        ? cursorY + lineStartOffset + (lineStep * (section.lines.length - 1))
        : cursorY;

    if (index < sections.length - 1) {
      const separatorY = sectionEndY + blockToSeparator;
      markup.push(
        tripInfoBuildSvgMmText({
          x: centerX,
          y: separatorY,
          text: separatorText,
          textAnchor: "middle",
          fontSize: bodyFontSize * 0.95,
          fontWeight: 600,
          letterSpacing: 0,
        })
      );
      cursorY = separatorY + separatorToNextBlock;
    }
  });

  return markup.join("\n");
}

function tripInfoBuildNoteCircleMarkup(centerX, baselineY, circleType) {
  const circleDimensions = {
    crewBag: { rx: 4.35, ry: 2.55, baselineOffsetY: 1.2 },
    pantry: { rx: 4.55, ry: 2.55, baselineOffsetY: 1.2 },
    fakWeight: { rx: 7.95, ry: 2.7, baselineOffsetY: 1.2 },
  }[circleType];

  if (!circleDimensions) {
    return "";
  }

  return tripInfoBuildSvgEllipse(
    centerX,
    baselineY - circleDimensions.baselineOffsetY,
    circleDimensions.rx,
    circleDimensions.ry
  );
}

function tripInfoBuildRemarksBoxContentMarkup(remarksBox, data, bodyFontSize) {
  if (!data.showRemarksContent) {
    return "";
  }

  const remarksWrapWidth = 31;
  const remarksScale = tripInfoGetRemarksRenderScale(
    tripInfoEstimateRemarksWrappedLineCount(data, remarksWrapWidth)
  );
  const waterHeadlineFontSize = bodyFontSize * 0.82 * remarksScale.fontScale;
  const waterDetailFontSize = bodyFontSize * 0.68 * remarksScale.fontScale;
  const remarksBodyFontSize = bodyFontSize * 0.75 * remarksScale.fontScale;
  const textX = remarksBox.x + 2.1;
  const textY = remarksBox.y + 5.45;
  const lineStep = remarksScale.lineStep;
  const waterDetailGap = 0;
  const groupGap = remarksScale.groupGap;
  const maxY = remarksBox.y + remarksBox.height - 1.1;
  const markup = [];
  let cursorY = textY;
  const pushPlainTextLine = (text, fontSize, fontWeight = 400) => {
    if (!text || cursorY > maxY) {
      return false;
    }

    markup.push(
      tripInfoBuildSvgMmText({
        x: textX,
        y: cursorY,
        text,
        fontSize,
        fontWeight,
        letterSpacing: 0,
      })
    );
    cursorY += lineStep;
    return true;
  };
  const pushSegmentedTextLine = (segments, fontSize) => {
    if (cursorY > maxY) {
      return false;
    }

    markup.push(
      tripInfoBuildSvgSegmentedText({
        x: textX,
        y: cursorY,
        fontSize,
        fontWeight: 400,
        segments,
      })
    );
    cursorY += lineStep;
    return true;
  };
  const addGroupGap = () => {
    if (markup.length === 0) {
      return;
    }

    cursorY += groupGap;
  };
  const waterRemarkLineKeys = new Set();

  if (data.showRemarksCorrection) {
    waterRemarkLineKeys.add(tripInfoGetRemarkLineKey(data.remarksWaterTransitionText));
    waterRemarkLineKeys.add(
      tripInfoGetRemarkLineKey(`*DOW ${data.remarksDowOriginalDisplay} + ${data.remarksDowCorrectionDisplay}`)
    );
    waterRemarkLineKeys.add(
      tripInfoGetRemarkLineKey(`*DOI ${data.remarksDoiOriginalDisplay} + ${data.remarksDoiCorrectionDisplay}`)
    );
  }

  const reservedRemarkLineKeys = new Set(waterRemarkLineKeys);

  if (data.showSpareMlgNote) {
    data.spareMlgNoteLines.forEach((line) => {
      reservedRemarkLineKeys.add(tripInfoGetRemarkLineKey(line));
    });
  }

  const remarksPresetLines = tripInfoGetUniqueRemarkLines(
    data.remarksPresetLines,
    reservedRemarkLineKeys
  );
  const remarksFreeTextLines = tripInfoGetUniqueRemarkLines(
    data.remarksFreeTextLines,
    reservedRemarkLineKeys
  );

  if (data.showRemarksCorrection) {
    pushPlainTextLine(data.remarksWaterTransitionText, waterHeadlineFontSize, 700);
    cursorY += waterDetailGap;
    pushSegmentedTextLine([
      { text: "*DOW " },
      {
        text: data.remarksDowOriginalDisplay,
        textDecoration: "underline",
      },
      { text: ` + ${data.remarksDowCorrectionDisplay}` },
    ], waterDetailFontSize);
    pushSegmentedTextLine([
      { text: "*DOI " },
      {
        text: data.remarksDoiOriginalDisplay,
        textDecoration: "underline",
      },
      { text: ` + ${data.remarksDoiCorrectionDisplay}` },
    ], waterDetailFontSize);
  }

  if (data.showSpareMlgNote) {
    addGroupGap();

    if (data.showSpareMlgCorrectionDetails) {
      data.spareMlgNoteLines.forEach((line) => {
        pushPlainTextLine(line, waterHeadlineFontSize, 700);
      });
      cursorY += waterDetailGap;
      pushSegmentedTextLine([
        { text: "DOW: " },
        {
          text: data.spareMlgDowOriginalDisplay,
          textDecoration: "underline",
        },
        { text: " \u2192 " },
        {
          text: data.spareMlgDowCorrectedDisplay,
          fontWeight: 700,
        },
      ], waterDetailFontSize);
      pushSegmentedTextLine([
        { text: "DOI: " },
        {
          text: data.spareMlgDoiOriginalDisplay,
          textDecoration: "underline",
        },
        { text: " \u2192 " },
        {
          text: data.spareMlgDoiCorrectedDisplay,
          fontWeight: 700,
        },
      ], waterDetailFontSize);
    } else {
      tripInfoWrapRemarksLines(
        data.spareMlgNoteLines,
        remarksWrapWidth,
        Math.max(0, Math.floor((maxY - cursorY) / lineStep) + 1)
      ).forEach((line) => {
        pushPlainTextLine(line, remarksBodyFontSize, 400);
      });
    }
  }

  if (remarksPresetLines.length > 0) {
    addGroupGap();
    tripInfoWrapRemarksLines(
      remarksPresetLines,
      remarksWrapWidth,
      Math.max(0, Math.floor((maxY - cursorY) / lineStep) + 1)
    ).forEach((line) => {
      pushPlainTextLine(line, remarksBodyFontSize, 400);
    });
  }

  if (remarksFreeTextLines.length > 0) {
    addGroupGap();
    tripInfoWrapRemarksLines(
      remarksFreeTextLines,
      remarksWrapWidth,
      Math.max(0, Math.floor((maxY - cursorY) / lineStep) + 1)
    ).forEach((line) => {
      pushPlainTextLine(line, remarksBodyFontSize, 400);
    });
  }

  return markup.join("\n");
}

function tripInfoBuildSvgSegmentedText(options) {
  const {
    x,
    y,
    segments,
    textAnchor = "start",
    fontSize = 1.6,
    fontWeight = 400,
    letterSpacing = 0,
  } = options;

  const segmentsMarkup = segments
    .map((segment) => {
      const attributes = [];

      if (segment.fontWeight) {
        attributes.push(`font-weight="${tripInfoEscapeAttribute(String(segment.fontWeight))}"`);
      }

      if (segment.textDecoration) {
        attributes.push(
          `text-decoration="${tripInfoEscapeAttribute(segment.textDecoration)}"`
        );
      }

      return `<tspan${attributes.length > 0 ? ` ${attributes.join(" ")}` : ""}>${tripInfoEscapeXml(
        segment.text
      )}</tspan>`;
    })
    .join("");

  return `<text x="${tripInfoFormatSvgNumber(x)}" y="${tripInfoFormatSvgNumber(
    y
  )}" fill="#111827" font-family="Arial, Helvetica, sans-serif" font-size="${tripInfoFormatSvgNumber(
    fontSize
  )}" font-weight="${fontWeight}" letter-spacing="${tripInfoFormatSvgNumber(
    letterSpacing
  )}" text-anchor="${textAnchor}" xml:space="preserve">${segmentsMarkup}</text>`;
}

function tripInfoBuildSvgInlineField(options) {
  const {
    label,
    labelX,
    labelY,
    lineStartX,
    lineEndX,
    lineY,
    value,
    valueX = (lineStartX + lineEndX) / 2,
    valueY = lineY - 0.55,
    valueAnchor = "middle",
    labelFontSize = 9 * (25.4 / 72),
    valueFontSize = 10 * (25.4 / 72),
    labelFontWeight = 400,
    valueFontWeight = 400,
  } = options;

  return `
    ${label
      ? tripInfoBuildSvgMmText({
          x: labelX,
          y: labelY,
          text: label,
          fontSize: labelFontSize,
          fontWeight: labelFontWeight,
          letterSpacing: 0,
        })
      : ""}
    ${value
      ? tripInfoBuildSvgMmText({
          x: valueX,
          y: valueY,
          text: value,
          textAnchor: valueAnchor,
          fontSize: valueFontSize,
          fontWeight: valueFontWeight,
          letterSpacing: 0,
        })
      : ""}
    ${tripInfoBuildSvgLine(lineStartX, lineY, lineEndX, lineY)}
  `.trim();
}

function tripInfoBuildSvgRect(x, y, width, height, strokeWidth = 0.22) {
  return `<rect x="${tripInfoFormatSvgNumber(x)}" y="${tripInfoFormatSvgNumber(
    y
  )}" width="${tripInfoFormatSvgNumber(width)}" height="${tripInfoFormatSvgNumber(
    height
  )}" fill="none" stroke="#111827" stroke-width="${tripInfoFormatSvgNumber(strokeWidth)}" />`;
}

function tripInfoBuildSvgEllipse(cx, cy, rx, ry, strokeWidth = 0.22) {
  return `<ellipse cx="${tripInfoFormatSvgNumber(cx)}" cy="${tripInfoFormatSvgNumber(
    cy
  )}" rx="${tripInfoFormatSvgNumber(rx)}" ry="${tripInfoFormatSvgNumber(
    ry
  )}" fill="none" stroke="#111827" stroke-width="${tripInfoFormatSvgNumber(strokeWidth)}" />`;
}

function tripInfoBuildSvgLine(x1, y1, x2, y2, strokeWidth = 0.22) {
  return `<line x1="${tripInfoFormatSvgNumber(x1)}" y1="${tripInfoFormatSvgNumber(
    y1
  )}" x2="${tripInfoFormatSvgNumber(x2)}" y2="${tripInfoFormatSvgNumber(
    y2
  )}" stroke="#111827" stroke-width="${tripInfoFormatSvgNumber(strokeWidth)}" />`;
}

function tripInfoBuildSvgMmText(options) {
  const {
    x,
    y,
    text,
    textAnchor = "start",
    fontSize = 1.6,
    fontWeight = 400,
    letterSpacing = 0,
  } = options;

  return `<text x="${tripInfoFormatSvgNumber(x)}" y="${tripInfoFormatSvgNumber(
    y
  )}" fill="#111827" font-family="Arial, Helvetica, sans-serif" font-size="${tripInfoFormatSvgNumber(
    fontSize
  )}" font-weight="${fontWeight}" letter-spacing="${tripInfoFormatSvgNumber(
    letterSpacing
  )}" text-anchor="${textAnchor}">${tripInfoEscapeXml(text)}</text>`;
}

function tripInfoFormatSvgNumber(value) {
  return Number(value).toFixed(3).replace(/\.?0+$/, "");
}

function tripInfoLoadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to load export image."));
    image.src = source;
  });
}

function tripInfoCanvasToBlob(canvas, type) {
  return new Promise((resolve, reject) => {
    if (typeof canvas.toBlob !== "function") {
      try {
        const dataUrl = canvas.toDataURL(type);
        resolve(new Blob([tripInfoDataUrlToBytes(dataUrl)], { type }));
      } catch (error) {
        reject(error);
      }
      return;
    }

    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
        return;
      }

      reject(new Error("Unable to export canvas."));
    }, type);
  });
}

function tripInfoCanvasToPdfBlob(canvas) {
  const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.95);
  const encoder = new TextEncoder();
  const imageBytes = tripInfoDataUrlToBytes(jpegDataUrl);
  const contentStream = `q\n${TRIP_INFO_PAGE_WIDTH_PT.toFixed(2)} 0 0 ${TRIP_INFO_PAGE_HEIGHT_PT.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);
  const chunks = [];
  const offsets = [0];
  let byteOffset = 0;

  const appendBytes = (bytes) => {
    chunks.push(bytes);
    byteOffset += bytes.length;
  };

  const appendText = (text) => {
    appendBytes(encoder.encode(text));
  };

  appendText("%PDF-1.3\n");
  offsets.push(byteOffset);
  appendText("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  offsets.push(byteOffset);
  appendText("2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n");
  offsets.push(byteOffset);
  appendText(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${TRIP_INFO_PAGE_WIDTH_PT.toFixed(
      2
    )} ${TRIP_INFO_PAGE_HEIGHT_PT.toFixed(
      2
    )}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );
  offsets.push(byteOffset);
  appendText(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`
  );
  appendBytes(imageBytes);
  appendText("\nendstream\nendobj\n");
  offsets.push(byteOffset);
  appendText(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  appendBytes(contentBytes);
  appendText("endstream\nendobj\n");

  const xrefOffset = byteOffset;
  appendText(`xref\n0 ${offsets.length}\n`);
  appendText("0000000000 65535 f \n");
  offsets.slice(1).forEach((offset) => {
    appendText(`${String(offset).padStart(10, "0")} 00000 n \n`);
  });
  appendText(
    `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  return new Blob(chunks, { type: "application/pdf" });
}

function tripInfoDataUrlToBytes(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);

  for (let index = 0; index < binaryString.length; index += 1) {
    bytes[index] = binaryString.charCodeAt(index);
  }

  return bytes;
}

function tripInfoTriggerDownload(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}

function tripInfoBuildFilenameBase(data) {
  const flightNumber = tripInfoSanitizeFilenamePart(data?.flightNumber || "TRIP");
  const datePart = tripInfoSanitizeFilenamePart(
    data?.dateIso || new Date().toISOString().slice(0, 10)
  );

  return `TRIPINFO_${flightNumber}_${datePart}`;
}

function tripInfoSanitizeFilenamePart(value) {
  const sanitized = String(value)
    .trim()
    .replace(/[^A-Za-z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");

  return sanitized || "NA";
}

async function tripInfoLoadLogoData() {
  if (tripInfoLogoDataUrl) {
    return tripInfoLogoDataUrl;
  }

  try {
    const response = await fetch(TRIP_INFO_LOGO_SRC);

    if (!response.ok) {
      throw new Error("Logo not available.");
    }

    const logoBlob = await response.blob();
    tripInfoLogoDataUrl = await tripInfoBlobToDataUrl(logoBlob);

    if (tripInfoB737State.generatedData) {
      renderTripInfoB737Preview(tripInfoB737State.generatedData);
    }
  } catch {
    tripInfoLogoDataUrl = "";
  }

  return tripInfoLogoDataUrl;
}

function tripInfoBlobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Unable to read logo."));
    };
    reader.onerror = () => {
      reject(new Error("Unable to read logo."));
    };
    reader.readAsDataURL(blob);
  });
}

function tripInfoB737GetDefaultCrewValue() {
  return {
    pilots: TRIP_INFO_B737_DEFAULTS.crew.pilots,
    cabin: TRIP_INFO_B737_DEFAULTS.crew.cabin,
  };
}

function tripInfoB737GetDefaultFormValues() {
  const defaultAircraft = tripInfoGetB737DefaultAircraft();

  return {
    ...TRIP_INFO_B737_DEFAULTS,
    aircraftId: defaultAircraft.aircraftId,
    aircraftRegistration: defaultAircraft.registration,
    aircraftType: defaultAircraft.variantLabel,
    maxZfw: defaultAircraft.MZFW,
    maxTow: defaultAircraft.MTOW,
    maxLdw: defaultAircraft.MLD,
    crew: tripInfoB737GetDefaultCrewValue(),
    remarksPresetSelections: [...TRIP_INFO_B737_DEFAULTS.remarksPresetSelections],
    date: tripInfoGetTodayIsoDate(),
  };
}

function tripInfoB737SetAircraftTypeFieldValue(value) {
  const aircraftTypeField = tripInfoB737Form.elements.aircraftType;

  if (aircraftTypeField instanceof HTMLInputElement) {
    aircraftTypeField.value = value;
    return;
  }

  if (aircraftTypeField instanceof HTMLSelectElement) {
    const firstOption = aircraftTypeField.options[0];

    if (firstOption) {
      firstOption.value = value;
      firstOption.textContent = value;
    }

    aircraftTypeField.value = value;
  }
}

function tripInfoB737PopulateRegistrationOptions() {
  const aircraftRegistrationField = tripInfoB737Form.elements.aircraftRegistration;

  if (!(aircraftRegistrationField instanceof HTMLSelectElement)) {
    return;
  }

  const selectedRegistration = aircraftRegistrationField.value;

  aircraftRegistrationField.textContent = "";
  TRIP_INFO_B737_REGISTRATIONS.forEach((registration) => {
    const option = document.createElement("option");
    option.value = registration;
    option.textContent = registration;
    aircraftRegistrationField.append(option);
  });

  aircraftRegistrationField.value = TRIP_INFO_B737_REGISTRATIONS.includes(selectedRegistration)
    ? selectedRegistration
    : (TRIP_INFO_B737_REGISTRATIONS[0] || "");
}

function tripInfoB737ApplyAircraftSelection(aircraftId, syncWeights) {
  const aircraft = tripInfoGetB737AircraftData(
    aircraftId,
    tripInfoB737Form.elements.aircraftRegistration.value
  );
  const aircraftIdField = tripInfoB737Form.elements.aircraftId;

  if (aircraftIdField instanceof HTMLSelectElement) {
    aircraftIdField.value = aircraft.aircraftId;
  }

  tripInfoB737Form.elements.aircraftRegistration.value = aircraft.registration;
  tripInfoB737SetAircraftTypeFieldValue(aircraft.variantLabel);

  if (syncWeights) {
    tripInfoB737Form.elements.maxZfw.value = aircraft.MZFW;
    tripInfoB737Form.elements.maxTow.value = aircraft.MTOW;
    tripInfoB737Form.elements.maxLdw.value = aircraft.MLD;
  }

  tripInfoB737SyncPantryOptions(aircraft.registration);
  tripInfoB737SyncSpareNoseField(aircraft.registration);
  tripInfoB737UpdateDowTableHint();
  return aircraft;
}

// Pantry list: EI-JIN uses the codes of its DOW/DOI table (Z, SH2, SH4, MH), the others the standard list.
function tripInfoB737SyncPantryOptions(registration) {
  const pantryField = tripInfoB737Form.elements.pantry;

  if (!(pantryField instanceof HTMLSelectElement)) {
    return;
  }

  const options = TRIP_INFO_B737_DOW_TABLES[registration]
    ? TRIP_INFO_B737_TABLE_PANTRY_OPTIONS
    : TRIP_INFO_B737_PANTRY_OPTIONS;
  const currentValues = [...pantryField.options].map((option) => option.value).join(",");

  if (currentValues === options.map((option) => option.value).join(",")) {
    return;
  }

  const previousValue = pantryField.value;
  pantryField.textContent = "";
  options.forEach((entry) => {
    const option = document.createElement("option");
    option.value = entry.value;
    option.textContent = entry.label;
    pantryField.append(option);
  });
  pantryField.value = options.some((entry) => entry.value === previousValue) ? previousValue : "Z";
}

// Spare NOSE checkbox: only on aircraft that carry a spare nose wheel (EI-JIN).
function tripInfoB737SyncSpareNoseField(registration) {
  const noseRow = document.getElementById("tripInfoB737-spare-nose-row");

  if (noseRow) {
    noseRow.hidden = !TRIP_INFO_B737_SPARE_NOSE_AIRCRAFT.includes(registration);
  }
}

// DOW/DOI from the aircraft table for the selected pantry and crew (null if not in the table).
function tripInfoB737GetDowTableEntry() {
  const registration = tripInfoNormalizeText(tripInfoB737Form.elements.aircraftRegistration.value);
  const table = TRIP_INFO_B737_DOW_TABLES[registration];

  if (!table) {
    return null;
  }

  const crew = tripInfoB737GetCrewValueFromForm();
  const crewKey = crew ? `${crew.pilots}+${crew.cabin}` : "";
  const pantry = tripInfoB737Form.elements.pantry.value;
  const entry = table[pantry]?.[crewKey];

  return { registration, pantry, crewKey, entry: entry || null };
}

function tripInfoB737UpdateDowTableHint() {
  const hint = document.getElementById("tripInfoB737-dow-hint");

  if (!hint) {
    return;
  }

  const lookup = tripInfoB737GetDowTableEntry();

  if (!lookup) {
    hint.hidden = true;
    hint.textContent = "";
    return;
  }

  hint.hidden = false;
  hint.textContent = lookup.entry
    ? `From ${lookup.registration} table: pantry ${lookup.pantry}, crew ${lookup.crewKey} (spare MLG + NOSE on board).`
    : `Crew ${lookup.crewKey || "?"} is not in the ${lookup.registration} table: enter DOW and DOI manually.`;
}

// Fill DOW and DOI from the table (EI-JIN) when aircraft, pantry or crew change.
// Values filled automatically: cleared again if the new choice is not in a table,
// so a stale EI-JIN value is never printed for another aircraft or crew.
let tripInfoB737LastTableDow = null;

function tripInfoB737FillDowFromTable() {
  const lookup = tripInfoB737GetDowTableEntry();
  const dowField = tripInfoB737Form.elements.dow;
  const doiField = tripInfoB737Form.elements.doi;

  if (lookup?.entry) {
    dowField.value = String(lookup.entry[0]);
    doiField.value = lookup.entry[1];
    tripInfoB737LastTableDow = { dow: dowField.value, doi: doiField.value };
  } else if (
    tripInfoB737LastTableDow
    && dowField.value === tripInfoB737LastTableDow.dow
    && doiField.value === tripInfoB737LastTableDow.doi
  ) {
    dowField.value = "";
    doiField.value = "";
    tripInfoB737LastTableDow = null;
  }

  tripInfoB737UpdateDowTableHint();
}

function tripInfoB737GetExpectedAircraftTypeValue(rawValues = {}) {
  return tripInfoGetB737AircraftData(
    rawValues.aircraftId,
    rawValues.aircraftRegistration
  ).variantLabel;
}

function tripInfoB737GetAircraftStoragePayload() {
  const aircraft = tripInfoGetB737AircraftData(
    tripInfoB737Form.elements.aircraftId.value,
    tripInfoB737Form.elements.aircraftRegistration.value
  );

  return {
    aircraftId: aircraft.aircraftId,
    aircraftType: aircraft.family,
    aircraftSubtype: aircraft.variantLabel,
    registration: aircraft.registration,
    MZFW: aircraft.MZFW,
    MTOW: aircraft.MTOW,
    MLD: aircraft.MLD,
    spareMlgSelected: tripInfoNormalizeBooleanValue(
      tripInfoB737Form.elements.includeSpareMlg.checked,
      true
    ),
  };
}

function tripInfoB737ReadStoredState() {
  const emptyState = {
    formValues: tripInfoB737GetDefaultFormValues(),
    generatedData: null,
    signatureDataUrl: "",
    crewBagManualOverride: false,
    crewBagWeightManualOverride: false,
  };

  try {
    const rawState = localStorage.getItem(TRIP_INFO_B737_STORAGE_KEY);

    if (!rawState) {
      return emptyState;
    }

    const parsedState = JSON.parse(rawState);
    const parsedFormValues = parsedState?.formValues && typeof parsedState.formValues === "object"
      ? { ...parsedState.formValues }
      : {};

    if (
      typeof parsedFormValues.aircraftId !== "string"
      || tripInfoNormalizeText(parsedFormValues.aircraftId) === ""
    ) {
      parsedFormValues.aircraftId =
        typeof parsedState?.aircraftId === "string" ? parsedState.aircraftId : "";
    }

    if (
      typeof parsedFormValues.aircraftRegistration !== "string"
      || tripInfoNormalizeText(parsedFormValues.aircraftRegistration) === ""
    ) {
      parsedFormValues.aircraftRegistration =
        typeof parsedState?.registration === "string" ? parsedState.registration : "";
    }

    if (
      typeof parsedFormValues.aircraftType !== "string"
      || tripInfoNormalizeText(parsedFormValues.aircraftType) === ""
    ) {
      parsedFormValues.aircraftType =
        typeof parsedState?.aircraftSubtype === "string" ? parsedState.aircraftSubtype : "";
    }

    if (
      (typeof parsedFormValues.maxZfw !== "string" || parsedFormValues.maxZfw === "")
      && parsedState?.MZFW !== undefined
    ) {
      parsedFormValues.maxZfw = String(parsedState.MZFW);
    }

    if (
      (typeof parsedFormValues.maxTow !== "string" || parsedFormValues.maxTow === "")
      && parsedState?.MTOW !== undefined
    ) {
      parsedFormValues.maxTow = String(parsedState.MTOW);
    }

    if (
      (typeof parsedFormValues.maxLdw !== "string" || parsedFormValues.maxLdw === "")
      && parsedState?.MLD !== undefined
    ) {
      parsedFormValues.maxLdw = String(parsedState.MLD);
    }

    if (
      typeof parsedFormValues.includeSpareMlg !== "boolean"
      && typeof parsedState?.spareMlgSelected === "boolean"
    ) {
      parsedFormValues.includeSpareMlg = parsedState.spareMlgSelected;
    }

    const rawCrewBagValue = parsedState?.formValues?.crewBag;
    const rawCrewBagWeightValue = parsedState?.formValues?.crewBagWeight;
    const inferredCrewBagManualOverride = tripInfoNormalizeCrewBagInput(
      String(rawCrewBagValue ?? "")
    ) !== "";
    const inferredCrewBagWeightManualOverride = tripInfoNormalizeCrewBagWeightInput(
      String(rawCrewBagWeightValue ?? "")
    ) !== "";

    return {
      formValues: tripInfoB737SanitizeStoredFormValues(parsedFormValues),
      generatedData:
        parsedState?.generatedData && typeof parsedState.generatedData === "object"
          ? parsedState.generatedData
          : null,
      signatureDataUrl:
        typeof parsedState?.signatureDataUrl === "string" ? parsedState.signatureDataUrl : "",
      crewBagManualOverride:
        typeof parsedState?.crewBagManualOverride === "boolean"
          ? parsedState.crewBagManualOverride
          : inferredCrewBagManualOverride,
      crewBagWeightManualOverride:
        typeof parsedState?.crewBagWeightManualOverride === "boolean"
          ? parsedState.crewBagWeightManualOverride
          : inferredCrewBagWeightManualOverride,
    };
  } catch {
    return emptyState;
  }
}

function tripInfoB737SaveState() {
  try {
    localStorage.setItem(
      TRIP_INFO_B737_STORAGE_KEY,
      JSON.stringify({
        formValues: tripInfoB737GetStoredFormValues(),
        ...tripInfoB737GetAircraftStoragePayload(),
        generatedData: tripInfoB737State.generatedData,
        signatureDataUrl: tripInfoB737State.signatureDataUrl,
        crewBagManualOverride: tripInfoB737State.crewBagManualOverride,
        crewBagWeightManualOverride: tripInfoB737State.crewBagWeightManualOverride,
      })
    );
  } catch {
    // Keep the app stable if storage is unavailable.
  }
}

function tripInfoB737GetCrewValueFromForm() {
  return {
    pilots: tripInfoB737Form.elements.crewPilots.value,
    cabin: tripInfoB737Form.elements.crewCabin.value,
  };
}

function tripInfoB737ApplyCrewValue(value) {
  const normalizedCrew = tripInfoNormalizeCrewValue(value) || tripInfoB737GetDefaultCrewValue();
  tripInfoB737Form.elements.crewPilots.value = String(normalizedCrew.pilots);
  tripInfoB737Form.elements.crewCabin.value = String(normalizedCrew.cabin);
}

function tripInfoB737GetFormValues() {
  return {
    flightNumber: tripInfoB737Form.elements.flightNumber.value,
    from: tripInfoB737Form.elements.from.value,
    to: tripInfoB737Form.elements.to.value,
    date: tripInfoB737Form.elements.date.value,
    aircraftId: tripInfoB737Form.elements.aircraftId.value,
    crew: tripInfoB737GetCrewValueFromForm(),
    crewBag: tripInfoB737Form.elements.crewBag.value,
    crewBagWeight: tripInfoB737Form.elements.crewBagWeight.value,
    pantry: tripInfoB737Form.elements.pantry.value,
    includeSpareMlg: tripInfoB737Form.elements.includeSpareMlg.checked,
    includeSpareNose: tripInfoB737Form.elements.includeSpareNose.checked,
    flightType: tripInfoB737Form.elements.flightType.value,
    remarksFreeText: tripInfoB737Form.elements.remarksFreeText.value,
    remarksPresetSelections: tripInfoGetSelectedRemarksPresetSelectionsFromForm(
      tripInfoB737Form,
      TRIP_INFO_B737_REMARKS_PRESETS
    ),
    aircraftRegistration: tripInfoB737Form.elements.aircraftRegistration.value,
    aircraftType: tripInfoB737Form.elements.aircraftType.value,
    captainName: tripInfoB737Form.elements.captainName.value,
    dow: tripInfoB737Form.elements.dow.value,
    doi: tripInfoB737Form.elements.doi.value,
    maxZfw: tripInfoB737Form.elements.maxZfw.value,
    maxTow: tripInfoB737Form.elements.maxTow.value,
    maxLdw: tripInfoB737Form.elements.maxLdw.value,
    tripFuel: tripInfoB737Form.elements.tripFuel.value,
    taxiFuel: tripInfoB737Form.elements.taxiFuel.value,
    blockFuel: tripInfoB737Form.elements.blockFuel.value,
    eetHours: tripInfoB737Form.elements.eetHours.value,
    eetMinutes: tripInfoB737Form.elements.eetMinutes.value,
  };
}

function tripInfoB737GetStoredFormValues() {
  const formValues = tripInfoB737GetFormValues();

  return {
    ...formValues,
    crew: tripInfoNormalizeCrewValue(formValues.crew) || tripInfoB737GetDefaultCrewValue(),
    crewBagWeight:
      tripInfoNormalizeCrewBagWeightDisplayValue(String(formValues.crewBagWeight || "")),
    remarksFreeText: tripInfoNormalizeRemarksFreeText(formValues.remarksFreeText),
    remarksPresetSelections: tripInfoNormalizeRemarksPresetSelectionsForAllowed(
      formValues.remarksPresetSelections,
      TRIP_INFO_B737_REMARKS_PRESETS
    ),
  };
}

function tripInfoB737ApplyFormValues(values = tripInfoB737GetDefaultFormValues()) {
  const mergedValues = tripInfoB737SanitizeStoredFormValues(values);

  Object.keys(TRIP_INFO_B737_DEFAULTS).forEach((key) => {
    if (key === "crew" || key === "remarksPresetSelections") {
      return;
    }

    const field = tripInfoB737Form.elements[key];
    if (field) {
      if (field instanceof HTMLInputElement && field.type === "checkbox") {
        field.checked = Boolean(mergedValues[key]);
      } else {
        field.value = mergedValues[key];
      }
    }
  });

  tripInfoB737Form.elements.from.value = tripInfoNormalizeIataCode(
    tripInfoB737Form.elements.from.value
  );
  tripInfoB737Form.elements.to.value = tripInfoNormalizeIataCode(
    tripInfoB737Form.elements.to.value
  );
  tripInfoB737ApplyCrewValue(mergedValues.crew);
  // the pantry list depends on the aircraft (EI-JIN has its own table codes)
  tripInfoB737SyncPantryOptions(mergedValues.aircraftRegistration);
  tripInfoB737Form.elements.pantry.value = mergedValues.pantry;
  tripInfoB737Form.elements.flightType.value = mergedValues.flightType;
  tripInfoApplyRemarksPresetSelectionsToForm(
    tripInfoB737Form,
    mergedValues.remarksPresetSelections,
    TRIP_INFO_B737_REMARKS_PRESETS
  );
  tripInfoB737ApplyAircraftSelection(mergedValues.aircraftId, true);
}

function tripInfoB737RestoreState() {
  const storedState = tripInfoB737ReadStoredState();
  tripInfoB737State.crewBagManualOverride = storedState.crewBagManualOverride;
  tripInfoB737State.crewBagWeightManualOverride = storedState.crewBagWeightManualOverride;
  tripInfoB737ApplyFormValues(storedState.formValues);
  tripInfoB737SyncCrewBagFromCrew();
  tripInfoB737State.signatureDataUrl = storedState.signatureDataUrl;
  tripInfoB737UpdateTakeOffFuelField();
  tripInfoB737ClearValidation();
  tripInfoB737ResizeSignatureCanvas(false);

  if (tripInfoB737State.signatureDataUrl) {
    void tripInfoB737DrawSignatureDataUrl(tripInfoB737State.signatureDataUrl);
  }

  if (storedState.generatedData) {
    const restoredGeneratedData = tripInfoB737ReadAndNormalizeValues(false);
    tripInfoB737State.generatedData = restoredGeneratedData
      ? {
          ...restoredGeneratedData,
          signatureDataUrl: tripInfoB737State.signatureDataUrl,
        }
      : null;
  } else {
    tripInfoB737State.generatedData = null;
  }

  if (tripInfoB737State.generatedData) {
    renderTripInfoB737Preview(tripInfoB737State.generatedData);
  } else {
    tripInfoB737PreviewMount.textContent = "";
  }
}

function resetTripInfoB737Module(shouldFocus) {
  tripInfoB737State.crewBagManualOverride = false;
  tripInfoB737State.crewBagWeightManualOverride = false;
  tripInfoB737ApplyFormValues(tripInfoB737GetDefaultFormValues());
  tripInfoB737SyncCrewBagFromCrew();
  tripInfoB737State.generatedData = null;
  tripInfoB737State.signatureDataUrl = "";
  tripInfoB737PreviewMount.textContent = "";
  tripInfoB737UpdatePreviewVisibility();
  tripInfoB737ClearValidation();
  tripInfoB737ResizeSignatureCanvas(false);
  tripInfoB737UpdateTakeOffFuelField();

  try {
    localStorage.removeItem(TRIP_INFO_B737_STORAGE_KEY);
  } catch {
    // Ignore storage removal issues to preserve app stability.
  }

  if (shouldFocus) {
    tripInfoB737Form.elements.flightNumber.focus();
  }
}

function tripInfoB737ShowValidation(message) {
  tripInfoB737ValidationMessage.textContent = message;
  tripInfoB737ValidationMessage.hidden = false;
}

function tripInfoB737ClearValidation() {
  tripInfoB737ValidationMessage.textContent = "";
  tripInfoB737ValidationMessage.hidden = true;
}

function handleTripInfoB737FormInput(event) {
  const target = event.target;

  if (
    !(target instanceof HTMLInputElement)
    && !(target instanceof HTMLSelectElement)
    && !(target instanceof HTMLTextAreaElement)
  ) {
    return;
  }

  if (target.name === "flightNumber" || target.name === "captainName") {
    target.value = tripInfoUppercaseLiveValue(target.value);
  }

  if (target.name === "aircraftId" || target.name === "aircraftRegistration") {
    tripInfoB737ApplyAircraftSelection(target.value, true);
  }

  if (target.name === "from" || target.name === "to") {
    target.value = tripInfoNormalizeIataCode(target.value);
  }

  if (target.name === "crewPilots" || target.name === "crewCabin") {
    target.value = tripInfoNormalizeCrewCountInput(target.value);
    tripInfoB737SyncCrewBagFromCrew();
  }

  if (target.name === "crewBag") {
    target.value = tripInfoNormalizeCrewBagInput(target.value);
    tripInfoB737State.crewBagManualOverride = true;
    tripInfoB737SyncCrewBagWeight();
  }

  if (target.name === "crewBagWeight") {
    target.value = tripInfoNormalizeCrewBagWeightInput(target.value);
    tripInfoB737State.crewBagWeightManualOverride = true;
  }

  if (
    target.name === "aircraftId"
    || target.name === "aircraftRegistration"
    || target.name === "pantry"
    || target.name === "crewPilots"
    || target.name === "crewCabin"
  ) {
    tripInfoB737FillDowFromTable();
  }

  if (target.name === "remarksFreeText") {
    const sanitizedValue = tripInfoSanitizeRemarksTextareaValue(target.value);
    if (sanitizedValue !== target.value) {
      target.value = sanitizedValue;
    }
  }

  if (target.name === "eetHours" || target.name === "eetMinutes") {
    target.value = target.value.replace(/\D/g, "");
  }

  tripInfoB737ClearValidation();
  tripInfoB737UpdateTakeOffFuelField();
  tripInfoB737SaveState();
}

function handleTripInfoB737FormChange(event) {
  const target = event.target;

  if (
    !(target instanceof HTMLInputElement)
    && !(target instanceof HTMLSelectElement)
    && !(target instanceof HTMLTextAreaElement)
  ) {
    return;
  }

  if (target.name === "flightNumber" || target.name === "captainName") {
    target.value = tripInfoNormalizeText(target.value);
  }

  if (target.name === "aircraftId" || target.name === "aircraftRegistration") {
    tripInfoB737ApplyAircraftSelection(target.value, true);
  }

  if (target.name === "from" || target.name === "to") {
    target.value = tripInfoNormalizeIataCode(target.value);
  }

  if (target.name === "crewPilots" || target.name === "crewCabin") {
    target.value = tripInfoNormalizeCrewCountDisplayValue(target.value);
    tripInfoB737SyncCrewBagFromCrew();
  }

  if (target.name === "crewBag") {
    target.value = tripInfoNormalizeCrewBagDisplayValue(target.value);
    tripInfoB737State.crewBagManualOverride = true;
    tripInfoB737SyncCrewBagWeight();
  }

  if (target.name === "crewBagWeight") {
    target.value = tripInfoNormalizeCrewBagWeightDisplayValue(target.value);
    tripInfoB737State.crewBagWeightManualOverride = true;
  }

  if (
    target.name === "aircraftId"
    || target.name === "aircraftRegistration"
    || target.name === "pantry"
    || target.name === "crewPilots"
    || target.name === "crewCabin"
  ) {
    tripInfoB737FillDowFromTable();
  }

  if (target.name === "remarksFreeText") {
    const sanitizedValue = tripInfoSanitizeRemarksTextareaValue(target.value);
    if (sanitizedValue !== target.value) {
      target.value = sanitizedValue;
    }
  }

  tripInfoB737UpdateTakeOffFuelField();
  tripInfoB737SaveState();
}

function generateTripInfoB737Preview() {
  tripInfoB737ClearValidation();
  const normalizedData = tripInfoB737ReadAndNormalizeValues(true);

  if (!normalizedData) {
    return;
  }

  tripInfoB737State.generatedData = normalizedData;
  renderTripInfoB737Preview(normalizedData);
  tripInfoB737SaveState();
}

function tripInfoB737ReadAndNormalizeValues(showErrors = true) {
  const rawValues = tripInfoB737GetFormValues();
  const flightNumber = tripInfoNormalizeText(rawValues.flightNumber);
  const from = tripInfoNormalizeIataCode(rawValues.from);
  const to = tripInfoNormalizeIataCode(rawValues.to);
  const aircraftId = tripInfoNormalizeText(rawValues.aircraftId);
  const parsedDate = tripInfoParseDateInput(rawValues.date);
  const crewValue = tripInfoNormalizeCrewValue(rawValues.crew);
  const crew = crewValue ? tripInfoBuildCrewDisplayValue(crewValue) : "";
  const crewBagInput = tripInfoNormalizeCrewBagInput(rawValues.crewBag);
  const crewBagValue = crewBagInput === "" ? null : tripInfoParsePlainInteger(crewBagInput);
  const crewBagWeightInput = tripInfoNormalizeCrewBagWeightInput(rawValues.crewBagWeight);
  const enteredCrewBagWeightKg =
    crewBagWeightInput === "" ? null : tripInfoParsePlainInteger(crewBagWeightInput);
  const pantryCode = tripInfoNormalizePantryValueFromAllowed(
    rawValues.pantry,
    TRIP_INFO_B737_PANTRY_CODES
  );
  const includeSpareMlg = tripInfoNormalizeBooleanValue(rawValues.includeSpareMlg, true);
  // I-NEOU / I-NEOZ (NAC 036-25): spare wheel is not in DOW/DOI, so never correct them.
  const isSpareMlgAircraft = TRIP_INFO_B737_SPARE_MLG_AIRCRAFT.includes(
    tripInfoGetB737AircraftData(aircraftId, rawValues.aircraftRegistration).registration
  ) || TRIP_INFO_B737_SPARE_MLG_AIRCRAFT.includes(
    tripInfoNormalizeText(rawValues.aircraftRegistration)
  );
  // EI-JIN: spare MLG and spare NOSE wheel are both standard; correct for the one(s) removed.
  const hasSpareNose = TRIP_INFO_B737_SPARE_NOSE_AIRCRAFT.includes(
    tripInfoGetB737AircraftData(aircraftId, rawValues.aircraftRegistration).registration
  );
  const includeSpareNose = hasSpareNose
    ? tripInfoNormalizeBooleanValue(rawValues.includeSpareNose, true)
    : true;
  const spareWheelCorrection = !hasSpareNose
    ? null
    : !includeSpareMlg && !includeSpareNose
      ? TRIP_INFO_B737_SPARE_WHEEL_CORRECTIONS.both
      : !includeSpareMlg
        ? TRIP_INFO_B737_SPARE_WHEEL_CORRECTIONS.mlg
        : !includeSpareNose
          ? TRIP_INFO_B737_SPARE_WHEEL_CORRECTIONS.nose
          : null;
  const shouldApplySpareMlgCorrection = hasSpareNose
    ? spareWheelCorrection !== null
    : !includeSpareMlg && !isSpareMlgAircraft;
  const activeCorrection = shouldApplySpareMlgCorrection
    ? (spareWheelCorrection || TRIP_INFO_B737_SPARE_MLG_CORRECTION)
    : null;
  const flightType = tripInfoNormalizeFlightTypeValue(rawValues.flightType);
  const remarksFreeText = tripInfoNormalizeRemarksFreeText(rawValues.remarksFreeText);
  const remarksPresetSelections = tripInfoNormalizeRemarksPresetSelectionsForAllowed(
    rawValues.remarksPresetSelections,
    TRIP_INFO_B737_REMARKS_PRESETS
  );
  const remarksPresetLines = tripInfoGetUniqueRemarkLines(remarksPresetSelections);
  const remarksFreeTextLines = tripInfoGetUniqueRemarkLines(
    tripInfoGetRemarksFreeTextLines(remarksFreeText),
    new Set(remarksPresetLines.map((line) => tripInfoGetRemarkLineKey(line)))
  );
  const aircraftRegistration = tripInfoNormalizeText(rawValues.aircraftRegistration);
  const selectedAircraft = tripInfoGetB737AircraftData(aircraftId, aircraftRegistration);
  const aircraftType = rawValues.aircraftType;
  const expectedAircraftType = tripInfoB737GetExpectedAircraftTypeValue(rawValues);
  const captainName = tripInfoNormalizeText(rawValues.captainName);
  const dowKg = tripInfoParseIntegerField(rawValues.dow);
  const doiValue = tripInfoParseDecimalField(rawValues.doi);
  const maxZfwKg = tripInfoParseIntegerField(selectedAircraft.MZFW);
  const maxTowKg = tripInfoParseIntegerField(selectedAircraft.MTOW);
  const maxLdwKg = tripInfoParseIntegerField(selectedAircraft.MLD);
  const tripFuelKg = tripInfoParseIntegerField(rawValues.tripFuel);
  const taxiFuelKg = tripInfoParseIntegerField(rawValues.taxiFuel);
  const blockFuelKg = tripInfoParseIntegerField(rawValues.blockFuel);
  const eetHoursValue = tripInfoParsePlainInteger(rawValues.eetHours);
  const eetMinutesValue = tripInfoParsePlainInteger(rawValues.eetMinutes);
  const errors = [];

  if (!flightNumber) {
    errors.push("Enter a flight number.");
  }

  if (!/^[A-Z]{3}$/.test(from)) {
    errors.push("From must be a valid 3-letter IATA code.");
  }

  if (!/^[A-Z]{3}$/.test(to)) {
    errors.push("To must be a valid 3-letter IATA code.");
  }

  if (!parsedDate) {
    errors.push("Enter a valid date.");
  }

  if (!crewValue) {
    errors.push("Enter valid Pilots and Cabin counts.");
  }

  if (crewBagInput !== "" && crewBagValue === null) {
    errors.push("Crew Bag must be a non-negative whole number.");
  }

  if (crewBagWeightInput !== "" && enteredCrewBagWeightKg === null) {
    errors.push("Bag weight must be a non-negative whole number.");
  }

  if (!TRIP_INFO_B737_AIRCRAFT_BY_ID[aircraftId]) {
    errors.push("Select a valid aircraft.");
  }

  if (!TRIP_INFO_B737_REGISTRATIONS.includes(aircraftRegistration)) {
    errors.push("Select a valid A/C registration.");
  }

  if (aircraftType !== expectedAircraftType) {
    errors.push(`A/C Type must be ${expectedAircraftType}.`);
  }

  if (!captainName) {
    errors.push("Enter the captain name.");
  }

  if (dowKg === null) {
    errors.push("Enter a valid non-negative DOW.");
  }

  if (doiValue === null) {
    errors.push("Enter a valid non-negative DOI.");
  }

  if (maxZfwKg === null) {
    errors.push("Enter a valid non-negative Max ZFW.");
  }

  if (maxTowKg === null) {
    errors.push("Enter a valid non-negative Max or Restricted TOW.");
  }

  if (maxLdwKg === null) {
    errors.push("Enter a valid non-negative Max or Restricted LDW.");
  }

  if (tripFuelKg === null) {
    errors.push("Enter a valid non-negative Trip Fuel.");
  }

  if (taxiFuelKg === null) {
    errors.push("Enter a valid non-negative Taxi Fuel.");
  }

  if (blockFuelKg === null) {
    errors.push("Enter a valid non-negative Block Fuel.");
  }

  if (eetHoursValue === null || eetMinutesValue === null) {
    errors.push("Enter valid non-negative EET hours and minutes.");
  }

  if (eetMinutesValue !== null && eetMinutesValue > 59) {
    errors.push("EET minutes must be between 0 and 59.");
  }

  if (
    blockFuelKg !== null &&
    taxiFuelKg !== null &&
    blockFuelKg - taxiFuelKg < 0
  ) {
    errors.push("Take Off Fuel cannot be negative.");
  }

  if (errors.length > 0) {
    if (showErrors) {
      tripInfoB737ShowValidation(errors[0]);
    }
    return null;
  }

  const takeOffFuelKg = blockFuelKg - taxiFuelKg;
  const crewBagWeightKg = tripInfoGetEffectiveCrewBagWeightKg(
    crewBagValue,
    enteredCrewBagWeightKg
  );
  const hasActiveCorrection = activeCorrection !== null;
  const correctedDowKg = hasActiveCorrection ? dowKg + activeCorrection.dowKg : dowKg;
  const correctedDoiValue = hasActiveCorrection ? doiValue + activeCorrection.doiValue : doiValue;
  const correctedDowKgDisplay = tripInfoBuildPrintedKgDisplay(correctedDowKg, hasActiveCorrection);
  const correctedDoiDisplay = tripInfoBuildPrintedDoiDisplay(correctedDoiValue, hasActiveCorrection);
  const aircraftTypeOutputDisplay = aircraftType === "B737-8 MAX" ? "B738 M" : aircraftType;
  const aircraftTypeOutputLines = aircraftType === "B737-800 NG"
    ? ["B737-800", "NG"]
    : null;
  const spareMlgDowOriginalDisplay = tripInfoFormatKgValue(dowKg);
  const spareMlgDowCorrectedDisplay = tripInfoFormatKgValue(correctedDowKg);
  const spareMlgDoiOriginalDisplay = tripInfoFormatDoiValue(doiValue);
  const spareMlgDoiCorrectedDisplay = tripInfoFormatDoiValue(correctedDoiValue);
  const showSpareMlgLoadedNote = includeSpareMlg && isSpareMlgAircraft;
  const showSpareMlgNote = shouldApplySpareMlgCorrection || showSpareMlgLoadedNote;
  const spareMlgNoteLines = shouldApplySpareMlgCorrection
    ? (spareWheelCorrection ? [spareWheelCorrection.note] : [...TRIP_INFO_B737_SPARE_MLG_NOTE_LINES])
    : showSpareMlgLoadedNote
      ? [
        ...TRIP_INFO_B737_SPARE_MLG_LOADED_NOTE_LINES,
        ...(Number.isFinite(dowKg)
          ? [`DOW ${tripInfoFormatKgIntegerValue(dowKg)} + ${TRIP_INFO_B737_SPARE_MLG_LOADED_KG} = ${tripInfoFormatKgValue(dowKg + TRIP_INFO_B737_SPARE_MLG_LOADED_KG)}`]
          : []),
      ]
      : [];

  return {
    flightNumber,
    from,
    to,
    dateDisplay: parsedDate.display,
    dateIso: parsedDate.iso,
    crew,
    crewBagValue,
    crewBagDisplay: crewBagValue === null ? "" : String(crewBagValue),
    crewBagWeightKg,
    crewBagWeightDisplay: crewBagWeightKg === null ? "" : tripInfoFormatKgValue(crewBagWeightKg),
    crewBagHoldText: "HOLD 1",
    showCrewBagNote: crewBagValue !== null && crewBagValue > 0,
    showCrewBagWeightNote:
      crewBagValue !== null && crewBagValue > 0 && crewBagWeightKg !== null,
    pantryCode,
    showPantryNote: pantryCode !== "",
    includeFak: false,
    showFakNote: false,
    includeSpareMlg,
    includeSpareNose,
    showSpareMlgNote,
    showSpareMlgLoadedNote,
    spareMlgNoteLines,
    flightType,
    flightTypeNote: tripInfoBuildFlightTypeNoteText(flightType),
    showFlightTypeNote: tripInfoBuildFlightTypeNoteText(flightType) !== "",
    selectedWaterMode: "STANDARD",
    effectiveWaterMode: "STANDARD",
    baseWaterLevel: null,
    finalWaterLevel: null,
    waterMode: "STANDARD",
    waterCorrection: null,
    remarksWaterTransitionText: "",
    remarksCorrectionText: "",
    showRemarksCorrection: false,
    remarksFreeText,
    remarksPresetSelections,
    remarksPresetLines,
    remarksFreeTextLines,
    showRemarksContent:
      showSpareMlgNote
      || remarksPresetLines.length > 0
      || remarksFreeTextLines.length > 0,
    aircraftId: selectedAircraft.aircraftId,
    aircraftFamily: selectedAircraft.family,
    aircraftLimitMZFW: selectedAircraft.MZFW,
    aircraftLimitMTOW: selectedAircraft.MTOW,
    aircraftLimitMLD: selectedAircraft.MLD,
    aircraftRegistration,
    aircraftType,
    aircraftTypeOutputDisplay,
    aircraftTypeOutputLines,
    captainName,
    originalDowKg: dowKg,
    originalDoiValue: doiValue,
    dowKg,
    doiValue,
    correctedDowKg,
    correctedDoiValue,
    correctedDowKgDisplay,
    correctedDoiDisplay,
    showCorrectedDowAsterisk: hasActiveCorrection,
    showCorrectedDoiAsterisk: hasActiveCorrection,
    showSpareMlgCorrectionDetails: shouldApplySpareMlgCorrection,
    spareMlgDowOriginalDisplay,
    spareMlgDowCorrectedDisplay,
    spareMlgDoiOriginalDisplay,
    spareMlgDoiCorrectedDisplay,
    remarksDowOriginalDisplay: "",
    remarksDowCorrectionDisplay: "",
    remarksDoiOriginalDisplay: "",
    remarksDoiCorrectionDisplay: "",
    maxZfwKg,
    maxTowKg,
    maxLdwKg,
    tripFuelKg,
    takeOffFuelKg,
    taxiFuelKg,
    blockFuelKg,
    eetHours: String(eetHoursValue).padStart(2, "0"),
    eetMinutes: String(eetMinutesValue).padStart(2, "0"),
    dowDisplay: correctedDowKgDisplay,
    doiDisplay: correctedDoiDisplay,
    maxZfwDisplay: tripInfoFormatKgValue(maxZfwKg),
    maxTowDisplay: tripInfoFormatKgValue(maxTowKg),
    maxLdwDisplay: tripInfoFormatKgValue(maxLdwKg),
    tripFuelDisplay: tripInfoFormatKgValue(tripFuelKg),
    takeOffFuelDisplay: tripInfoFormatKgValue(takeOffFuelKg),
    taxiFuelDisplay: tripInfoFormatKgValue(taxiFuelKg),
    blockFuelDisplay: tripInfoFormatKgValue(blockFuelKg),
    signatureDataUrl: tripInfoB737State.signatureDataUrl,
  };
}

function tripInfoB737SanitizeStoredFormValues(values) {
  const defaultValues = tripInfoB737GetDefaultFormValues();
  const mergedValues = {
    ...defaultValues,
    ...(values && typeof values === "object" ? values : {}),
  };
  const parsedStoredDate = tripInfoParseDateInput(String(mergedValues.date || ""));
  const normalizedFrom = tripInfoNormalizeIataCode(String(mergedValues.from || ""));
  const normalizedTo = tripInfoNormalizeIataCode(String(mergedValues.to || ""));
  const normalizedCrew = tripInfoNormalizeCrewValue(mergedValues.crew);
  const normalizedCrewBag = tripInfoNormalizeCrewBagDisplayValue(
    String(mergedValues.crewBag || "")
  );
  const normalizedCrewBagWeight = tripInfoNormalizeCrewBagWeightDisplayValue(
    String(mergedValues.crewBagWeight || "")
  );
  const normalizedPantry = tripInfoNormalizePantryValueFromAllowed(
    String(mergedValues.pantry || ""),
    TRIP_INFO_B737_PANTRY_CODES
  );
  const normalizedIncludeSpareMlg = tripInfoNormalizeBooleanValue(
    mergedValues.includeSpareMlg,
    true
  );
  const normalizedIncludeSpareNose = tripInfoNormalizeBooleanValue(
    mergedValues.includeSpareNose,
    true
  );
  const normalizedFlightType =
    tripInfoNormalizeFlightTypeValue(String(mergedValues.flightType || ""))
    || (tripInfoNormalizeBooleanValue(mergedValues.scheduleFlight, false)
      ? "SCHEDULE"
      : tripInfoNormalizeBooleanValue(mergedValues.charterFlight, false)
        ? "CHARTER"
        : "");
  const normalizedRemarksFreeText = tripInfoNormalizeRemarksFreeText(mergedValues.remarksFreeText);
  const normalizedRemarksPresetSelections = tripInfoNormalizeRemarksPresetSelectionsForAllowed(
    mergedValues.remarksPresetSelections,
    TRIP_INFO_B737_REMARKS_PRESETS
  );
  const aircraft = tripInfoGetB737AircraftData(
    mergedValues.aircraftId,
    mergedValues.aircraftRegistration
  );

  return {
    ...mergedValues,
    from: normalizedFrom,
    to: normalizedTo,
    date: parsedStoredDate ? parsedStoredDate.iso : defaultValues.date,
    aircraftId: aircraft.aircraftId,
    crew: normalizedCrew || tripInfoB737GetDefaultCrewValue(),
    crewBag: normalizedCrewBag,
    crewBagWeight: normalizedCrewBagWeight,
    pantry: normalizedPantry || defaultValues.pantry,
    includeSpareMlg: normalizedIncludeSpareMlg,
    includeSpareNose: normalizedIncludeSpareNose,
    flightType: normalizedFlightType,
    remarksFreeText: normalizedRemarksFreeText,
    remarksPresetSelections: normalizedRemarksPresetSelections,
    aircraftRegistration: aircraft.registration,
    aircraftType: aircraft.variantLabel,
    maxZfw: aircraft.MZFW,
    maxTow: aircraft.MTOW,
    maxLdw: aircraft.MLD,
  };
}

function tripInfoB737UpdateTakeOffFuelField() {
  const blockFuelKg = tripInfoParseIntegerField(tripInfoB737Form.elements.blockFuel.value);
  const taxiFuelKg = tripInfoParseIntegerField(tripInfoB737Form.elements.taxiFuel.value);

  if (blockFuelKg === null || taxiFuelKg === null || blockFuelKg - taxiFuelKg < 0) {
    tripInfoB737TakeOffFuelInput.value = "";
    return;
  }

  tripInfoB737TakeOffFuelInput.value = tripInfoFormatKgValue(blockFuelKg - taxiFuelKg);
}

function tripInfoB737SyncCrewBagFromCrew() {
  const currentCrewBagValue = tripInfoNormalizeCrewBagInput(
    tripInfoB737Form.elements.crewBag.value
  );

  if (tripInfoB737State.crewBagManualOverride && currentCrewBagValue !== "") {
    tripInfoB737SyncCrewBagWeight();
    return;
  }

  const autoCrewBagValue = tripInfoGetCrewTotalFromValue(tripInfoB737GetCrewValueFromForm());
  tripInfoB737Form.elements.crewBag.value =
    autoCrewBagValue === null ? "" : String(autoCrewBagValue);
  tripInfoB737SyncCrewBagWeight();
}

function tripInfoB737SyncCrewBagWeight() {
  const currentCrewBagWeightValue = tripInfoNormalizeCrewBagWeightInput(
    tripInfoB737Form.elements.crewBagWeight.value
  );

  if (tripInfoB737State.crewBagWeightManualOverride && currentCrewBagWeightValue !== "") {
    return;
  }

  const crewBagValue = tripInfoParsePlainInteger(tripInfoB737Form.elements.crewBag.value);
  const autoCrewBagWeightKg = tripInfoGetAutoCrewBagWeightKg(crewBagValue);
  tripInfoB737Form.elements.crewBagWeight.value =
    autoCrewBagWeightKg === null ? "" : String(autoCrewBagWeightKg);
}

function renderTripInfoB737Preview(data) {
  tripInfoB737PreviewMount.innerHTML = tripInfoBuildPreviewSvg(data);
  tripInfoB737UpdatePreviewVisibility();
}

function tripInfoB737UpdatePreviewVisibility() {
  tripInfoB737PreviewSection.hidden = !tripInfoB737State.generatedData;
}

function tripInfoB737SetupSignaturePad() {
  tripInfoB737PopulateRegistrationOptions();
  tripInfoB737SignatureCanvas.addEventListener(
    "pointerdown",
    handleTripInfoB737SignaturePointerDown
  );
  tripInfoB737SignatureCanvas.addEventListener(
    "pointermove",
    handleTripInfoB737SignaturePointerMove
  );
  tripInfoB737SignatureCanvas.addEventListener(
    "pointerup",
    handleTripInfoB737SignaturePointerUp
  );
  tripInfoB737SignatureCanvas.addEventListener(
    "pointerleave",
    handleTripInfoB737SignaturePointerUp
  );
  tripInfoB737SignatureCanvas.addEventListener(
    "pointercancel",
    handleTripInfoB737SignaturePointerUp
  );
  tripInfoB737ResizeSignatureCanvas(false);
}

function scheduleTripInfoB737SignatureResize() {
  if (tripInfoB737SignatureDrawing) {
    tripInfoB737SignatureResizeDeferred = true;
    return;
  }

  if (tripInfoB737SignatureResizeFrameId !== null) {
    return;
  }

  tripInfoB737SignatureResizeFrameId = window.requestAnimationFrame(() => {
    tripInfoB737SignatureResizeFrameId = null;

    if (tripInfoB737SignatureDrawing) {
      tripInfoB737SignatureResizeDeferred = true;
      return;
    }

    try {
      tripInfoB737ResizeSignatureCanvas(true);
    } catch (error) {
      console.error("737 OPS Trip Info signature resize failed:", error);
    }
  });
}

function tripInfoGetCanvasContext(canvas, purpose) {
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(`Canvas is unavailable for ${purpose}.`);
  }

  return context;
}

function tripInfoB737ResizeSignatureCanvas(preserveContent) {
  const existingSignature = preserveContent ? tripInfoB737State.signatureDataUrl : "";
  const rect = tripInfoB737SignatureCanvas.getBoundingClientRect();
  const cssWidth = Math.max(320, Math.round(rect.width || 320));
  const cssHeight = Math.max(180, Math.round(rect.height || 180));
  const deviceScale = window.devicePixelRatio || 1;
  const canvasWidth = Math.round(cssWidth * deviceScale);
  const canvasHeight = Math.round(cssHeight * deviceScale);

  if (
    preserveContent
    && tripInfoB737SignatureCanvas.width === canvasWidth
    && tripInfoB737SignatureCanvas.height === canvasHeight
  ) {
    return;
  }

  const drawGeneration = ++tripInfoB737SignatureDrawGeneration;
  tripInfoB737SignatureCanvas.width = canvasWidth;
  tripInfoB737SignatureCanvas.height = canvasHeight;
  const ctx = tripInfoGetCanvasContext(
    tripInfoB737SignatureCanvas,
    "the Trip Info signature"
  );
  ctx.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
  tripInfoB737ResetSignatureSurface(ctx);

  if (existingSignature) {
    void tripInfoB737DrawSignatureDataUrl(existingSignature, drawGeneration);
  }
}

function tripInfoB737ResetSignatureSurface(context) {
  const ctx = context || tripInfoGetCanvasContext(
    tripInfoB737SignatureCanvas,
    "the Trip Info signature"
  );
  const deviceScale = window.devicePixelRatio || 1;
  const width = tripInfoB737SignatureCanvas.width / deviceScale;
  const height = tripInfoB737SignatureCanvas.height / deviceScale;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 2.2;
}

function handleTripInfoB737SignaturePointerDown(event) {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  event.preventDefault();

  if (tripInfoB737SignatureResizeFrameId !== null) {
    window.cancelAnimationFrame(tripInfoB737SignatureResizeFrameId);
    tripInfoB737SignatureResizeFrameId = null;
    tripInfoB737SignatureResizeDeferred = true;
  }

  tripInfoB737SignatureDrawGeneration += 1;
  tripInfoB737SignatureDrawing = true;
  tripInfoB737SignaturePointerId = event.pointerId;
  tripInfoB737SignatureCanvas.setPointerCapture(event.pointerId);

  const ctx = tripInfoGetCanvasContext(
    tripInfoB737SignatureCanvas,
    "the Trip Info signature"
  );
  const point = tripInfoB737GetSignaturePoint(event);
  ctx.beginPath();
  ctx.moveTo(point.x, point.y);
  ctx.lineTo(point.x + 0.01, point.y + 0.01);
  ctx.stroke();
}

function handleTripInfoB737SignaturePointerMove(event) {
  if (!tripInfoB737SignatureDrawing || event.pointerId !== tripInfoB737SignaturePointerId) {
    return;
  }

  event.preventDefault();
  const ctx = tripInfoGetCanvasContext(
    tripInfoB737SignatureCanvas,
    "the Trip Info signature"
  );
  const point = tripInfoB737GetSignaturePoint(event);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
}

function handleTripInfoB737SignaturePointerUp(event) {
  if (!tripInfoB737SignatureDrawing || event.pointerId !== tripInfoB737SignaturePointerId) {
    return;
  }

  event.preventDefault();
  tripInfoB737SignatureDrawing = false;

  if (tripInfoB737SignatureCanvas.hasPointerCapture(event.pointerId)) {
    tripInfoB737SignatureCanvas.releasePointerCapture(event.pointerId);
  }

  tripInfoB737SignaturePointerId = null;
  tripInfoB737CommitSignature();

  if (tripInfoB737SignatureResizeDeferred) {
    tripInfoB737SignatureResizeDeferred = false;
    scheduleTripInfoB737SignatureResize();
  }
}

function tripInfoB737GetSignaturePoint(event) {
  const rect = tripInfoB737SignatureCanvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

function tripInfoB737CommitSignature() {
  tripInfoB737State.signatureDataUrl = tripInfoB737SignatureCanvas.toDataURL("image/png");

  if (tripInfoB737State.generatedData) {
    tripInfoB737State.generatedData = {
      ...tripInfoB737State.generatedData,
      signatureDataUrl: tripInfoB737State.signatureDataUrl,
    };
    renderTripInfoB737Preview(tripInfoB737State.generatedData);
  }

  tripInfoB737SaveState();
}

function clearTripInfoB737Signature() {
  tripInfoB737SignatureDrawGeneration += 1;
  tripInfoB737State.signatureDataUrl = "";
  tripInfoB737ResetSignatureSurface();

  if (tripInfoB737State.generatedData) {
    tripInfoB737State.generatedData = {
      ...tripInfoB737State.generatedData,
      signatureDataUrl: "",
    };
    renderTripInfoB737Preview(tripInfoB737State.generatedData);
  }

  tripInfoB737SaveState();
}

function tripInfoB737DrawSignatureDataUrl(
  dataUrl,
  drawGeneration = ++tripInfoB737SignatureDrawGeneration
) {
  return new Promise((resolve) => {
    if (!dataUrl) {
      resolve();
      return;
    }

    const image = new Image();
    image.onload = () => {
      if (
        drawGeneration !== tripInfoB737SignatureDrawGeneration
        || dataUrl !== tripInfoB737State.signatureDataUrl
      ) {
        resolve();
        return;
      }

      try {
        const ctx = tripInfoGetCanvasContext(
          tripInfoB737SignatureCanvas,
          "the Trip Info signature"
        );
        const deviceScale = window.devicePixelRatio || 1;
        const width = tripInfoB737SignatureCanvas.width / deviceScale;
        const height = tripInfoB737SignatureCanvas.height / deviceScale;
        tripInfoB737ResetSignatureSurface(ctx);
        ctx.drawImage(image, 0, 0, width, height);
      } catch (error) {
        console.error("737 OPS Trip Info signature restore failed:", error);
      }

      resolve();
    };
    image.onerror = () => {
      resolve();
    };
    image.src = dataUrl;
  });
}

async function tripInfoB737DownloadPng() {
  await tripInfoB737RunExport(async () => {
    const pngBlob = await tripInfoB737CreatePngBlob();
    tripInfoTriggerDownload(
      pngBlob,
      `${tripInfoBuildFilenameBase(tripInfoB737State.generatedData)}.png`
    );
  });
}

async function tripInfoB737DownloadPdf() {
  await tripInfoB737RunExport(async () => {
    const pdfBlob = await tripInfoB737CreatePdfBlob();
    tripInfoTriggerDownload(
      pdfBlob,
      `${tripInfoBuildFilenameBase(tripInfoB737State.generatedData)}.pdf`
    );
  });
}

async function tripInfoB737Share() {
  await tripInfoB737RunExport(async () => {
    const baseFilename = tripInfoBuildFilenameBase(tripInfoB737State.generatedData);
    const shareTitle = `Trip Info ${tripInfoB737State.generatedData.flightNumber}`;
    let pdfBlob = null;

    if (typeof File === "function" && navigator.share && navigator.canShare) {
      pdfBlob = await tripInfoB737CreatePdfBlob();
      const pdfFile = new File([pdfBlob], `${baseFilename}.pdf`, {
        type: "application/pdf",
      });

      if (navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          title: shareTitle,
          files: [pdfFile],
        });
        return;
      }

      const pngBlob = await tripInfoB737CreatePngBlob();
      const pngFile = new File([pngBlob], `${baseFilename}.png`, { type: "image/png" });

      if (navigator.canShare({ files: [pngFile] })) {
        await navigator.share({
          title: shareTitle,
          files: [pngFile],
        });
        return;
      }
    }

    try {
      tripInfoTriggerDownload(
        pdfBlob || await tripInfoB737CreatePdfBlob(),
        `${baseFilename}.pdf`
      );
    } catch {
      const pngBlob = await tripInfoB737CreatePngBlob();
      tripInfoTriggerDownload(pngBlob, `${baseFilename}.png`);
    }
  });
}

async function tripInfoB737RunExport(task) {
  if (!tripInfoB737State.generatedData) {
    return;
  }

  tripInfoB737SetExportButtonsDisabled(true);
  tripInfoB737ClearValidation();

  try {
    await task();
  } catch (error) {
    if (error?.name !== "AbortError") {
      tripInfoB737ShowValidation("Unable to complete the Trip Info export.");
    }
  } finally {
    tripInfoB737SetExportButtonsDisabled(false);
  }
}

function tripInfoB737SetExportButtonsDisabled(disabled) {
  tripInfoB737DownloadPdfButton.disabled = disabled;
  tripInfoB737DownloadPngButton.disabled = disabled;
  tripInfoB737ShareButton.disabled = disabled;
}

async function tripInfoB737CreatePngBlob() {
  const canvas = await tripInfoB737RenderExportCanvas();
  return tripInfoCanvasToBlob(canvas, "image/png");
}

async function tripInfoB737CreatePdfBlob() {
  const canvas = await tripInfoB737RenderExportCanvas();
  return tripInfoCanvasToPdfBlob(canvas);
}

async function tripInfoB737RenderExportCanvas() {
  await tripInfoLoadLogoData();

  const svgMarkup = tripInfoBuildPreviewSvg({
    ...tripInfoB737State.generatedData,
    signatureDataUrl: tripInfoB737State.signatureDataUrl,
  });
  const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const ctx = tripInfoGetCanvasContext(
      tripInfoB737ExportCanvas,
      "the Trip Info export"
    );
    const image = await tripInfoLoadImage(svgUrl);
    tripInfoB737ExportCanvas.width = TRIP_INFO_EXPORT_WIDTH;
    tripInfoB737ExportCanvas.height = TRIP_INFO_EXPORT_HEIGHT;
    ctx.clearRect(0, 0, TRIP_INFO_EXPORT_WIDTH, TRIP_INFO_EXPORT_HEIGHT);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, TRIP_INFO_EXPORT_WIDTH, TRIP_INFO_EXPORT_HEIGHT);
    ctx.drawImage(image, 0, 0, TRIP_INFO_EXPORT_WIDTH, TRIP_INFO_EXPORT_HEIGHT);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }

  return tripInfoB737ExportCanvas;
}

function parseBrakeNumberField(value) {
  const normalizedValue = normalizeNumericInput(String(value || ""));
  if (normalizedValue === null) {
    return null;
  }

  const parsed = Number(normalizedValue);
  return Number.isFinite(parsed) ? parsed : null;
}

function convertBrakeDistanceToStatuteMiles(distance, unit) {
  if (unit === "meters") {
    return distance / STATUTE_MILE_METERS;
  }

  if (unit === "km") {
    return distance / KM_PER_STATUTE_MILE;
  }

  if (unit === "feet") {
    return distance / FEET_PER_STATUTE_MILE;
  }

  return distance * NM_TO_STATUTE_MILE;
}

function getBrakeTaxiEnergyRate(aircraftGroup, oat) {
  if (aircraftGroup !== "MAX") {
    return BRAKE_TAXI_ENERGY_RULES.NG.standard;
  }

  return oat < -25 || oat > 30
    ? BRAKE_TAXI_ENERGY_RULES.MAX.extremeOat
    : BRAKE_TAXI_ENERGY_RULES.MAX.standard;
}

function formatBrakeCoolingTime(minutes) {
  return `${formatBrakeTimeValue(Math.max(minutes, 0))} min`;
}

function formatBrakeInflightCoolingTime(minutes) {
  if (typeof minutes !== "number" || minutes <= 0) {
    return "No special procedure required";
  }

  return `${formatBrakeTimeValue(minutes)} min`;
}

function formatBrakeTimeValue(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 1,
    maximumFractionDigits: 1,
  });
}

function formatBrakeTaxiMinutes(value) {
  return formatBrakeTimeValue(value);
}

function formatBrakeTaxiMiles(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function formatBrakeTaxiKilometers(statuteMiles) {
  return Number(statuteMiles * KM_PER_STATUTE_MILE).toLocaleString("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function formatBrakeTaxiDistanceInput(value, unit) {
  if (unit === "meters") {
    return `${value} m`;
  }

  if (unit === "km") {
    return `${value} km`;
  }

  if (unit === "feet") {
    return `${value} ft`;
  }

  return `${value} NM`;
}

function tripInfoUppercaseLiveValue(value) {
  return typeof value === "string" ? value.toUpperCase() : "";
}

function tripInfoNormalizeText(value) {
  return typeof value === "string" ? value.trim().toUpperCase() : "";
}

function tripInfoNormalizeIataCode(value) {
  return tripInfoNormalizeText(value)
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .slice(0, 3);
}

function tripInfoNormalizeCrewCountInput(value) {
  return typeof value === "string" ? value.replace(/\D/g, "") : "";
}

function tripInfoNormalizeCrewCountDisplayValue(value) {
  const normalizedValue = tripInfoNormalizeCrewCountInput(String(value || ""));
  return normalizedValue ? String(Number(normalizedValue)) : "";
}

function tripInfoNormalizeCrewValue(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const pilots = tripInfoParsePlainInteger(String(value.pilots ?? ""));
    const cabin = tripInfoParsePlainInteger(String(value.cabin ?? ""));

    if (pilots !== null && cabin !== null) {
      return { pilots, cabin };
    }

    return null;
  }

  const compactValue = tripInfoNormalizeText(String(value || "")).replace(/\s+/g, "");
  const crewMatch = compactValue.match(/^(\d+)\+(\d+)$/);

  if (!crewMatch) {
    return null;
  }

  return {
    pilots: Number(crewMatch[1]),
    cabin: Number(crewMatch[2]),
  };
}

function tripInfoBuildCrewDisplayValue(value) {
  const normalizedCrew = tripInfoNormalizeCrewValue(value);
  return normalizedCrew ? `${normalizedCrew.pilots}+${normalizedCrew.cabin}` : "";
}

function tripInfoGetCrewTotalFromValue(crewValue) {
  const normalizedCrew = tripInfoNormalizeCrewValue(crewValue);
  return normalizedCrew ? normalizedCrew.pilots + normalizedCrew.cabin : null;
}

function getCrewTotal(crewValue = tripInfoGetCrewValueFromForm()) {
  return tripInfoGetCrewTotalFromValue(crewValue);
}

function tripInfoNormalizeCrewBagInput(value) {
  return typeof value === "string" ? value.replace(/\D/g, "") : "";
}

function tripInfoNormalizeCrewBagDisplayValue(value) {
  const normalizedValue = tripInfoNormalizeCrewBagInput(value);

  if (!normalizedValue) {
    return "";
  }

  return String(Number(normalizedValue));
}

function tripInfoNormalizeCrewBagWeightInput(value) {
  return tripInfoNormalizeCrewBagInput(value);
}

function tripInfoNormalizeCrewBagWeightDisplayValue(value) {
  const normalizedValue = tripInfoNormalizeCrewBagWeightInput(value);

  if (!normalizedValue) {
    return "";
  }

  return String(Number(normalizedValue));
}

function tripInfoNormalizeRemarksPresetSelectionsForAllowed(value, allowedSelections) {
  const rawSelections = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? [value]
      : [];
  const seenSelections = new Set();

  return rawSelections
    .map((item) => String(item || "").trim())
    .filter((item) => allowedSelections.includes(item))
    .filter((item) => {
      if (seenSelections.has(item)) {
        return false;
      }

      seenSelections.add(item);
      return true;
    });
}

function tripInfoApplyRemarksPresetSelectionsToForm(formElement, value, allowedSelections) {
  const selectedPresets = new Set(
    tripInfoNormalizeRemarksPresetSelectionsForAllowed(value, allowedSelections)
  );
  formElement
    .querySelectorAll('input[name="remarksPresetSelections"]')
    .forEach((input) => {
      if (input instanceof HTMLInputElement) {
        input.checked = selectedPresets.has(input.value);
      }
    });
}

function tripInfoGetSelectedRemarksPresetSelectionsFromForm(formElement, allowedSelections) {
  return tripInfoNormalizeRemarksPresetSelectionsForAllowed(
    Array.from(
      formElement.querySelectorAll('input[name="remarksPresetSelections"]:checked')
    ).map((input) => (input instanceof HTMLInputElement ? input.value : ""))
    ,
    allowedSelections
  );
}

function tripInfoNormalizeRemarksFreeText(value) {
  return tripInfoSanitizeRemarksTextareaValue(value)
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n");
}

function tripInfoSanitizeRemarksTextareaValue(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .slice(0, 2)
    .join("\n");
}

function tripInfoEstimateRemarksWrappedLineCount(data, maxCharsPerLine) {
  let wrappedLineCount = 0;

  if (data.showRemarksCorrection) {
    wrappedLineCount += 3;
  }

  if (data.showSpareMlgNote) {
    if (data.showSpareMlgCorrectionDetails) {
      wrappedLineCount += data.spareMlgNoteLines.filter((line) => tripInfoGetRemarkLineKey(line)).length + 2;
    } else {
      wrappedLineCount += tripInfoWrapRemarksLines(
        data.spareMlgNoteLines,
        maxCharsPerLine
      ).length;
    }
  }

  wrappedLineCount += tripInfoWrapRemarksLines(
    data.remarksPresetLines,
    maxCharsPerLine
  ).length;
  wrappedLineCount += tripInfoWrapRemarksLines(
    data.remarksFreeTextLines,
    maxCharsPerLine
  ).length;

  return wrappedLineCount;
}

function tripInfoGetRemarksRenderScale(wrappedLineCount) {
  if (wrappedLineCount <= 3) {
    return {
      fontScale: 1,
      lineStep: 2.24,
      groupGap: 0.74,
    };
  }

  if (wrappedLineCount <= 5) {
    return {
      fontScale: 0.92,
      lineStep: 2.08,
      groupGap: 0.64,
    };
  }

  return {
    fontScale: 0.84,
    lineStep: 1.92,
    groupGap: 0.52,
  };
}

function tripInfoGetRemarksFreeTextLines(value) {
  return tripInfoNormalizeRemarksFreeText(value)
    .split("\n")
    .filter((line) => line.trim() !== "");
}

function tripInfoGetRemarkLineKey(value) {
  return tripInfoNormalizeText(String(value || "")).replace(/\s+/g, " ");
}

function tripInfoGetUniqueRemarkLines(lines, seenLineKeys = new Set()) {
  return lines.filter((line) => {
    const remarkLineKey = tripInfoGetRemarkLineKey(line);

    if (!remarkLineKey || seenLineKeys.has(remarkLineKey)) {
      return false;
    }

    seenLineKeys.add(remarkLineKey);
    return true;
  });
}

function tripInfoWrapRemarksLines(lines, maxCharsPerLine, maxLines = Number.POSITIVE_INFINITY) {
  if (maxLines <= 0) {
    return [];
  }

  const wrappedLines = [];

  lines.forEach((line) => {
    const normalizedLine = String(line || "").replace(/\s+/g, " ").trim();

    if (!normalizedLine) {
      return;
    }

    const words = normalizedLine.split(" ");
    let currentLine = "";

    words.forEach((word) => {
      const nextLine = currentLine ? `${currentLine} ${word}` : word;
      if (nextLine.length <= maxCharsPerLine) {
        currentLine = nextLine;
        return;
      }

      if (currentLine) {
        wrappedLines.push(currentLine);
      }
      currentLine = word;
    });

    if (currentLine) {
      wrappedLines.push(currentLine);
    }
  });

  if (wrappedLines.length <= maxLines) {
    return wrappedLines;
  }

  const truncatedLines = wrappedLines.slice(0, maxLines);
  const lastVisibleLine = truncatedLines[maxLines - 1] || "";
  truncatedLines[maxLines - 1] = lastVisibleLine.length >= maxCharsPerLine
    ? `${lastVisibleLine.slice(0, maxCharsPerLine - 1).trimEnd()}…`
    : `${lastVisibleLine}…`;
  return truncatedLines;
}

function tripInfoNormalizePantryValueFromAllowed(value, allowedCodes) {
  const normalizedValue = tripInfoNormalizeText(String(value || ""));
  return allowedCodes.includes(normalizedValue) ? normalizedValue : "";
}

function tripInfoNormalizeBooleanValue(value, fallback = false) {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    const normalizedValue = value.trim().toLowerCase();

    if (normalizedValue === "true") {
      return true;
    }

    if (normalizedValue === "false") {
      return false;
    }
  }

  return fallback;
}

function tripInfoNormalizeFlightTypeValue(value) {
  const normalizedValue = tripInfoNormalizeText(String(value || ""));

  if (normalizedValue === "SCHEDULE" || normalizedValue === "SCHED") {
    return "SCHED";
  }

  if (normalizedValue === "CHARTER") {
    return "CHARTER";
  }

  return "";
}

function tripInfoBuildFlightTypeNoteText(flightType) {
  if (flightType === "SCHED") {
    return "SCHEDULE FLT";
  }

  if (flightType === "CHARTER") {
    return "CHARTER FLT";
  }

  return "";
}

function tripInfoBuildFlightTypeNoteLines(flightType) {
  if (flightType === "SCHED") {
    return ["SCHEDULE", "FLT"];
  }

  if (flightType === "CHARTER") {
    return ["CHARTER", "FLT"];
  }

  return [];
}

function tripInfoBuildPrintedKgDisplay(value, withAsterisk = false) {
  return `${tripInfoFormatKgValue(value)}${withAsterisk ? "*" : ""}`;
}

function tripInfoBuildPrintedDoiDisplay(value, withAsterisk = false) {
  return `${tripInfoFormatDoiValue(value)}${withAsterisk ? "*" : ""}`;
}

function tripInfoGetAutoCrewBagWeightKg(crewBagValue) {
  return crewBagValue === null ? null : crewBagValue * 20;
}

function tripInfoGetEffectiveCrewBagWeightKg(crewBagValue, enteredCrewBagWeightKg) {
  return enteredCrewBagWeightKg !== null
    ? enteredCrewBagWeightKg
    : tripInfoGetAutoCrewBagWeightKg(crewBagValue);
}

function tripInfoCalculateCrewBagFromCrew(value) {
  return getCrewTotal(value);
}

function tripInfoParseDateInput(value) {
  const trimmedValue = tripInfoNormalizeText(value);

  if (!trimmedValue) {
    return null;
  }

  let year;
  let month;
  let day;

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedValue)) {
    const [isoYear, isoMonth, isoDay] = trimmedValue.split("-").map(Number);
    year = isoYear;
    month = isoMonth;
    day = isoDay;
  } else {
    const match = trimmedValue.match(
      /^(\d{1,2})[\/.\-\s]([A-Za-z]{3,}|\d{1,2})[\/.\-\s](\d{2}|\d{4})$/
    );

    if (!match) {
      return null;
    }

    day = Number(match[1]);
    month = tripInfoParseMonthToken(match[2]);
    year = tripInfoParseYearToken(match[3]);
  }

  if (!year || !month || !day) {
    return null;
  }

  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return {
    iso: `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    display: `${String(day).padStart(2, "0")}/${TRIP_INFO_MONTHS[month - 1]}/${String(
      year
    ).slice(-2)}`,
  };
}

function tripInfoParseMonthToken(token) {
  if (/^\d{1,2}$/.test(token)) {
    const numericMonth = Number(token);
    return numericMonth >= 1 && numericMonth <= 12 ? numericMonth : null;
  }

  const normalizedToken = token.slice(0, 3).toLowerCase();
  const monthIndex = TRIP_INFO_MONTHS.findIndex(
    (month) => month.toLowerCase() === normalizedToken
  );

  return monthIndex >= 0 ? monthIndex + 1 : null;
}

function tripInfoParseYearToken(token) {
  if (!/^\d{2}(\d{2})?$/.test(token)) {
    return null;
  }

  if (token.length === 4) {
    return Number(token);
  }

  return 2000 + Number(token);
}

function tripInfoParseIntegerField(value) {
  const compactValue = tripInfoNormalizeText(value).replace(/\s+/g, "");

  if (!compactValue) {
    return null;
  }

  if (/^\d+$/.test(compactValue)) {
    return Number(compactValue);
  }

  if (/^\d{1,3}([.,]\d{3})+$/.test(compactValue)) {
    return Number(compactValue.replace(/[.,]/g, ""));
  }

  return null;
}

function tripInfoParseDecimalField(value) {
  const compactValue = tripInfoNormalizeText(value).replace(/\s+/g, "");

  if (!compactValue) {
    return null;
  }

  if (/^\d+$/.test(compactValue)) {
    return Number(compactValue);
  }

  if (/^\d+[.,]\d+$/.test(compactValue)) {
    return Number(compactValue.replace(",", "."));
  }

  return null;
}

function tripInfoParsePlainInteger(value) {
  const trimmedValue = tripInfoNormalizeText(value);

  if (!/^\d+$/.test(trimmedValue)) {
    return null;
  }

  return Number(trimmedValue);
}

function tripInfoFormatKgValue(value) {
  return `${Math.round(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} KG`;
}

function tripInfoFormatKgIntegerValue(value) {
  return Math.round(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function tripInfoFormatSignedKgValue(value) {
  return `${value >= 0 ? "+" : "-"}${Math.round(Math.abs(value)).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} KG`;
}

function tripInfoFormatSignedDecimalValue(value, decimals) {
  return `${value >= 0 ? "+" : "-"}${Math.abs(Number(value)).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

function tripInfoFormatDoiValue(value) {
  return Number(value).toLocaleString("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function tripInfoFormatDoiCorrectionValue(value) {
  return Number(value).toLocaleString("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function tripInfoEscapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function tripInfoEscapeAttribute(value) {
  return tripInfoEscapeXml(value).replace(/"/g, "&quot;");
}

function tripInfoFitPreviewText(value, maxLength) {
  const text = String(value);
  return text.length > maxLength ? `${text.slice(0, Math.max(0, maxLength - 3))}...` : text;
}

function percentage(value, base) {
  if (base === 0) {
    return 0;
  }
  return (value / base) * 100;
}

function formatNumber(value, decimals) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatFuelInteger(value) {
  return formatNumber(Math.round(value), 0);
}

function formatFuelKg(value) {
  return `${formatFuelInteger(value)} kg`;
}

function formatFuelLiters(value) {
  return `${formatFuelInteger(value)} L`;
}

function formatFuelSignedKg(value) {
  return `${value >= 0 ? "+" : "-"}${formatFuelInteger(Math.abs(value))} kg`;
}

function formatFuelSignedPercent(value) {
  return `${value >= 0 ? "+" : "-"}${formatFuelInteger(Math.abs(value))}%`;
}

function formatFuelDensityConverted(value) {
  return `${formatNumber(value, 4)} kg/L`;
}

function formatFuelDensityRange(minimum, maximum) {
  return `${formatNumber(minimum, 4)} – ${formatNumber(maximum, 4)} kg/L`;
}

function formatFuelDensityLbPerGallon(value) {
  return `${formatNumber((value * US_GALLON_TO_LITERS) / LBS_TO_KG, 4)} lb/US gal`;
}

function formatKg(value) {
  return `${formatNumber(value, 1)} kg`;
}

function formatLiters(value) {
  return `${formatNumber(value, 1)} L`;
}

function formatPsi(value) {
  return `${formatNumber(value, 0)} psi`;
}

function formatWholeKg(value) {
  return `${formatNumber(Math.round(value), 0)} kg`;
}

function formatTonnes(value) {
  return `${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  })} t`;
}

function formatMaxAllowableWeight(maxAllowableWeight, unit) {
  if (maxAllowableWeight.kind === "belowRange") {
    return "Below empty-weight ACN range";
  }

  if (unit === "T") {
    return formatTonnes(maxAllowableWeight.weightKg / 1000);
  }

  return formatWholeKg(maxAllowableWeight.weightKg);
}

function formatAcnWeight(value, unit) {
  if (unit === "T") {
    return formatTonnes(value);
  }

  return formatWholeKg(value);
}

function formatItalianKgInteger(value) {
  return Math.round(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).replace(/,/g, ".");
}

function parseAcnWeightInput(rawValue, weightUnit) {
  if (typeof rawValue !== "string") {
    return null;
  }

  const trimmedValue = rawValue.trim();

  if (trimmedValue === "") {
    return null;
  }

  if (/^\d{3}$/.test(trimmedValue)) {
    const shortcutValue = Number(trimmedValue);

    if (!Number.isFinite(shortcutValue) || shortcutValue <= 0) {
      return null;
    }

    return {
      enteredWeight: shortcutValue,
      actualWeightKg: shortcutValue * 1000,
      displayWeightUnit: "T",
      displayWeightValue: shortcutValue,
    };
  }

  const enteredWeight = parsePositiveNumber(trimmedValue);

  if (enteredWeight === null) {
    return null;
  }

  return {
    enteredWeight,
    actualWeightKg: weightUnit === "T" ? enteredWeight * 1000 : enteredWeight,
    displayWeightUnit: weightUnit,
    displayWeightValue: enteredWeight,
  };
}

function formatSignedKg(value) {
  return `${value >= 0 ? "+" : "-"}${formatNumber(Math.abs(value), 1)} kg`;
}

function formatSignedLiters(value) {
  return `${value >= 0 ? "+" : "-"}${formatNumber(Math.abs(value), 1)} L`;
}

function formatSignedPercent(value) {
  return `${value >= 0 ? "+" : "-"}${formatNumber(Math.abs(value), 2)}%`;
}
