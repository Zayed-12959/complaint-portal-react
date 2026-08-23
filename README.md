# Public Complaint Portal (React + Formik)

A two-page complaint submission site. No backend — everything is
saved to and read from the browser's `localStorage`.

## How to run it

1. Make sure you have Node.js installed (18+ is fine).
2. Open a terminal in this folder and install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the URL it prints (usually `http://localhost:5173`).

## Project structure

```
src/
  App.jsx              -> sets up the two routes ("/" and "/complaints")
  SubmitComplaint.jsx   -> the form page (uses Formik)
  ViewComplaints.jsx    -> the page that lists saved complaints
  storage.js            -> helper functions for reading/writing localStorage
  styles.css            -> shared styling for both pages
```

## How it works

- **Formik** manages the form's values and runs the `validate()`
  function inside `SubmitComplaint.jsx` on every change. If
  `validate()` returns any errors, Formik blocks submission and
  shows them under the relevant fields.
- On a valid submit, the new complaint is appended (never
  overwriting old ones) to the array stored under the
  `complaints` key in `localStorage`.
- `ViewComplaints.jsx` simply reads that same key and renders
  each complaint as a card, newest first.

## Validation rules implemented

- All fields are required
- Phone number: digits only, 10–15 characters long
- Username: must not already exist in localStorage (case-insensitive)
- Complaint text: required, minimum 20 characters
