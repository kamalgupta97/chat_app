const express = require('express')
const http =require('http')
const app = express()
const {userJoin,getGroupUsers,userLeave} = require('./utils/users')
const {formateMessage} = require('./utils/message')
const server = http.createServer(app)

const socketio = require('socket.io')
// const { Socket } = require('dgram')

const io = socketio(server,{
    cors:{
        origin:"http://localhost:3000",
        methods:["GET","POST"]
    }
})

require('./routes')(app)

io.on('connection', socket => {
    let room
    let name

    function updateMembers() {
        io.to(room).emit('groupUsers', { group: room, users: getGroupUsers(room) })
    }

    function leave() {
        if (!room) return
        socket.leave(room)
        userLeave(socket.id)
        updateMembers()
        room = null
    }

    socket.on('joinGroup', ({ username, group } = {}) => {
        if (typeof username !== 'string' || !username.trim() || typeof group !== 'string' || !group) return
        leave()
        room = group
        name = username.trim()
        userJoin(socket.id, name, room)
        socket.join(room)
        socket.emit('message', { text: `Welcome to #${room}` })
        socket.to(room).emit('message', { text: `${name} joined the room` })
        updateMembers()
    })

    socket.on('chatMessage', text => {
        if (!room || typeof text !== 'string' || !text.trim()) return
        io.to(room).emit('message', { ...formateMessage(name, text.trim()), socketId: socket.id })
    })
    socket.on('leaveGroup', leave)
    socket.on('disconnect', leave)
})

server.listen(3001, 'localhost', () => console.log('Listening on port 3001'))
