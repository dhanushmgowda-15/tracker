/**
 * @file Display formatting helpers.
 * @module utils/format
 */

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

/**
 * Formats a number as Indian rupees.
 * @param {number} amount
 * @returns {string} e.g. "₹500.00"
 */
export const formatCurrency = (amount) => inr.format(amount);
