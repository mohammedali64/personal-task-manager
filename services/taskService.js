import { col, Op } from "sequelize";
import { Task } from "../models/index.js";

const allowedPriorities = ["low", "medium", "high"];
const allowedStatuses = ["pending", "completed"];
const allowedSortFields = ["dueDate", "priority"];
const allowedSortOrders = ["asc", "desc", "ascending", "descending"];

const validateTaskId = (taskId) => {
  const id = Number(taskId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid task id");
    error.status = 400;
    throw error;
  }

  return id;
};

const createBadRequestError = (message) => {
  const error = new Error(message);
  error.status = 400;
  return error;
};

const getValidDate = (date, fieldName) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    throw createBadRequestError(`Invalid ${fieldName}`);
  }

  return parsedDate;
};

const getTaskFilters = (query) => {
  const { priority, status, dueDateFrom, dueDateTo } = query;
  const where = {};

  if (priority) {
    if (!allowedPriorities.includes(priority)) {
      throw createBadRequestError("Invalid priority");
    }

    where.priority = priority;
  }

  if (status) {
    if (!allowedStatuses.includes(status)) {
      throw createBadRequestError("Invalid status");
    }

    where.status = status;
  }

  if (dueDateFrom || dueDateTo) {
    where.dueDate = {};

    if (dueDateFrom) {
      where.dueDate[Op.gte] = getValidDate(dueDateFrom, "dueDateFrom");
    }

    if (dueDateTo) {
      where.dueDate[Op.lte] = getValidDate(dueDateTo, "dueDateTo");
    }

    if (where.dueDate[Op.gte] && where.dueDate[Op.lte]) {
      if (where.dueDate[Op.gte] > where.dueDate[Op.lte]) {
        throw createBadRequestError("dueDateFrom cannot be after dueDateTo");
      }
    }
  }

  return where;
};

const getTaskSort = (query) => {
  const { sortBy, sortOrder = "asc" } = query;

  if (!sortBy) {
    return [[col("created_at"), "DESC"]];
  }

  if (!allowedSortFields.includes(sortBy)) {
    throw createBadRequestError("Invalid sortBy");
  }

  if (!allowedSortOrders.includes(sortOrder)) {
    throw createBadRequestError("Invalid sortOrder");
  }

  const sortColumn = sortBy === "dueDate" ? "due_date" : "priority";

  const orderDirection = sortOrder === "ascending" ? "asc" : sortOrder;
  const normalizedOrder = orderDirection === "descending" ? "desc" : orderDirection;

  return [[col(sortColumn), normalizedOrder.toUpperCase()]];
};

export const getAllTasks = async (userId, query = {}) => {
  const filters = getTaskFilters(query);
  const order = getTaskSort(query);

  const tasks = await Task.findAll({
    where: {
      userId: userId,
      ...filters,
    },
    order,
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
