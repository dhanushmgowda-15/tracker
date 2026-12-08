/**
 * @file Expense data model: type definition, factory, and validation.
 * @module models/expense
 */

/** Allowed expense categories. Keep in sync with any category dropdown. */
export const CATEGORIES = Object.freeze(["Food", "Transport", "Bills", "Shopping", "Other"]);

/**
 * A single expense record.
 * @typedef {Object} Expense
 * @property {number} id        Unique identifier (timestamp-based).
 * @property {number} amount    Positive amount in rupees.
 * @property {string} category  One of {@link CATEGORIES}.
 * @property {string} date      ISO date string, format YYYY-MM-DD.
 * @property {string} [note]    Optional short description.
 */

/**
 * Creates a new expense with a generated id and normalized fields.
 * @param {Omit<Expense, "id">} fields Expense fields without an id.
 * @returns {Expense} A new expense object.
 * @example
 * createExpense({ amount: 500, category: "Food", date: "2026-11-11", note: "Lunch" });
 */
export function createExpense({ amount, category, date, note = "" }) {
  return {
    id: Date.now(),
    amount: Number(amount), // form inputs return strings; store a number
    category,
    date,
    note: note.trim(),
  };
}

/**
 * Validates expense fields before saving.
 * @param {Partial<Expense>} expense Fields to check.
 * @returns {string[]} List of error messages; empty if valid.
 */
export function validateExpense({ amount, category, date }) {
  const errors = [];
  if (!(Number(amount) > 0)) errors.push("Amount must be greater than 0.");
  if (!CATEGORIES.includes(category)) errors.push("Choose a valid category.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) errors.push("Date must be YYYY-MM-DD.");
  return errors;
}
