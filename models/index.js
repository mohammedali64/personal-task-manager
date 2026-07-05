import User from "./User.js";
import Task from "./Task.js";

User.hasMany(Task, {
  foreignKey: {
    name: "userId",
    field: "user_id",
  },
});

Task.belongsTo(User, {
  foreignKey: {
    name: "userId",
    field: "user_id",
  },
});

export { User, Task };
