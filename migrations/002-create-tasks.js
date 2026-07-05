export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable("tasks", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    title: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    description: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    priority: {
      type: Sequelize.ENUM("low", "medium", "high"),
      allowNull: false,
    },
    due_date: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    status: {
      type: Sequelize.ENUM("pending", "completed"),
      allowNull: false,
      defaultValue: "pending",
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updated_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });
};

export const down = async (queryInterface) => {
  await queryInterface.dropTable("tasks");
  await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_tasks_priority\";");
  await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_tasks_status\";");
};
