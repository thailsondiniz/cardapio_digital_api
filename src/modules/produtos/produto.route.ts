import { Router } from 'express';
import { criarProdutoController, buscarProdutoController, buscarProdutoIdController, atualizarProdutoController, deletarProdutoController } from './produto.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { produtoSchema, atualizarProdutoSchema } from './produto.schema.js';
const router = Router()

router.post('/', validate(produtoSchema), criarProdutoController)
router.get('/', buscarProdutoController)
router.get('/:id', buscarProdutoIdController)
router.patch('/:id',validate(atualizarProdutoSchema) ,atualizarProdutoController)
router.delete('/:id', deletarProdutoController)

export default router