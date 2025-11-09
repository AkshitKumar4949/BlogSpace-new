import express from "express";
import User from "../models/user.js";
import authenticate from "../middleware/authenticate.js"

const router = express.Router();
// /users/:id/follow-toggle
router.post("/follow-toggle/:id", authenticate, async (req, res) => {
  const targetId = req.params.id;
  const currentUserId = req.user._id;

  const target = await User.findById(targetId);
  const current = await User.findById(currentUserId);
  if (!target || !current) return res.status(404).json({ message: "User not found" });

  if (target.followers.includes(currentUserId)) {
    target.followers = target.followers.filter(id => id.toString() !== currentUserId.toString());
    current.following = current.following.filter(id => id.toString() !== targetId);
    await target.save();
    await current.save();
    res.json({ message: "Unfollowed successfully" });
  } else {
    target.followers.push(currentUserId);
    current.following.push(targetId);
    await target.save();
    await current.save();
    res.json({ message: "Followed successfully" });
  }
});

export default router;