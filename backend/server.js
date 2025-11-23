import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connection from "./db.js";
import resumeRoutes from "./router/resumeRouter.js";

dotenv.config();
const app = express();

connection();

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

app.use("/api/resume", resumeRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Listening on port ${port}...`));
