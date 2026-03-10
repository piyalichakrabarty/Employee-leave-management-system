import express from "express";
import Leave from "../models/leave.js";
import User from "../models/user.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const calculateDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diffTime = end - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  return diffDays;
};


router.post("/apply", authMiddleware, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const days = calculateDays(startDate, endDate);

    if (days <= 0) {
      return res.status(400).json({ message: "Invalid leave dates" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.leaveBalance[leaveType] < days) {
      return res.status(400).json({ message: "Insufficient leave balance" });
    }

    const leave = await Leave.create({
      user: req.user.id,
      leaveType,
      startDate,
      endDate,
      days,
      reason
    });

    res.status(201).json({
      message: "Leave applied successfully",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/my", authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/all", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "manager") {
      return res.status(403).json({ message: "Access denied" });
    }

    const leaves = await Leave.find()
      .populate("user", "name email department leaveBalance")
      .sort({ createdAt: -1 });

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "manager") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { status, managerComment } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    if (leave.status !== "pending") {
      return res.status(400).json({ message: "Leave already processed" });
    }

    leave.status = status;
    leave.managerComment = managerComment || "";
    await leave.save();

    if (status === "approved") {
      const user = await User.findById(leave.user);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      user.leaveBalance[leave.leaveType] -= leave.days;
      await user.save();
    }

    res.status(200).json({
      message: `Leave ${status} successfully`,
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/calendar", authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find({ status: "approved" })
      .populate("user", "name department")
      .sort({ startDate: 1 });

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;