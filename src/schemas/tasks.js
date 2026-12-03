import { z } from "zod";

const title = z.string().trim().min(1).max(120);
const done = z.boolean();

export const createTaskSchema = z.strictObject({ title, done: done.optional() });

export const replaceTaskSchema = z.strictObject({ title, done });

export const updateTaskSchema = z
  .strictObject({ title: title.optional(), done: done.optional() })
  .refine((b) => Object.keys(b).length > 0, {
    message: "At least one field is required",
  });