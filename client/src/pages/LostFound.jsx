import React from "react";
import "../styles/Notes.css";

const LostFound = () => {
  const items = [
    { id: 1, item: "Blue water bottle", location: "Library Block" },
    { id: 2, item: "Black Umbrella", location: "Canteen" },
    { id: 3, item: "Calculator", location: "Lab 304" },
  ];

  return (
    <div className="notes-container">
      <h1>Lost & Found 🔍</h1>
      <div className="notes-grid">
        {items.map((i) => (
          <div className="note-card" key={i.id}>
            <h3>{i.item}</h3>
            <p>Found at: {i.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LostFound;
