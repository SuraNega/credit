import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required').max(50),
  password: z.string().min(1, 'Password is required').max(128),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  language: z.enum(['am', 'en']).optional(),
  currentPassword: z.string().max(128).optional(),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').max(128).optional(),
}).refine(
  (data) => {
    // If newPassword is provided, currentPassword must also be provided
    if (data.newPassword && !data.currentPassword) return false;
    return true;
  },
  { message: 'Current password is required when setting a new password', path: ['currentPassword'] }
);
