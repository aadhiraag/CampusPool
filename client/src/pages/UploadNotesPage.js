// Updated UploadNotesPage.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const departments = [
  "CSE","IT","ECE","EEE","Mechanical","Civil","AIML","CSBS"
];
const specializations = {
  CSE: ["CSE DS","CSE AI","CSE CS","CSE IoT","CSE BCT"],
  IT: [], ECE: [], EEE: [], Mechanical: [], Civil: [], AIML: [], CSBS: []
};

const UploadNotesPage = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("CSE");
  const [spec, setSpec] = useState("");
  const [semester, setSemester] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const userEmail = localStorage.getItem("userEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file!");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("department", department);
    formData.append("specialization", spec);
    formData.append("semester", semester);
    formData.append("uploaderEmail", userEmail);

    try {
      setLoading(true);
      const res = await axios.post("/api/notes/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (res.status === 200) {
        alert("File Uploaded Successfully!");
        navigate("/notes");
      }
    } catch (error) {
      console.error(error);
      alert(" Upload failed! Backend may not be running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
      <h2>📄 Upload Notes</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Title" required
          value={title} onChange={(e)=>setTitle(e.target.value)}
        /><br/><br/>

        <textarea placeholder="Description"
          value={description} onChange={(e)=>setDescription(e.target.value)}
        /><br/><br/>

        <select value={department}
          onChange={(e)=>{ setDepartment(e.target.value); setSpec(""); }}>
          {departments.map(dep=> <option key={dep}>{dep}</option>)}
        </select><br/><br/>

        <select value={spec} onChange={(e)=>setSpec(e.target.value)}>
          <option value="">-- Specialization --</option>
          {(specializations[department] || []).map(s=>
            <option key={s}>{s}</option>
          )}
        </select><br/><br/>

        <select required value={semester}
          onChange={(e)=>setSemester(e.target.value)}>
          <option value="">Select Semester</option>
          {[1,2,3,4,5,6,7,8].map(num=> <option key={num}>{num}</option>)}
        </select><br/><br/>

        <input type="file" accept=".pdf,image/*"
          onChange={(e)=>setFile(e.target.files[0])}
          required /><br/><br/>

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
};

export default UploadNotesPage;
