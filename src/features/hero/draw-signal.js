function polygon(context, points, fill, stroke) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.closePath();
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.stroke();
  }
}

function routePoint(points, progress) {
  const section = Math.min(points.length - 2, Math.floor(progress * (points.length - 1)));
  const fraction = progress * (points.length - 1) - section;
  const [x, y] = points[section];
  const [nextX, nextY] = points[section + 1];
  return [x + (nextX - x) * fraction, y + (nextY - y) * fraction];
}

export const REQUEST_DURATION = 2200;
export const RESPONSES = [
  ["Hey! I'm Sai's portfolio", "assistant. Ask me anything."],
  ["Java, Spring Boot, React,", "PostgreSQL, Python & FastAPI."],
];

function fillRoundRect(context, x, y, width, height, radius, color) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fillStyle = color;
  context.fill();
}

function gradient(context, x, y, endX, endY, start, end) {
  const fill = context.createLinearGradient(x, y, endX, endY);
  fill.addColorStop(0, start);
  fill.addColorStop(1, end);
  return fill;
}

function drawFloor(context, accent) {
  context.save();
  context.scale(1, .38);
  const glow = context.createRadialGradient(0, 125, 8, 0, 125, 251);
  glow.addColorStop(0, accent);
  glow.addColorStop(1, "transparent");
  context.globalAlpha = .16;
  context.fillStyle = glow;
  context.fillRect(-254, -130, 508, 510);
  context.globalAlpha = .16;
  context.strokeStyle = accent;
  context.setLineDash([1, 7]);
  for (const radius of [169, 221]) {
    context.beginPath();
    context.ellipse(0, 125, radius, radius * .72, 0, 0, 2 * Math.PI);
    context.stroke();
  }
  context.restore();
}

export function drawBrowser(context, colors, x, y, width, height, pulseAge, response, promptText) {
  const active = pulseAge >= 0 && pulseAge < REQUEST_DURATION;
  const returned = pulseAge >= REQUEST_DURATION;
  const inset = 10;

  context.save();
  context.shadowColor = colors.border;
  context.shadowBlur = 24;
  context.shadowOffsetY = 10;
  const glass = context.createLinearGradient(x, y, x + width, y + height);
  glass.addColorStop(0, colors.raised);
  glass.addColorStop(.55, colors.surface);
  fillRoundRect(context, x, y, width, height, 0, glass);
  context.restore();

  // Top chat header bar
  fillRoundRect(context, x, y, width, 21, 0, colors.raised);
  fillRoundRect(context, x + inset, y + 8, 6, 6, 3, "#16a34a");
  context.fillStyle = colors.text;
  context.font = "700 9px system-ui";
  context.fillText("AI Demo", x + inset + 10, y + 13.8);
  fillRoundRect(context, x + width - 52, y + 5, 42, 12, 6, colors.surface);
  context.fillStyle = active ? colors.accent : returned ? "#15803d" : colors.muted;
  context.font = "700 7.2px monospace";
  context.fillText(returned ? "200 OK" : active ? "TYPING" : "PREVIEW", x + width - 47, y + 13.4);

  // User message bubble (right-aligned)
  const labelText = (promptText && promptText.trim()) ? promptText.trim().slice(0, 26) : "Say about u";
  context.font = "600 8.5px system-ui";
  const measured = Math.min(144, Math.max(76, context.measureText(labelText).width + 20));
  const userX = x + width - inset - measured;
  const userY = y + 27;
  fillRoundRect(context, userX, userY, measured, 19, 8.5, colors.accent);
  context.fillStyle = colors.surface;
  context.fillText(labelText, userX + 10, userY + 12.2);

  // AI avatar badge + assistant reply bubble (left-aligned)
  const aiY = y + 52;
  fillRoundRect(context, x + inset, aiY, 15, 15, 7.5, colors.raised);
  context.fillStyle = colors.accent;
  context.font = "700 7px monospace";
  context.fillText("AI", x + inset + 3.2, aiY + 10);

  const bubbleX = x + inset + 19;
  const bubbleW = width - inset * 2 - 23;
  fillRoundRect(context, bubbleX, aiY, bubbleW, 34, 8, colors.raised);
  context.fillStyle = colors.text;
  context.font = "500 9.2px system-ui";
  if (!returned) {
    if (active) {
      context.fillStyle = colors.accent;
      for (let d = 0; d < 3; d++) {
        fillRoundRect(context, bubbleX + 10 + d * 8, aiY + 14.5, 4, 4, 2, colors.accent);
      }
      context.fillStyle = colors.muted;
      context.font = "7.5px system-ui";
      context.fillText("Analyzing...", bubbleX + 38, aiY + 19.2);
    } else {
      context.fillStyle = colors.muted;
      context.font = "8px system-ui";
      context.fillText("Click to ask the model", bubbleX + 9, aiY + 19.5);
    }
  } else {
    let visible = Math.floor((pulseAge - REQUEST_DURATION) / 32) + 1;
    for (const [index, line] of response.entries()) {
      if (visible <= 0) break;
      const text = line.slice(0, visible);
      const baseline = aiY + 13 + index * 12;
      context.fillText(text, bubbleX + 9, baseline);
      if (visible < line.length) {
        context.fillStyle = colors.accent;
        context.fillRect(bubbleX + 9 + context.measureText(text).width + 1.5, baseline - 7.5, 1, 9);
        context.fillStyle = colors.text;
      }
      visible -= line.length;
    }
  }

  // Bottom chat input bar + send button
  const inputY = y + height - 21;
  fillRoundRect(context, x + inset, inputY, width - inset * 2 - 20, 15, 7.5, colors.raised);
  context.fillStyle = colors.muted;
  context.font = "7.5px system-ui";
  context.fillText("Ask a follow-up...", x + inset + 8, inputY + 10);
  fillRoundRect(context, x + width - inset - 15, inputY, 15, 15, 7.5, colors.accent);
  context.fillStyle = colors.surface;
  context.font = "700 8px system-ui";
  context.fillText("↑", x + width - inset - 10, inputY + 10.5);
}

