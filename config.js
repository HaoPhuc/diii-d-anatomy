// How DIII-D looks and opens, and its own two switches: the plasma shape and the coil currents.
// The shared viewer of the frame reads this.
(function(root) {
  // Oblique line drawing from the same numbers as machine.js: toroidal coils, and the shaping coils as rings. The rear half is faded.
  function drawing({ tf, fcoils }) {
    const DEG = Math.PI / 180, elevation = 21 * DEG, tilt = Math.sin(elevation), rise = Math.cos(elevation), rear = [], front = [];
    const at = (r, z, a) => (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)*tilt - z*rise).toFixed(1);
    for (let i=0; i<tf.n; i++) { const a=(tf.first+i*360/tf.n)*DEG; (Math.sin(a)<0?rear:front).push('<path class="limb" d="M'+tf.line.map(([r,z])=>at(r,z,a)).join('L')+'Z"/>'); }
    const rings = side => Object.values(fcoils).map(q=>{const r=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,z=(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4;return '<path d="M'+-r+' '+(-z*rise).toFixed(1)+'a'+r+' '+(r*tilt).toFixed(1)+' 0 0 '+side+' '+2*r+' 0"/>'}).join('');
    return '<g opacity=".36">'+rear.join('')+'</g><g class="bands" opacity=".5">'+rings(1)+'</g><g opacity=".62">'+front.join('')+'</g><g class="bands">'+rings(0)+'</g>';
  }

  // ---------- The glow of the two plasmas ----------
  // The edge and legs of each shape are points from an equilibrium file (D.shapes in machine.js).
  function glowMap(THREE, P) {
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const x0 = 95, z0 = -140, w = 145, h = Math.ceil(Math.max(...P.edge.map((q) => q[1]))) + 8 - z0, data = new Uint8Array(w * h * 4), line = P.edge, n = line.length;
    const step = (lo, hi, v) => { const t = clamp((v - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t); };
    const near = (r, z, [x1, y1], [x2, y2]) => { const dx = x2 - x1, dy = y2 - y1, t = clamp(((r - x1) * dx + (z - y1) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(r - x1 - t * dx, z - y1 - t * dy); };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const r = x0 + i + .5, z = z0 + j + .5; let d = 1e9, inside = false, g = 0;
      for (let k = 0, m = n - 1; k < n; m = k++) { const p = line[k], q = line[m]; d = Math.min(d, near(r, z, p, q)); if ((p[1] > z) !== (q[1] > z) && r < (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]) + p[0]) inside = !inside; }
      // Illustrative glow: a thin cooler edge, strongest near the X-point and along the two legs. The hot core stays clear.
      const f = Math.hypot(r - P.x[0], z - P.x[1]), low = Math.exp(-f * f / 900), u = Math.min(1, d / P.a), e = 2 * u - u * u;
      if (inside) g = step(0, .10, e) * (1 - step(.10, .46, e)) * (.34 + .95 * low) + .008;
      for (const leg of P.legs) for (let k = 1; k < leg.length; k++) g = Math.max(g, 1.7 * step(0, 1, 1 - near(r, z, leg[k - 1], leg[k]) / P.w));
      const o = 4 * (j * w + i); data[o] = Math.round(127.5 * Math.min(2, g)); data[o + 1] = Math.round(255 * low); data[o + 3] = 255;
    }
    const map = new THREE.DataTexture(data, w, h); map.minFilter = map.magFilter = THREE.LinearFilter; map.needsUpdate = true;
    map.userData = { fits: [...line, ...P.legs.flat()].every(([r, z]) => r > x0 && r < x0 + w && z > z0 && z < z0 + h) };
    return { map, box: new THREE.Vector4(x0, z0, 1 / w, 1 / h) };
  }
  // The frame makes one material for each plasma mesh. Both get the same uniforms, so uPick chooses the shape for both.
  const pick = { value: 0 }; // 0: the D shape, 1: the reversed D
  let glow = null;
  function plasma(THREE, D) {
    if (!glow) {
      const { pt, nt } = D.shapes, a = glowMap(THREE, pt), b = glowMap(THREE, nt), all = [pt, nt].flatMap((P) => [...P.edge, ...P.legs.flat()]);
      glow = {
        reach: Math.max(...all.map((q) => q[0])) + pt.w, top: Math.max(...all.map((q) => q[1])), bottom: Math.min(...all.map((q) => q[1])),
        step: pt.a / 15, edge: [0.92, 0.075, 0.61], core: [1.0, 0.27, 0.50], tint: [1.35, 0.62, 0.62],
        uniforms: {
          uGlowPt: { value: a.map }, uBoxPt: { value: a.box }, uGlowNt: { value: b.map }, uBoxNt: { value: b.box }, uPick: pick,
          uNtWeight: { value: pt.a / nt.a }, // each shape was tuned for samples a/15 apart; one spacing serves both
        },
        glsl: `
  uniform sampler2D uGlowPt, uGlowNt;
  uniform vec4 uBoxPt, uBoxNt;
  uniform float uPick, uNtWeight;
  vec2 glow(vec3 p) {
    vec2 rz = vec2(length(p.xy), p.z);
    vec4 g = uPick > 0.5 ? texture2D(uGlowNt, (rz - uBoxNt.xy) * uBoxNt.zw) * vec4(uNtWeight, 1.0, 1.0, 1.0)
                         : texture2D(uGlowPt, (rz - uBoxPt.xy) * uBoxPt.zw);
    return vec2(2.0 * g.r, g.g);
  }`,
      };
    }
    return glow;
  }

  // ---------- The shape switch and the current colours ----------
  const IDLE = 5; // kA-turns: below this a coil is drawn idle
  const NAMES = [...'AB'].flatMap((s) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => 'F' + n + s));
  const GOLD = '#d9a441', CURRENT = { pull: '#e9cf4f', push: '#3f86dc', idle: '#7d8794' };
  const TAGS = { derived: 'Derived', assumed: 'Assumed', awaiting: 'Awaiting owner data' };
  const shapes = () => root.MachineGeometry.D.shapes;
  const coilSide = (name, id) => { const i = shapes()[id].coils[name]; return Math.abs(i) < IDLE ? 'idle' : i > 0 ? 'pull' : 'push'; };
  const otherShape = (id) => (id === 'pt' ? 'nt' : 'pt');
  const windings = new Set(), plasmas = new Set(), plain = new Map(); // plain: material -> {theme, colour the frame gave it}
  let app = null, shape = 'pt', currents = false, group = null, coilButton = null, status = null;

  function sync() {
    for (const b of document.querySelectorAll('[data-shape]')) b.setAttribute('aria-pressed', String(b.dataset.shape === shape));
    coilButton?.setAttribute('aria-checked', String(currents));
    for (const m of windings) m.renderOrder = currents ? 5 : 0;
    for (const f of document.querySelectorAll('.shape-figure')) drawShape(f);
    app?.redraw();
  }
  function setShape(id) {
    if (!Object.hasOwn(shapes(), id)) return;
    const changed = shape !== id;
    shape = id; pick.value = id === 'nt' ? 1 : 0;
    // The sheet of the shape that is now hidden closes.
    const hidden = shapes()[otherShape(id)].name;
    if (changed && app?.iso.part === 'plasma' && app.iso.pins.includes(hidden)) app.unkeep(hidden);
    sync();
    if (changed && status) status.textContent = shapes()[id].name;
  }
  function setCurrents(on) { currents = !!on; sync(); }
  const press = (fn) => () => { fn(); app.relink(); };

  // Show one shape with the currents that make it, beside the cross-section.
  function turn(id) {
    app.endInspect(); app.select(null); app.setMode('cut'); app.setPlasma(true); setShape(id); setCurrents(true); app.homeView(); app.showPane('run');
  }

  // Colours of the windings. In the other themes the two directions stay apart in lightness or hue, or they would read alike.
  function colourOf(THREE, side, base, theme) {
    const c = base.clone();
    if (theme === 'greyscale') return c.multiplyScalar(side === 'push' ? 0.34 : side === 'idle' ? 0.8 : 1);
    if (theme === 'blueprint') return side === 'pull' ? c.set('#dfe9f8') : side === 'push' ? c.multiplyScalar(0.39) : c;
    if (theme === 'dark') return side === 'idle' ? c : c.set(side === 'pull' ? '#ffc21f' : '#2a62ff');
    return c.set(CURRENT[side]);
  }
  // Called every frame. The frame resets a material's colour when the theme changes, so it is read again then.
  function frame() {
    let changed = false;
    const theme = document.documentElement.dataset.theme;
    for (const m of windings) {
      const material = m.userData.colorMat, u = material.uniforms.uColor.value;
      let p = plain.get(material);
      if (!p || p.theme !== theme) plain.set(material, p = { theme, colour: u.clone() });
      const want = currents ? colourOf(root.THREE, coilSide(m.userData.coil, shape), p.colour, theme) : p.colour;
      if (!u.equals(want)) { u.copy(want); changed = true; }
      app.setSolid(m, currents && coilSide(m.userData.coil, shape) !== 'idle'); // or Hologram would wash the current colours out
    }
    // The frame switches the blending of the first plasma mesh only; the other one follows it.
    const [first, ...rest] = [...plasmas].map((m) => m.userData.colorMat);
    for (const material of rest) if (material.blending !== first.blending) { material.blending = first.blending; changed = true; }
    const hidden = document.getElementById('plasmaSwitch').hidden;
    if (group && group.hidden !== hidden) group.hidden = coilButton.hidden = hidden;
    return changed;
  }

  // Cross-section of the shaping: wall, 18 coils and both plasma edges, to scale. The chosen shape is filled.
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  function tagChip(id) {
    const source = app.docs.SOURCES.find((s) => s.id === id), c = make(source ? 'a' : 'span', 'chip ' + (source ? 'src' : id), source ? 'Published · ' + id : TAGS[id] || id);
    if (source) { c.href = source.url; c.target = '_blank'; c.rel = 'noopener'; c.title = source.title; }
    return c;
  }
  function shapeFigure() {
    const box = make('div', 'shape-figure');
    box.innerHTML = '<div class="shape-pick" role="group" aria-label="Plasma shape">' + Object.entries(shapes()).map(([id, x]) => '<button type="button" data-shape="' + id + '">' + x.name + '</button>').join('') + '</div><svg viewBox="0 0 360 462" role="img"></svg><p class="shape-key"><i class="pull"></i>With the plasma current: pulls the edge closer <i class="push"></i>Against it: pushes the edge away <i class="idle"></i>Under ' + IDLE + ' kA-turns</p><p class="shape-text"></p>';
    for (const b of box.querySelectorAll('[data-shape]')) b.onclick = press(() => { app.setPlasma(true); setShape(b.dataset.shape); });
    drawShape(box);
    return box;
  }
  function drawShape(box) {
    const D = root.MachineGeometry.D, x = shapes()[shape], k = 1.2, X = (r) => (r - 58) * k + 50, Y = (z) => 231 - z * k, path = (p, close) => 'M' + p.map(([r, z]) => X(r).toFixed(1) + ' ' + Y(z).toFixed(1)).join('L') + (close ? 'Z' : '');
    const other = shapes()[otherShape(shape)];
    let h = '<path class="skin" d="' + path(D.vv.outer, 1) + path([...D.vv.inner].reverse(), 1) + '"/><path class="tile" d="' + path(D.wall, 1) + '"/><path class="other" d="' + path(other.edge, 1) + '"/><path class="edge" d="' + path(x.edge, 1) + '"/>' + x.legs.map((l) => '<path class="leg" d="' + path(l) + '"/>').join('');
    for (const [name, q] of Object.entries(D.fcoils)) {
      const i = x.coils[name], c = q.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]), left = c[0] < 105, up = c[1] > 0, mid = !left && c[0] < 200, txt = (i >= 0 ? '+' : '−') + Math.abs(i).toFixed(0);
      const lx = left ? X(c[0]) - (+name[1] === 5 ? 13 : 7) : mid ? X(c[0]) : X(c[0]) + (+name[1] === 7 ? 20 : 15), ly = mid ? Y(c[1]) + (up ? -13 : 22) : Y(c[1]) + 4;
      h += '<g class="coil ' + coilSide(name, shape) + '"><path d="' + path(q, 1) + '"/><text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (left ? 'end' : mid ? 'middle' : 'start') + '">' + name.slice(1) + ' ' + txt + '</text><title>' + name + ': ' + txt + ' kA-turns</title></g>';
    }
    const svg = box.querySelector('svg');
    svg.innerHTML = h;
    svg.setAttribute('aria-label', x.name + '. Coil currents in kA-turns, plus with the plasma current: ' + Object.entries(x.coils).map(([n, i]) => n + ' ' + i.toFixed(0)).join(', ') + '.');
    for (const b of box.querySelectorAll('[data-shape]')) b.setAttribute('aria-pressed', String(b.dataset.shape === shape));
    box.querySelector('.shape-text').replaceChildren(make('b', '', 'Shot ' + x.shot + ', ' + x.date + '. '), x.text + ' ', ...x.tags.map(tagChip));
  }

  // The panel has no hook of its own: watch it, and put the figure where it belongs each time the frame redraws it.
  function placeFigure() {
    const panel = document.getElementById('inspBody'), record = panel.querySelector('#record');
    const link = panel.querySelector('a.viewport-link'), example = '#cut=1&shape=' + app.docs.EXAMPLE.shape + '&coils=1';
    if (link && link.getAttribute('href') !== example) link.setAttribute('href', example);
    if (panel.querySelector('.shape-figure')) return;
    if (record) {
      if (!['plasma', 'fcoils'].includes(app.iso.part || app.state.select)) return;
      const made = record.querySelector(':scope > .made'), before = made ? made.previousElementSibling : record.querySelector(':scope > section');
      if (before) record.insertBefore(shapeFigure(), before);
    } else if (panel.firstElementChild?.textContent === 'Run guide') {
      panel.querySelector(':scope > p').after(make('h3', '', 'Shape the plasma'), shapeFigure(), make('h3', '', 'One pulse'));
    }
  }

  function setup(a) {
    app = a;
    const button = (id, label, title, aria, onclick) => {
      const b = app.addTool({ id, label, title, onclick });
      b.className = ''; b.textContent = label; b.setAttribute('aria-label', aria);
      return b;
    };
    group = make('span'); group.id = 'shapeSwitch'; group.setAttribute('role', 'group'); group.setAttribute('aria-label', 'Plasma shape');
    for (const [id, label, aria, way] of [['pt', 'δ+', 'Positive triangularity', 'outward'], ['nt', 'δ−', 'Negative triangularity', 'inward']]) {
      const b = button('bShape-' + id, label, aria + ': the D points ' + way + ' (D switches)', aria, press(() => { app.setPlasma(true); setShape(id); }));
      b.dataset.shape = id; group.append(b);
    }
    coilButton = button('coilSwitch', 'Currents', 'Colour the shaping coils by the direction of their current (M)', 'Show coil currents', press(() => setCurrents(!currents)));
    coilButton.className = 'coil-switch'; coilButton.removeAttribute('aria-pressed'); coilButton.setAttribute('role', 'switch'); coilButton.append(make('i'));
    const plasmaSwitch = document.getElementById('plasmaSwitch');
    plasmaSwitch.after(group, coilButton);
    group.hidden = coilButton.hidden = plasmaSwitch.hidden;

    sync(); // a first visit has no link that would set the switches

    status = make('span', 'sr-only'); status.setAttribute('aria-live', 'polite'); document.body.append(status);
    new MutationObserver(placeFigure).observe(document.getElementById('inspBody'), { childList: true, subtree: true });
    placeFigure();

    // D and M, under the same conditions as the frame's own letter keys, and off with them in the settings.
    let letters = true, example = false;
    document.addEventListener('change', (e) => {
      const label = e.target.closest?.('#dialog label');
      if (label && label.textContent.trim() === 'Single-letter shortcuts') letters = e.target.checked;
    }, true);
    addEventListener('keydown', (e) => {
      if (!letters || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('#dialog[open], .app.is-install') || e.target.closest?.('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable=true]')) return;
      const k = e.key.toLowerCase(), part = app.iso.part;
      if (k === 'd' && (part === 'plasma' || !part && !group.hidden)) press(() => setShape(otherShape(shape)))();
      else if (k === 'm' && (part === 'fcoils' || !part && !coilButton.hidden)) press(() => setCurrents(!currents))();
    });
    // A shape's sheet button shows that shape first. The worked example is the other shape, which the frame cannot describe:
    // its own handler runs, then this one puts the view it should give.
    document.addEventListener('click', (e) => {
      const made = e.target.closest?.('#record .made');
      if (made) {
        const [id] = Object.entries(shapes()).find(([, x]) => x.name === made.firstElementChild.textContent) || [];
        if (id) setShape(id);
      }
      const hit = e.target.closest?.('#inspBody a.viewport-link, #record button.primary');
      example = !!hit && hit.textContent === app.docs.EXAMPLE.button;
    }, true);
    document.addEventListener('click', () => { if (example) { example = false; turn(app.docs.EXAMPLE.shape); app.relink(); } });
  }

  root.MACHINE = {
    scale: { unit: 'cm', cmPerUnit: 1, line: 1.15, floorZ: -330, floorR: 560, dist: 4000, zMax: 450 },
    home: { az: -112, el: 24, cutWithout: ['nbi'] }, // the beam boxes stand beside the machine: the cutaway may crop them
    tones: {
      gold: GOLD, graphite: '#4c5561', wrap: '#b9744a', laser: '#5fc98a', ...CURRENT,
      ...Object.fromEntries(NAMES.map((n) => ['coil' + n, GOLD])), // one tone for each shaping coil winding
    },
    matte: ['wrap', 'blue', 'graphite', 'gold', 'pull', 'push', 'idle', ...NAMES.map((n) => 'coil' + n)],
    fine: ['coated', 'graphite'],
    legend: [['steel', 'Steel and Inconel'], ['wrap', 'Toroidal field coils'], ['copper', 'Ohmic heating coil'], ['gold', 'Shaping coils'], ['pull', 'Coil current with the plasma current'], ['push', 'Coil current against the plasma current'], ['graphite', 'Graphite tiles'], ['coated', 'Tungsten-coated tiles'], ['plasma', 'Plasma']],
    draft: 'DIII-D · 2022',
    say: 'Inspect shaping coils',
    drawing, plasma, setup, frame,
    visible: (mesh) => {
      if (mesh.userData.coil) windings.add(mesh);
      if (!mesh.userData.shape) return true;
      plasmas.add(mesh);
      return mesh.userData.shape === shape;
    },
    run: (step) => turn(step.shape),
    toLink: () => [...(shape !== 'pt' ? [['shape', shape]] : []), ...(currents ? [['coils', '1']] : [])],
    fromLink: (q) => { setShape(Object.hasOwn(shapes(), q.get('shape') || '') ? q.get('shape') : 'pt'); setCurrents(q.get('coils') === '1'); },
  };
})(globalThis);
