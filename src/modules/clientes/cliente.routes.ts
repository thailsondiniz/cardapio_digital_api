//Define os endpoints HTTP
import { Router } from 'express';
import { criarClienteController, buscarClientesController, buscarClienteIdController, deletarClienteIdController, atualizarClienteIdController } from './cliente.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { clienteSchema, atualizarClienteSchema } from './cliente.schema.js';


const router = Router();

router.post('/', validate(clienteSchema), criarClienteController)
router.get('/', buscarClientesController)
router.get('/:id', buscarClienteIdController)
router.delete('/:id', deletarClienteIdController)
router.patch('/:id', validate(atualizarClienteSchema), atualizarClienteIdController)


export default router