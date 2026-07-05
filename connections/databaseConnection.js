import { Sequelize } from "sequelize";
import databaseConfig from "../config/config.js";
import logger from "../utils/logger.js";

const config = databaseConfig;

const requiredConfigKeys = ["database", "username", "password", "host", "dialect"];

requiredConfigKeys.forEach((key) => {
  if (!config[key]) {
    throw new Error(`Missing database config value: ${key}`);
  }
});

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    logging: false,
  },
);

export const connectDatabase = async () => {
  await sequelize.authenticate();
  logger.info("Database connected successfully");

  await sequelize.sync();
  logger.info("Database tables synced");
};

export default sequelize;
