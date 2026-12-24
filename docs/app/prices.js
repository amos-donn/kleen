// Plan prices. One source for the app and for the landing pages.
// Free stays $0. Enterprise and Government are custom.
export const PLAN_PRICES = {
  free: 0,
  personal: 5,
  business: 100,
};

export const PLAN_PRICE_TEXT = {
  free: `$${PLAN_PRICES.free} per month`,
  trial: 'Free for 14 days',
  personal: `$${PLAN_PRICES.personal} per month`,
  business: `$${PLAN_PRICES.business} per month`,
  enterprise: 'Custom',
  government: 'Custom',
};
