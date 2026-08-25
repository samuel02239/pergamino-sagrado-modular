/**
 * js/chests.js — lógica exclusiva de cofres.html
 * Depende de: CARDS/RARITY/UPGRADE_COST (data/cards.js), State (core/state.js),
 * GachaSystem (core/gacha.js).
 */
function rarityColorChest(rarityKey) { return RARITY[rarityKey]?.color || "#D4AF37"; }

// Esta página no incluye cardModal.js, así que el marco de imagen
// de la revelación (.cd-art dentro de .reveal-card) se estiliza aquí mismo.
(function injectRevealArtStyles() {
  if (document.getElementById("reveal-art-style")) return;
  const style = document.createElement("style");
  style.id = "reveal-art-style";
  style.textContent = `
    .reveal-card .cd-art { overflow: hidden; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.15); }
    .reveal-card .cd-art img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .reveal-card .cd-art-emoji { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 64px; }
  `;
  document.head.appendChild(style);
})();

const ChestFlow = {
  cost: { wood: { gold: 100 }, silver: { gold: 400 }, king: { gems: 50 } },

  open(chestType) {
    const cost = this.cost[chestType];
    if (cost.gold && State.gold < cost.gold) return alert("No tienes suficiente oro. Ve a Preguntas Bíblicas para ganar más.");
    if (cost.gems && State.gems < cost.gems) return alert("No tienes suficientes gemas.");

    const overlay = document.getElementById("pergamino-overlay");
    overlay.innerHTML = `
      <div class="scroll-seal" id="seal-tap">📜</div>
      <div class="tap-hint">Toca el pergamino para romper el sello</div>`;
    overlay.classList.add("active");

    document.getElementById("seal-tap").onclick = () => {
      if (cost.gold) State.spendGold(cost.gold);
      if (cost.gems) State.spendGems(cost.gems);

      const { card, rarity } = GachaSystem.openChest(chestType, State.pity);
      // ANTES: aquí solo se hacía State.owned.add(card.id) directo.
      // Se centraliza en State.addCardCopy() para que SIEMPRE quede
      // guardado (owned + nivel + fragmentos) de la misma forma en
      // todas las páginas, y para manejar duplicados como mejora.
      const result = State.addCardCopy(card);
      this.reveal(card, rarity, result, overlay);
    };
  },

  reveal(card, rarity, result, overlay) {
    const msg = result.isNew
      ? "¡Carta nueva desbloqueada!"
      : result.leveledUp
        ? `¡Mejora! ${card.name} subió a Nivel ${result.level} (${result.fragments}/${result.cost} fragmentos)`
        : `Fragmento de mejora +1 — Nivel ${result.level} (${result.fragments}/${result.cost})`;

    overlay.innerHTML = `
      <div class="reveal-rarity" style="--rarity-color:${rarityColorChest(rarity)}">${RARITY[rarity].label.toUpperCase()}</div>
      <div class="reveal-card">
        <div class="cd-art" style="--rarity-color:${rarityColorChest(rarity)}">
          <img src="${card.image}" alt="${card.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="cd-art-emoji" style="display:none;">${card.emoji}</div>
        </div>
        <div class="name">${card.name} — ${card.version}</div>
        <div style="color:var(--ink-dim);font-size:13px;margin-top:4px">
          ${msg}
        </div>
      </div>
      <button class="reveal-continue" onclick="ChestFlow.close()">Continuar</button>`;
  },

  close() {
    document.getElementById("pergamino-overlay").classList.remove("active");
    renderPity();
  },
};

function renderPity() {
  document.getElementById("pity-epic").textContent = Math.max(0, 9 - State.pity.sinceEpic);
  document.getElementById("pity-leg").textContent = Math.max(0, 49 - State.pity.sinceLegendary);
}

// Antes: document.addEventListener("DOMContentLoaded", () => setTimeout(renderPity, 0))
// Ahora escucha "state:ready", que se dispara justo cuando State ya cargó
// localStorage — sin depender de un setTimeout(0) que podía (en teoría)
// ejecutarse antes de tiempo.
document.addEventListener("state:ready", renderPity);
