# Rubiks Games

The front page at https://games.rubiks.website. Each game is its own project and Cloudflare Worker, on its own path of that address (Olopa is at `/olopa`).

## Run and publish
    npm install
    npm start          # http://localhost:4322
    npm run deploy     # needs `npx wrangler login` once

Game links only work on the live site, because the games aren't in this project.

## Adding a game to the page
In `public/index.html`:
1. Add a poster (`<article>`) under Games, in the game's own colours and lettering. Its styles go in `public/style.css`.
2. Fill a square on the cube's front: give its `<i>` the class `game` and put the game's picture inside.

If the game needs a font, put it in `public/fonts/` with its licence in `LICENSES.txt`.
