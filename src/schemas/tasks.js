import { z } from 'zod';

export const createTaskSchema = z
  .object({
    title: z
      .string({ required_error: 'Title is required' })
      .trim()
      .min(1, 'Title cannot be empty')
      .max(100, 'Title must be 100 characters or fewer'),
    description: z
      .string()
      .trim()
      .max(500, 'Description must be 500 characters or fewer')
      .optional(),
    status: z
      .enum(['pending', 'in_progress', 'completed'])
      .optional()
      .default('pending'),
    priority: z
      .enum(['low', 'medium', 'high'])
      .optional()
      .default('medium'),
  })
  .strict();

export const updateTaskSchema = createTaskSchema.partial().strict();
