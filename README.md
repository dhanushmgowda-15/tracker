# Expense Tracker

A React app for recording and reviewing daily expenses.

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
├── App.jsx                  Root component; owns expense state
├── App.css
├── components/
│   └── ExpenseList.jsx      List of expenses + empty state
├── models/
│   └── expense.js           Expense typedef, createExpense(), validateExpense()
└── utils/
    └── format.js            formatCurrency()
```

## Data model

| Field    | Type   | Required | Notes                         |
|----------|--------|----------|-------------------------------|
| id       | number | yes      | Generated with `Date.now()`   |
| amount   | number | yes      | Must be > 0                   |
| category | string | yes      | One of `CATEGORIES`           |
| date     | string | yes      | `YYYY-MM-DD`                  |
| note     | string | no       | Trimmed on create             |

Example:

```js
{ id: 1, amount: 500, category: "Food", date: "2026-11-11", note: "Lunch" }
```

## Documentation conventions

- Every module starts with a JSDoc `@file` block.
- Every exported function/component has `@param` and `@returns`.
- Shared shapes are declared once as `@typedef` and referenced with `import(...)`.
- Comments explain *why*, not *what*.

## Debugging log

| # | Symptom | Root cause | Fix | Verified by |
|---|---------|-----------|-----|-------------|
| 1 | Build error: no default export named `App` | `export default App` missing | Added export | App renders in browser |
| 2 | ESLint `no-unused-vars` | `useState`, `useEffect` imported but unused | Removed `useEffect`; `useState` now holds expenses | Lint passes |
| 3 | Empty-state text always visible | Message hardcoded in JSX | Moved to `ExpenseList`, shown only when `expenses.length === 0` | Seeded one expense; message disappears |

## Next steps

- Add-expense form using `createExpense` and `validateExpense`
- Persist expenses (`useEffect` + `localStorage`)
- Delete/edit expenses and category totals
