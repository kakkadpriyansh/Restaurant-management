/**
 * The Allergen information page and the links to it. Set to true to bring it back.
 * Saved declarations are kept, and if a branch already enabled them, guests still
 * see the warnings. Staff allergy notes on an order are separate and unaffected.
 */
export const ALLERGEN_PAGE_ENABLED: boolean = false;

/**
 * The Marketing page (coupons, happy hour, campaigns) and the coupon box at checkout.
 * Set to true to bring them back. Manual discounts at checkout are separate. The
 * server still applies any happy-hour offer that was already active.
 */
export const MARKETING_ENABLED: boolean = false;
