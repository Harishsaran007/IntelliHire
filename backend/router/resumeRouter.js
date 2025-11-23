import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const router = express.Router();

// === Multer memory storage (no disk) ===
const storage = multer.memoryStorage();
const upload = multer({ storage });

// === Google Generative AI Setup ===
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

/**
 * === Resume Analysis Route ===
 */
router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    const { jobTitle } = req.body;

    if (!req.file) {
      return res.status(400).json({
        error: "No resume uploaded. Please upload a PDF file with key 'resume'.",
      });
    }

    // Convert in-memory file to base64
    const base64PDF = req.file.buffer.toString("base64");

    const prompt = `
You are an ATS (Applicant Tracking System) evaluator.
Job Title: ${jobTitle}

Analyze this resume and return:
  - Summary of candidate
  - Strengths and weaknesses
  - ATS Score (0-100)
  - Short advice to improve
Format the response clearly.
`;

    const result = await model.generateContent([
      { text: prompt },
      {
        inlineData: {
          mimeType: "application/pdf",
          data: base64PDF,
        },
      },
    ]);

    const output = result.response.text();

    res.json({
      message: "Resume analyzed successfully!",
      analysis: output,
    });
  } catch (error) {
    console.error("❌ Resume Analysis Error:", error);
    res.status(500).json({ error: "Resume analysis failed." });
  }
});

/**
 * === Interview Question: Generate ONE question ===
 */
router.post("/generate-question", async (req, res) => {
  try {
    const { jobTitle } = req.body;
    if (!jobTitle) return res.status(400).json({ error: "Job title required" });

    const prompt = `
You are an HR interviewer. Generate ONE thoughtful interview question
for a ${jobTitle} role. Only return the question as plain text.
`;

    const result = await model.generateContent(prompt);
    const question = result.response.text().trim();

    res.json({ question });
  } catch (error) {
    console.error("❌ Generate Question Error:", error);
    res.status(500).json({ error: "Failed to generate question" });
  }
});

/**
 * === Interview Answer Evaluation ===
 */
router.post("/evaluate-answer", async (req, res) => {
  try {
    const { question, answer } = req.body;
    if (!question || !answer)
      return res.status(400).json({ error: "Question and answer required" });

    const prompt = `
Evaluate the following answer to the question and give a score out of 100.
Question: ${question}
Answer: ${answer}

Only return a number between 0 and 100.
`;

    const result = await model.generateContent(prompt);
    const scoreText = result.response.text().trim();

    const score = Math.min(100, Math.max(0, parseInt(scoreText) || 0));
    res.json({ score });
  } catch (error) {
    console.error("❌ Evaluate Answer Error:", error);
    res.status(500).json({ error: "Failed to evaluate answer" });
  }
});

/**
 * === Aptitude Quiz: Generate 10 Multiple Choice Questions ===
 */
router.get("/aptitude-questions", async (req, res) => {
  try {
    const prompt = `
Generate 10 multiple-choice aptitude questions:
- First 4: Quantitative Aptitude
- Next 4: Logical Reasoning
- Last 2: Verbal Thinking
Each question must have 4 options: A, B, C, D.
Provide the correct answer for each question in your output.
Return as JSON array like:
[
  { "question": "...", "options": ["A","B","C","D"], "answer": "B" }
]
`;

    const result = await model.generateContent(prompt);
    let output = result.response.text().trim();

    // Remove ```json or ``` if present
    output = output.replace(/^```json\s*/i, "").replace(/^```/, "").replace(/```$/, "");

    let questionsArray = [];
    try {
      questionsArray = JSON.parse(output);
    } catch (err) {
      console.error("Parsing error, AI output:", output);
      return res.status(500).json({ error: "Failed to parse questions" });
    }

    // Hide correct answers from frontend
    const questionsForFrontend = questionsArray.map((q) => ({
      question: q.question,
      options: q.options,
    }));

    res.json({
      questions: questionsForFrontend,
      correctAnswers: questionsArray.map((q) => q.answer),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate aptitude questions" });
  }
});

/**
 * === Evaluate Aptitude Answers ===
 */
router.post("/aptitude-evaluate", (req, res) => {
  try {
    const { userAnswers, correctAnswers } = req.body;
    if (!userAnswers || !correctAnswers || userAnswers.length !== correctAnswers.length) {
      return res.status(400).json({ error: "Invalid input" });
    }

    let score = 0;
    for (let i = 0; i < correctAnswers.length; i++) {
      if (userAnswers[i].toUpperCase() === correctAnswers[i].toUpperCase()) score++;
    }

    res.json({ score });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Evaluation failed" });
  }
});

export default router;
