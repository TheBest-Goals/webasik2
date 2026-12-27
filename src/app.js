import express from "express";
import { requestId } from "./middleware/requestId.js";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { getApiInfo } from "./controllers/movies.controller.js";
import moviesRouter from "./routes/movies.routes.js";

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get("/", getApiInfo);
app.use("/api/movies", moviesRouter);

app.use(notFound);
app.use(errorHandler);

export default app;