function drawServer(context, colors, x, y, activity, elapsed) {
  const width = 91;
  const depth = 22;
  const unitHeight = 22;
  // The side and top give the rack depth while the front stays readable.
  polygon(context, [[x + width, y], [x + width + depth, y - 8],
    [x + width + depth, y + 56], [x + width, y + 64]],
    gradient(context, x + width, y, x + width + depth, y + 48, colors.raised, colors.surface), colors.border);
  polygon(context, [[x, y], [x + depth, y - 8],
    [x + width + depth, y - 8], [x + width, y]],
    gradient(context, x, y, x + width, y, colors.border, colors.raised), colors.border);
  for (let unit = 0; unit < 3; unit++) {
    const top = y + unit * unitHeight;
    const chassis = gradient(context, x, top, x, top + unitHeight, colors.raised, colors.inset);
    fillRoundRect(context, x, top, width, unitHeight - 1, 3, chassis);
    context.strokeStyle = activity > .3 ? colors.accent : colors.border;
    context.stroke();
    fillRoundRect(context, x + 6, top + 4, 35, 13, 2, colors.raised);
    fillRoundRect(context, x + 47, top + 6, 19, 9, 2, colors.raised);
    for (let vent = 0; vent < 7; vent++) {
      context.fillStyle = colors.border;
      context.fillRect(x + 11 + vent * 4, top + 6, 2, 8);
    }
    for (let led = 0; led < 3; led++) {
      const flicker = elapsed ? .44 + .32 * Math.sin(elapsed * .003 + unit * 2 + led) : .6;
      context.globalAlpha = Math.max(activity, flicker);
      fillRoundRect(context, x + 69 + led * 6, top + 9, 3, 3, 1.5, colors.accent);
    }
    context.globalAlpha = 1;
  }
}

