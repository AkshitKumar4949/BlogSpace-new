import express from "express";
import Blog from "../models/blogs.js";
import User from "../models/user.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("featuredImage"), async (req, res) => {
  try {
    const { title, excerpt, content, tags, userId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const blog = new Blog({
      title,
      excerpt,
      content,
      tags: tags ? tags.split(",").map((t) => t.trim()) : [],
      featuredImage: req.file ? `/uploads/${req.file.filename}` : null,
      author: user._id,
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// blog.js
router.get("/user/:id", async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.params.id }).sort({ createdAt: -1 })
    res.json(blogs)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get all blogs
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "firstName lastName email");
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
