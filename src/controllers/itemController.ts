import { Request, Response, NextFunction } from 'express';
import * as itemService from '../services/itemService';
import { z } from 'zod';

const itemSchema = z.object({
  name: z.string().min(1),
  quantity: z.number().min(0),
  price: z.number().min(0),
  category: z.string().min(1),
});

const updateItemSchema = itemSchema.partial();
const stockDeltaSchema = z.object({ delta: z.number() });

export const getItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await itemService.getAllItems();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const createItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = itemSchema.parse(req.body);
    const item = await itemService.createItem(data);
    res.status(201).json(item);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ message: 'Validation error', errors: err.issues });
    } else {
      next(err);
    }
  }
};

export const updateItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string; // Convertir en string
    const updates = updateItemSchema.parse(req.body);
    const item = await itemService.updateItem(id, updates);
    res.json(item);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ message: 'Validation error', errors: err.issues });
    } else {
      next(err);
    }
  }
};

export const deleteItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    await itemService.deleteItem(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const adjustStock = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    const { delta } = stockDeltaSchema.parse(req.body);
    const item = await itemService.adjustStock(id, delta);
    res.json(item);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ message: 'Validation error', errors: err.issues });
    } else {
      next(err);
    }
  }
};