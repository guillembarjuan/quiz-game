/**
 * js/ranking.js
 * Propietari: Pol Serrano
 * Rànquing de partides: es desa al localStorage del navegador.
 */
const Ranking = (function () {
  const STORAGE_KEY = "quizRanking";
  const MAX_ENTRIES = 10;
  let previousScreen = "screen-types";
  let lastDate = null;

  // Comprova que una entrada desada té el format correcte
  function isValid(entry) {
    return entry
      && typeof entry.name === "string"
      && typeof entry.category === "string"
      && typeof entry.date === "string"
      && Number.isFinite(entry.score)
      && Number.isFinite(entry.total)
      && entry.total > 0;
  }

  // Llegeix la llista del localStorage (si hi ha cap error, torna una llista buida)
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data.filter(isValid) : [];
    } catch (error) {
      return [];
    }
  }

  function save(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
      // Si el navegador no deixa desar, el joc continua igualment
    }
  }

  // Més percentatge d'encerts primer; a igualtat, el més antic primer
  function sortList(list) {
    return list.slice().sort(function (a, b) {
      const diff = b.score / b.total - a.score / a.total;
      if (diff !== 0) { return diff; }
      if (a.date === b.date) { return 0; }
      return a.date < b.date ? -1 : 1;
    });
  }

  function get() {
    return sortList(load()).slice(0, MAX_ENTRIES);
  }

  // Desa una partida. Rep l'objecte que ja rep showResults().
  // Retorna la posició (1 a 10) o null si no entra al top 10.
  function add(result) {
    const category = (typeof QUESTIONS !== "undefined" && QUESTIONS[result.category])
      ? QUESTIONS[result.category].label
      : String(result.category);
    const entry = {
      name: String(result.name || "Anònim").slice(0, 20),
      category: category,
      score: result.score,
      total: result.total,
      date: new Date().toISOString()
    };
    if (!isValid(entry)) { return null; }
    const list = sortList(load().concat(entry)).slice(0, MAX_ENTRIES);
    save(list);
    const index = list.indexOf(entry);
    lastDate = index >= 0 ? entry.date : null;
    return index >= 0 ? index + 1 : null;
  }

  function clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Res a fer
    }
    lastDate = null;
  }

  function makeCell(tag, text, className) {
    const cell = document.createElement(tag);
    cell.textContent = text;
    if (className) { cell.className = className; }
    return cell;
  }

  // Pinta la taula (sempre amb textContent, mai amb innerHTML)
  function render() {
    const body = document.getElementById("ranking-body");
    const table = document.getElementById("ranking-table");
    const empty = document.getElementById("ranking-empty");
    if (!body) { return; }
    const list = get();
    body.innerHTML = "";
    list.forEach(function (entry, index) {
      const row = document.createElement("tr");
      if (entry.date === lastDate) { row.classList.add("ranking__row--latest"); }
      row.appendChild(makeCell("td", String(index + 1), "ranking__pos"));
      row.appendChild(makeCell("td", entry.name));
      row.appendChild(makeCell("td", entry.category));
      row.appendChild(makeCell("td", entry.score + " / " + entry.total));
      row.appendChild(makeCell("td", new Date(entry.date).toLocaleDateString("ca-ES")));
      body.appendChild(row);
    });
    if (table) { table.hidden = list.length === 0; }
    if (empty) { empty.hidden = list.length > 0; }
  }

  // Obre la pantalla del rànquing i recorda d'on venim per poder tornar
  function show() {
    const current = document.querySelector(".screen.active");
    if (current && current.id !== "screen-ranking") { previousScreen = current.id; }
    render();
    showScreen("screen-ranking");
    const title = document.getElementById("ranking-title");
    if (title) { title.focus(); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-ranking-open]").forEach(function (button) {
      button.addEventListener("click", show);
    });
    const back = document.getElementById("btn-ranking-back");
    if (back) {
      back.addEventListener("click", function () { showScreen(previousScreen); });
    }
    const clearButton = document.getElementById("btn-ranking-clear");
    if (clearButton) {
      clearButton.addEventListener("click", function () {
        if (window.confirm("Segur que vols esborrar tot el rànquing?")) {
          clear();
          render();
        }
      });
    }
  });

  return { add: add, get: get, clear: clear, render: render, show: show };
})();
