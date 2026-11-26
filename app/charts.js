// Small SVG charts for HomeLedger, drawn with no library and no network:
// a spending donut and a grouped income-vs-spending bar chart.

export function donutChart(segments, size = 200) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="No spending yet">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2d9c6" stroke-width="34"/>
      <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="15" fill="#5c6b62">No data</text>
    </svg>`;
  }
  let angle = -Math.PI / 2;
  const arcs = segments.map((seg) => {
    const frac = seg.value / total;
    const a0 = angle;
    angle += frac * Math.PI * 2;
    const a1 = angle;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    if (frac >= 0.999) {
      return `<circle cx="${cx}" cy="${cy}" r="${(r + inner) / 2}" fill="none" stroke="${seg.color}" stroke-width="${r - inner}"/>`;
    }
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}"><title>${seg.label}</title></path>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">
    ${arcs}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" fill="#5c6b62">Spent in</text>
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="13" fill="#5c6b62">November</text>
  </svg>`;
}

export function trendBars(months, maxValue) {
  const max = Math.max(maxValue, 1);
  const cols = months.map((m) => {
    const inH = Math.max(4, Math.round((m.income / max) * 150));
    const outH = Math.max(4, Math.round((m.spent / max) * 150));
    return `<div class="bar-col">
      <div class="bar-pair">
        <div class="bar in" style="height:${inH}px" title="Income ${m.label}: ${m.income}"></div>
        <div class="bar out" style="height:${outH}px" title="Spent ${m.label}: ${m.spent}"></div>
      </div>
      <span class="bar-label">${m.label}</span>
    </div>`;
  }).join('');
  return `<div class="bars" role="img" aria-label="Monthly income and spending bar chart">${cols}</div>
  <div class="chart-key"><span><span class="swatch" style="background:#2e7d5b"></span>Income</span><span><span class="swatch" style="background:#d98a1f"></span>Spent</span></div>`;
}
