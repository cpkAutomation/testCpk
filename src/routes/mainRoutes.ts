//arquivos externos
import { Router } from "express"; //importando o router



//arquivos internos
import * as mainController from '../controller/mainController'


const router = Router()


router.get('/', mainController.home)



export default router