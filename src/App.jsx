// ============================================================
// App.jsx
// Sets up the two "pages" (routes) of the site:
//   "/"            -> the complaint submission form
//   "/complaints"  -> the list of all submitted complaints
// ============================================================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import SubmitComplaint from "./SubmitComplaint";
import ViewComplaints from "./ViewComplaints";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SubmitComplaint />} />
        <Route path="/complaints" element={<ViewComplaints />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
