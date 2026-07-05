import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./connections/databaseConnection.js";
import router from "./routes/index.js";
import rateLimiter from "./middleware/rateLimiter.js";
import errorHandler from "./middleware/errorHandler.js";
import logger, { requestLogger } from "./utils/logger.js";
import "./models/index.js";

dotenv.config();

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(requestLogger);
app.use(rateLimiter);

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(port, () => {
      logger.info(`Listening on port ${port}`);
    });
  } catch (err) {
    logger.error(err.message);
  }
};

app.use(router);

app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

app.use(errorHandler);

startServer();
