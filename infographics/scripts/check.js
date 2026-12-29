/*
 * check.js: geometry and font check for an infographic page.
 * It only measures and reports. It never decides the design.
 *
 * Run it inside the page with Playwright, after fonts are ready:
 *   const report = await page.evaluate(`(${fs.readFileSync('scripts/check.js', 'utf8')})()`);
 * or let scripts/render.py --check do it for every theme and width.
 *
 * The file is one async arrow function. Optional page hooks (set before running):
 *   window.__checkOptions = {
 *     nodes: '.node, .label, .badge',          // boxes that must not overlap
 *     labels: '.label, svg text',              // labels a line must not cross
 *     connectors: 'svg path, svg line, svg polyline', // lines (fill none)
 *     canvas: '[data-canvas], .canvas, .sheet, main',
 *     headingFont: null                        // family name, else read from the first h1
 *   }
 * Connectors may carry data-from and data-to (element ids) so their ends are checked.
 */
async () => {
  const opt = Object.assign({
    nodes: '.node, .label, .badge',
    labels: '.label, svg text',
    connectors: 'svg path, svg line, svg polyline',
    canvas: '[data-canvas], .canvas, .sheet, main',
    headingFont: null
  }, window.__checkOptions || {});

  if (document.fonts && document.fonts.ready) await document.fonts.ready;

  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
  };
  const name = (el) => {
    const id = el.id ? '#' + el.id : '';
    const cls = el.classList && el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '';
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${txt ? ' "' + txt + '"' : ''}`;
  };
  const box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const inter = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1;
  const contains = (a, b, tol = 1) => a.l - tol <= b.l && a.t - tol <= b.t && a.r + tol >= b.r && a.b + tol >= b.b;
  const pad = (b, p) => ({ l: b.l - p, t: b.t - p, r: b.r + p, b: b.b + p });
  const report = {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    overlaps: [], overflow: [], clippedBySvg: [], crossedLabels: [], smallText: [],
    fonts: { heading: null, problems: [] }, edge: [], connectorEnds: [], notes: []
  };

  // 1. Overlapping nodes: any pair that overlaps without one containing the other.
  const nodes = [...document.querySelectorAll(opt.nodes)].filter(vis);
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = box(a), rb = box(b);
      if (inter(ra, rb) && !contains(ra, rb) && !contains(rb, ra)) report.overlaps.push([name(a), name(b)]);
    }
  }

  // 2. Text overflow: scrollWidth beyond clientWidth. Intentional scroll containers are skipped.
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('svg') || !el.clientWidth) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') continue;
    if (el.scrollWidth > el.clientWidth + 1 && (el.textContent || '').trim()) {
      report.overflow.push(`${name(el)} scrollWidth ${el.scrollWidth} > clientWidth ${el.clientWidth}`);
    }
  }

  // 3. Text clipped by its SVG: the viewBox box crops overflowing text silently.
  for (const svg of document.querySelectorAll('svg')) {
    const sr = box(svg);
    if (sr.r - sr.l < 1) continue;
    for (const t of svg.querySelectorAll('text')) {
      if (!vis(t)) continue;
      const tr = box(t);
      if (tr.l < sr.l - 0.5 || tr.t < sr.t - 0.5 || tr.r > sr.r + 0.5 || tr.b > sr.b + 0.5) {
        report.clippedBySvg.push(`${name(t)} extends past its svg`);
      }
    }
  }

  // 4. Labels crossed by a line: sample every 3px along each connector, test against labels padded by 4px.
  const labels = [...document.querySelectorAll(opt.labels)].filter(vis).map((el) => ({ el, b: pad(box(el), 4) }));
  const lines = [...document.querySelectorAll(opt.connectors)].filter((el) => {
    if (!el.getTotalLength) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return cs.stroke !== 'none' && cs.fill === 'none' && parseFloat(cs.strokeWidth) > 0;
  });
  for (const ln of lines) {
    const ctm = ln.getScreenCTM();
    if (!ctm) continue;
    const len = ln.getTotalLength();
    const hit = new Set();
    for (let d = 0; d <= len; d += 3) {
      const p = ln.getPointAtLength(d);
      const x = p.x * ctm.a + p.y * ctm.c + ctm.e;
      const y = p.x * ctm.b + p.y * ctm.d + ctm.f;
      for (const lb of labels) {
        if (lb.el.contains(ln) || ln.contains(lb.el)) continue;
        if (x >= lb.b.l && x <= lb.b.r && y >= lb.b.t && y <= lb.b.b) hit.add(name(lb.el));
      }
    }
    hit.forEach((h) => report.crossedLabels.push(`${name(ln)} crosses ${h}`));
  }

  // 5. Text under 12px. SVG text is font size times the scale of its screen matrix.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement;
    if (!el || seen.has(el) || ['SCRIPT', 'STYLE', 'TITLE'].includes(el.tagName) || !vis(el)) continue;
    seen.add(el);
    let size = parseFloat(getComputedStyle(el).fontSize);
    const inSvg = el.closest('svg');
    if (inSvg && el.getScreenCTM) {
      const m = el.getScreenCTM();
      if (m) size *= Math.hypot(m.a, m.b);
    }
    if (size < 11.95) report.smallText.push(`${name(el)} renders at ${size.toFixed(1)}px`);
  }
  if (window.innerWidth > 420) report.notes.push('Viewport is wider than a phone. Run again at 390px wide for the 12px phone check.');

  // 6. Fonts: every named family must be loaded or embedded, and the heading font must really paint.
  const generic = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-[a-z-]+|-apple-system|inherit|initial)$/i;
  const faces = [...document.fonts];
  const first = (stack) => (stack.split(',')[0] || '').trim().replace(/^["']|["']$/g, '');
  const loaded = (fam) => faces.some((f) => f.family.replace(/^["']|["']$/g, '').toLowerCase() === fam.toLowerCase() && f.status === 'loaded');
  const families = new Set();
  for (const el of seen) families.add(first(getComputedStyle(el).fontFamily));
  const h1 = document.querySelector('h1, .title, [data-heading]');
  const heading = opt.headingFont || (h1 ? first(getComputedStyle(h1).fontFamily) : null);
  report.fonts.heading = heading;
  if (heading) families.add(heading);
  for (const fam of families) {
    if (!fam || generic.test(fam)) continue;
    if (!loaded(fam)) report.fonts.problems.push(`"${fam}" is named in the CSS but no loaded or embedded font face matches`);
    else if (!document.fonts.check(`700 24px "${fam}"`) && !document.fonts.check(`400 24px "${fam}"`)) {
      report.fonts.problems.push(`"${fam}" fails document.fonts.check`);
    }
  }
  if (heading && generic.test(heading)) report.fonts.problems.push('Heading font resolves to a generic family, so no heading font is named');

  // 7. Canvas edge: nothing within 24px of the canvas edge.
  const canvas = document.querySelector(opt.canvas);
  if (canvas) {
    const cb = box(canvas);
    for (const el of canvas.querySelectorAll(opt.nodes)) {
      if (!vis(el)) continue;
      const b = box(el);
      if (b.l - cb.l < 24 || b.t - cb.t < 24 || cb.r - b.r < 24 || cb.b - b.b < 24) report.edge.push(`${name(el)} is within 24px of the canvas edge`);
    }
  } else report.notes.push('No canvas found, so the 24px edge check was skipped.');

  // 8. Connector ends: only for connectors that name their ends with data-from and data-to.
  for (const ln of document.querySelectorAll('[data-from][data-to]')) {
    if (!ln.getTotalLength) continue;
    const ctm = ln.getScreenCTM();
    const len = ln.getTotalLength();
    const pt = (d) => { const p = ln.getPointAtLength(d); return { x: p.x * ctm.a + p.y * ctm.c + ctm.e, y: p.x * ctm.b + p.y * ctm.d + ctm.f }; };
    const near = (p, id) => {
      const t = document.getElementById(id);
      if (!t) return false;
      const b = pad(box(t), 6);
      return p.x >= b.l && p.x <= b.r && p.y >= b.t && p.y <= b.b;
    };
    if (!near(pt(0), ln.dataset.from)) report.connectorEnds.push(`${name(ln)} start does not touch #${ln.dataset.from}`);
    if (!near(pt(len), ln.dataset.to)) report.connectorEnds.push(`${name(ln)} end does not touch #${ln.dataset.to}`);
  }

  report.pass = ['overlaps', 'overflow', 'clippedBySvg', 'crossedLabels', 'smallText', 'edge', 'connectorEnds'].every((k) => report[k].length === 0) && report.fonts.problems.length === 0;
  return report;
}
