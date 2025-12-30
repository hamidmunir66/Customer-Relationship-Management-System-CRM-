import express from "express";
import Team from "../model/Team.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// GET TEAM
router.get("/", protect, async (req, res) => {
  const team = await Team.find();
  res.json(team);
});


router.post("/", protect, adminOnly, async (req, res) => {
  const { name, email, role } = req.body;

  const exists = await Team.findOne({ email });
  if (exists) return res.status(400).json({ message: "Member already exists" });

  const member = await Team.create({
    name,
    email,
    role: role.toLowerCase(),
    createdBy: req.user._id,
  });

  res.status(201).json(member);
});

export default router;
