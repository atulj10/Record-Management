import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { API } from "./constants/api";
import apiRoutes from "./routes";
import { notFound } from "./middlewares/notFound.middleware";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "OK" });
});

app.use(API.BASE_PATH, apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
