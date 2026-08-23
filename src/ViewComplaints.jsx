// ============================================================
// ViewComplaints.jsx
// Reads all complaints from localStorage and displays them.
// This page only reads data — it never writes anything.
// ============================================================

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStoredComplaints } from "./storage";

export default function ViewComplaints() {
  const [complaints, setComplaints] = useState([]);

  // Load complaints from localStorage once, when this page mounts.
  // (If you navigate away and come back, this runs again, so you
  // always see the latest data.)
  useEffect(() => {
    const stored = getStoredComplaints();
    // Show newest complaints first.
    setComplaints([...stored].reverse());
  }, []);

  return (
    <div className="container">
      <h1>Submitted Complaints</h1>
      <p className="subtitle">All complaints stored in this browser</p>

      <nav>
        <Link to="/">&larr; Back to Submission Form</Link>
      </nav>

      {complaints.length === 0 ? (
        <p className="empty-message">No complaints have been submitted yet.</p>
      ) : (
        complaints.map((c) => (
          <div className="complaint-card" key={c.id}>
            <h3>
              {c.firstName} {c.lastName} (@{c.username})
            </h3>
            <p><span className="label">Location:</span> {c.location}</p>
            <p><span className="label">Phone:</span> {c.phone}</p>
            <p><span className="label">Complaint:</span> {c.complaint}</p>
            <p><span className="label">Submitted:</span> {c.submittedAt}</p>
          </div>
        ))
      )}
    </div>
  );
}
