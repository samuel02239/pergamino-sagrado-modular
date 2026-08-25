/**
 * js/data/cards.js
 * ÚNICA fuente de verdad de las cartas.
 * "image" = ruta al archivo en la carpeta local imagenes/, nombrado
 * igual que el id de la carta (ej. imagenes/david_guerrero.png).
 * Si el archivo aún no existe, cardModal.js muestra el emoji como
 * respaldo automático — no hay que tocar código al subir el arte.
 */

const RARITY = {
  COMMON:    { code: "C",   stars: 1, color: "#9AA0A6", label: "Común" },
  UNCOMMON:  { code: "UC",  stars: 2, color: "#4CAF50", label: "Poco común" },
  RARE:      { code: "R",   stars: 3, color: "#3E8FE0", label: "Rara" },
  EPIC:      { code: "EP",  stars: 4, color: "#B36BD4", label: "Épica" },
  LEGENDARY: { code: "LEG", stars: 5, color: "#D4AF37", label: "Legendaria" },
  MYTHIC:    { code: "MIT", stars: 6, color: "#C0392B", label: "Mítica" },
};

/**
 * Fragmentos de mejora necesarios por CADA nivel, según rareza.
 * El costo es fijo en cada mejora (no sube con el nivel) y no hay
 * tope de nivel — se puede seguir mejorando indefinidamente mientras
 * sigan cayendo duplicados de esa carta en los cofres.
 */
const UPGRADE_COST = {
  COMMON: 15,
  UNCOMMON: 10,
  RARE: 8,
  EPIC: 5,
  LEGENDARY: 3,
  MYTHIC: 1,
};

/**
 * Porcentaje de aumento de ESTADÍSTICAS (ataque, defensa, vida, velocidad)
 * que gana la carta en CADA mejora de nivel, según su rareza.
 * Es acumulativo: nivel 3 = base * (1 + bonus)^2, nivel 4 = base * (1 + bonus)^3, etc.
 */
const UPGRADE_BONUS = {
  COMMON: 0.10,     // +10% por mejora
  UNCOMMON: 0.15,   // +15% por mejora
  RARE: 0.20,       // +20% por mejora
  EPIC: 0.25,       // +25% por mejora
  LEGENDARY: 0.30,  // +30% por mejora
  MYTHIC: 0.40,     // +40% por mejora
};

/**
 * Calcula las estadísticas REALES de una carta según su nivel actual,
 * aplicando el bonus acumulado de UPGRADE_BONUS según su rareza.
 * level 1 = estadísticas base (sin bonus).
 */
function getEffectiveStats(card, level) {
  const bonus = UPGRADE_BONUS[card.rarity] || 0;
  const multiplier = Math.pow(1 + bonus, Math.max(0, level - 1));
  return {
    atk: Math.round(card.stats.atk * multiplier),
    def: Math.round(card.stats.def * multiplier),
    hp: Math.round(card.stats.hp * multiplier),
    spd: Math.round(card.stats.spd * multiplier),
  };
}

const ROLE_ICON = {
  attacker: "⚔️", tank: "🛡️", healer: "❤️", support: "✨",
  control: "🏹", dps: "🔥", buffer: "🧙",
};

function img(base) {
  return `imagenes/${base}.png`;
}

