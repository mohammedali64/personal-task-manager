import {
  createTask as createTaskService,
  getAllTasks as getAllTasksService,
  getTask as getTaskService,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService,
} from "../services/taskService.js";

export const getAllTasks = async (req, res, next) => {
  try {
    const allTasks = await getAllTasksService(req.user.id, req.query);
    res.status(200).json({
      message: "Fetched All Tasks Successfully",
      tasks: allTasks,
    });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const task = await createTaskService(req.body, req.user.id);
    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

export const getTask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const task = await getTaskService(id, req.user.id);
    res.status(200).json({
      message: "Fetched the task Successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await updateTaskService(id, req.user.id, req.body);

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    await deleteTaskService(id, req.user.id);

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
