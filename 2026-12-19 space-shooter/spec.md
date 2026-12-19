# Space Shooter – Vibe Coding Demo Specification

A cute mobile game built live during an intro Vibe Coding lecture, deployed to GitHub Pages and shared through a QR code.

## Platform

- One self-contained `index.html` with inline CSS and JavaScript, using an HTML canvas.
- No build step, no external assets (emoji or simple canvas shapes for graphics), so it runs directly on GitHub Pages.
- Not a PWA: no manifest, no service worker.
- Portrait orientation, mobile-first.

## Fullscreen and layout

- Start screen with a big **Start** button; tapping it calls the Fullscreen API (`requestFullscreen`) where supported (Android Chrome).
- iPhone Safari doesn't support element fullscreen, so the game falls back gracefully and fills the visible area using dynamic viewport units (`100dvh`).
- Viewport meta: `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover`.
- Canvas resizes on window resize and orientation change and respects safe-area insets.

## Gameplay

- The spaceship flies forward (upward); asteroids/obstacles come down from the top.
- Obstacles start slow, and both speed and spawn rate increase gradually over time.
- Shooting an obstacle destroys it (small explosion particle effect) and adds points.
- An obstacle colliding with the ship costs one life; the player starts with 3 lives.
- Game over screen shows the score, the high score, and a **Play again** button.
- High score is stored in `localStorage`.

## Ammunition

- Limited ammo: maximum 5 shots.
- Regenerates slowly: +1 shot per second, up to the maximum.
- A visible ammo bar/indicator in the HUD.
- When ammo is empty, firing simply pauses until it regenerates.

## Controls (single finger)

- **Horizontal drag:** the ship follows the finger's horizontal position.
- **Push upward:** when the finger moves more than \~40 px above the touch's starting point, the ship fires continuously (subject to ammo and a fire-rate limit). Moving the finger back down stops firing.
- Moving and firing work simultaneously from the same touch.
- Desktop fallback for testing: mouse drag works the same way (optional: arrow keys + space).

## Avoiding browser and system gesture conflicts

- CSS: `touch-action: none; overscroll-behavior: none;` on html, body and canvas; `user-select: none`; no scrolling.
- Touch listeners registered with `{ passive: false }` and calling `preventDefault()` to block pull-to-refresh, scrolling and pinch-zoom.
- System gestures (bottom-edge home swipe, side-edge back swipe) can't be blocked by a web page, so:
  - The ship sits about 15% above the bottom edge.
  - The control zone starts above the system gesture bar.
  - Ship movement is clamped with side margins so the player never needs to drag to the screen edges.

## HUD

- Score (top left), lives (top right), ammo bar (top center, below the score/lives row, so the finger never covers it).

## Explicitly out of scope

- No sound effects.
- No vibration/haptics.
- No PWA features (manifest, service worker, install, offline).

## Deployment

- Push `index.html` to a GitHub repository and enable GitHub Pages.
- Generate a QR code pointing to the Pages URL and show it on the projector.

## Possible live extensions (second round)

- Power-ups (ammo refill, shield).
- Different obstacle types or a boss.
- Tilt control as an alternative input.
