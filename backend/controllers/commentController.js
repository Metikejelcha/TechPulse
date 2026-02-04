const Comment = require("../models/Comment");
const News = require("../models/News");

// Add comment (User only)
exports.addComment = async (req, res) => {
  try {
    const { text, newsId } = req.body;
    const comment = new Comment({ text, news: newsId, user: req.user.id });
    await comment.save();

    // Add comment ID to news
    await News.findByIdAndUpdate(newsId, { $push: { comments: comment._id } });

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
