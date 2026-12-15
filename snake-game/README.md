# Neon Snake React

Neon Snake is a browser-based Snake game built with React, TypeScript, Vite, and
SCSS. It supports English and French, keyboard and touch controls, configurable
board sizes and speeds, sound effects, and persistent best scores.

## Install and run

Requirements:

- Node.js
- npm

From the `react` folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in a browser. The default is usually
`http://localhost:5173`.

For a quick start, use:

```bash
cd react
npm install
npm run dev
```

The development server watches source files and reloads the app when they change.

## Other commands

```bash
npm run build   # Type-check and create a production build in dist/
npm run preview # Serve the production build locally
npm run lint    # Check source files with ESLint
```

## How the app is constructed

The application starts in [`src/main.tsx`](src/main.tsx):

1. `createRoot` mounts the React application.
2. `LanguageProvider` supplies translations to the application.
3. `App` renders the page composition.

[`src/App.tsx`](src/App.tsx) places the page-level components inside `HomePage`:

- `Ambient` provides the decorative background.
- `Header` contains the brand and language selector.
- `GameLayout` contains the introduction and game panel.

The game UI is organized under
[`src/components/GameLayout`](src/components/GameLayout):

- `GameIntro` presents the introductory copy.
- `GamePanel` composes the game status, board, settings, and controls.
- `GamePanelTop` displays the score, best score, and game status.
- `GameBoard` renders the grid and handles keyboard input.
- `GamePanelBottom` provides size, speed, sound, pause, and restart controls.
- `GamePad` provides touch-direction controls.
- `GameProvider` owns the game state and behavior.

Shared UI components live in [`src/common`](src/common). Component-specific
styles use SCSS modules, while global styles are in `src/styles.scss` and
`src/styles/`.

The app is bundled by Vite. [`vite.config.js`](vite.config.js) enables the React
plugin, and [`tsconfig.json`](tsconfig.json) defines the TypeScript settings.

## Multi-language support

The language system is implemented by
[`src/i18n/LanguageProvider.tsx`](src/i18n/LanguageProvider.tsx).

- The initial language comes from `localStorage` when a previous choice exists.
- Otherwise, the browser language selects French for a French locale and English
  for all other locales.
- The selected language is saved in `localStorage`.
- The provider fetches `/locales/{language}.json` and exposes the `useLanguage`
  hook.
- Components call `t('translationKey')` to retrieve translated text.
- Translation values such as `{{size}}` and `{{score}}` can be passed to `t`.

Translations are located in:

- [`public/locales/en.json`](public/locales/en.json) for English
- [`public/locales/fr.json`](public/locales/fr.json) for French

Keep the same keys in both files when adding or changing text. The language
selector is in
[`src/components/Header/Actions/LanguageSelector`](src/components/Header/Actions/LanguageSelector).

## Role of GameProvider

[`src/components/GameLayout/GameProvider/GameProvider.tsx`](src/components/GameLayout/GameProvider/GameProvider.tsx)
creates the game context and wraps the game UI inside `GamePanel`.

It owns and exposes:

- Board size, speed, status, score, and best score
- Snake position, direction, food position, and generated cells
- Sound state and game actions
- `reset`, `changeSize`, `turn`, and status setters

The provider uses a timer while the game is playing to advance the snake at the
selected speed. It detects wall and self collisions, places food, updates the
score, and changes the game status to `over` when appropriate.

The best score is stored in `localStorage` under `neon-snake-best`. The
`useGame` hook gives descendant components access to the game context and throws
an error if it is used outside `GameProvider`.

The optional sound helper is defined in
[`useGameProviderHelper.ts`](src/components/GameLayout/GameProvider/useGameProviderHelper.ts).
It creates browser audio tones for eating food and collisions.

## Brief run instructions

1. Open a terminal in the `react` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the URL shown by Vite.
5. Use arrow keys or WASD to move, Space to pause or resume, and R to restart.
6. The touch controls also support mobile or pointer-based play.
