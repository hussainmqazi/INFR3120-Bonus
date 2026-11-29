let app = require('./config/app');
let http = require('http');

// Set the port for the website.
let port = process.env.PORT || 3000;
app.set('port', port);

// Start the server.
let server = http.createServer(app);
server.listen(port);
