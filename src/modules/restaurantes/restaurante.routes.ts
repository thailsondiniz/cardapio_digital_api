import { Router } from 'express'
import { autenticar} from '../../middlewares/autenticar.js'
import { criarRestauranteController } from './restaurante.controller.js';
const router = Router();

router.post("/", autenticar, criarRestauranteController)

export default router;