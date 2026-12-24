import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import { cartRouter } from "./routes/cart.js";
import { catalogRouter } from "./routes/catalog.js";
import { checkoutRouter } from "./routes/checkout.js";

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:5173").split(",").map((origin) => origin.trim());

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  },
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "x-cart-id"]
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "aura-api", timestamp: new Date().toISOString() });
});
app.use("/api", catalogRouter);
app.use("/api/cart", cartRouter);
app.use("/api/checkout", checkoutRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "NOT_FOUND", message: "The requested API route does not exist." });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : "Unexpected server error.";
  res.status(500).json({ error: "INTERNAL_SERVER_ERROR", message: process.env.NODE_ENV === "production" ? "An unexpected server error occurred." : message });
};
app.use(errorHandler);

export { app };
