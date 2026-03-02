const http = require('node:http');

const server = http.createServer((req, res) => {
    const { method, url } = req;

    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
    

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Welcome to the API</h1>');
        return;
    }

    if (method === 'GET' && url === '/api/joke') {
        const body = { 'setup': 'knock knock', 'punchline': `who's there` }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
        return;
    }

    if (method === 'GET') {   
        const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');
        const quantity = parseInt(searchParams.get('quantity'));

        if (pathname === '/api/rollDie'){
            
            if (!quantity) {
                const body = { 'rolls': [Math.floor(Math.random() * 6) + 1] }
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(body));
                return;
            }
            
            const rolls = [];
            
            for (let i = 0; i < quantity; i++) {
                rolls.push(Math.floor(Math.random() * 6) + 1)
            }
            const body = { 'rolls': rolls};
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(body));
            return;
        }
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(8080, () => {
  console.log('Server listening on http://localhost:8080');
});