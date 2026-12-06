// config.js — canvas size, palette and layout for The Saltlight Inn.
// One job: constants. Nothing here draws or decides anything.

const CONFIG = {
  width: 1280,
  height: 720,
  floorY: 528,
  walkY: 560,
  // Salt-worn gouache at dusk: deep harbour ink, slate teal, warm amber.
  palette: {
    ink: '#16282f',
    teal: '#33565e',
    dusk: '#5b4a6b',
    sea: '#2e4a5a',
    amber: '#e8a54b',
    hearth: '#d96c3f',
    cream: '#f2e3c6',
    moss: '#7a8b5a',
    brass: '#c9a227',
    wood: '#6b4a2f',
    woodDark: '#4a3220',
    plaster: '#cbb693',
    shadow: '#0e1a20',
  },
  // Dialogue bar across the bottom of the screen.
  dialogue: { x: 24, y: 606, w: 1232, h: 96 },
  // Inventory strip along the top-left; two object slots.
  inventory: { x: 24, y: 18, slot: 66, gap: 10 },
  // Title shown on the cover shot and the help overlay.
  title: 'THE SALTLIGHT INN',
  subtitle: 'a point and click tale of one lamp, one cat, and one low bell',
};
