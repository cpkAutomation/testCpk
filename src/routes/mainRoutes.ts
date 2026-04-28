//arquivos externos
import { Router } from "express"; //importando o router



//arquivos internos
import * as mainController from '../controller/mainController'

//inicializado router
const router = Router()


//rotas
router.get('/', mainController.home)



//exportando router
export default router