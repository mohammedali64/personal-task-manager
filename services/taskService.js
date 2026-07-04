import { Task } from "../models/index.js";

const validateTaskId = (taskId) => {
  const id = Number(taskId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid task id");
    error.status = 400;
    throw error;
  }

  return id;
};

export const getAllTasks = async (userId) => {
  const tasks = await Task.findAll({
    where: { userId: userId },
  });
  return tasks;
};

export const createTask = async (taskData, userId) => {
  const { title, description, priority, dueDate, status } = taskData;

  const task = await Task.create({
    title,
    description,
    priority,
    dueDate,
    status,
    userId,
  });
  return task;
};

export const getTask = async (taskId, userId) => {
  const id = validateTaskId(taskId);

  const task = await Task.findOne({
    where: { id, userId: userId },
  });
  if (!task) {
    const error = new Error("Task not found");
    error.status = 404;
    throw error;
  }
  return task;
};

export const updateTask = async (taskId, userId, taskData) => {
  const id = validateTaskId(taskId);
  const { title, description, priority, dueDate, status } = taskData;

  const task = await Task.findOne({
    where: {
      id,
      userId,
    },
  });

  if (!task) {
    const error = new Error("Task not found");
    error.status = 404;
    throw error;
  }

  await task.update({
    title,
    description,
    priority,
    dueDate,
    status,
  });

  return task;
};

export const deleteTask = async (taskId, userId) => {
  const id = validateTaskId(taskId);

  const task = await Task.findOne({
    where: {
      id,
      userId,
    },
  });

  if (!task) {
    const error = new Error("Task not found");
    error.status = 404;
    throw error;
  }

  await task.destroy();

  return;
};
