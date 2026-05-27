const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();

const server = http.createServer(app);

const io = new Server(server);

// client connection
io.on('connection', (socket) => {

    socket.on('user-message', (message) => {
        console.log('message from client', message);

        // send message to all clients
        io.emit('server-message', message);
    });

});

// Serve static files
app.use(express.static(path.resolve("./public")));

server.listen(3000, () => {
    console.log('server running at http://localhost:3000');
});