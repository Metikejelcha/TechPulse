const News = require("../models/News");
const User = require("../models/User");

// CREATE news (Admin only)
exports.createNews = async (req, res) => {
  try {
    const { title, description, image } = req.body;
    const news = new News({
      title,
      description,
      image,
      author: req.user.id,
    });
    await news.save();
    res.status(201).json(news);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// GET all news (Public)
exports.getAllNews = async (req, res) => {
  try {
    const news = await News.find()
      .populate("author", "username")
      .populate("comments")
      .sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// GET single news
exports.getNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate("author", "username")
      .populate("comments");
    if (!news) return res.status(404).json({ msg: "News not found" });
    res.json(news);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// UPDATE news (Admin only)
exports.updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ msg: "News not found" });

    news.title = req.body.title || news.title;
    news.description = req.body.description || news.description;
    news.image = req.body.image || news.image;
    await news.save();

    res.json(news);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// DELETE news (Admin only)
exports.deleteNews = async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);
    if (!news) return res.status(404).json({ msg: "News not found" });
    res.json({ msg: "News deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
