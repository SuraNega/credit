import { z } from 'zod';

const MAX_AMOUNT = 999999999.99; // fits DECIMAL(12, 2)

export const createCreditSchema = z.object({
  item: z.string().trim().min(1, 'Item name is required').max(200),
  amount: z.coerce.number().positive('Amount must be greater than 0').max(MAX_AMOUNT),
  credit_date: z.string().datetime().optional(),
  due_date: z.string().datetime().optional().nullable(),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export const updateCreditSchema = z.object({
  item: z.string().trim().min(1).max(200).optional(),
  amount: z.coerce.number().positive('Amount must be greater than 0').max(MAX_AMOUNT).optional(),
  due_date: z.string().datetime().optional().nullable(),
  status: z.enum(['unpaid', 'partial', 'paid']).optional(),
  notes: z.string().trim().max(1000).optional().nullable(),
});
