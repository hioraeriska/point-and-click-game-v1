// paint.js — the painted room: walls, storm-eye window, hearth, bar,
// cellar hatch and tide clock. One job: the background. The actors and
// the UI are drawn by their own modules, on top of this.

function paintRoom(ctx, t, f) {
  const P = CONFIG.palette;
  const W = CONFIG.width;
  const H = CONFIG.height;

  // Back wall: dusk plaster darkening toward the top, wainscot below.
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#3a3a52');
  wall.addColorStop(0.55, P.plaster);
  wall.addColorStop(1, '#a98f66');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 560);
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(0, 430, W, 130);
  ctx.fillStyle = P.wood;
  ctx.fillRect(0, 424, W, 8);
  // Floorboards, warm in the lamp light.
  ctx.fillStyle = '#7a5a38';
  ctx.fillRect(0, 560, W, 46);
  ctx.fillStyle = '#6b4a2f';
  for (let x = 0; x < W; x += 86) ctx.fillRect(x, 560, 3, 46);
  ctx.fillStyle = '#5d3f27';
  ctx.fillRect(0, 560, W, 4);

  paintWindow(ctx, t, f);
  paintTideClock(ctx, f);
  paintHearth(ctx, t, f);
  paintBar(ctx, f);
  paintHatch(ctx, f);
}

