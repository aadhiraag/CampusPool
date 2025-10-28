import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const NotesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const note = notes.find(n => n.id.toString() === id.toString());

  if (!note) return <div style={{ padding: 30 }}><h2>Note not found</h2></div>;

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", textAlign: "center" }}>
      <h2>{note.title}</h2>
      <p>{note.description}</p>

      {note.fileName.toLowerCase().endsWith(".pdf") ? (
        <embed src={note.fileData} type="application/pdf" width="90%" height="600px" />
      ) : (
        <img src={note.fileData} alt={note.title} style={{ width: "90%", borderRadius: 8 }} />
      )}

      <div style={{ marginTop: 16 }}>
        <button onClick={() => navigate("/notes")}>Back</button>
      </div>
    </div>
  );
};

export default NotesPage;
