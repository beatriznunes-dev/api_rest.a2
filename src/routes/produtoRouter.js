import { Router } from 'express';
import ProdutoController from '../controllers/ProdutoController.js';

const router = Router();
const controller = new ProdutoController();

router.get('/', controller.listarTodos);
router.get('/:id', controller.buscarPorId);
router.post('/', controller.criar);
router.put('/:id', controller.atualizar);

export default router;
