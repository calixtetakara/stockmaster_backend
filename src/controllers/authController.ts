import { Request, Response, NextFunction } from 'express';
import { loginUser } from '../services/authService';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const result = await loginUser(email, password);
    res.json(result);
  } catch (err) {
    if (err instanceof z.ZodError) {
      // Utiliser err.issues (Zod v3+) au lieu de err.errors
      res.status(400).json({ message: 'Validation error', errors: err.issues });
    } else {
      next(err);
    }
  }
};