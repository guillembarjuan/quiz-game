# Comprovació de les pantalles d'accés

Obre `index.html` directament al navegador. No necessita servidor ni mòduls.

| Cas | Resultat esperat |
| --- | --- |
| Nom buit o només espais, amb Enter | Error visible i focus al camp |
| Nom de 21 caràcters | Error de màxim 20 caràcters |
| `  Joan  `, amb Enter | `state.playerName` és `Joan` i salutació `Hola, Joan!` |
| Banc de preguntes buit | Missatge de categories no disponibles |
| Categoria afegida a `QUESTIONS` | Botó amb el seu `label`, sense editar access.js |
| Selecció de categoria | `startGame(state.playerName, clau)` |
| Nom amb etiquetes HTML | Es mostra com a text, sense interpretar HTML |
| Amplades de 390 i 1280 px | Sense desbordament horitzontal |

Verificat amb Chrome automatitzat el 11/11/2026, sense errors de JavaScript.
Les categories i la crida a `startGame` s'han comprovat amb dades i una funció
de prova en memòria: no s'han modificat `questions.js` ni `game.js`.
La partida completa s'ha de comprovar quan els companys integrin les seves parts.

La primera PR (#2) conté mockups i base i està aprovada per Pol i fusionada.
Les pantalles de `feature/access-screens` estan integrades a `dev/joan`,
sincronitzada amb `test`, per a la segona PR. Cal l'aprovació de Pol abans
de fusionar aquesta segona PR cap a `test`.

## Proves del Sprint 3

Provat el 10/12/2026 amb Chrome i `http-server` (port 5500), amb una partida
completa i un nom de 20 caràcters sense espais (`MaximiliaBartomeuSol`).

### Responsiu (#28)

| Amplada | Pantalles | Resultat |
| --- | --- | --- |
| 360 × 740 | nom, tipus, joc, resultats, rànquing | Abans: scroll horitzontal a tipus (375 px) i resultats (386 px) pel nom llarg, i taula del rànquing amb capçaleres tallades. Després: cap scroll horitzontal |
| 768 × 1024 | les 5 | Correcte. Opcions en 2 columnes |
| 1280 × 800 | les 5 | Correcte. Opcions en 2 columnes |
| 740 × 360 (horitzontal) | les 5 | Correcte. Es pot fer scroll vertical i no queda res tapat |

- Tots els botons visibles fan 48 px d'alçada o més.
- Opcions del joc: 1 columna a mòbil i 2 columnes a partir de 48rem.
- Arranjaments: `min-width: 0` i `overflow-wrap: anywhere` a `.card`
  (`base.css`), i al rànquing només es parteix la columna del jugador (`ranking.css`).

### Accessibilitat (#29)

| Comprovació | Resultat |
| --- | --- |
| Lighthouse Accessibility (mòbil i escriptori), abans (`test`) | 100 / 100 |
| Lighthouse Accessibility (mòbil i escriptori), després | 100 / 100 |
| Partida completa només amb teclat (Tab, Enter) | Correcte. Les opcions són `button` |
| Focus visible | Contorn de 3 px a tots els elements (`:focus-visible`) |
| Focus en canviar de pantalla | Salutació dels tipus, pregunta del joc, botó Següent i títol del rànquing |
| `#game-feedback` i `#game-score` | `aria-live="polite"` |
| Error del nom | `role="alert"` |
| Temporitzador | `role="timer"` amb `aria-label` |
| Botó 50:50 | Text entenedor: "50:50 (1 ús per partida)" |
| `prefers-reduced-motion` | Les animacions només s'apliquen amb `no-preference`, i el temporitzador no té transició amb `reduce` |
| Contrast (WCAG AA) a nom, tipus, joc i rànquing | Correcte |

Lighthouse només analitza la primera pantalla. Les altres s'han revisat a mà.

### Pendents dels companys (no són fitxers de Joan)

- **Contrast a `css/results.css` (Miquel):** la insígnia "Correcta"
  (blanc sobre `#2ecc71`, 2,1:1), "Incorrecta" (blanc sobre `#e74c3c`, 3,8:1)
  i "Resposta correcta" (`#d35400`, 3,9:1) no arriben a 4,5:1. Es poden fer
  servir els tokens `--color-success`, `--color-danger` i `--color-danger-text`.
- **Focus en acabar la partida (Miquel, `js/results.js`):** el focus es queda
  al `body`. Es pot posar `tabindex="-1"` a `#results-title` i fer-hi `focus()`.
- **Focus en tornar del rànquing (Pol, `js/ranking.js`):** en tornar a
  resultats, el focus es queda al `body`.
