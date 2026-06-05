import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './config/database';
import { User } from './models/User';
import { Item } from './models/Item';

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  await Item.deleteMany({});

  await User.create([
    { email: 'admin@stockmaster.com', password: 'admin123', role: 'admin' },
    { email: 'employe@stockmaster.com', password: 'employe123', role: 'employe' }
  ]);

  await Item.create([
    { name: 'Stylo', quantity: 12, price: 1.5, category: 'Fourniture' },
    { name: 'Cahier', quantity: 3, price: 2.8, category: 'Fourniture' },
    { name: 'Souris', quantity: 8, price: 15.0, category: 'Informatique' },
    { name: 'Clavier', quantity: 2, price: 25.0, category: 'Informatique' },
    { name: 'Ramette A4', quantity: 4, price: 5.5, category: 'Papeterie' }
  ]);

  console.log('Seed completed');
  process.exit(0);
};

seed();