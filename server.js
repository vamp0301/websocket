
// src/server.js

const http = require("http");
const WebSocket = require("ws");
const app = require("./app");

const server = http.createServer(app);

// Attach WebSocket to HTTP server
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (message) => {
        console.log("Received:", message.toString());
        ws.send("Message received by server");
    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });
});

const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});