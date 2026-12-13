import mongoose from "mongoose";
import Task from "../models/Task.js";

const allowedStatuses = ["Todo", "In Progress", "Completed"];
const allowedPriorities = ["Low", "Medium", "High"];

export const getTasks = async (req, res, next) => {
  try {
    const { search = "", status, priority } = req.query;
    const filter = {};

    if (status && status !== "All") {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid status filter" });
      }
      filter.status = status;
    }

    if (priority && priority !== "All") {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({ success: false, message: "Invalid priority filter" });
      }
      filter.priority = priority;
    }

    if (search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } }
      ];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getTaskStats = async (req, res, next) => {
  try {
    const [total, todo, inProgress, completed, overdue] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: "Todo" }),
      Task.countDocuments({ status: "In Progress" }),
      Task.countDocuments({ status: "Completed" }),
      Task.countDocuments({
        status: { $ne: "Completed" },
        dueDate: { $lt: new Date(), $ne: null }
      })
    ]);

    res.json({
      success: true,
      data: { total, todo, inProgress, completed, overdue }
    });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description = "", status = "Todo", priority = "Medium", dueDate = null } = req.body;

    if (typeof title !== "string" || title.trim().length < 3) {
      return res.status(400).json({ success: false, message: "Title must contain at least 3 characters" });
    }
    if (title.trim().length > 100) {
      return res.status(400).json({ success: false, message: "Title cannot exceed 100 characters" });
    }
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid task status" });
    }
    if (!allowedPriorities.includes(priority)) {
      return res.status(400).json({ success: false, message: "Invalid task priority" });
    }
    if (typeof description !== "string" || description.length > 500) {
      return res.status(400).json({ success: false, message: "Description must be 500 characters or fewer" });
    }
    if (dueDate && Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({ success: false, message: "Invalid due date" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate: dueDate || null
    });

    res.status(201).json({ success: true, message: "Task created successfully", data: task });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }

    const updates = {};
    const { title, description, status, priority, dueDate } = req.body;

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 100) {
        return res.status(400).json({ success: false, message: "Title must be between 3 and 100 characters" });
      }
      updates.title = title.trim();
    }
    if (description !== undefined) {
      if (typeof description !== "string" || description.length > 500) {
        return res.status(400).json({ success: false, message: "Description must be 500 characters or fewer" });
      }
      updates.description = description.trim();
    }
    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid task status" });
      }
      updates.status = status;
    }
    if (priority !== undefined) {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({ success: false, message: "Invalid task priority" });
      }
      updates.priority = priority;
    }
    if (dueDate !== undefined) {
      if (dueDate && Number.isNaN(Date.parse(dueDate))) {
        return res.status(400).json({ success: false, message: "Invalid due date" });
      }
      updates.dueDate = dueDate || null;
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.json({ success: true, message: "Task updated successfully", data: task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};
