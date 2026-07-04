import {
  createTask as createTaskService,
  getAllTasks as getAllTasksService,
} from "../services/taskService.js";

export const getAllTasks = async (req, res) => {
  try {
    const allTasks = await getAllTasksService(req.user.id);
    res.status(200).json({
      message: "Fetched All Tasks Successfully",
      ...allTasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createTask = async (req, res) => {
  try {
    const task = await createTaskService(req.body, req.user.id);
    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
