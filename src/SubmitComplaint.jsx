// ============================================================
// SubmitComplaint.jsx
// The complaint submission form, built with Formik.
//
// Formik handles three things for us so we don't have to write
// them by hand:
//   1. Keeping track of what the user has typed (form "values")
//   2. Running our validate() function and storing error messages
//   3. Calling onSubmit() only when validation passes
// ============================================================

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import { getStoredComplaints, addComplaint } from "./storage";

const MIN_COMPLAINT_LENGTH = 20;

// The values every field starts out with when the page loads.
const initialValues = {
  firstName: "",
  lastName: "",
  username: "",
  location: "",
  phone: "",
  complaint: "",
};

// Formik calls this function every time the form changes.
// We return an object where each key is a field name, and the
// value is the error message for that field (or nothing, if valid).
function validate(values) {
  const errors = {};
  const existingComplaints = getStoredComplaints();

  // 1. All fields are required
  if (!values.firstName.trim()) {
    errors.firstName = "First name is required.";
  }

  if (!values.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }

  if (!values.username.trim()) {
    errors.username = "Username is required.";
  } else {
    // 3. Username must be unique (case-insensitive check against
    // usernames already saved in localStorage)
    const usernameTaken = existingComplaints.some(
      (c) => c.username.toLowerCase() === values.username.trim().toLowerCase()
    );
    if (usernameTaken) {
      errors.username = "This username is already taken. Choose another.";
    }
  }

  if (!values.location.trim()) {
    errors.location = "Location is required.";
  }

  // 2. Phone number must contain only digits and have a valid length
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d+$/.test(values.phone.trim())) {
    errors.phone = "Phone number must contain digits only.";
  } else if (values.phone.trim().length < 10 || values.phone.trim().length > 15) {
    errors.phone = "Phone number must be between 10 and 15 digits.";
  }

  // 4. Complaint text must not be empty and must meet minimum length
  if (!values.complaint.trim()) {
    errors.complaint = "Complaint details are required.";
  } else if (values.complaint.trim().length < MIN_COMPLAINT_LENGTH) {
    errors.complaint = `Complaint must be at least ${MIN_COMPLAINT_LENGTH} characters (currently ${values.complaint.trim().length}).`;
  }

  return errors;
}

export default function SubmitComplaint() {
  // Tracks whether to show the "saved successfully" message.
  const [showSuccess, setShowSuccess] = useState(false);

  // Formik calls this only after validate() returns no errors.
  // resetForm and setSubmitting come from Formik's helper bag.
  function handleSubmit(values, { resetForm, setSubmitting }) {
    const newComplaint = {
      id: Date.now(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      username: values.username.trim(),
      location: values.location.trim(),
      phone: values.phone.trim(),
      complaint: values.complaint.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    // Append (never overwrite) to whatever is already in localStorage.
    addComplaint(newComplaint);

    resetForm();
    setSubmitting(false);
    setShowSuccess(true);
  }

  return (
    <div className="container">
      <h1>Public Complaint Portal</h1>
      <p className="subtitle">Submit your complaint below</p>

      <nav>
        <Link to="/complaints">View All Submitted Complaints &rarr;</Link>
      </nav>

      <Formik
        initialValues={initialValues}
        validate={validate}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form onChange={() => setShowSuccess(false)}>
            <label htmlFor="firstName">First Name</label>
            <Field type="text" id="firstName" name="firstName" />
            <ErrorMessage name="firstName" component="div" className="error" />

            <label htmlFor="lastName">Last Name</label>
            <Field type="text" id="lastName" name="lastName" />
            <ErrorMessage name="lastName" component="div" className="error" />

            <label htmlFor="username">Username</label>
            <Field type="text" id="username" name="username" />
            <ErrorMessage name="username" component="div" className="error" />

            <label htmlFor="location">Location</label>
            <Field type="text" id="location" name="location" />
            <ErrorMessage name="location" component="div" className="error" />

            <label htmlFor="phone">Phone Number</label>
            <Field type="text" id="phone" name="phone" placeholder="e.g. 01712345678" />
            <ErrorMessage name="phone" component="div" className="error" />

            <label htmlFor="complaint">Detailed Complaint</label>
            <Field
              as="textarea"
              id="complaint"
              name="complaint"
              placeholder="Describe your complaint in detail (minimum 20 characters)"
            />
            <ErrorMessage name="complaint" component="div" className="error" />

            <button type="submit" disabled={isSubmitting}>
              Save Complaint
            </button>

            {showSuccess && (
              <div id="successMessage">Complaint saved successfully!</div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}
