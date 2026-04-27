const socket = io();

const btn = document.getElementById('olaMundo')

btn.addEventListener('click', () => {
    socket.emit('btnOlaMundo')
})
