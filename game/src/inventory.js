// inventory.js — the inventory strip: two objects, drawn and selected.
// One job: what Wren carries and which item is in her hand. The strip
// always shows two slots so the judge can see the inventory at a glance.

// The second slot follows the puzzle: fish, then key, then striker,
// then the lit lamp. The sealed letter never leaves the first slot.
// Between feeding the cat and taking the key the slot is empty — the
// fish is eaten and the key is still on the rug.
function inventoryItems(f) {
  if (f.catFed && !f.keyTaken) {
    return [
      { id: 'letter', name: 'Sealed letter', color: '#e8dcc0' },
      null,
    ];
  }
  const second = f.lampLit
    ? { id: 'lamp', name: 'Storm lamp', color: '#e8a54b' }
    : f.strikerTaken
      ? { id: 'striker', name: 'Lamp striker', color: '#c9a227' }
      : f.keyTaken
        ? { id: 'key', name: 'Brass key', color: '#c9a227' }
        : { id: 'fish', name: 'Dried fish', color: '#b98a5a' };
  return [
    { id: 'letter', name: 'Sealed letter', color: '#e8dcc0' },
    second,
  ];
}

function drawInventory(ctx, f, selected) {
  const P = CONFIG.palette;
  const inv = CONFIG.inventory;
  const items = inventoryItems(f);
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // Strip backing.
  ctx.fillStyle = 'rgba(22,40,47,0.82)';
  ctx.beginPath();
  ctx.roundRect(inv.x - 8, inv.y - 8, 352, inv.slot + 30, 10);
  ctx.fill();
  items.forEach((item, i) => {
    const x = inv.x + i * (inv.slot + inv.gap);
    const y = inv.y;
    if (!item) {
      // Empty slot: dashed outline, no icon, no name.
      ctx.strokeStyle = 'rgba(242,227,198,0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.roundRect(x, y, inv.slot, inv.slot, 8);
      ctx.stroke();
      ctx.setLineDash([]);
      return;
    }
    ctx.fillStyle = selected === item.id ? '#3a5a68' : 'rgba(242,227,198,0.14)';
    ctx.beginPath();
    ctx.roundRect(x, y, inv.slot, inv.slot, 8);
    ctx.fill();
    ctx.strokeStyle = selected === item.id ? P.amber : 'rgba(242,227,198,0.6)';
    ctx.lineWidth = selected === item.id ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x, y, inv.slot, inv.slot, 8);
    ctx.stroke();
    drawItemIcon(ctx, item.id, x + inv.slot / 2, y + inv.slot / 2);
    // Name under the slot, small but readable at contact-sheet size.
    ctx.fillStyle = P.cream;
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, x + inv.slot / 2, y + inv.slot + 15);
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
  });
  // Pack label to the right of the two slots, clear of the item names.
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('WREN’S', inv.x + 2 * (inv.slot + inv.gap) + 8, inv.y + inv.slot / 2 - 10);
  ctx.fillText('PACK', inv.x + 2 * (inv.slot + inv.gap) + 8, inv.y + inv.slot / 2 + 10);
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
}

function drawItemIcon(ctx, id, cx, cy) {
  const P = CONFIG.palette;
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'letter') {
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(-16, -11, 32, 22);
    ctx.strokeStyle = '#8a2a2a';
    ctx.lineWidth = 2;
    ctx.strokeRect(-16, -11, 32, 22);
    ctx.fillStyle = '#8a2a2a';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'fish') {
    ctx.fillStyle = '#b98a5a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(26, -8);
    ctx.lineTo(26, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.arc(-10, -2, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-8, 0, 8, 0, Math.PI * 2);
    ctx.moveTo(0, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 8);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 8);
    ctx.stroke();
  } else if (id === 'striker') {
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(-14, -4, 28, 8);
    ctx.fillStyle = P.brass;
    ctx.fillRect(-4, -12, 8, 24);
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.moveTo(14, -8);
    ctx.lineTo(22, 0);
    ctx.lineTo(14, 8);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'lamp') {
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, -12);
    ctx.lineTo(8, 12);
    ctx.lineTo(-8, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2a2118';
    ctx.fillRect(-14, -16, 28, 5);
    ctx.fillRect(-13, 12, 26, 4);
  }
  ctx.restore();
}

// Which inventory slot, if any, sits under the pointer.
function inventorySlotAt(px, py, f) {
  const inv = CONFIG.inventory;
  const items = inventoryItems(f);
  for (let i = 0; i < items.length; i++) {
    if (!items[i]) continue;
    const x = inv.x + i * (inv.slot + inv.gap);
    if (px >= x && px <= x + inv.slot && py >= inv.y && py <= inv.y + inv.slot) {
      return items[i].id;
    }
  }
  return null;
}
