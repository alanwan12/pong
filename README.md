# Pong

A two-player Pong game built on the Matter.js physics engine.

## Controls
- **Player 1** (left paddle): `W` / `S`
- **Player 2** (right paddle): `Up` / `Down` arrow keys

## What it does
- Uses [Matter.js](https://brm.io/matter-js/) 0.14.2 (MIT license), a bundled copy is included as `matter.js`.
- A ball bounces between two paddles with gravity turned off; top and bottom walls keep it in play.
- When the ball leaves the left or right edge, the other player scores, the ball and paddles reset, and the serve alternates.
- Scores are drawn on an overlay canvas. When a player reaches **11**, the win message is shown, the game freezes, and **Space** reloads the page to start a new game.

## Run it
Open `pong.html` in a browser. No build step or server needed.

## Files
- `pong.html` - two stacked canvases (game + score overlay) and script tags
- `pong.js` - game setup, scoring, and key handling
- `ball.js`, `paddle.js`, `wall.js` - body constructors
- `matter.js` - bundled Matter.js 0.14.2

## Notes
- Paddles are moved in fixed steps per key press, not continuously.
- The playfield canvases are a fixed 1380x640 pixels, so use a window at least that large.

## Status / known limitations
- Restarting reloads the page, so scores and positions reset completely.
- Only the left and right edges are exits; the top and bottom walls are two static bodies.
- No automated tests. The win message and restart were checked in a headless browser; the rest was reviewed by reading the code.
