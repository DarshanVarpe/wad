const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    // API
    if (req.url === "/api/products") {
        fs.readFile("products.json", (err, data) => {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(data);
        });
    }

    // HTML page
    else if (req.url === "/") {
        fs.readFile("index.html", (err, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

});

server.listen(3002, () => {
    console.log("Server running at http://localhost:3002");
});