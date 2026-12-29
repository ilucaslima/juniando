import { z } from "zod";
import { HttpError } from "./errors";

/** Valida dados da requisição. Se forem inválidos, a API responde 400 com os campos. */
export function validate<T extends z.ZodType>(schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  throw new HttpError(
    400,
    "VALIDATION_ERROR",
    "Dados inválidos.",
    result.error.issues.map(({ path, message }) => ({ field: path.join("."), message })),
  );
}
