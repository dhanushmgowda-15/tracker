/**
 * @file Renders the list of expenses or an empty state.
 * @module components/ExpenseList
 */
import { formatCurrency } from "../utils/format";

/**
 * Shows each expense, or a prompt to add one when the list is empty.
 * @param {Object} props
 * @param {import("../models/expense").Expense[]} props.expenses Expenses to display.
 * @returns {JSX.Element}
 */
function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p className="empty">No expenses yet. Add your first one to start tracking.</p>;
  }

  return (
    <ul className="expense-list">
      {expenses.map((e) => (
        <li key={e.id}>
          <span>{e.date}</span>
          <span>{e.category}</span>
          <span>{e.note}</span>
          <strong>{formatCurrency(e.amount)}</strong>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
