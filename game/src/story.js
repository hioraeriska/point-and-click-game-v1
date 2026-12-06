// story.js — puzzle state, dialogue and what Bram remembers.
// One job: the story. No drawing here; main.js asks this module what
// happens when the player uses something, and what Bram says now.

const STORY = {
  // The three-step chain, each step solved from the story, never by
  // combining random things: the cat guards the key, the key opens the
  // hatch, the striker lights the lamp before the low bell.
  steps: [
    'Feed Moss the dried fish so she leaves the brass cellar key.',
    'Take the brass cellar key and open the cellar hatch.',
    'Light the storm lamp with the striker before the low bell rings.',
  ],
};

// Fresh flags object for a new game.
function newFlags() {
  return {
    catFed: false,
    keyTaken: false,
    hatchOpen: false,
    strikerTaken: false,
    lampLit: false,
    won: false,
    metBram: false,
    clockRead: false,
  };
}

// Bram's line right now. He remembers what the player already did —
// each line only makes sense after its step, and never repeats the intro.
function bramLine(f) {
  if (f.won) return 'There she burns. The ferry has the shore — and you have earned your rest, courier.';
  if (f.lampLit) return 'There she burns. The ferry has the shore — and you have earned your rest, courier.';
  if (f.strikerTaken) return 'The striker! Good. Light the storm lamp before the low bell, or the ferry passes us in the dark.';
  if (f.hatchOpen) return 'The hatch is open and the striker is down there in the keeper’s kit. Take it, quick.';
  if (f.keyTaken) return 'You won her over. The key is free now — try it on the cellar hatch.';
  if (f.catFed) return 'You won her over. The key is free now — try it on the cellar hatch.';
  if (f.metBram) return 'That hearth cat guards the cellar key like it owes her rent. A dried fish might change her mind.';
  return 'Wren — just in time. The ferry sights our lamp when the low bell rings, and the lamp is dark.';
}

// Lines for looking at or poking things that are not the puzzle path.
function lookLine(id, f) {
  if (id === 'clock') {
    if (!f.clockRead) return 'The tide clock says the low bell rings soon. No time to dawdle.';
    return 'The tide clock has not moved. The low bell is still coming.';
  }
  if (id === 'cat') {
    if (f.catFed) return 'Moss is asleep by the hearth now, full of fish and forgiveness.';
    return 'Moss guards the brass key with one paw and her whole reputation.';
  }
  if (id === 'hatch') {
    if (f.hatchOpen) return 'The hatch stands open. Warm air and old lamp-oil rise from the cellar.';
    return 'Locked tight. The brass key under the cat’s paw would open it.';
  }
  if (id === 'lamp') {
    if (f.lampLit) return 'The storm lamp burns amber over the water. The ferry will see it.';
    if (f.strikerTaken) return 'The storm lamp is cold. Strike it now — the low bell is close.';
    return 'The storm lamp is cold. Its striker went down the cellar with the old keeper’s kit.';
  }
  if (id === 'bram') return bramLine(f);
  if (id === 'letter') return 'The sealed letter for Bram, still warm from Wren’s coat. Deliver it when the lamp is lit.';
  return 'Salt, woodsmoke and low tide. The inn holds its breath.';
}

// What happens when the player uses the selected item on a hotspot.
// Returns { ok, line, sound } — sound is 'good', 'bad' or 'talk'.
function useItemOn(item, hotspotId, f) {
  if (hotspotId === 'cat' && item === 'fish' && !f.catFed) {
    f.catFed = true;
    return { ok: true, line: 'Moss takes the fish, purrs once, and pads off the key. The brass cellar key is free.', sound: 'good' };
  }
  if (hotspotId === 'hatch' && item === 'key' && f.catFed && !f.hatchOpen) {
    f.hatchOpen = true;
    return { ok: true, line: 'The brass key turns. The hatch swings open — and there, in the keeper’s kit, lies the lamp striker.', sound: 'good' };
  }
  if (hotspotId === 'lamp' && item === 'striker' && f.hatchOpen && !f.lampLit) {
    f.lampLit = true;
    f.won = true;
    return { ok: true, line: 'The striker sparks. The storm lamp catches, and its beam sweeps out over the black water.', sound: 'win' };
  }
  if (hotspotId === 'cat' && item === 'fish' && f.catFed) {
    return { ok: false, line: 'Moss has eaten. She will not be bribed twice.', sound: 'bad' };
  }
  if (hotspotId === 'hatch' && item === 'key' && !f.catFed) {
    return { ok: false, line: 'The key is still under Moss’s paw. She is not moving for a key.', sound: 'bad' };
  }
  if (hotspotId === 'lamp' && item === 'striker' && !f.hatchOpen) {
    return { ok: false, line: 'Wren has no striker yet. The lamp stays cold.', sound: 'bad' };
  }
  return { ok: false, line: 'That does nothing here. The inn waits.', sound: 'bad' };
}

// What happens when the player clicks a hotspot with no item selected.
function touchHotspot(id, f) {
  if (id === 'cat' && !f.catFed) return { line: lookLine('cat', f), sound: 'talk' };
  if (id === 'cat' && f.catFed && !f.keyTaken) {
    f.keyTaken = true;
    return { line: 'Wren lifts the brass cellar key from the rug. It is warm from Moss’s paw.', sound: 'good' };
  }
  if (id === 'hatch' && f.hatchOpen && !f.strikerTaken) {
    f.strikerTaken = true;
    return { line: 'Wren reaches into the cellar and takes the lamp striker from the keeper’s kit.', sound: 'good' };
  }
  if (id === 'bram') {
    f.metBram = true;
    return { line: bramLine(f), sound: 'talk' };
  }
  if (id === 'clock') {
    f.clockRead = true;
    return { line: lookLine('clock', f), sound: 'talk' };
  }
  return { line: lookLine(id, f), sound: 'talk' };
}
