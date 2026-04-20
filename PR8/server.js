const http = require("http");
const fs = require("fs");
const path = require("path");

// Event handling example
const EventEmitter = require("events");
const emitter = new EventEmitter();

// Custom event
emitter.on("fileSaved", () => {
    console.log("Event Triggered: File has been saved!");
});

// Create server
const server = http.createServer((req, res) => {
    let filePath = "";

    if (req.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
    } 
    else if (req.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
    } 
    else if (req.url === "/write") {
        // File operation: write data
        fs.writeFile("data.txt", "Hello from Node.js!", (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error writing file");
            }

            emitter.emit("fileSaved"); // Trigger event
            res.end("File written successfully!");
        });
        return;
    } 
    else {
        res.writeHead(404);
        return res.end("404 Page Not Found");
    }

    // Serve HTML files
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500);
            return res.end("Server Error");
        }

        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
    });
});

// Start server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});