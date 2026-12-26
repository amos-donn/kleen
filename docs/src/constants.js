// Shared constants for confidence wording, range multipliers and registry placeholders.
// The engine, app, export, ledger and public pages all read these values.
export const CONFIDENCE_LABEL = 'Estimated';
export const CONFIDENCE_RAISED_NOTE = 'Confidence rises with a measured provider figure instead of a factor-based estimate.';
export const REFERENCE_PENDING = 'Reference pending';

export const RANGE_MULTIPLIERS = Object.freeze({
  modelEnergy: Object.freeze({ low: 0.5, high: 2 }),
  pue: Object.freeze({ low: 0.97, high: 1.05 }),
  wue: Object.freeze({ low: 0.6, high: 1.7 }),
  gridCarbonIntensity: Object.freeze({ low: 0.85, high: 1.2 }),
  gridWaterIntensity: Object.freeze({ low: 0.5, high: 1.8 }),
});