const CARDS = [
  {
    id: "david_guerrero",
    characterId: "david",
    name: "David",
    version: "Guerrero",
    rarity: "LEGENDARY",
    role: "dps",
    emoji: "🗡️",
    image: img("david_guerrero"),
    stats: { atk: 950, def: 620, hp: 4800, spd: 88 },
    ability: { name: "Cinco Piedras", desc: "Lanza una piedra con posibilidad de daño crítico." },
    ultimate: { name: "Frente a Goliat", desc: "Gran aumento de ataque contra enemigos de mayor nivel." },
    lore: {
      story: "Pastor que enfrentó a Goliat con una honda y una piedra, y luego fue rey de Israel.",
      verse: "1 Samuel 17:45-47",
      fact: "David derrotó a Goliat sin usar espada ni lanza.",
    },
    synergyTags: ["hombres_de_david", "reyes_de_israel"],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 50, 150],
    owned: true,
  },
  {
    id: "david_joven_pastor",
    characterId: "david",
    name: "David",
    version: "Joven Pastor",
    rarity: "EPIC",
    role: "support",
    emoji: "🐑",
    image: img("david_joven_pastor"),
    stats: { atk: 480, def: 350, hp: 2600, spd: 95 },
    ability: { name: "Cántico del Pastor", desc: "Calma al equipo y restaura algo de vida." },
    ultimate: null,
    lore: {
      story: "Antes de ser guerrero, David cuidaba las ovejas de su padre en Belén.",
      verse: "1 Samuel 16:11-13",
      fact: "Fue el menor de ocho hermanos.",
    },
    synergyTags: ["hombres_de_david"],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 30, 90],
    owned: false,
  },
  {
    id: "josue_conquistador",
    characterId: "josue",
    name: "Josué",
    version: "Conquistador",
    rarity: "RARE",
    role: "tank",
    emoji: "🛡️",
    image: img("josue_conquistador"),
    stats: { atk: 400, def: 780, hp: 5200, spd: 60 },
    ability: { name: "Muros de Jericó", desc: "Reduce el daño recibido por el equipo por 2 turnos." },
    ultimate: null,
    lore: {
      story: "Sucesor de Moisés, condujo la conquista de Canaán.",
      verse: "Josué 1:9",
      fact: "Las murallas de Jericó cayeron tras siete vueltas de los israelitas.",
    },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 25, 75],
    owned: true,
  },
  {
    id: "moises_libertador",
    characterId: "moises",
    name: "Moisés",
    version: "Libertador",
    rarity: "LEGENDARY",
    role: "healer",
    emoji: "🌊",
    image: img("moises_libertador"),
    stats: { atk: 300, def: 500, hp: 5000, spd: 70 },
    ability: { name: "Vara del Mar Rojo", desc: "Cura a todo el equipo un 20% de su vida máxima." },
    ultimate: { name: "Éxodo", desc: "Invulnerabilidad total al equipo durante 1 turno." },
    lore: {
      story: "Liberó al pueblo de Israel de la esclavitud en Egipto.",
      verse: "Éxodo 14:21-22",
      fact: "Dividió el Mar Rojo con su vara.",
    },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 50, 150],
    owned: false,
  },
  {
    id: "daniel_profeta",
    characterId: "daniel",
    name: "Daniel",
    version: "En el Foso",
    rarity: "EPIC",
    role: "buffer",
    emoji: "🦁",
    image: img("daniel_profeta"),
    stats: { atk: 520, def: 610, hp: 3900, spd: 65 },
    ability: { name: "Fe Inquebrantable", desc: "Aumenta la defensa del equipo un 20%." },
    ultimate: null,
    lore: {
      story: "Sobrevivió una noche en el foso de los leones por su fidelidad a Dios.",
      verse: "Daniel 6:22",
      fact: "Los leones no le hicieron ningún daño.",
    },
    synergyTags: ["profetas"],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 30, 90],
    owned: false,
  },
  {
    id: "jonatan_amigo_fiel",
    characterId: "jonatan",
    name: "Jonatán",
    version: "Amigo Fiel",
    rarity: "RARE",
    role: "control",
    emoji: "🏹",
    image: img("jonatan_amigo_fiel"),
    stats: { atk: 560, def: 400, hp: 3100, spd: 100 },
    ability: { name: "Flecha de Alianza", desc: "Aturde al enemigo con mayor ataque." },
    ultimate: null,
    lore: {
      story: "Hijo de Saúl y amigo inseparable de David.",
      verse: "1 Samuel 18:3",
      fact: "Hizo un pacto de lealtad eterna con David.",
    },
    synergyTags: ["hombres_de_david"],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 25, 75],
    owned: true,
  },
  {
    id: "soldado_israelita",
    characterId: "soldado_israelita",
    name: "Soldado",
    version: "Israelita",
    rarity: "COMMON",
    role: "attacker",
    emoji: "🗡️",
    image: img("soldado_israelita"),
    stats: { atk: 220, def: 200, hp: 1800, spd: 70 },
    ability: { name: "Golpe de Lanza", desc: "Ataque básico contra un enemigo." },
    ultimate: null,
    lore: { story: "Soldado del ejército de Israel en las campañas de conquista.", verse: "Josué 6:20", fact: "Los ejércitos de Israel marchaban con el arca del pacto al frente." },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 20, 60],
    owned: false,
  },
  {
    id: "pastor_anonimo",
    characterId: "pastor_anonimo",
    name: "Pastor",
    version: "Del Campo",
    rarity: "COMMON",
    role: "support",
    emoji: "🐑",
    image: img("pastor_anonimo"),
    stats: { atk: 180, def: 220, hp: 2000, spd: 65 },
    ability: { name: "Cayado Protector", desc: "Aumenta ligeramente la defensa del equipo." },
    ultimate: null,
    lore: { story: "Cuidaba los rebaños en los campos de Belén.", verse: "Lucas 2:8", fact: "Los pastores fueron los primeros en recibir la noticia del nacimiento de Jesús." },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 20, 60],
    owned: false,
  },
  {
    id: "levita_musico",
    characterId: "levita_musico",
    name: "Levita",
    version: "Músico del Templo",
    rarity: "UNCOMMON",
    role: "buffer",
    emoji: "🎵",
    image: img("levita_musico"),
    stats: { atk: 260, def: 260, hp: 2400, spd: 75 },
    ability: { name: "Cántico de Alabanza", desc: "Restaura algo de energía al equipo." },
    ultimate: null,
    lore: { story: "Encargado de la música y el canto en el templo de Jerusalén.", verse: "1 Crónicas 15:16", fact: "David organizó coros y músicos levitas para el templo." },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 18, 54],
    owned: false,
  },
  {
    id: "escriba_fiel",
    characterId: "escriba_fiel",
    name: "Escriba",
    version: "Fiel",
    rarity: "UNCOMMON",
    role: "control",
    emoji: "📜",
    image: img("escriba_fiel"),
    stats: { atk: 240, def: 240, hp: 2200, spd: 80 },
    ability: { name: "Palabra Escrita", desc: "Reduce el ataque del enemigo por un turno." },
    ultimate: null,
    lore: { story: "Copista y guardián fiel de las Escrituras.", verse: "Esdras 7:6", fact: "Esdras era escriba diligente en la ley de Moisés." },
    synergyTags: [],
    level: 1, maxLevel: 3, fragments: 0, fragmentsNeeded: [0, 18, 54],
    owned: false,
  },
];