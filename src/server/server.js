// server/server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }, // restrict in production
});

// In-memory store (replace with DB in production)
let messages = []; // { id, from, to, text, timestamp }

io.on("connection", (socket) => {
  console.log("socket connected:", socket.id);

  // Join room for a username (so we can emit to that user)
  socket.on("join", (username) => {
    if (!username) return;
    socket.join(username);
    console.log(`${username} joined room ${username}`);
  });

  // send private message
  socket.on("private_message", (msg) => {
    // msg = { from, to, text }
    const envelope = {
      id: Date.now(),
      from: msg.from,
      to: msg.to,
      text: msg.text,
      timestamp: new Date().toISOString(),
    };

    // persist in-memory
    messages.push(envelope);

    // Emit to recipient's room and sender (so both see it)
    io.to(msg.to).emit("message_received", envelope);
    io.to(msg.from).emit("message_received", envelope);
  });

  // Optionally send chat history when requested
  socket.on("get_conversation_with", ({ userA, userB }) => {
    const convo = messages.filter(
      (m) =>
        (m.from === userA && m.to === userB) || (m.from === userB && m.to === userA)
    );
    socket.emit("conversation_history", convo);
  });

  socket.on("disconnect", () => {
    console.log("socket disconnected:", socket.id);
  });
});

// lightweight HTTP endpoint to get all messages (for admin/debug)
app.get("/messages", (req, res) => {
  res.json(messages);
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Socket.IO server running on ${PORT}`));
