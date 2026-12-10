/**
 * Automation estimator (D-012): how much time and money a repetitive task costs today and how much
 * automation gives back. Pure and tested; runs in the browser, nothing is sent anywhere.
 */
export type EstimateInput = {
  /** People who do the task. */
  people: number;
  /** Minutes each time the task is done. */
  minutes: number;
  /** Times per week, per person. */
  timesPerWeek: number;
  /** Cost of one hour of work, in reais. */
  hourlyCost: number;
  /** Share that can be automated, 0 to 100. */
  share: number;
};

export type EstimateResult = { hoursPerMonth: number; costPerMonth: number; hoursPerYear: number };

export const WEEKS_PER_MONTH = 52 / 12;

export const ESTIMATE_DEFAULTS: EstimateInput = { people: 3, minutes: 15, timesPerWeek: 20, hourlyCost: 60, share: 60 };

export const ESTIMATE_LIMITS: Record<keyof EstimateInput, { min: number; max: number; step: number }> = {
  people: { min: 1, max: 500, step: 1 },
  minutes: { min: 1, max: 480, step: 1 },
  timesPerWeek: { min: 1, max: 500, step: 1 },
  hourlyCost: { min: 0, max: 5000, step: 5 },
  share: { min: 10, max: 100, step: 5 },
};

/** Keeps a value inside its limits; anything that is not a number becomes the minimum. */
export function clampInput(key: keyof EstimateInput, value: number): number {
  const { min, max } = ESTIMATE_LIMITS[key];
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function estimate(input: EstimateInput): EstimateResult {
  const v = (k: keyof EstimateInput) => clampInput(k, input[k]);
  const minutesPerMonth = v("people") * v("minutes") * v("timesPerWeek") * WEEKS_PER_MONTH;
  const hoursPerMonth = (minutesPerMonth / 60) * (v("share") / 100);
  return { hoursPerMonth, costPerMonth: hoursPerMonth * v("hourlyCost"), hoursPerYear: hoursPerMonth * 12 };
}
