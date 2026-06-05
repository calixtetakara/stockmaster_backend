import mongoose, { Document, Schema } from 'mongoose';

export interface IItem extends Document {
  name: string;
  quantity: number;
  price: number;
  category: string;
}

const itemSchema = new Schema<IItem>(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true }
  },
  { timestamps: true }
);

export const Item = mongoose.model<IItem>('Item', itemSchema);