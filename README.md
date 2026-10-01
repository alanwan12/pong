# Pong

A two-player Pong game built on the Matter.js physics engine.

## Controls
- **Player 1** (left paddle): `W` / `S`
- **Player 2** (right paddle): `Up` / `Down` arrow keys

## What it does
- Uses [Matter.js](https://brm.io/matter-js/) 0.14.2 (MIT license), a bundled copy is included as `matter.js`.
- A ball bounces between two paddles with gravity turned off; top and bottom walls keep it in play.
- When the ball leaves the left or right edge, the other player scores, the ball and paddles reset, and the serve alternates.
- Scores are drawn on an overlay canvas. The first player to **11** wins, and a win message is drawn.

## Run it
Open `pong.html` in a browser. No build step or server needed.

## Files
- `pong.html` - two stacked canvases (game + score overlay) and script tags
- `pong.js` - game setup, scoring, and key handling
- `ball.js`, `paddle.js`, `wall.js` - body constructors
- `matter.js` - bundled Matter.js 0.14.2

## Notes
- Paddles are moved in fixed steps per key press, not continuously.
- The HTML file also has a `<script>` tag pointing at `../physics/matter-js-0.14.2/build/matter.js` (or `matter-js-0.14.2/build/matter.js`), a path that is not part of this repo. The bundled `matter.js` next to the page is the copy this repo provides, so the extra tag should just log a 404 in the browser console.
