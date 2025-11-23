import React, { useState } from "react";
import axios from "axios";
import './AptitudeQuiz.css'

const AptitudeQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [correctAnswers, setCorrectAnswers] = useState([]);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch 10 aptitude questions from backend
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/resume/aptitude-questions");
      setQuestions(res.data.questions);
      setCorrectAnswers(res.data.correctAnswers);
      setUserAnswers(new Array(res.data.questions.length).fill(""));
      setScore(null);
    } catch (err) {
      console.error(err);
      alert("Failed to load questions.");
    } finally {
      setLoading(false);
    }
  };

  // Handle user selecting an answer
  const handleChange = (index, value) => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[index] = value;
    setUserAnswers(updatedAnswers);
  };

  // Submit answers for evaluation
  const handleSubmit = async () => {
    if (userAnswers.includes("")) {
      alert("Please answer all questions before submitting.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/resume/aptitude-evaluate", {
        userAnswers,
        correctAnswers
      });
      setScore(res.data.score);
    } catch (err) {
      console.error(err);
      alert("Failed to submit answers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Aptitude Quiz</h2>

      {questions.length === 0 ? (
        <button onClick={fetchQuestions} disabled={loading}>
          {loading ? "Loading Questions..." : "Start Quiz"}
        </button>
      ) : (
        <>
          {questions.map((q, i) => (
            <div key={i} style={{ marginBottom: "20px" }}>
              <p><strong>Q{i + 1}:</strong> {q.question}</p>
              {q.options.map((opt, j) => (
                <label key={j} style={{ display: "block", marginLeft: "10px" }}>
                    <input
                    type="radio"
                    name={`q${i}`}
                  value={opt[0]}  // <-- only send "A", "B", "C", or "D"
                  checked={userAnswers[i] === opt[0]}
                  onChange={() => handleChange(i, opt[0])} // <-- only the letter
                />{" "}
                {opt}
                </label>
            ))}

            </div>
          ))}

          <button onClick={handleSubmit} disabled={loading}>
            {loading ? "Submitting..." : "Submit Answers"}
          </button>

          {score !== null && (
            <div style={{ marginTop: "20px", fontSize: "18px" }}>
              <strong>Your Score: {score}/10</strong>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AptitudeQuiz;
