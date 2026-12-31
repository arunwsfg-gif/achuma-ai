import express from "express";
import cors from "cors";
import { fal } from "@fal-ai/client";

const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));

fal.config({
  credentials: process.env.FAL_KEY,
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ACHUMA AI Backend is running",
  });
});

app.post("/api/generate", async (req, res) => {
  try {
    const { model, input } = req.body;

    if (!model || !input) {
      return res.status(400).json({
        success: false,
        error: "Model and input are required",
      });
    }

    if (!process.env.FAL_KEY) {
      return res.status(500).json({
        success: false,
        error: "FAL_KEY is missing",
      });
    }

    const result = await fal.subscribe(model, {
      input,
      logs: true,
    });
        res.json({
      success: true,
      result,
    });

  } catch (error) {
    console.error("ACHUMA AI Error:", error);

    res.status(500).json({
      success: false,
      error: error.message || "Generation failed",
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("ACHUMA AI Backend is running");
});
