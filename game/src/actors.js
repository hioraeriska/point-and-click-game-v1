// actors.js — Wren, Bram and Moss the cat, drawn and walking.
// One job: the people (and cat) in the room. Positions come from main.js.

function drawWren(ctx, x, y, walking, phase) {
  const P = CONFIG.palette;
  const bob = walking ? Math.sin(phase) * 3 : 0;
  const legSwing = walking ? Math.sin(phase) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  // Long courier's coat: the silhouette that reads at a glance.
  ctx.fillStyle = '#274b5a';
  ctx.beginPath();
  ctx.moveTo(-16, -58);
  ctx.lineTo(16, -58);
  ctx.lineTo(22, 6);
  ctx.lineTo(-22, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.brass;
  ctx.fillRect(-16, -30, 32, 4);
  // Legs, swinging while walking.
  ctx.strokeStyle = '#1d2f38';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, 4);
  ctx.lineTo(-7 + legSwing, 34);
  ctx.moveTo(7, 4);
  ctx.lineTo(7 - legSwing, 34);
  ctx.stroke();
  // Head, hair and the red scarf that marks her in the dark room.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -72, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(0, -76, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-13, -78, 6, 22);
  ctx.fillStyle = '#a83a2e';
  ctx.fillRect(-14, -60, 28, 8);
  ctx.fillRect(10, -58, 14, 6);
  // Satchel strap and the courier's satchel.
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-12, -56);
  ctx.lineTo(14, -20);
  ctx.stroke();
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(8, -26, 18, 14);
  ctx.restore();
}

function drawBram(ctx, x, y, t) {
  const P = CONFIG.palette;
  // Bram behind the bar: broad shoulders, grey beard, green apron.
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#3a3230';
  ctx.beginPath();
  ctx.moveTo(-34, -52);
  ctx.lineTo(34, -52);
  ctx.lineTo(40, 40);
  ctx.lineTo(-40, 40);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.moss;
  ctx.beginPath();
  ctx.moveTo(-26, -46);
  ctx.lineTo(26, -46);
  ctx.lineTo(30, 40);
  ctx.lineTo(-30, 40);
  ctx.closePath();
  ctx.fill();
  // Arms resting on the bar.
  ctx.strokeStyle = '#3a3230';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -34);
  ctx.lineTo(-44, 6);
  ctx.moveTo(28, -34);
  ctx.lineTo(44, 6);
  ctx.stroke();
  // Head and grey beard.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -66, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfc8bd';
  ctx.beginPath();
  ctx.moveTo(-13, -62);
  ctx.quadraticCurveTo(0, -34, 13, -62);
  ctx.quadraticCurveTo(0, -52, -13, -62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#cfc8bd';
  ctx.beginPath();
  ctx.arc(0, -70, 15, Math.PI, Math.PI * 2);
  ctx.fill();
  // Brass-rimmed spectacles.
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-6, -68, 5, 0, Math.PI * 2);
  ctx.arc(6, -68, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawMoss(ctx, x, y, f, t) {
  // Moss the hearth cat: curled on the rug, tail wrapped, key under paw.
  ctx.save();
  ctx.translate(x, y);
  const asleep = f.catFed;
  const breathe = asleep ? Math.sin(t * 0.002) * 2 : 0;
  // Tail curled around the body.
  ctx.strokeStyle = '#c96a3a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 4, 26, 0.3, Math.PI * 1.4);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#c96a3a';
  ctx.beginPath();
  ctx.ellipse(0, 0 + breathe, 34, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#8a4526';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 11 - 4, -18);
    ctx.lineTo(i * 11, -8);
    ctx.stroke();
  }
  // Head, ears, closed (or half-open) eyes.
  ctx.fillStyle = '#c96a3a';
  ctx.beginPath();
  ctx.arc(30, -14, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(20, -24);
  ctx.lineTo(24, -34);
  ctx.lineTo(29, -24);
  ctx.moveTo(34, -25);
  ctx.lineTo(38, -35);
  ctx.lineTo(42, -25);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2;
  if (asleep) {
    ctx.beginPath();
    ctx.moveTo(24, -14);
    ctx.lineTo(30, -14);
    ctx.moveTo(34, -14);
    ctx.lineTo(40, -14);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2a4a2a';
    ctx.beginPath();
    ctx.arc(27, -15, 2.5, 0, Math.PI * 2);
    ctx.arc(37, -15, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // The brass cellar key, glinting under her paw while she guards it.
  if (!f.keyTaken) {
    const gx = f.catFed ? 52 : -34;
    const gy = f.catFed ? 12 : 10;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(f.catFed ? 0.5 : -0.4);
    ctx.strokeStyle = CONFIG.palette.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.moveTo(6, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(16, 0);
    ctx.lineTo(16, 6);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 6);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
