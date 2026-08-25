/**
 * js/data/synergies.js
 * Combinaciones bíblicas: si el equipo activo contiene a estos characterId,
 * se activa el bono. Igual que cards.js: agregar una sinergia nueva es
 * agregar un objeto aquí, sin tocar la lógica de core/gacha.js ni app.js.
 */
const SYNERGIES = [
  {
    id: "hombres_de_david",
    name: "Hombres de David",
    members: ["david", "jonatan", "joab"],
    bonusLabel: "+15% ataque, +10% velocidad",
    apply: (stats) => ({ ...stats, atk: stats.atk * 1.15, spd: stats.spd * 1.10 }),
  },
  {
    id: "reyes_de_israel",
    name: "Reyes de Israel",
    members: ["david", "salomon", "saul"],
    bonusLabel: "+20% defensa",
    apply: (stats) => ({ ...stats, def: stats.def * 1.20 }),
  },
  {
    id: "profetas",
    name: "Profetas",
    members: ["elias", "eliseo", "daniel"],
    bonusLabel: "+25% poder de habilidades",
    apply: (stats) => ({ ...stats, abilityPower: (stats.abilityPower || 1) * 1.25 }),
  },
];
