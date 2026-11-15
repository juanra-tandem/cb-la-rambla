// Servidor local para ver la web: node servidor.js  →  http://localhost:5190
const http = require("http");
const fs = require("fs");
const path = require("path");

const PUERTO = 5190;
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml" };

http
  .createServer((req, res) => {
    const ruta = decodeURIComponent(req.url.split("?")[0]);
    const archivo = path.join(__dirname, path.normalize(ruta === "/" ? "/index.html" : ruta));
    if (!archivo.startsWith(__dirname)) return res.writeHead(403).end();
    fs.readFile(archivo, (err, datos) => {
      if (err) return res.writeHead(404).end("No encontrado");
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo)] || "application/octet-stream" });
      res.end(datos);
    });
  })
  .listen(PUERTO, () => console.log("Web en http://localhost:" + PUERTO));
