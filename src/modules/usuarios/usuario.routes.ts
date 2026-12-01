import { Router } from 'express';
import { criarUsuarioController, buscarUsuariosController, atualizarUsuarioController, buscarUsuarioIdController, deletarUsuarioController } from './usuario.controller.js';
import { validate }  from '../../middlewares/validate.middleware.js'
import { usuarioSchema, atualizarUsuarioSchema } from './usuario.schema.js';

const router = Router()

router.post('/', validate(usuarioSchema), criarUsuarioController)
router.get('/', buscarUsuariosController)
router.get('/:id', buscarUsuarioIdController)
router.patch('/:id', validate(atualizarUsuarioSchema), atualizarUsuarioController)
router.delete('/:id', deletarUsuarioController)

export default router