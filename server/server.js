const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/productivity");

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

// SOCKET.IO
io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("activity", (data) => {
        io.emit("update", data); // realtime update
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});
app.use("/api/auth", require("./routes/auth"));
// ROUTES
app.use("/api/activity", require("./routes/activity"));

server.listen(5000, () => {
    console.log("Server running on port 5000");
});