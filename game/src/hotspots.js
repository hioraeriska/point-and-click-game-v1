// hotspots.js — the clickable places: shapes, hit tests, cursor labels.
// One job: knowing where the player can click and what it would do.
// Hotspots are circles and ellipses over the painted scene; the glow
// and label chip are drawn here too, so a hotspot always looks usable.

function hotspotList(f) {
  return [
    {
      id: 'cat', label: 'Moss the hearth cat', x: f.catFed ? 255 : 190, y: 566, rx: 66, ry: 30,
      verb: f.catFed && !f.keyTaken ? 'Take the brass key' : 'Look at Moss',
    },
    {
      id: 'hatch', label: 'Cellar hatch', x: 800, y: 545, rx: 96, ry: 32,
      verb: f.hatchOpen ? 'Look down the cellar' : 'Open the cellar hatch',
    },
    {
      id: 'lamp', label: 'Storm lamp', x: 792, y: 360, rx: 46, ry: 40,
      verb: f.lampLit ? 'The lamp burns' : 'Light the storm lamp',
    },
    {
      id: 'bram', label: 'Bram the innkeeper', x: 1100, y: 420, rx: 60, ry: 90,
      verb: 'Talk to Bram',
    },
    {
      id: 'clock', label: 'Tide clock', x: 150, y: 240, rx: 56, ry: 56,
      verb: 'Read the tide clock',
    },
  ];
}

function hotspotAt(list, px, py) {
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    const dx = (px - h.x) / h.rx;
    const dy = (py - h.y) / h.ry;
    if (dx * dx + dy * dy <= 1) return h;
  }
  return null;
}

// A soft pulsing outline plus a small name chip, so the hotspot reads
// as usable even in a still screenshot. `spot` is the staged highlight.
function drawHotspotGlow(ctx, h, t, spotlight) {
  const pulse = 0.5 + 0.3 * Math.sin(t * 0.004);
  ctx.save();
  ctx.strokeStyle = spotlight
    ? 'rgba(232,165,75,0.95)'
    : 'rgba(232,165,75,' + pulse.toFixed(2) + ')';
  ctx.lineWidth = spotlight ? 4 : 3;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.ellipse(h.x, h.y, h.rx + 6, h.ry + 6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // Name chip above the hotspot.
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(h.label).width + 20;
  const cx = Math.max(w / 2 + 6, Math.min(CONFIG.width - w / 2 - 6, h.x));
  const cy = h.y - h.ry - 30;
  ctx.fillStyle = 'rgba(22,40,47,0.88)';
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - 13, w, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#f2e3c6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(h.label, cx, cy + 1);
  ctx.restore();
}
