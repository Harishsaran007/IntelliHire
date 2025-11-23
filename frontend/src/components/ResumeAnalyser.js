import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import './ResumeAnalyser.css'


function ResumeAnalyser() {
  const [jobTitle, setJobTitle] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !jobTitle) {
      alert("Please enter job title and select a resume file.");
      return;
    }

    const formData = new FormData();
    formData.append("jobTitle", jobTitle);
    formData.append("resume", file);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/resume/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data.analysis || "No result received.");
    } catch (error) {
      console.error("Error:", error);
      setResult("Error analyzing resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <div className="resume-analyser-container">
      <h2>Resume ATS Analyzer</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          
        />

        <button
          type="submit"
          disabled={loading}
          
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>

      {result && (
        <div className="analysis-result">
          <h3>Analysis Result:</h3>
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalyser;
