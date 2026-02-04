const express = require("express");
const auth = require("../middleware/auth");
const { addComment } = require("../controllers/commentController");
const router = express.Router();

router.post("/", auth, addComment);

module.exports = router;
