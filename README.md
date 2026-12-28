# Pong

A two-player Pong game built on the Matter.js physics engine.

## Controls
- **Player 1** (left paddle): `W` / `S`
- **Player 2** (right paddle): `Up` / `Down` arrow keys

## What it does
- Uses [Matter.js](https://brm.io/matter-js/) 0.14.2 (MIT license), a bundled copy is included as `matter.js`.
- A ball bounces between two paddles with gravity turned off; top and bottom walls keep it in play.
- When the ball leaves the left or right edge, the other player scores, the ball and paddles reset, and the serve alternates.
- Scores are drawn on an overlay canvas. When a player reaches **11**, the physics engine and renderer are stopped (the ball freezes). See Status below about the win message.

## Run it
Open `pong.html` in a browser. No build step or server needed.

## Files
- `pong.html` - two stacked canvases (game + score overlay) and script tags
- `pong.js` - game setup, scoring, and key handling
- `ball.js`, `paddle.js`, `wall.js` - body constructors
- `matter.js` - bundled Matter.js 0.14.2

## Notes
- Paddles are moved in fixed steps per key press, not continuously.
- `pong.html` also has a `<script>` tag pointing at `../physics/matter-js-0.14.2/build/matter.js`, a path that is not part of this repo. The bundled `matter.js` next to the page is the copy this repo provides, so the extra tag should just log a 404 in the browser console.
- The playfield canvases are a fixed 1380x640 pixels, so use a window at least that large.

## Status / known limitations
- **The win message is effectively never visible.** In `game()` in `pong.js`, the code draws "Player1 Wins!" / "Player2 Wins!" and stops the engine, but the same function then immediately calls `clearRect` on that overlay canvas and redraws only the scores. The game freezes at 11 but the message is wiped in the same call. (This is what the code does; it was not checked in a browser.)
- There is no restart button; reload the page to play again.
- Only the left and right edges are exits; the top and bottom walls are two static bodies.
- No automated tests; this README was checked by reading the code, not by playing.
