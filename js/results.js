/**
* js/results.js
* Propietari: Miquel Vico
* Gestió de la pantalla de resultats i navegació posterior.
*/
/** Crea un element amb classe i text. Sempre textContent: mai innerHTML. */
function makeResultElement(tag, className, text) {
const element = document.createElement(tag);
if (className) { element.className = className; }
if (text !== undefined) { element.textContent = text; }
return element;
}
/** Pinta una pregunta de la llista de resultats. */
function renderResultItem(item, index) {
const itemDiv = makeResultElement("div", "results__item " +
(item.isCorrect ? "results__item--correct" : "results__item--incorrect"));
itemDiv.appendChild(makeResultElement("div", "results__question-text", (index + 1) + ". " + item.text));
const info = makeResultElement("div", "results__answer-info");
info.appendChild(makeResultElement("span","results__badge " + (item.isCorrect ? "results__badge--ok" : "results__badge--fail"),
item.isCorrect ? "Correcta" : "Incorrecta"));
info.appendChild(document.createTextNode(" La teva resposta: "));
info.appendChild(makeResultElement("strong", "", item.chosen !== null ? item.chosen : "Temps esgotat"));
if (typeof item.points === "number") {
info.appendChild(document.createTextNode(" (" + item.points + " punts)"));
}
itemDiv.appendChild(info);
if (!item.isCorrect) {
const solution = makeResultElement("div", "results__correct-solution", "Resposta correcta: ");
solution.appendChild(makeResultElement("strong", "", item.correct));
itemDiv.appendChild(solution);
}
return itemDiv;
}
/** Text de la puntuació i de la millor puntuació (score.js del Pol). */
function renderResultPoints(result) {
const pointsEl = document.getElementById("results-points");
if (!pointsEl) { return; }
pointsEl.replaceChildren();
if (typeof result.points !== "number") { return; }
const max = typeof result.maxPoints === "number" ? " de " + result.maxPoints : "";
pointsEl.appendChild(makeResultElement("span", "results__points-total",
"Has fet " + result.points + max + " punts amb el bonus de temps."));
if (result.isNewBest) {
pointsEl.appendChild(makeResultElement("span", "results__points-best", " Nou rècord!"));
} else if (result.best && typeof result.best.points === "number") {
pointsEl.appendChild(makeResultElement("span", "results__points-best",
" Millor puntuació: " + result.best.points + " punts (" + result.best.name + ")."));
}
}
/**
* Mostra els resultats finals del joc.
* @param {Object} result - Objecte de resultat.
* @param {string} result.name - Nom de l'usuari.
* @param {string} result.category - Clau de la categoria jugada.
* @param {number} result.score - Nombre d'encerts.
* @param {number} result.total - Nombre total de preguntes.
* @param {Array} result.answers - Llista de respostes: [{ text, chosen, correct, isCorrect, points }]
* @param {number} [result.points] - Punts amb bonus de temps (score.js).
* @param {number} [result.maxPoints] - Punts màxims possibles.
* @param {Object|null} [result.best] - Millor puntuació { name, points, date }.
* @param {boolean} [result.isNewBest] - true si aquesta partida és un rècord nou.
*/
function showResults(result) {
const summaryEl = document.getElementById("results-summary");
const listEl = document.getElementById("results-list");
if (!summaryEl || !listEl) { return; }
// 1. Resum de la partida
summaryEl.textContent = result.name + ", has encertat " + result.score + " de " + result.total;
// 2. Punts amb bonus i millor puntuació
renderResultPoints(result);
// 3. Detall de cada pregunta
listEl.replaceChildren();
result.answers.forEach(function (item, index) {
listEl.appendChild(renderResultItem(item, index));
});
// 4. Desar la partida al rànquing i mostrar la posició aconseguida
const rankingEl = document.getElementById("results-ranking");
if (typeof Ranking !== "undefined") {
const position = Ranking.add(result);
if (rankingEl) {
rankingEl.textContent = position ?
"Has quedat al lloc " + position + " del rànquing!" :
"Aquesta vegada no has entrat al top 10 del rànquing.";
}
}
// 5. Mostrar la pantalla de resultats
showScreen("screen-results");
}
// Inicialització dels esdeveniments dels botons
document.addEventListener("DOMContentLoaded", function () {
const btnRestart = document.getElementById("btn-restart");
const btnExit = document.getElementById("btn-exit");
if (btnRestart) {
btnRestart.addEventListener("click", function () {
showScreen("screen-types");
});
}
if (btnExit) {
btnExit.addEventListener("click", function () {
if (typeof state !== "undefined") {
state.playerName = "";
}
showScreen("screen-welcome");
});
}
});