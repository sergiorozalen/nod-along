# Act Natural / Disimula

A party game for three or more people and one phone, in English (default) and Spanish. The phone goes round and everyone sees the secret word, except the impostor. Each player gives a one-word clue, then the group votes. An impostor who gets caught has one last chance: guessing the word.

Static site: no build step, server or cookies. Names and scores stay in the player's browser.

- **Edit the words:** `words.js`, by topic, both languages on the same line.
- **Words of the page:** `T`, in `index.html`. `?lang=es` opens it in Spanish.
- **Look:** `ink.css` and `ink.js`, the same two files in every Iramala Games game.
- **List of games:** comes from `games.js` in [iramala](https://github.com/sergiorozalen/iramala).
- **Publish:** every push to `main` goes live through GitHub Pages.
- **Share in Spanish:** `/es/` has the Spanish link preview and opens the game in Spanish. Pictures: `share.png` and `share-es.png`.
