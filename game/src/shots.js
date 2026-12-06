// shots.js — ?shot=1..4 staging for the screenshots.
// One job: put the game into a fixed, readable state for each shot so
// the screenshots are real renders of the game's own code, frozen in
// time. Live play (no ?shot=) never calls this.

function shotPreset(n) {
  const f = newFlags();
  if (n === 1) {
    f.metBram = true;
    return {
      flags: f,
      wrenX: 420,
      line: bramLine(f),
      spotlight: 'cat',
      title: true,
    };
  }
  if (n === 2) {
    f.metBram = true;
    f.catFed = true;
    f.keyTaken = true;
    return {
      flags: f,
      wrenX: 300,
      line: 'You won her over. The key is free now — try it on the cellar hatch.',
      spotlight: 'hatch',
      title: false,
    };
  }
  if (n === 3) {
    f.metBram = true;
    f.catFed = true;
    f.keyTaken = true;
    f.hatchOpen = true;
    f.strikerTaken = true;
    return {
      flags: f,
      wrenX: 700,
      line: 'The striker! Good. Light the storm lamp before the low bell, or the ferry passes us in the dark.',
      spotlight: 'lamp',
      title: false,
    };
  }
  // Shot 4: the win.
  f.metBram = true;
  f.catFed = true;
  f.keyTaken = true;
  f.hatchOpen = true;
  f.strikerTaken = true;
  f.lampLit = true;
  f.won = true;
  return {
    flags: f,
    wrenX: 640,
    line: 'There she burns. The ferry has the shore — and you have earned your rest, courier.',
    spotlight: 'lamp',
    title: false,
  };
}

function shotNumber() {
  const m = /[?&]shot=([1-4])/.exec(window.location.search || '');
  return m ? parseInt(m[1], 10) : 0;
}
