/**
 * js/score.js
 * Propietari: Pol (polserrano)
 * Puntuació amb bonus pel temps restant i millor puntuació a localStorage.
 *
 * Regla: una resposta correcta val 10 punts + 1 punt per cada segon que quedava.
 * Amb 15 s per pregunta, una resposta feta a l'instant val 25 punts (el màxim).
 * Una resposta incorrecta o amb el temps esgotat val 0.
 */
const Score = (function () {
  const STORAGE_KEY = "quizBestScore";
  const POINTS_PER_CORRECT = 10;
  const MAX_BONUS = 15;

  // Punts d'una resposta. remaining = segons que quedaven en respondre.
  function pointsFor(isCorrect, remaining) {
    if (!isCorrect) { return 0; }
    const seconds = Number.isFinite(remaining) ? Math.floor(remaining) : 0;
    return POINTS_PER_CORRECT + Math.min(Math.max(seconds, 0), MAX_BONUS);
  }

  // Punts màxims possibles d'una partida amb aquest nombre de preguntes.
  function maxPoints(questionCount) {
    return questionCount * (POINTS_PER_CORRECT + MAX_BONUS);
  }

  // Llegeix la millor puntuació. Retorna { name, points, date } o null.
  function getBest() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { return null; }
      const best = JSON.parse(raw);
      const valid = best && typeof best.name === "string" &&
        Number.isInteger(best.points) && best.points >= 0 && typeof best.date === "string";
      return valid ? best : null;
    } catch (error) {
      return null;
    }
  }

  // Desa la puntuació si supera la millor. Retorna { best, isNewBest }.
  function saveBest(name, points) {
    const current = getBest();
    if (!Number.isInteger(points) || points <= 0 || (current && points <= current.points)) {
      return { best: current, isNewBest: false };
    }
    const best = { name: String(name || "Anònim").slice(0, 20), points: points, date: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(best));
    } catch (error) {
      return { best: current, isNewBest: false };
    }
    return { best: best, isNewBest: true };
  }

  // Esborra la millor puntuació desada.
  function clearBest() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Sense localStorage no hi ha res a esborrar.
    }
  }

  return { pointsFor: pointsFor, maxPoints: maxPoints, getBest: getBest, saveBest: saveBest, clearBest: clearBest };
})();
