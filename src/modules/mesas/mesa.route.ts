import { Router } from 'express';
import { criarMesaController, atualizarMesaController, buscarMesaIdController, buscarMesasController, deletarMesaController } from './mesa.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { mesaSchema, atualizarMesaSchema } from './mesa.schema.js';

const router = Router()

router.get('/', buscarMesasController)
router.post('/', validate(mesaSchema), criarMesaController)
router.get('/:id', buscarMesaIdController)
router.patch('/:id', validate(atualizarMesaSchema), atualizarMesaController)
router.delete('/:id', deletarMesaController)

export default router