import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import UploadNotesPage from "./pages/UploadNotesPage";
import NotesListPage from "./pages/NotesListPage";
import NotesPage from "./pages/NotesPage";
import ShareResourcesPage from "./pages/ShareResourcesPage";
import RequestNotesPage from "./pages/RequestNotesPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <Router>
      <Routes>

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Notes */}
        <Route path="/upload" element={<UploadNotesPage />} />
        <Route path="/notes" element={<NotesListPage />} />
        <Route path="/notes/:id" element={<NotesPage />} />

        {/* Resources & Requests */}
        <Route path="/share-resources" element={<ShareResourcesPage />} />
        <Route path="/request-notes" element={<RequestNotesPage />} />

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />

      </Routes>
    </Router>
  );
}

export default App;
