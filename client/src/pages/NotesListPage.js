import React from "react";
import { useNavigate } from "react-router-dom";

const NotesListPage = () => {
  const navigate = useNavigate();
  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const handleView = (id) => navigate(`/notes/${id}`);

  const handleDownload = (fileData, fileName) => {
    const a = document.createElement("a");
    a.href = fileData;
    a.download = fileName;
    a.click();
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto" }}>
      <h2>Uploaded Notes</h2>
      {notes.length === 0 ? (
        <p>No notes uploaded yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {notes.map(note => (
            <li key={note.id} style={{ padding: 12, marginBottom: 12, borderRadius: 8, background: "rgba(255,255,255,0.06)" }}>
              <strong>{note.title}</strong> — {note.department} (Sem {note.semester})
              <div style={{ marginTop: 8 }}>
                <button onClick={() => handleView(note.id)} style={{ marginRight: 8 }}>View</button>
                <button onClick={() => handleDownload(note.fileData, note.fileName)}>Download</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotesListPage;
