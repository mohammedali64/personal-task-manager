import { DataTypes } from "sequelize";
import sequelize from "../connections/databaseConnection.js";

const Task = sequelize.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },

  priority: {
    type: DataTypes.ENUM("low", "medium", "high"),
    allowNull: false,
  },

  dueDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("pending", "completed"),
    allowNull: false,
    defaultValue: "pending",
  },
});

export default Task;
