const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "할 일을 불러오지 못했습니다." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: "할 일 내용을 입력해 주세요." });
    }

    const todo = await Todo.create({ content: content.trim() });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: "할 일을 저장하지 못했습니다." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { content, done } = req.body;
    const update = {};

    if (content !== undefined) {
      if (!content || !String(content).trim()) {
        return res.status(400).json({ message: "할 일 내용을 입력해 주세요." });
      }
      update.content = String(content).trim();
    }

    if (done !== undefined) {
      update.done = Boolean(done);
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: "수정할 내용을 입력해 주세요." });
    }

    const todo = await Todo.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: "할 일을 수정하지 못했습니다." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });
    }

    res.json({ message: "할 일을 삭제했습니다.", todo });
  } catch (err) {
    res.status(500).json({ message: "할 일을 삭제하지 못했습니다." });
  }
});

module.exports = router;