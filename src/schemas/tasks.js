import { z } from 'zod';

export const createTaskSchema = z
  .object({
    title: z.string().trim().min(1, 'title is required'),
    done: z.boolean().optional().default(false),
  })
  .strict();

export const replaceTaskSchema = z
  .object({
    title: z.string().trim().min(1, 'title is required'),
    done: z.boolean(),
  })
  .strict();

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1, 'title must be a non-empty string').optional(),
    done: z.boolean().optional(),
  })
  .strict()
  .refine((data) => data.title !== undefined || data.done !== undefined, {
    message: 'send at least one of: title, done',
  });
