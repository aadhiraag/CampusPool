import React, { useState } from "react";

const RequestNotesPage = () => {
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const requests = JSON.parse(localStorage.getItem("requests")) || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject) return alert("Subject required");
    const newReq = { id: Date.now(), subject, details, requestedBy: localStorage.getItem("userEmail") || "Anonymous" };
    localStorage.setItem("requests", JSON.stringify([ ...requests, newReq ]));
    setSubject(""); setDetails("");
    alert("Request posted");
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>Request Notes</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Subject/Topic" value={subject} onChange={e=>setSubject(e.target.value)} required/><br/><br/>
        <textarea placeholder="Extra details (optional)" value={details} onChange={e=>setDetails(e.target.value)} /><br/><br/>
        <button type="submit">Submit Request</button>
      </form>

      <hr/>
      <h3>Recent Requests</h3>
      <ul>
        {requests.map(r => <li key={r.id}>{r.subject} — <small>{r.requestedBy}</small></li>)}
      </ul>
    </div>
  );
};

export default RequestNotesPage;
