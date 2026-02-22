// server.js
const http = require('http');
const { WebSocketServer } = require('ws');

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
res.writeHead(200, { 'Content-Type': 'text/plain' });
res.end('WebSocket服务器正在运行');
});

const wss = new WebSocketServer({ server });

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

server.listen(port, () => {
控制台.日志(`服务器正在端口${port}`);
});
