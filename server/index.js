import express from "express";
import cors from "cors";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import "./db.js"; // ensures tables exist before any route touches them
import { registrationsRouter } from "./routes/registrations.js";
import { adminRouter } from "./routes/admin.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/registrations", registrationsRouter);
app.use("/api/admin", adminRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// In production, this server also hosts the built frontend so the whole
// app is one deployable Node process (Vite's dev server handles the
// frontend separately in development via its own proxy to this API).
if (process.env.NODE_ENV === "production") {
  const distDir = join(__dirname, "..", "dist");
  app.use(express.static(distDir));
  app.get("*", (_req, res) => res.sendFile(join(distDir, "index.html")));
}

app.use((err, _req, res, _next) => {
  console.error("[server] Unhandled error:", err);
  res.status(500).json({ error: "Internal server error." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`[server] BUILTATHON API listening on http://localhost:${PORT}`);
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "[server] RESEND_API_KEY is not set — confirmation emails will fail to send until it is configured."
    );
  }
});
