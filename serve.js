const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const PORT = 8080;
const DIR = path.join(__dirname, '.');

async function sendFile(res, filePath, contentType) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    } catch (err) {
        res.writeHead(404);
        res.end('Not Found');
    }
}

server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    let filePath = path.join(DIR, url.pathname);
    
    // Handle index.html for root
    if (url.pathname === '/' || url.pathname === '') {
        filePath = path.join(DIR, 'index.html');
    }
    
    // Serve static files
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch(extname) {
        case '.css':
            contentType = 'text/css';
            break;
        case '.js':
            contentType = 'application/javascript';
            break;
        case '.png':
            contentType = 'image/png';
            break;
        case '.jpg':
            contentType = 'image/jpeg';
            break;
        case '.svg':
            contentType = 'image/svg+xml';
            break;
    }
    
    // Try to serve the file
    try {
        await fs.access(filePath);
        await sendFile(res, filePath, contentType);
    } catch (err) {
        // Try index.html if file not found
        if (url.pathname !== '/') {
            const indexPath = path.join(DIR, 'index.html');
            try {
                await fs.access(indexPath);
                await sendFile(res, indexPath, 'text/html');
                return;
            } catch (err) {
                res.writeHead(404);
                res.end('Not Found');
                return;
            }
        }
        
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Serving files from: ${DIR}`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});