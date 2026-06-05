import { Item, IItem } from '../models/Item';
import { Document } from 'mongoose';

export const getAllItems = async () => {
  return await Item.find().sort({ createdAt: -1 });
};

export const createItem = async (data: Omit<IItem, keyof Document>) => {
  const item = new Item(data);
  await item.save();
  return item;
};

export const updateItem = async (id: string, updates: Partial<IItem>) => {
  const item = await Item.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  if (!item) throw new Error('Item not found');
  return item;
};

export const deleteItem = async (id: string) => {
  const item = await Item.findByIdAndDelete(id);
  if (!item) throw new Error('Item not found');
};

export const adjustStock = async (id: string, delta: number) => {
  const item = await Item.findById(id);
  if (!item) throw new Error('Item not found');
  const newQuantity = Math.max(0, item.quantity + delta);
  item.quantity = newQuantity;
  await item.save();
  return item;
};