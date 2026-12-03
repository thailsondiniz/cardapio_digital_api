import { Router } from 'express'
import { autenticar} from '../../middlewares/autenticar.js'
import { criarRestauranteController, buscarRestauranteController, deletarRestauranteController, atualizarRestauranteController, buscarRestauranteIdController } from './restaurante.controller.js';
const router = Router();

router.post("/", autenticar, criarRestauranteController)
router.get("/", buscarRestauranteController)
router.get("/:id", autenticar, buscarRestauranteIdController)
router.patch("/:id", autenticar, atualizarRestauranteController)
router.delete("/:id", autenticar, deletarRestauranteController)

export default router;