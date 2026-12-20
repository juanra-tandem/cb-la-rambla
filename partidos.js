// Partidos del CB La Rambla (La Rambla Ciudad Alfarera) en FABtv.
// Para añadir un partido, copia un bloque y cambia los datos.
//   fecha:      "AAAA-MM-DDTHH:MM" (hora local)
//   local:      true si se juega en La Rambla
//   resultado:  opcional, por ejemplo { nuestro: 69, rival: 67 }
//   fabtv:      identificador del partido (lo último de la dirección fabtv.es/es/game/...)
const EQUIPO = "La Rambla Ciudad Alfarera";
// Escudo del club (archivo de esta carpeta).
const ESCUDO = "escudo.png";
const CLUB_FABTV = "https://www.fabtv.es/es/club/la-rambla-ciudad-alfarera-2";

const PARTIDOS = [
  {
    fecha: "2026-12-19T20:25",
    rival: "CB San Fernando",
    local: false,
    categoria: "N1 Masculina",
    resultado: { nuestro: 76, rival: 89 },
    fabtv: "6b1dd2dad88fe8b769583ce0",
  },
  {
    fecha: "2026-12-12T18:25",
    rival: "CD Gines Baloncesto",
    local: true,
    categoria: "N1 Masculina",
    resultado: { nuestro: 64, rival: 79 },
    fabtv: "6b14983ad54056213f9e551d",
  },
  {
    fecha: "2026-12-02T21:25",
    rival: "CB Utrera",
    local: true,
    categoria: "N1 Masculina",
    fabtv: "6b0769084060d08d92e024ae",
  },
  {
    fecha: "2026-11-21T18:25",
    rival: "Viso UCAL Lucena",
    local: true,
    categoria: "N1 Masculina",
    fabtv: "6af8e8c344f70f0c453579dd",
  },
  {
    fecha: "2026-11-15T18:25",
    rival: "CB Alcalá Caja'87",
    local: true,
    categoria: "N1 Masculina",
    fabtv: "6af0ffdd05ce3acf758f9208",
  },
  {
    fecha: "2026-11-07T19:25",
    rival: "CB Puerto Real",
    local: false,
    categoria: "N1 Masculina",
    resultado: { nuestro: 61, rival: 57 },
    fabtv: "6ae673c207cba18d267a6ff0",
  },
  {
    fecha: "2026-10-25T18:55",
    rival: "CB Cimbis",
    local: true,
    categoria: "N1 Masculina",
    resultado: { nuestro: 101, rival: 92 },
    fabtv: "6ad54235982fc701cdf82818",
  },
  {
    fecha: "2026-10-09T21:25",
    rival: "Equipamientos Mohedano CDB Cabra",
    local: true,
    categoria: "N1 Masculina",
    resultado: { nuestro: 92, rival: 76 },
    fabtv: "6ac029e9e54be278e1d9bc8e",
  },
  {
    fecha: "2026-10-03T18:55",
    rival: "CB Puente Genil Codimar Basket Genil",
    local: false,
    categoria: "N1 Masculina",
    resultado: { nuestro: 85, rival: 79 },
    fabtv: "6ab841078775e6f416079f9c",
  },
];