export function drawSignal(context, width, height, colors, position, elapsed, pulseAge, response) {
  context.clearRect(0, 0, width, height);
  if (width <= 0 || height <= 0) return;
  const scale = Math.min(width / 560, height / 490);
  context.save();
  context.translate(width / 2, height * .73);
  context.scale(scale, scale);
  drawFloor(context, colors.accent);
  const project = (x, z, y) => [
    (x - z) * .95 + y * position.x * .10,
    (x + z) * .36 - y + y * position.y * .045,
  ];
  const corners = [[-113, -92], [113, -92], [113, 92], [-113, 92]];
  const active = pulseAge >= 0 && pulseAge < REQUEST_DURATION;
  const motion = active ? pulseAge / REQUEST_DURATION : 0;
  const backendActivity = active ? Math.max(0, 1 - Math.abs(motion - .29) * 4) : 0;

  for (let index = 0; index < 3; index++) {
    const y = index * 28;
    const face = corners.map(([x, z]) => project(x, z, y));
    const lower = corners.map(([x, z]) => project(x, z, y - 13));
    const litSide = gradient(context, -194, -y, 15, 84 - y, colors.raised, colors.inset);
    const shadedSide = gradient(context, 10, 80 - y, 195, -y, colors.inset, colors.surface);
    const top = gradient(context, -170, -44 - y, 145, 62 - y, colors.raised, colors.surface);
    polygon(context, [face[3], face[2], lower[2], lower[3]], litSide, colors.border);
    polygon(context, [face[1], face[2], lower[2], lower[1]], shadedSide, colors.border);
    polygon(context, face, top, colors.border);
    context.globalAlpha = index === 2 ? .67 : .28;
    context.strokeStyle = gradient(context, -185, -y, 25, 70 - y, colors.accent, colors.border);
    context.beginPath();
    context.moveTo(...face[3]);
    context.lineTo(...face[2]);
    context.stroke();
    context.globalAlpha = 1;

    const hit = backendActivity * (index + 1) / 3;
    context.fillStyle = colors.accent;
    for (let row = 0; row < 9; row++) {
      for (let column = 0; column < 12; column++) {
        const [x, dotY] = project(-96 + column * 17.5, -75 + row * 18.75, y + 1);
        context.globalAlpha = .19 + hit * .62;
        context.fillRect(x - 1, dotY, 2, 2);
      }
    }
    context.globalAlpha = 1;
  }

  const browserX = -249;
  const browserY = -187;
  const browserWidth = 193;
  const browserHeight = 113;
  const [serverX, serverY] = project(65, -45, 119);
  const backend = [serverX, serverY + 24];
  const ai = project(0, 0, 195);
  const send = [browserX + browserWidth, browserY + 72];
  const receive = [browserX + browserWidth, browserY + 44];
  const route = [send, [send[0] + 16, send[1]], backend, ai, [receive[0] + 20, ai[1]], receive];

  context.strokeStyle = colors.accent;
  context.setLineDash([3, 6]);
  context.globalAlpha = .48;
  context.beginPath();
  route.forEach(([x, y]) => context.lineTo(x, y));
  context.stroke();
  context.setLineDash([]);
  context.globalAlpha = 1;

  const time = elapsed * .001;
  const pointerX = position.x * width / (2 * scale);
  const pointerY = position.y * height / (2 * scale) - height * .23 / scale;
  const aiActivity = active ? Math.max(0, 1 - Math.abs(motion - .61) * 5) : 0;
  const rows = Array.from({ length: 17 }, (_, row) => (
    Array.from({ length: 21 }, (_, column) => {
      const x = (column - 10) * 10;
      const z = (row - 8) * 10;
      const wave = Math.sin(x * .035 + time + position.x * 2);
      const crossing = Math.cos(z * .047 - time * .65 + position.y * 2);
      const radius = Math.hypot(x, z);
      const fold = Math.cos(radius * .038 - time);
      const height = 210 + (wave * crossing * (1 - position.mode) + fold * position.mode) * (29 + aiActivity * 13);
      const [px, py] = project(x, z, height);
      const distance = Math.hypot(px - pointerX, py - pointerY);
      const local = Math.max(0, 1 - distance / 135) ** 2 * position.energy;
      const lift = local * (28 + 14 * Math.sin(distance * .075 - time * 8));
      return [px, py - lift, local];
    })
  ));
  // Translucent ribbons fill the lattice while keeping the points legible.
  const ribbon = gradient(context, -160, -270, 180, -155, colors.accent, colors.surface);
  for (let row = 1; row < rows.length; row++) {
    context.globalAlpha = .065 + row * .004 + aiActivity * .07;
    polygon(context, [...rows[row - 1], ...rows[row].slice().reverse()], ribbon);
  }
  context.strokeStyle = gradient(context, -170, -240, 170, -165, colors.border, colors.accent);
  context.globalAlpha = .48 + aiActivity * .26;
  for (const row of rows) {
    context.beginPath();
    row.forEach(([x, y]) => context.lineTo(x, y));
    context.stroke();
  }
  context.globalAlpha = .74;
  context.strokeStyle = colors.accent;
  context.beginPath();
  rows.at(-1).forEach(([x, y]) => context.lineTo(x, y));
  context.stroke();
  context.fillStyle = colors.bright;
  for (const row of rows) {
    for (const [x, y, local] of row) {
      context.globalAlpha = Math.min(1, .53 + .47 * local + .30 * aiActivity);
      context.beginPath();
      context.arc(x, y, 1.35 + local * 1.3, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
  drawServer(context, colors, serverX, serverY, backendActivity, elapsed);
  drawBrowser(context, colors, browserX, browserY, browserWidth, browserHeight, pulseAge, response);
  if (!active && elapsed > 0) {
    // Quiet background traffic, distinct from the brighter request pulse.
    for (const offset of [0, .26]) {
      const [x, y] = routePoint(route, (elapsed / 8600 + offset) % 1);
      context.globalAlpha = .45;
      fillRoundRect(context, x - 1.5, y - 1.5, 3, 3, 1.5, colors.accent);
    }
  }
  if (active) {
    for (let tail = 8; tail >= 1; tail--) {
      const [tx, ty] = routePoint(route, Math.max(0, motion - tail * .012));
      context.globalAlpha = (9 - tail) * .07;
      fillRoundRect(context, tx - 2, ty - 2, 4, 4, 2, colors.accent);
    }
    const [x, y] = routePoint(route, motion);
    context.globalAlpha = 1;
    context.fillStyle = colors.bright;
    context.shadowColor = colors.accent;
    context.shadowBlur = 16;
    context.beginPath();
    context.arc(x, y, 5, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}
