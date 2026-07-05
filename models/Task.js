import { DataTypes } from "sequelize";
import sequelize from "../connections/databaseConnection.js";

const Task = sequelize.define(
  "Task",
  {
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
      field: "due_date",
    },

    status: {
      type: DataTypes.ENUM("pending", "completed"),
      allowNull: false,
      defaultValue: "pending",
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "user_id",
    },
  },
  {
    tableName: "tasks",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Task;
