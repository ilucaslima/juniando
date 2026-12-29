import type { ErrorRequestHandler, RequestHandler } from "express";

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
  }
}

export const notFound: RequestHandler = () => {
  throw new HttpError(404, "NOT_FOUND", "Rota não encontrada.");
};

function toHttpError(err: unknown): HttpError {
  if (err instanceof HttpError) return err;

  // Erros do próprio Express, como JSON malformado ou corpo grande demais
  const status = err instanceof Error && "status" in err ? err.status : undefined;
  if (typeof status === "number" && status >= 400 && status < 500) {
    return new HttpError(status, "BAD_REQUEST", "Requisição inválida.");
  }

  return new HttpError(500, "INTERNAL_ERROR", "Erro interno.");
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  const { status, code, message, details } = toHttpError(err);
  if (status >= 500) console.error(err);
  if (res.headersSent) return next(err);

  res.status(status).json({ error: { code, message, details } });
};
