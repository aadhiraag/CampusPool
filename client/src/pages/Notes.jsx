import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Notes.css";

const Notes = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);
const sampleNotes = [
  {
    _id: "1",
    title: "DBMS Unit 1 Notes",
    content: "ER Model, Keys, Relational Algebra",
  },
  {
    _id: "2",
    title: "Python Lab Manual",
    content: "All programs with output",
  },
  {
    _id: "3",
    title: "Operating Systems Cheatsheet",
    content: "Deadlock, Scheduling Algorithms",
  },
];

<div className="notes-grid">
  {sampleNotes.map((note) => (
    <div className="note-card" key={note._id}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
    </div>
  ))}
</div>

const submitNote = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("You must be logged in to upload!");
    return;
  }

  await axios.post("http://localhost:5000/api/notes/add",
    { title, content },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  alert("Note uploaded!");
  window.location.reload();
};

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/notes");
      setNotes(response.data);
    } catch (error) {
      console.error("Failed to fetch notes", error);
    }
  };

  return (
    <div className="notes-container">
      <h1>Your Notes</h1>

      <div className="notes-grid">
        {notes.length === 0 ? (
          <p>No notes posted yet!</p>
        ) : (
          notes.map((note) => (
            <div className="note-card" key={note._id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
