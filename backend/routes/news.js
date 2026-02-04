const express = require("express");
const router = express.Router();
const News = require("../models/News");
const auth = require("../middleware/auth");

// GET ALL NEWS - FIXED FOR USERNAME
router.get("/", async (req, res) => {
  try {
    const news = await News.find()
      .populate("likes", "username") // username not name
      .populate("comments.user", "username email") // username not name
      .sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// NEW: GET SINGLE NEWS - /api/news/:id (CRITICAL FOR NewsDetail)
router.get("/:id", async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate("likes", "username")
      .populate("comments.user", "username email");

    if (!news) {
      return res.status(404).json({ message: "News not found" });
    }

    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//  CREATE NEWS (Admin only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access required" });
    }

    const news = new News({
      title: req.body.title,
      description: req.body.description,
      image: req.body.image,
    });

    const savedNews = await news.save();
    res.status(201).json(savedNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//  UPDATE NEWS (Admin only)
router.put("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access required" });
    }

    const updatedNews = await News.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        description: req.body.description,
        image: req.body.image,
      },
      { new: true }
    );

    if (!updatedNews) {
      return res.status(404).json({ msg: "News not found" });
    }

    res.json(updatedNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//  DELETE NEWS (Admin only)
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access required" });
    }

    await News.findByIdAndDelete(req.params.id);
    res.json({ message: "News deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LIKE ROUTE - FIXED FOR USERNAME
router.post("/:id/like", auth, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ msg: "News not found" });

    const userId = req.user.id || req.user._id;
    const likedIndex = news.likes.indexOf(userId);

    if (likedIndex === -1) {
      news.likes.push(userId);
    } else {
      news.likes.splice(likedIndex, 1);
    }

    await news.save();

    const populatedNews = await News.findById(news._id)
      .populate("likes", "username")
      .populate("comments.user", "username email");

    res.json(populatedNews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//  COMMENT ROUTE - FIXED FOR USERNAME
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { comment } = req.body;
    const newsId = req.params.id;

    if (!comment || comment.trim().length === 0) {
      return res.status(400).json({ msg: "Comment cannot be empty" });
    }

    const updatedNews = await News.findByIdAndUpdate(
      newsId,
      {
        $push: {
          comments: {
            user: req.user.id || req.user._id,
            comment: comment.trim(),
          },
        },
      },
      { new: true }
    );

    // TWO-STEP POPULATION - CRITICAL FIX
    const populatedNews = await News.findById(newsId)
      .populate("likes", "username")
      .populate("comments.user", "username email");

    res.json(populatedNews);
  } catch (err) {
    console.error("Comment error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
