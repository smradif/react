import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { LanguageProvider } from '../i18n/LanguageProvider';

const en = {
  arcadeMode: 'ARCADE MODE',
  header: { homeAria: 'Neon Snake home', neon: 'Neon', snake: 'Snake' },
  language: 'Language',
  english: 'English',
  french: 'French',
  classicReimagined: 'THE CLASSIC, REIMAGINED',
  staySharp: 'Stay sharp.',
  keepGrowing: 'Keep growing.',
  introCopy: 'Collect the energy orbs.',
  wasd: 'or WASD to move',
  snakeGame: 'Snake game',
  inGame: 'IN GAME',
  paused: 'PAUSED',
  gameOver: 'GAME OVER',
  readyToPlay: 'READY TO PLAY',
  score: 'SCORE',
  best: 'BEST',
  boardGrid: '{{size}} by {{size}} checkerboard',
  runComplete: 'RUN COMPLETE',
  takeABreak: 'TAKE A BREATHER',
  readyWhenYouAre: 'READY WHEN YOU ARE',
  gameOverTitle: 'Game over.',
  pausedTitle: 'Paused.',
  letsPlay: "Let's play.",
  scorePoints: 'You scored {{score}} points.',
  runWaiting: 'Your run is waiting.',
  pressStart: 'Press start or use any direction key.',
  playAgain: 'PLAY AGAIN',
  resumeGame: 'RESUME GAME',
  startGame: 'START GAME',
  grid: 'GRID',
  boardSize: 'Board size',
  pace: 'PACE',
  gameSpeed: 'Game speed',
  chill: 'Chill',
  classic: 'Classic',
  turbo: 'Turbo',
  crawling: 'Crawling',
  muteSound: 'Mute sound',
  enableSound: 'Enable sound',
  pause: 'PAUSE',
  resume: 'RESUME',
  restart: 'RESTART',
  touchControls: 'Touch controls',
  moveUp: 'Move up',
  moveLeft: 'Move left',
  moveDown: 'Move down',
  moveRight: 'Move right',
  snakeHead: 'Snake head',
  snakeBody: 'Snake body',
  food: 'Food',
  empty: 'Empty',
  builtToPlay: 'BUILT TO PLAY',
  controlsFooter: 'WASD / ARROW KEYS',
};

const fr = {
  ...en,
  arcadeMode: 'MODE ARCADE',
  language: 'Langue',
  english: 'Anglais',
  french: 'Français',
  classicReimagined: 'LE CLASSIQUE, RÉIMAGINÉ',
  staySharp: 'Restez vif.',
  keepGrowing: 'Continuez à grandir.',
  introCopy: 'Collectez les orbes d’énergie.',
  wasd: 'ou WASD pour bouger',
  snakeGame: 'Jeu Snake',
  inGame: 'EN JEU',
  paused: 'EN PAUSE',
  gameOver: 'PARTIE TERMINÉE',
  readyToPlay: 'PRÊT À JOUER',
  score: 'SCORE',
  best: 'MEILLEUR',
  boardGrid: 'Damier de {{size}} par {{size}}',
  takeABreak: 'FAITES UNE PAUSE',
  readyWhenYouAre: 'PRÊT QUAND VOUS L’ÊTES',
  pausedTitle: 'En pause.',
  resumeGame: 'REPRENDRE',
  startGame: 'DÉMARRER',
  grid: 'GRILLE',
  boardSize: 'Taille du plateau',
  pace: 'RYTHME',
  gameSpeed: 'Vitesse du jeu',
  chill: 'Détente',
  classic: 'Classique',
  turbo: 'Rapide',
  crawling: 'Rampante',
  muteSound: 'Couper le son',
  enableSound: 'Activer le son',
  pause: 'PAUSE',
  resume: 'REPRENDRE',
  restart: 'RECOMMENCER',
  touchControls: 'Commandes tactiles',
  moveUp: 'Déplacer vers le haut',
  moveLeft: 'Déplacer vers la gauche',
  moveDown: 'Déplacer vers le bas',
  moveRight: 'Déplacer vers la droite',
};

const renderApp = () => render(
  <LanguageProvider>
    <App />
  </LanguageProvider>,
);

describe('app integration', () => {
  beforeEach(() => {
    localStorage.clear();
    globalThis.fetch = vi.fn((input: RequestInfo | URL) =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: async () => (String(input).includes('/fr.json') ? fr : en),
      }),
    ) as unknown as typeof fetch;
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('loads the app and switches languages through the real provider', async () => {
    renderApp();

    await waitFor(() => {
      expect(screen.getByText('THE CLASSIC, REIMAGINED')).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe('en');

    fireEvent.change(screen.getByRole('combobox', { name: 'Language' }), {
      target: { value: 'fr' },
    });

    await waitFor(() => {
      expect(screen.getByText('LE CLASSIQUE, RÉIMAGINÉ')).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe('fr');
    expect(localStorage.getItem('neon-snake-language')).toBe('fr');
  });

  it('starts, pauses, resumes, and restarts the game through the real UI', async () => {
    renderApp();

    await waitFor(() => expect(screen.getByText('READY TO PLAY')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /START GAME/i }));
    expect(screen.getByText('IN GAME')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'PAUSE' }));
    expect(screen.getByText('PAUSED')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /RESUME GAME/i }));
    expect(screen.getByText('IN GAME')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /RESTART/i }));
    expect(screen.getByText('READY TO PLAY')).toBeInTheDocument();
  });

  it('updates board settings and touch controls without leaving the app', async () => {
    renderApp();

    await waitFor(() => expect(screen.getByRole('grid')).toBeInTheDocument());

    fireEvent.change(screen.getByRole('combobox', { name: 'Board size' }), {
      target: { value: '8' },
    });
    expect(screen.getByRole('grid', { name: '8 by 8 checkerboard' })).toBeInTheDocument();

    fireEvent.change(screen.getByRole('combobox', { name: 'Game speed' }), {
      target: { value: 'fast' },
    });
    fireEvent.click(screen.getByTitle('Enable sound'));
    expect(screen.getByTitle('Mute sound')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Move up' }));
    expect(screen.getByText('IN GAME')).toBeInTheDocument();
  });
});
