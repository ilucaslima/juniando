import express from "express";
import { z } from "zod";
import { db } from "./db";
import { errorHandler, HttpError, notFound } from "./errors";

// Mensagens de validação em português
z.config(z.locales.pt());

export const app = express();

app.disable("x-powered-by");
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await db.$queryRaw`SELECT 1`;
  } catch (err) {
    console.error(err);
    throw new HttpError(503, "DATABASE_UNAVAILABLE", "Banco de dados indisponível.");
  }
  res.json({ status: "ok" });
});

app.use(notFound);
app.use(errorHandler);