function paintWindow(ctx, t, f) {
  const P = CONFIG.palette;
  const cx = 792, cy = 205, r = 118;
  // Round storm-eye window: the focal point of the room.
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
  ctx.fillStyle = P.woodDark;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  // Dusk sea and sky inside the glass.
  const sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sky.addColorStop(0, '#2c3e5e');
  sky.addColorStop(0.5, '#7a5a72');
  sky.addColorStop(0.72, P.sea);
  sky.addColorStop(1, '#12242e');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // The lighthouse beam sweeping the water.
  const beamAngle = f.lampLit ? (t * 0.00045) % (Math.PI * 2) : -0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(beamAngle);
  const beam = ctx.createLinearGradient(0, 0, r * 2.4, 0);
  beam.addColorStop(0, f.lampLit ? 'rgba(255,236,180,0.95)' : 'rgba(255,236,180,0.16)');
  beam.addColorStop(1, 'rgba(255,236,180,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(r * 2.4, -52);
  ctx.lineTo(r * 2.4, 52);
  ctx.lineTo(0, 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Distant black rocks and a white ferry light.
  ctx.fillStyle = '#101c26';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 62);
  ctx.lineTo(cx - 70, cy + 28);
  ctx.lineTo(cx - 20, cy + 66);
  ctx.lineTo(cx + 46, cy + 40);
  ctx.lineTo(cx + r, cy + 70);
  ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath();
  ctx.fill();
  if (f.lampLit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(cx + 58, cy + 52, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea shimmer lines.
  ctx.strokeStyle = 'rgba(242,227,198,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = cy + 74 + i * 12;
    ctx.beginPath();
    ctx.moveTo(cx - 90 + i * 8, y);
    ctx.lineTo(cx + 30 - i * 10, y);
    ctx.stroke();
  }
  ctx.restore();
  // Window frame: mullion cross and brass rim.
  ctx.strokeStyle = P.woodDark;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
  ctx.stroke();
  // The storm lamp itself: a brass lantern hanging under the window.
  const lampX = 792, lampY = 356;
  ctx.strokeStyle = P.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(lampX, 322);
  ctx.lineTo(lampX, 336);
  ctx.stroke();
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(lampX - 22, 336, 44, 8);
  ctx.fillStyle = f.lampLit ? '#ffe9a8' : '#3a3230';
  ctx.beginPath();
  ctx.moveTo(lampX - 16, 344);
  ctx.lineTo(lampX + 16, 344);
  ctx.lineTo(lampX + 11, 378);
  ctx.lineTo(lampX - 11, 378);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(lampX - 19, 378, 38, 6);
  if (f.lampLit) {
    const glow = ctx.createRadialGradient(lampX, 360, 4, lampX, 360, 120);
    glow.addColorStop(0, 'rgba(255,214,120,0.55)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lampX, 360, 120, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintTideClock(ctx, f) {
  const P = CONFIG.palette;
  const cx = 150, cy = 240;
  // Brass tide clock on the left wall; its hand creeps toward the bell.
  ctx.fillStyle = P.woodDark;
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.cream;
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE', cx, cy - 20);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('LOW BELL', cx, cy + 26);
  const hand = -Math.PI * 0.42 + (f.lampLit ? 0.5 : 0);
  ctx.strokeStyle = P.hearth;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hand) * 32, cy + Math.sin(hand) * 32);
  ctx.stroke();
  ctx.fillStyle = P.ink;
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
}

function paintHearth(ctx, t, f) {
  const P = CONFIG.palette;
  // Stone hearth, bottom-left, with a fire that breathes.
  ctx.fillStyle = '#8a8078';
  ctx.fillRect(60, 380, 220, 180);
  ctx.fillStyle = '#6f655e';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(60, 392 + i * 44, 220, 3);
  }
  ctx.fillStyle = '#241a12';
  ctx.fillRect(110, 440, 120, 120);
  const flick = 0.75 + 0.25 * Math.sin(t * 0.006) * Math.sin(t * 0.0023 + 1);
  const fire = ctx.createRadialGradient(170, 520, 6, 170, 520, 70 * flick);
  fire.addColorStop(0, '#ffd76a');
  fire.addColorStop(0.5, P.hearth);
  fire.addColorStop(1, 'rgba(217,108,63,0)');
  ctx.fillStyle = fire;
  ctx.beginPath();
  ctx.arc(170, 520, 70 * flick, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(130, 540, 80, 10);
  // Rug the cat sleeps on.
  ctx.fillStyle = '#8a3b2e';
  ctx.fillRect(96, 556, 190, 26);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(96, 556, 190, 4);
  ctx.fillRect(96, 578, 190, 4);
  // Warm wash over the floor from the fire.
  const wash = ctx.createRadialGradient(170, 520, 10, 170, 520, 260);
  wash.addColorStop(0, 'rgba(255,180,90,0.20)');
  wash.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 380, 480, 226);
}

function paintBar(ctx, f) {
  const P = CONFIG.palette;
  // The bar, right side, with shelves of bottles above it.
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(980, 180, 260, 14);
  ctx.fillStyle = P.wood;
  ctx.fillRect(980, 194, 260, 10);
  const bottleColors = ['#4a7a5a', '#7a5a3a', '#5a4a7a', '#3a6a7a'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = bottleColors[i % 4];
    ctx.fillRect(996 + i * 30, 148 - (i % 3) * 6, 14, 32 + (i % 3) * 6);
    ctx.fillStyle = P.cream;
    ctx.fillRect(999 + i * 30, 158 - (i % 3) * 6, 8, 10);
  }
  ctx.fillStyle = P.wood;
  ctx.fillRect(960, 420, 300, 140);
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(960, 420, 300, 12);
  ctx.fillRect(960, 548, 300, 12);
  // Brass rail and the logbook lying open on the bar.
  ctx.fillStyle = P.brass;
  ctx.fillRect(960, 414, 300, 5);
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(1100, 408);
  ctx.rotate(-0.06);
  ctx.fillRect(-52, -14, 104, 28);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 14);
  ctx.stroke();
  ctx.restore();
}

function paintHatch(ctx, f) {
  const P = CONFIG.palette;
  const cx = 800, cy = 545;
  // The cellar hatch in the floorboards, brass ring handle.
  ctx.fillStyle = f.hatchOpen ? '#1a120a' : P.woodDark;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 92, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = P.wood;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 92, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (f.hatchOpen) {
    // Warm light climbs out of the open cellar.
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130);
    glow.addColorStop(0, 'rgba(255,200,110,0.5)');
    glow.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 130, 60, 0, 0, Math.PI * 2);
    ctx.fill();
    // The open lid, leaning back.
    ctx.fillStyle = P.wood;
    ctx.save();
    ctx.translate(cx - 78, cy - 8);
    ctx.rotate(-0.9);
    ctx.fillRect(-14, -46, 28, 92);
    ctx.restore();
  } else {
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy - 4, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#8a6d1f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy);
    ctx.lineTo(cx + 70, cy);
    ctx.stroke();
  }
}
