import { Task } from "../models/index.js";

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
