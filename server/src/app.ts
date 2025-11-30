import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { authRouter } from "./routes/authRoutes";
import { bookingsRouter } from "./routes/bookingsRoutes";
import { visitsRouter } from "./routes/visitsRoutes";
import { restrictionsRouter } from "./routes/restrictionsRoutes";
import { userRouter } from "./routes/userRoutes";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(helmet());
app.use(
  cors({
    origin: clientOrigin,
    credentials: true
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/visits", visitsRouter);
app.use("/api/restrictions", restrictionsRouter);
app.use("/api/user", userRouter);

app.use(errorHandler);
