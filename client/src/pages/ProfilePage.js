import React from "react";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail") || "Not logged in";
  const name = localStorage.getItem("userName") || "Guest";

  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const myNotes = notes.filter(n => n.uploaderEmail === email);

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>

      <h3>My Uploaded Notes</h3>
      {myNotes.length === 0 ? <p>No uploads yet.</p> : (
        <ul>
          {myNotes.map(n => <li key={n.id}>{n.title} — Sem {n.semester}</li>)}
        </ul>
      )}

      <button onClick={() => navigate("/upload")}>Upload New Notes</button>
    </div>
  );
};

export default ProfilePage;
