// server.js
const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve the HTML directly
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Socket.IO Chat</title>
      <style>
        body { font-family: Arial, sans-serif; background: #f2f2f2; text-align: center; }
        #chat-box { width: 300px; height: 300px; margin: auto; background: white; border: 1px solid #ccc; overflow-y: auto; padding: 10px; }
        .message { background: #e6f7ff; padding: 5px; border-radius: 5px; margin: 5px 0; text-align: left; }
        #input-area { display: flex; justify-content: center; margin-top: 10px; }
        #message-input { width: 200px; padding: 5px; }
        #send-btn { padding: 5px 10px; background: #28a745; color: white; border: none; cursor: pointer; }
        #send-btn:hover { background: #218838; }
      </style>
    </head>
    <body>

    <h2>💬 Socket.IO Chat</h2>
    <div id="chat-box"></div>

    <div id="input-area">
      <input type="text" id="message-input" placeholder="Type a message...">
      <button id="send-btn">Send</button>
    </div>

    <script src="/socket.io/socket.io.js"></script>
    <script>
      const socket = io();
      const chatBox = document.getElementById('chat-box');
      const messageInput = document.getElementById('message-input');
      const sendBtn = document.getElementById('send-btn');

      function addMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'message';
        msg.innerText = text;
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      sendBtn.addEventListener('click', () => {
        if (messageInput.value.trim() !== '') {
          socket.emit('chat message', messageInput.value);
          messageInput.value = '';
        }
      });

      messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          sendBtn.click();
        }
      });

      socket.on('chat message', (msg) => {
        addMessage(msg);
      });
    </script>

    </body>
    </html>
  `);
});

// Handle messages
io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

// Start server
http.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
