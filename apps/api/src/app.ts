import express, {
  type ErrorRequestHandler,
  type Express,
} from "express";
import helmet from "helmet";
import { logger } from "./config/logger.js";
import { healthRouter } from "./routes/health.routes.js";

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  logger.error(
    {
      errorType: error instanceof Error ? error.name : typeof error,
    },
    "Unhandled request error",
  );
  response.status(500).json({
    error: {
      message: "Internal server error",
    },
  });
};

export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: "1mb" }));
  app.use("/health", healthRouter);
  app.use(errorHandler);

  return app;
}
