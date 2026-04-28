//arquivos externos
import type { Response, Request } from 'express'

//arquivos internos
import { getIO } from '../socket/socket'
import { getDados } from '../helper/dados'




export const home = (req: Request, res: Response) => {
    try {

        const limites = {
            temp: { min: 15, max: 30 },
            umid: { min: 20, max: 80 },
            press: { min: 800, max: 980 }
        }


        const dados = getDados()
        //
        const condicoes = {
            ...dados,
            timeStamp: new Date().toLocaleString()
        }

        //socket 
        const io = getIO()
        if (io.listenerCount("connection") >= 1) {
            io.removeAllListeners("connection");
        }
        io.on('connection', (socket: any) => {
            console.log('usuario conectado')

            socket.on('atualizaCondicões', () => {
                const newData = getDados()
                const data = {
                    ...newData,
                    timeStamp: new Date().toLocaleString()
                }

                socket.emit('atualizaDados', data)

            })

            socket.on('disconnect', () => {
                console.log('usuario desconectado')
            })

        })


        res.render('main/home', {
            condicoes
        })


    } catch (error) {
        console.error('erro ao apresentar essa pagina', error)
    }
}

