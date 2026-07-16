import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoutes from "./routes/health";
import customerRoutes from "./routes/customer";
import contractRoutes from "./routes/contract";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", healthRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/contracts", contractRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;