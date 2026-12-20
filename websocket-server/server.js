const { WebSocketServer } = require('ws');

// Start the server on port 8080
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  // Client connection
  console.log('Client connected');

  // Send a welcome message upon connection
  ws.send('Welcome to the Web!');

  // Listen for messages from the client
  ws.on('message', (data) => {
    console.log(`Received: ${data}`);
    // For Touchdeser to use
    ws.send(`Server received from web: ${data}`);
   
  });

  //  client disconnection
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:8080');