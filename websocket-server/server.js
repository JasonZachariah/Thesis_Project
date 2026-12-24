const { WebSocketServer, WebSocket } = require('ws');

// Start the server on port 8080
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  // Client connection
  console.log('Client connected');

  // Listen for messages from the client
  ws.on('message', (data) => {
    const message = data.toString();
    console.log(`Received: ${message}`);
    // Send to other clients
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  //  client disconnection
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:8080');