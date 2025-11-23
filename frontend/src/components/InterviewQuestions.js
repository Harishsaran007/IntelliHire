import React, { useState } from "react";
import axios from "axios";
import "./InterviewQuestions.css";

function InterviewQuestions() {
  const [jobTitle, setJobTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  // Generate a single question from backend
  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!jobTitle) return alert("Please enter a job title.");

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/resume/generate-question", {
        jobTitle,
      });
      setQuestion(res.data.question);
      setAnswer("");
      setScore(null);
    } catch (error) {
      console.error(error);
      alert("Error generating question");
    } finally {
      setLoading(false);
    }
  };

  // Submit answer for evaluation
  const handleSubmitAnswer = async () => {
    if (!answer) return alert("Please type your answer.");

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/resume/evaluate-answer", {
        question,
        answer,
      });
      setScore(res.data.score);
    } catch (error) {
      console.error(error);
      alert("Error evaluating answer");
    } finally {
      setLoading(false);
    }
  };

  // Load next question
  const handleNextQuestion = () => {
    setAnswer("");
    setScore(null);
    setQuestion(""); // Clear current question to fetch a new one
  };

  return (
    <div className="interview-container">
      <h2>HR Interview Questions</h2>

      {!question ? (
        <form onSubmit={handleGenerate}>
          <input
            type="text"
            placeholder="Enter Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate Question"}
          </button>
        </form>
      ) : (
        <div className="question-box">
          <h3>Question:</h3>
          <p>{question}</p>

          <textarea
            rows="6"
            cols="80"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <br />

          {!score ? (
            <button onClick={handleSubmitAnswer} disabled={loading}>
              {loading ? "Evaluating..." : "Submit Answer"}
            </button>
          ) : (
            <>
              <p>Score: {score}/100</p>
              <button onClick={handleNextQuestion}>Next Question</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default InterviewQuestions;
