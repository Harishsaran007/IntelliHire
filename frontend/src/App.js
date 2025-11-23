import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ResumeAnalyser from "./components/ResumeAnalyser";
import InterviewQuestions from "./components/InterviewQuestions";
import AptitudeQuiz from "./components/AptitudeQuiz"; // import new component
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ResumeAnalyser />} />
        <Route path="/interview" element={<InterviewQuestions />} />
        <Route path="/aptitude" element={<AptitudeQuiz />} /> {/* new route */}
      </Routes>
    </Router>
  );
}

export default App;
