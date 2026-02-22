// server.js
const { WebSocketServer } = require('ws');

const port = process.env.PORT || 8080;
const wss = new WebSocketServer({ port });

const clients = new Set();

wss.on('connection', (ws) => {
clients.add(ws);
console.log('新连接，当前在线:', clients.size);

ws.on('message', (data) => {
for (const client of clients) {
if (client !== ws && client.readyState === 1) {
client.send(data.toString());
}
}
});

ws.on('close', () => {
clients.delete(ws);
});
});

console.log(`WebSocket server running on port ${port}`);