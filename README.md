# Quiz Trivial

## Propòsit

Joc de preguntes tipus trivial fet amb HTML, CSS i JavaScript (sense frameworks). És la pràctica del mòdul Projecte Web & GitHub del DAM per treballar en equip amb Git/GitHub i amb la metodologia Scrum/Kanban (GitHub Projects).

## Equip

| Nom | Usuari de GitHub | Part |
|-----|------------------|------|
| Guillem Barjuan | [guillembarjuan](https://github.com/guillembarjuan) | Git, organització, temporitzador i integració |
| Miquel | [miguelvico](https://github.com/miguelvico) | Requisits, banc de preguntes, resultats i tornar a jugar |
| Joan | [joanosunaa](https://github.com/joanosunaa) | Mockup, estils base, pantalles de nom i tipus |
| Pol | [polserrano](https://github.com/polserrano) | Joc principal i gestió de preguntes |

## Estructura de carpetes

```
quiz-game/
├── index.html          # Esquelet de la pàgina amb les 4 pantalles
├── README.md
├── css/
│   ├── base.css        # Joan
│   ├── access.css      # Joan
│   ├── game.css        # Pol
│   ├── results.css     # Miquel
│   ├── ranking.css     # Joan
│   └── timer.css       # Guillem
├── js/
│   ├── questions.js    # Miquel
│   ├── timer.js        # Guillem
│   ├── access.js       # Joan
│   ├── game.js         # Pol
│   ├── results.js      # Miquel
│   ├── ranking.js      # Pol
│   └── main.js         # Guillem
└── docs/
    ├── requisits.md    # Miquel
    ├── planificacio.md # Guillem
    └── mockup/         # Joan
```

## Flux de branques

- `main`: només versions estables i etiquetades. Protegida.
- `test`: branca d'integració on es proven els canvis de tothom junts.
- `dev/<nom>`: branca de treball de cada persona (`dev/guillem`, `dev/miquel`, `dev/joan`, `dev/pol`).
- `feature/...`: una branca per tasca, que surt de la `dev/<nom>` de cadascú.

Recorregut d'un canvi: `feature/...` → `dev/<nom>` → `test` → `main`.
Tot el que entra a `test` o a `main` passa per una pull request aprovada per un company.

## Convenció de commits

Format: `tipus(àmbit): descripció`, en català i en present.

Tipus: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

Exemples:

- `feat(timer): afegeix el compte enrere de cada pregunta`
- `fix(game): corregeix el recompte de respostes correctes`
- `docs(readme): actualitza el flux de branques`

## Versions

| Versió | Estat | Contingut |
|--------|-------|-----------|
| v1.0 | Publicada | Estructura del projecte |
| v1.1 | Publicada | Accés (nom i tipus) + joc + preguntes |
| v1.2 | Publicada (tag a5c332d) | Resultats + tornar a jugar + temps |
| v1.3 | Publicada (tag e906488) | Mockup professional + preguntes aleatòries + banc ampliat |
| v1.4 | Publicada | Rànquing de partides amb localStorage |

## Com executar-lo

No cal instal·lar res: obre `index.html` amb el navegador.

## Com es juga


Obre index.html amb el navegador (doble clic). No cal instal·lar res.
Escriu el teu nom (màxim 20 caràcters) i prem **Començar**.
Tria un tipus de preguntes: Esport, Menjar, Geografia o Ciència.
Cada partida té 5 preguntes i cada pregunta té **15 segons**. Tria una resposta amb el ratolí o amb el teclat (Tab i Enter).
En acabar veuràs el resum, els punts, la teva posició al rànquing i el detall de cada pregunta.
Pots **tornar a jugar** o **sortir**.


### Puntuació


Una resposta correcta val **10 punts + 1 punt per cada segon que quedava** (màxim 25 per pregunta, 125 per partida).
Una resposta incorrecta o amb el temps esgotat val 0 punts.
La **millor puntuació** es desa al navegador (localStorage) i es mostra als resultats.


### Ajut 50:50


Un cop per partida pots prémer **50:50**: s'amaguen dues respostes incorrectes de la pregunta actual.


### Accessibilitat


Es pot jugar només amb el teclat, els missatges es llegeixen amb lector de pantalla i les animacions es redueixen si el sistema té activada l'opció de menys moviment.

## Rànquing


El joc desa les 10 millors partides al `localStorage` del navegador, a la clau `quizRanking`. La lògica és a `js/ranking.js` i la pantalla a `css/ranking.css`.


Es pot consultar des de la pantalla de tipus de preguntes i des dels resultats. Com que les dades són locals, cada navegador i cada dispositiu té el seu propi rànquing.