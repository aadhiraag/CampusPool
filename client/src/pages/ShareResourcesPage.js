import React, { useState } from "react";

const ShareResourcesPage = () => {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const resources = JSON.parse(localStorage.getItem("resources")) || [];

  const handleShare = (e) => {
    e.preventDefault();
    if (!title || !link) return alert("Fill both fields");
    const newRes = { id: Date.now(), title, link };
    localStorage.setItem("resources", JSON.stringify([...resources, newRes]));
    setTitle(""); setLink("");
    alert("Resource shared!");
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>Share Resources</h2>
      <form onSubmit={handleShare}>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required/><br/><br/>
        <input placeholder="URL (YouTube/Drive/etc)" value={link} onChange={e=>setLink(e.target.value)} required/><br/><br/>
        <button type="submit">Share</button>
      </form>

      <hr/>
      <h3>Shared Resources</h3>
      <ul>
        {resources.map(r => (
          <li key={r.id}><a href={r.link} target="_blank" rel="noreferrer">{r.title}</a></li>
        ))}
      </ul>
    </div>
  );
};

export default ShareResourcesPage;
