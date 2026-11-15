// Genera artefacto.html: la web en un solo archivo, lista para publicarla como artefacto de Claude.
// Uso: node construir-artefacto.js   (local.js no se incluye: la versión publicada solo enlaza a FABtv)
const fs = require("fs");
const path = require("path");
const leer = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");
const html = leer("index.html");
const estilo = html.match(/<style>[\s\S]*?<\/style>/)[0];
let cuerpo = html.match(/<body>([\s\S]*)<\/body>/)[1];
cuerpo = cuerpo
  .replace('<script src="partidos.js"></script>', () => "<script>\n" + leer("partidos.js") + "\n</script>")
  .replace('<script src="datos-fab.js"></script>', () => "<script>\n" + leer("datos-fab.js") + "\n</script>")
  .replace(/<script src="(local|demo)\.js"[^>]*><\/script>\n?/g, "");
const salida = '<title>CB La Rambla</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n' + estilo + "\n" + cuerpo.trim() + "\n";
fs.writeFileSync(path.join(__dirname, "artefacto.html"), salida);
console.log("artefacto.html: " + Math.round(salida.length / 1024) + " KB");
