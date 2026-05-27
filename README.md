# Real-Time Chat App using Socket.IO

A simple real-time chat application built with Node.js, Express, and Socket.IO.

## Features

- Real-time messaging
- Socket.IO communication
- Broadcast messages to all users
- Simple frontend UI
- Express server setup

---

# Tech Stack

- Node.js
- Express.js
- Socket.IO
- HTML
- JavaScript

---

# Project Structure

```bash
project/
│
├── public/
│   └── index.html
│
├── server.js
├── package.json
└── README.md
Installation
<img width="1191" height="915" alt="image" src="https://github.com/user-attachments/assets/035136de-3d4a-4d41-9522-48a6a666c276" />

Clone the repository:

git clone [YOUR_GITHUB_REPO_URL](https://github.com/rajavinash123/WebSocke)

Move into the project folder:

cd project-name

Install dependencies:

npm install
Run the Project
node server.js

Server will run on:

http://localhost:3000
Dependencies

Install manually if needed:

npm install express socket.io
Socket.IO Concepts Used
Connection
emit()
on()
Broadcasting
Real-time communication
Server Code Flow
Client connects to server
Client sends message using socket.emit()
Server receives message using socket.on()
Server broadcasts message using io.emit()
All connected clients receive the message
Deployment

Recommended platforms:

Render
Railway
Author
Avinash Kumar
