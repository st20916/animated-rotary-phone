const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Todo = require("./models/Todo");
const todoRouter = require("./routes/todo");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'http://localhost:5000/todo';

const allowedOrigins = [
  "http://localhost:5173",
  "https://jj-vibe-todo.vercel.app",
];

app.use(
  cors({
    origin(origin, callback) {
      // 서버-서버 요청이나 origin이 없는 경우 허용
      if (!origin || allowedOrigins.includes(origin) || process.env.CORS_ORIGIN === "*") {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.options("*", cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Todo backend is running" });
});

app.use("/todos", todoRouter);

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("Mongo DB 연결 성공");
    try {
      await Todo.createCollection();
    } catch (err) {
      if (err.codeName !== "NamespaceExists") {
        throw err;
      }
    }
  })
  .catch((err) => {
    console.error("DB 연결 실패:", err);
  });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});