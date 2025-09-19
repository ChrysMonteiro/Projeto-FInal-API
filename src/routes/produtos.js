import { Router } from 'express';
import auth from '../middlewares/auth.js';
import { listProdutos, createProduto } from '../controllers/produtoController.js';
const router = Router();
router.get('/', auth, listProdutos);
router.post('/', auth, createProduto);
export default router;
