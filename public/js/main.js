const socket = io();

const btn = document.getElementById('btnAtualizar')
const campoTemp = document.getElementById('temperatura')
const campoPress = document.getElementById('pressao')
const campoUmid = document.getElementById('umidade')
const timeStamp = document.getElementById('timestamp')



btn.addEventListener('click', () => {
    socket.emit('atualizaCondicoes')
})

socket.on('atualizaDados', (dados) => {
    campoTemp.textContent = dados.temp
    campoPress.textContent = dados.press
    campoUmid.textContent = dados.umid
    timeStamp.textContent = dados.timeStamp
})