// ============================================================
// storage.js
// Small helper functions for reading/writing complaints to
// the browser's localStorage. Kept separate from the React
// components so the "how do I talk to localStorage" logic
// lives in one place.
// ============================================================

const STORAGE_KEY = "complaints";

// Read the array of complaints currently saved in localStorage.
// localStorage only stores strings, so we JSON.parse what we get back.
// If nothing has been saved yet, we return an empty array.
export function getStoredComplaints() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("Could not parse stored complaints:", err);
    return [];
  }
}

// Save the given array of complaints, replacing whatever was
// there before. We only ever call this AFTER appending the new
// complaint to the existing array, so nothing gets lost.
export function saveComplaints(complaints) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
}

// Convenience helper: append one new complaint object to whatever
// is already stored, then save the combined list.
export function addComplaint(newComplaint) {
  const existing = getStoredComplaints();
  existing.push(newComplaint);
  saveComplaints(existing);
}
