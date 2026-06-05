import { User } from '../models/User';
import jwt from 'jsonwebtoken';
import { env } from '../utils/validateEnv';

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');
  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error('Invalid credentials');
  const token = jwt.sign({ id: user._id, role: user.role }, env.JWT_SECRET, { expiresIn: '1d' });
  return {
    token,
    user: { id: user._id, email: user.email, role: user.role }
  };
};