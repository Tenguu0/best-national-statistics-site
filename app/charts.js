// Small deterministic SVG charts, drawn by hand — no libraries, no network.
// barChart and lineChart take plain arrays and return an SVG string.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function niceMax(v) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

export function barChart({ labels, values, format, color = '#0e6b6b', height = 240, unit = '' }) {
  const W = 640, H = height, padL = 52, padB = 30, padT = 14, padR = 10;
  const max = niceMax(Math.max(...values));
  const cw = W - padL - padR, ch = H - padT - padB;
  const n = values.length, slot = cw / n, bw = Math.min(44, slot * 0.62);
  const y = (v) => padT + ch * (1 - v / max);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + ch * (1 - f);
    const gv = max * f;
    return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#e3e8ec" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6b78">${esc(format(gv))}</text>`;
  }).join('');
  const bars = values.map((v, i) => {
    const x = padL + i * slot + (slot - bw) / 2;
    const by = y(Math.max(v, 0));
    const neg = v < 0;
    const top = neg ? y(0) : by;
    const hgt = Math.max(2, Math.abs(y(v) - y(0)));
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${hgt.toFixed(1)}" rx="3" fill="${neg ? '#b3402e' : color}"/>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#17324a">${esc(format(v))}</text>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="#5b6b78">${esc(labels[i])}</text>`;
  }).join('');
  const zero = `<line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" stroke="#9fb0bd" stroke-width="1"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart${unit ? `, ${esc(unit)}` : ''}" preserveAspectRatio="xMidYMid meet">${grid}${zero}${bars}</svg>`;
}

export function lineChart({ labels, values, format, color = '#0e6b6b', height = 240, unit = '' }) {
  const W = 640, H = height, padL = 52, padB = 30, padT = 18, padR = 16;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min - (max - min) * 0.15, hi = max + (max - min) * 0.15;
  const cw = W - padL - padR, ch = H - padT - padB;
  const x = (i) => padL + (i / (values.length - 1)) * cw;
  const y = (v) => padT + ch * (1 - (v - lo) / (hi - lo));
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const gv = lo + (hi - lo) * f, gy = y(gv);
    return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#e3e8ec" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6b78">${esc(format(gv))}</text>`;
  }).join('');
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5"/>` +
    `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#17324a">${esc(format(v))}</text>` +
    `<text x="${x(i).toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="#5b6b78">${esc(labels[i])}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart${unit ? `, ${esc(unit)}` : ''}" preserveAspectRatio="xMidYMid meet">${grid}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

export function hbarChart({ labels, values, format, color = '#0e6b6b' }) {
  const W = 640, rowH = 34, padL = 150, padR = 64, padT = 6;
  const H = padT + values.length * rowH + 8;
  const max = niceMax(Math.max(...values));
  const cw = W - padL - padR;
  const rows = values.map((v, i) => {
    const y = padT + i * rowH + 6;
    const w = Math.max(2, (v / max) * cw);
    return `<text x="${padL - 8}" y="${y + 13}" text-anchor="end" font-size="12.5" fill="#17324a">${esc(labels[i])}</text>` +
      `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="18" rx="3" fill="${color}"/>` +
      `<text x="${padL + w + 7}" y="${y + 13}" font-size="12.5" font-weight="600" fill="#17324a">${esc(format(v))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Horizontal bar chart" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}
