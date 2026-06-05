import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middleware/authMiddleware';
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
  adjustStock
} from '../controllers/itemController';

const router = Router();
router.use(authenticate);
router.get('/', getItems);
router.post('/', authorizeAdmin, createItem);
router.put('/:id', authorizeAdmin, updateItem);
router.delete('/:id', authorizeAdmin, deleteItem);
router.patch('/:id/stock', adjustStock);

export default router;