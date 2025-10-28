import React from "react";
import "../styles/Notes.css";

const HostelUpdates = () => {
  const updates = [
    { id: 1, msg: "Water supply maintenance tomorrow 6–8 AM" },
    { id: 2, msg: "Canteen special dinner on Friday 🍽️" },
    { id: 3, msg: "Study hall access extended till 11 PM" },
  ];

  return (
    <div className="notes-container">
      <h1>Hostel Updates 🏨</h1>
      <div className="notes-grid">
        {updates.map((u) => (
          <div className="note-card" key={u.id}>
            <p>{u.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HostelUpdates;
