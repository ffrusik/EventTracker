import express from "express";
import { runWorkerOnce } from "../../worker/runWorker.js";

const router = express.Router();

router.post("/internal/poll", async (req, res) => {
  const secret = process.env.CRON_SECRET;

  // reject if the secret is not set on the server or does not match
  if (!secret || req.headers["x-cron-secret"] !== secret) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  runWorkerOnce().catch(console.error);

  res.status(202).json({ message: "Worker run started" });
});

export default router;
