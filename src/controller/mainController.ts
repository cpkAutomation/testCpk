//arquivos internos
import type { Response, Request } from 'express'
import { getIO } from '../socket/socket'




export const home = (req: Request, res: Response) => {
    try {


        //socket 
        const io = getIO()
        if (io.listenerCount("connection") >= 1) {
            io.removeAllListeners("connection");
        }
        io.on('connection', (socket: any) => {
            console.log('usuario conectado')

            socket.on('btnOlaMundo', () => {
                console.log('ola mundo')
            })

            socket.on('disconnect', () => {
                console.log('usuario desconectado')
            })

        })


        res.render('main/home')


    } catch (error) {
        console.error('erro ao apresentar essa pagina', error)
    }
}