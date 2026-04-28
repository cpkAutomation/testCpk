//arquivos externos
const express = require('express')
const { createServer } = require("node:http");
import { engine } from "express-handlebars";
import path from "node:path";
import dotenv from 'dotenv'

//arquivos internos
import { initSocket } from './socket/socket'
const mainRoutes = require('./routes/mainRoutes').default

//dotenv
dotenv.config()

//inicializa servidor
const server = express()
const httpServer = createServer(server);
const io = initSocket(httpServer)


// Configurações da template engine
server.engine("handlebars", engine());
server.set("view engine", "handlebars");
server.set("views", path.join(__dirname, "../public/views"));


//public
server.use(express.static(path.join(__dirname, "../public")))
server.use(express.static(path.join(__dirname, '../public/views/partials')))


//rotas
server.use(mainRoutes)

//listener
httpServer.listen(6001, () => {
    console.log('servidor rodando na porta 6001')
})