/**
 * @file Root component for the Expense Tracker.
 * Owns the expense state and passes it down to child components.
 * @module App
 */
import { useState } from "react";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

/**
 * Application shell: header, add button, and expense list.
 * @returns {JSX.Element}
 */
function App() {
  /** @type {[import("./models/expense").Expense[], Function]} */
  const [expenses, setExpenses] = useState([]);

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <p>Manage your daily expenses easily.</p>
      {/* TODO: open the add-expense form (next step) */}
      <button type="button">Add expense</button>

      <h2>Your expenses</h2>
      <ExpenseList expenses={expenses} />
    </div>
  );
}

// FIX: was missing; main.jsx imports App as the default export.
export default App;
