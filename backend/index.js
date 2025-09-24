import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import cors from 'cors';
import authRoutes from "./routes/auth.js"; 
import blogRoutes from "./routes/blog.js";
import path from "path";
import { fileURLToPath } from "url";
import adminRoutes from "./routes/admin.js";
import authenticate from "./middleware/authenticate.js";
import User from "./models/user.js";
import Blog from "./models/blogs.js";

const app = express();
env.config();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/admin", adminRoutes);

app.use("/auth" , authRoutes);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
mongoose.connect(process.env.MONGO_URL)
.then(() =>
{
    app.listen(process.env.PORT , () =>
    {
        console.log(`Server running on port ${process.env.PORT}`)
    });
}).catch(err => console.log(err));
app.use("/blogs", blogRoutes);

app.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
});