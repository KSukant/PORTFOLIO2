class DCLogic{constructor(p){this.props=p}setState(s){Object.assign(this.state,s);document.querySelectorAll('[data-tog]').forEach(b=>b.textContent=this.renderVals().pauseLabel)}}
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    this.paused = this.still.matches;
    this.state = { paused: this.paused };
    this.rootRef = (el) => { this.root = el; };
    this.toggle = () => { this.setPaused(!this.paused); };
  }
  setPaused(v) { this.paused = v; this.setState({ paused: v }); this.last = 0; this.wake(); }
  renderVals() { return { rootRef: this.rootRef, toggle: this.toggle, paused: this.state.paused, pauseLabel: this.state.paused ? 'Play motion' : 'Pause motion' }; }

  componentDidMount() {
    this.alive = true; this.off = []; this.t = 0; this.pos = 0; this.gap = 0.016; this.q = 1.5; this.born = performance.now(); this.hb = -0.8; this.px = { on: 0, x: 0.5, y: 0.5, sx: 0, sy: 0, sec: 0 }; this.cu = { x: 0.5, y: 0.5, vx: 0, vy: 0, k: 0 }; this.he = { a: 4.62, hv: 0, yw: 0, pt: 0, rx: 0, rz: 0, tr: new Float32Array(96) }; this.nw = Array.from({ length: 28 }, () => [0, 0]); this.want = Array.from({ length: 28 }, () => [0, 0]); this.cl = { i: 0, x: -0.95, t: 0, w: [0, 0, 0] }; this.turn = 0; this.alt = { a: 0, b: 0, p: 1, t: 0 };
    const on = (t, e, f, o) => { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)); };
    this.cv = this.root.querySelector('[data-gl]'); this.secs = [...this.root.querySelectorAll('section')].map((el) => ({ el, pin: el.querySelector('.pin'), spot: el.querySelector('[data-spot]'), cv: el.querySelector('.cv'), nds: [...el.querySelectorAll('[data-nd]')], t: 0, vis: 1, alts: el.dataset.alts ? el.dataset.alts.split(' ').map(Number) : null }));
    this.rows = [...this.root.querySelectorAll('[data-row]')]; this.cols = [...this.root.querySelectorAll('[data-col]')]; this.subs = [...this.root.querySelectorAll('[data-sub]')]; this.steps = [...this.root.querySelectorAll('[data-step]')]; this.notes = [...this.root.querySelectorAll('[data-note]')]; this.dots = [...this.root.querySelectorAll('.rail a')];
    this.finger = typeof matchMedia === 'function' && matchMedia('(hover: none) and (pointer: coarse)').matches; this.look = this.scenes(); this.tags();
    if (typeof IntersectionObserver === 'function') { const io = new IntersectionObserver((es) => es.forEach((e) => { const s = this.secs.find((q) => q.el === e.target); if (s) s.vis = e.isIntersecting ? 1 : 0; }), { rootMargin: '10%' }); this.secs.forEach((s) => io.observe(s.el)); this.off.push(() => io.disconnect()); }
    this.root.classList.toggle('mv', !this.paused); this.at3 = this.secs.findIndex((s) => s.alts);
    this.im = this.root.querySelector('[data-shot]'); if (this.im && this.face) { const im = this.im, go = () => im.classList.add('in'); im.src = this.face.photo; (im.decode ? im.decode() : Promise.resolve()).then(go, go); }
    this.cv.addEventListener('webglcontextlost', () => this.flatten());
    this.fit();
    on(window, 'resize', () => { clearTimeout(this.rz); this.rz = setTimeout(() => this.size(), 120); });
    if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(() => this.size()); this.root.querySelectorAll('.st,.sl,.pl,.co').forEach((el) => ro.observe(el)); this.off.push(() => ro.disconnect()); } /* the font can arrive late and move the words */
    on(window, 'scroll', () => this.wake(), { passive: true }); for (const k of ['pointerdown', 'keydown']) on(window, k, () => { this.land = null; });
    on(window, 'wheel', (e) => this.wheel(e), { passive: false });
    on(window, 'click', (e) => this.jump(e), true);
    on(window, 'click', (e) => { const a = e.target.closest && e.target.closest('a[href*=".html#"]'); if (a) try { sessionStorage.setItem('place', a.getAttribute('href').split('#')[1]); } catch (x) { /* then the page opens at its start */ } }, true);
    on(window, 'load', () => this.size()); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.alive && this.size());
    const at = (e) => { const p = this.px; let b = { left: 0, top: 0, width: this.W, height: this.H }; if (this.tall) { const i = this.secs.findIndex((s) => s.el.contains(e.target)); if (i < 0) return 0; p.sec = i; b = this.secs[i].el.getBoundingClientRect(); } p.x = (e.clientX - b.left) / b.width; p.y = (e.clientY - b.top) / b.height; p.on = 1; p.end = e.pointerType === 'touch' ? performance.now() + 2600 : 0; return 1; };
    on(this.root, 'pointermove', at); on(this.root, 'pointerleave', (e) => { if (e.pointerType !== 'touch') this.px.on = 0; });
    on(this.root, 'pointerdown', (e) => { if (!e.target.closest('a,button') && at(e)) this.hit = { x: this.px.x, y: this.px.y, t: 0, sec: this.px.sec, fresh: 1 }; });
    const soon = (f, ms) => { clearTimeout(this.ht); this.ht = setTimeout(() => { if (this.alive) f(); }, ms); }, now = (f) => () => { clearTimeout(this.ht); f(); }, rest = (el, f, g) => { on(el, 'pointerenter', (e) => (e.pointerType === 'touch' ? now(f)() : soon(f, 110))); on(el, 'pointerleave', () => soon(g, 170)); };
    this.rows.forEach((el) => rest(el, () => { this.held = 1; this.mark(-1, el); }, () => { this.held = 0; this.turn = 0; this.mark(this.col); }));
    this.cols.forEach((el, i) => { const f = () => { this.held = 1; this.mark(i); }, g = () => { this.held = 0; this.turn = -2; }; rest(el, f, g); on(el, 'focus', now(f)); on(el, 'click', now(f)); on(el, 'blur', now(g)); });
    this.steps.forEach((el, i) => { const f = () => { this.cl.held = 1; this.climb(i); }; rest(el, f, () => { this.cl.held = 0; this.cl.t = 0; }); on(el, 'click', now(f)); });
    this.subs.forEach((el, i) => { const f = () => { this.keep = 1; this.show3(i); }, g = () => { this.keep = 0; this.alt.t = 0; }; rest(el, f, g); on(el, 'focusin', now(f)); on(el, 'click', now(f)); on(el, 'focusout', now(g)); });
    if (this.still.addEventListener) on(this.still, 'change', () => this.setPaused(this.still.matches));
    this.mark(0); this.show3(0); this.climb(0); this.openTale(); this.arrive(); this.wake(); this.boot();
  }
  /* opened from a link to a place on this page: start there */
  arrive() { let id = ''; try { id = sessionStorage.getItem('place') || ''; sessionStorage.removeItem('place'); } catch (e) { /* no storage here */ } const i = id ? this.secs.findIndex((s) => s.el.id === id) : -1; if (i > 0) { this.land = { i, end: performance.now() + 2500 }; this.settle(); } }
  /* the window can still change its size while the page opens, so the place is kept for a moment */
  settle() { const L = this.land; if (!L || (this.tall && !this.low)) return; if (performance.now() > L.end) { this.land = null; return; } this.secs[L.i].el.scrollIntoView({ block: 'start', behavior: 'instant' }); this.pos = L.i; }
  /* the photo and the words are there from the first moment; the 3D gets ready quietly behind them and takes over without a jump */
  boot() {
    let sc = null; const least = this.im && !this.paused ? 900 : 60; const look = () => {
      if (!this.alive || this.sc || this.flat) return; if (!this.err && (!sc.ready() || performance.now() - this.born < least)) { this.bt = setTimeout(look, 24); return; }
      let ok = 0; try { ok = !this.err && (this.live = sc.state()).ok; } catch (e) { this.err = String(e); } if (!ok) return this.flatten(); this.sc = sc; this.t = 0; this.last = 0; this.size(); this.more();
    };
    const go = () => { if (!this.alive) return; try { sc = this.sculpture(this.cv, innerWidth < 820 || (this.finger && innerHeight < 500) ? 6400 : 12288); } catch (e) { this.err = String(e); } if (!sc) return this.flatten(); look(); };
    requestAnimationFrame(() => { this.bt = setTimeout(go, 0); });
  }
  /* the 3D portrait now stands exactly where the photo was */
  reveal() { if (this.im && this.im.style.visibility !== 'hidden') this.im.style.visibility = 'hidden'; }
  more() { if (!this.alive || !this.sc) return; this.busy = this.sc.more(); if (this.busy) this.bt = setTimeout(() => this.more(), 70); else this.tidy(); }
  tidy() { if (!this.alive || !this.sc || this.tall) return; const i = this.secs.findIndex((s) => s.tags.length && !s.laid); if (i < 0) return; const w = this.cv.width, h = this.cv.height; this.arrange(this.secs[i], this.frame(i, w, h, this.secs[i]), w, h); this.tt = setTimeout(() => this.tidy(), 60); }
  /* no 3D here: still pictures and plain lines instead */
  flatten() { this.sc = null; this.flat = 1; this.root.classList.add('nogl'); if (this.im) this.im.style.visibility = ''; this.size(); }
  componentWillUnmount() { this.alive = false; clearTimeout(this.rz); clearInterval(this.jt); clearTimeout(this.bt); clearTimeout(this.ht); clearTimeout(this.tt); cancelAnimationFrame(this.raf); (this.off || []).forEach((f) => f()); }
  wake() { if (this.alive && !this.raf) this.raf = requestAnimationFrame((n) => this.tick(n)); }
  camera(c, w, h) { const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch), z = [sy * cp, sp, cy * cp], x = [cy, 0, -sy], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], f = (c.D * c.fit) / c.R; return { B: new Float32Array([...x, ...y, ...z]), eye: z.map((v, i) => c.at[i] + v * c.D), pj: [(f * h) / w, f, c.ox, c.oy] }; }
  /* no 3D here: puts the still pictures in their places and lights the background behind them */
  pose() {
    const img = (box, k, src) => { const L = box.pics || (box.pics = []); if (!L[k]) { const m = (L[k] = new Image()); m.alt = ''; m.className = 'pic'; m.src = src; box.prepend(m); } return L[k]; }, put = (m, x, y, w) => { m.style.left = x + 'px'; m.style.top = y + 'px'; m.style.width = w + 'px'; };
    this.secs.forEach((s, i) => {
      const set = (s.el.dataset.pic || '').split('|').filter(Boolean).map((q) => { const [u, ...n] = q.trim().split(' '); return [u, ...n.map(Number)]; }); if (!set.length) return; const W = s.w, H = this.tall ? s.h : this.H, c = this.frame(s.alts ? s.alts[this.alt.b] : i, W, H, s), rgb = (g) => 'rgb(' + c.bg.map((v, k) => Math.round((v + (c.pool[k] - v) * g) * 255)).join(' ') + ')', q = c.spot;
      s.el.style.background = `radial-gradient(${(q[2] * W * 1.9).toFixed()}px ${(q[3] * H * 1.9).toFixed()}px at ${(q[0] * 100).toFixed(1)}% ${(100 - q[1] * 100).toFixed(1)}%,${[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => rgb(Math.exp(-3.43 * t * t) * (1 - t * 0.3)) + ' ' + t * 100 + '%').join(',')})`;
      if (c.marks) return s.nds.forEach((el, k) => { const p = set[k], z = el.offsetHeight; put(img(el, 0, p[0]), p[1] * z, p[2] * z, p[3] * z); });
      set.forEach((p, k) => { const f = this.frame(s.alts ? s.alts[k] : i, W, H, s), z = f.fit * H, m = img(s.pin, k, p[0]); put(m, ((f.ox + 1) / 2) * W + p[1] * z, ((1 - f.oy) / 2) * H + p[2] * z, p[3] * z); m.classList.toggle('off', !!s.alts && k !== this.alt.b); const V = s.vt, X = ((f.ox + 1) / 2) * W + p[1] * z, Y = ((1 - f.oy) / 2) * H + p[2] * z, px = (v) => v.toFixed(1) + 'px', lo = 'rgb(0 0 0/.18)'; m.style.maskImage = m.style.webkitMaskImage = V && !this.slim && !f.dia ? `${V[0] ? `linear-gradient(90deg,#000 ${px((V[1] - 0.055) * W - X)},${lo} ${px((V[1] + 0.02) * W - X)})` : `linear-gradient(90deg,${lo} ${px((V[1] - 0.03) * W - X)},#000 ${px((V[1] + 0.07) * W - X)})`},linear-gradient(#000 ${px((0.9 - V[3]) * H - Y)},transparent ${px((1.03 - V[3]) * H - Y)},transparent ${px((0.98 - V[2]) * H - Y)},#000 ${px((1.09 - V[2]) * H - Y)})` : 'none'; });
      this.place(s, c, W, H, c.T);
    });
  }
  /* skills: a project shows the skills behind it; a skill shows the projects that use it */
  mark(col, row) {
    if (!this.rows.length) return; const S = this.rows.length, W = this.want, uses = (el) => el.dataset.in.split(' ').map(Number), has = row ? uses(row) : null; this.col = has ? (has.includes(this.col) ? this.col : has[0]) : col;
    W.forEach((w) => { w[0] = w[1] = 0; }); this.rows.forEach((el, s) => { const on = uses(el).includes(this.col), at = row ? el === row : on; el.classList.toggle('at', at); W[s][1] = at ? 1 : row && on ? 0.22 : 0; });
    W[S + this.col][1] = 1; if (has) has.forEach((p) => { W[S + p][0] = 1; }); this.cols.forEach((el, i) => { el.classList.toggle('at', has ? has.includes(i) : i === this.col); el.setAttribute('aria-pressed', i === this.col); }); if (this.flat) this.flow(); if (this.paused) { this.dirty = 1; this.redraw = null; this.wake(); }
  }
  /* education: the bright sphere climbs to the chosen platform */
  climb(i) { if (!this.steps.length) return; const C = this.cl; C.i = i; this.steps.forEach((el, k) => el.classList.toggle('at', k === i)); if (this.paused) { C.x = i; C.w = [0, 1, 2].map((k) => (k === i ? 1 : 0)); this.dirty = 1; this.redraw = null; this.wake(); } }
  /* without 3D, the cables are drawn as plain lines */
  flow() {
    const s = this.secs.find((q) => q.el.id === 'skills'); if (!s || !s.nd) return; let v = s.pin.querySelector('svg.nf'); if (!v) { v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('class', 'nf'); v.setAttribute('aria-hidden', 'true'); s.pin.prepend(v); }
    const w = s.w, h = s.h, at = (k) => [s.nd[k][0] * w, s.nd[k][1] * h], C = at(24), R = s.nd[24][2] * h * 0.68, T = at(0)[1], mid = (T + at(9)[1]) / 2, hf = mid - T, d = ['', '']; v.setAttribute('viewBox', `0 0 ${w} ${h}`);
    this.rows.forEach((el, k) => { const [x, y] = at(k), e = x < C[0] ? 1 : -1, a = ((mid - y) / hf) * 1.02, n = [-e * Math.cos(a), -Math.sin(a)], X = C[0] + n[0] * R, Y = C[1] + n[1] * R, q = Math.abs(X - x); d[this.want[k][1] > 0.5 ? 1 : 0] += `M${x + e * 9} ${y}C${x + e * q * 0.56} ${y} ${X + n[0] * q * 0.2} ${Y + n[1] * q * 0.2} ${X} ${Y}`; });
    v.innerHTML = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}"/><path d="${d[0]}"/><path class="hot" d="${d[1]}"/>`;
  }
  /* internship: the same spheres turn into the shape of the chosen work */
  show3(i) {
    const A = this.alt, on = () => { this.subs.forEach((el, k) => { el.classList.toggle('at', k === A.b); el.querySelector('button').setAttribute('aria-pressed', k === A.b); }); this.notes.forEach((el, k) => el.classList.toggle('at', k === A.b)); };
    if (this.flat && this.subs.length && i !== A.b) { A.a = A.b = i; A.p = 1; on(); return this.pose(); }
    if (!this.subs.length || i === A.b) return on(); A.a = A.p > 0.5 ? A.b : A.a; A.b = i; A.p = 0; A.t = 0; on(); this.dirty = 1; this.wake();
  }

  /* a menu link goes straight to its section, however far away it is */
  jump(e) {
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || (this.tall && !this.low) || !this.root.contains(a) || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const i = this.secs.findIndex((s) => '#' + s.el.id === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); e.stopImmediatePropagation(); const sec = this.secs[i].el; sec.tabIndex = -1; sec.focus({ preventScroll: true });
    if (this.low) return sec.scrollIntoView({ behavior: this.paused ? 'instant' : 'smooth' });
    const h = document.documentElement, top = i * this.H, end = performance.now() + 2600; h.style.scrollSnapType = 'none'; clearInterval(this.jt);
    scrollTo({ top, behavior: this.paused ? 'instant' : 'smooth' });
    this.jt = setInterval(() => { const there = Math.abs(scrollY - top) < 2, late = performance.now() > end; if (!there && !late) return; if (!there) scrollTo({ top, behavior: 'instant' }); clearInterval(this.jt); h.style.scrollSnapType = ''; }, 80);
  }

  /* one turn of the wheel, or one swipe on a touchpad, moves one whole section */
  wheel(e) {
    this.land = null;
    if (this.tall || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault();
    const w = this.wh || (this.wh = { t: -1e4, a: 0, go: 0, sum: 0, to: 0 }), now = performance.now(), d = e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? this.H : 1), a = Math.abs(d), rest = now - w.t > 150, notch = a >= 50 && Math.abs(a - w.a) < 0.01, more = a > w.a * 1.3 + 6;
    w.t = now; w.a = a; if (rest) w.sum = 0; if (now < w.go || !(rest || notch || more || !w.used)) return; w.used = 0; w.sum += d; if (Math.abs(w.sum) < 20) return; clearInterval(this.jt); document.documentElement.style.scrollSnapType = '';
    const from = now < w.go + 260 ? w.to : Math.round(scrollY / this.H); w.to = Math.max(0, Math.min(this.secs.length - 1, from + Math.sign(w.sum))); w.used = 1; w.sum = 0; w.go = now + 560;
    scrollTo({ top: w.to * this.H, behavior: this.paused ? 'instant' : 'smooth' });
  }

  /* a resized canvas is empty until it is drawn again, so resize and draw always happen in the same step */
  size() { this.need = 1; this.wake(); }
  /* slim is the layout of an upright phone. low is a screen too short for a whole section, such as a phone held sideways: there every section is a little taller and the page scrolls like any other page */
  fit() {
    if (!this.alive) return;
    const iw = innerWidth, ih = innerHeight, el = document.documentElement, slim = (iw < 820 && (ih >= iw || ih >= 600)) || (iw <= 1200 && iw <= ih && ih <= 2600), big = ih > 2600; let back = null;
    if (this.iw !== iw || !this.finger) { const low = ih < (slim ? 590 : iw < 820 ? 620 : 500); if (this.iw && low !== this.low) back = this.secs.find((s) => { const r = s.el.getBoundingClientRect(); return r.top <= ih / 2 && r.bottom > ih / 2; }); this.iw = iw; this.low = low; } // the address bar of a phone comes and goes; only turning the phone changes the layout
    this.slim = slim; this.tall = big || this.low; this.root.classList.toggle('tall', big); this.root.classList.toggle('low', this.low); if (this.low) el.style.scrollSnapType = 'none'; else if (back) el.style.scrollSnapType = '';
    this.W = this.root.clientWidth; this.u = this.W >= 2200 ? this.W / 1920 : 1; this.H = this.low ? Math.max(ih, slim ? (iw < 350 ? 720 : 640) : iw < 640 ? 800 : iw < 820 ? 680 : 540) : ih; const dpr = window.devicePixelRatio || 1;
    this.root.style.setProperty('--vh', this.H + 'px'); if (back) back.el.scrollIntoView({ block: 'start', behavior: 'instant' });
    let mh = 0; for (const s of this.secs) { const r = s.pin.getBoundingClientRect(), p = s.spot.getBoundingClientRect(); s.w = r.width; s.h = r.height; s.laid = 0; const vh = this.tall ? r.height : this.H; if (s.el.id === 'top') s.tx = this.words(s, r); const wd = s.el.querySelector('.tx'); s.vt = null; if (wd && !s.el.querySelector('.fc') && s.el.id !== 'top') { const q = wd.getBoundingClientRect(), rt = s.el.classList.contains('rs'); s.tb = this.look[this.secs.indexOf(s)].dia ? [...wd.children].flatMap((e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].map((k) => [k.left - r.left, k.top - r.top, k.right - r.left, k.bottom - r.top]); }) : null; s.vt = [rt, ((rt ? q.left : q.right) - r.left) / r.width, 1 - (q.bottom - r.top) / r.height, 1 - (q.top - r.top) / r.height]; const cp = s.el.querySelector('.cp'); if (cp) cp.style.left = q.left - r.left + 'px'; } s.sp = [(p.left - r.left + p.width / 2) / r.width, (p.top - r.top + Math.min(p.height, vh * 2) / 2) / vh, Math.min(p.width, p.height) / vh, p.width / r.width]; s.nd = s.nds.map((el) => { const q = el.getBoundingClientRect(); return [(q.left - r.left + q.width / 2) / r.width, (q.top - r.top + q.height / 2) / vh, q.height / vh]; }); mh = Math.max(mh, s.el.offsetHeight); } if (this.flat) this.flow();
    if (this.sc) {
      if (this.tall) { const k = (this.k = this.low ? Math.min(Math.max(1, dpr), 1.6) : 1), w = Math.round(this.W * k), h = Math.round(mh * k); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } for (const s of this.secs) { s.pw = Math.round(this.W * k); s.ph = Math.round(s.el.offsetHeight * k); if (s.cv.width !== s.pw || s.cv.height !== s.ph) { s.cv.width = s.pw; s.cv.height = s.ph; } if (!s.st) s.st = this.sc.state(); } }
      else { this.k = Math.min(Math.max(1, Math.min(dpr, 2)), this.q || 1.5, Math.sqrt(3.4e6 / (this.W * this.H))); const w = Math.round(this.W * this.k), h = Math.round(this.H * this.k); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } }
    }
    if (this.ta) { const s = this.ta.s, v = s.vt; if (v) { s.el.style.setProperty('--m0', ((v[1] - 0.01) * 100).toFixed(1) + '%'); s.el.style.setProperty('--m1', ((v[1] + 0.07) * 100).toFixed(1) + '%'); s.el.style.setProperty('--m2', ((1 - v[3]) * 100).toFixed(1) + '%'); } this.redo = 1; } if (this.flat) this.pose(); this.dirty = 1; this.settle(); clearTimeout(this.tt); this.tt = setTimeout(() => this.tidy(), 400); this.wake();
  }

  /* how far to the right the words of the opening go, so the ring and the lamp stay clear of them */
  words(s, r) { let x = 0; const g = document.createRange(), b = s.el.querySelector('.hero'); s.el.querySelectorAll('.hero p,.hero h1 span span').forEach((e) => { g.selectNodeContents(e); x = Math.max(x, g.getBoundingClientRect().right); }); if (b) { const q = b.getBoundingClientRect(); s.ty = [(q.top - r.top) / r.height, (q.bottom - r.top) / r.height]; } return x ? (x - r.left) / r.width : 0; }

  /* names of the parts in a diagram; they follow their part on screen and light up with it */
  tags() { this.secs.forEach((s, i) => { const d = this.look[i] && this.look[i].dia; s.dia = d; s.tags = d ? [...s.el.querySelectorAll('[data-n]')].map((el) => { const n = d.nodes[+el.dataset.n], [x, y, z] = n.at; return { el, n, at: [x, y + this.tall1(n) / 2, z], o: [0, 0] }; }) : []; if (d) s.ways = [this.route(d, d.path), this.route(d, d.path2)].filter(Boolean); }); }
  /* from a point in the scene to a point on the page, and how many pixels one step is there */
  eyes(m, W, H) { const B = m.B, E = m.eye, P = m.pj; return (p) => { const a = p[0] - E[0], b = p[1] - E[1], c = p[2] - E[2], q = -(B[6] * a + B[7] * b + B[8] * c); return [((((B[0] * a + B[1] * b + B[2] * c) / q) * P[0] + P[2]) * 0.5 + 0.5) * W, (0.5 - (((B[3] * a + B[4] * b + B[5] * c) / q) * P[1] + P[3]) * 0.5) * H, (P[1] * H * 0.5) / q]; }; }
  /* finds the best place for every name: next to its own part, clear of the cables, the other parts, the words and the other names */
  arrange(s, c, w, h) {
    const W = s.w, H = this.tall ? s.h : this.H, base = this.look[this.secs.indexOf(s)], see = this.eyes(this.camera(Object.assign({}, c, { yaw: base.yaw, pitch: base.pitch }), w, h), W, H), D = 3, X = Math.ceil(W / D), Y = Math.ceil(H / D), G = new Float32Array((X + 1) * (Y + 1)), d = s.dia;
    const dot = (p, r, v) => { const [x, y, k] = see(p), R = Math.max(0, Math.round((r * k) / D)), i = Math.round(x / D), j = Math.round(y / D); for (let b = Math.max(1, j - R); b <= Math.min(Y, j + R); b++) for (let a = Math.max(1, i - R); a <= Math.min(X, i + R); a++) if ((a - i) ** 2 + (b - j) ** 2 <= R * R + 0.5) G[b * (X + 1) + a] = Math.max(G[b * (X + 1) + a], v); return [x, y, r * k]; };
    const own = d.nodes.map((n) => this.solid(n, 0.16).map((p) => dot([n.at[0] + p[0], n.at[1] + p[1], n.at[2] + p[2]], p[3] || 0.1, 1)));
    d.links.forEach(([a, b, o = {}]) => { const A = a.length ? a : d.nodes[a].at, Z = b.length ? b : d.nodes[b].at, st = o.n || 3, n = Math.ceil(Math.hypot(Z[0] - A[0], Z[1] - A[1], Z[2] - A[2]) / 0.05); for (let i = 0; i <= n; i++) dot([0, 1, 2].map((k) => A[k] + ((Z[k] - A[k]) * i) / n + (k === 1 ? 0.07 : 0)), 0.03 + (st - 1) * 0.031, st > 1 ? 1 : 0.7); });
    s.ways.forEach((r) => r.forEach((p) => dot(p, 0.24, 0.35)));
    (s.tb || []).forEach(([l, t, r, b]) => { for (let j = Math.max(1, Math.floor((t - 2) / D)); j <= Math.min(Y, Math.ceil((b + 2) / D)); j++) for (let i = Math.max(1, Math.floor((l - 8) / D)); i <= Math.min(X, Math.ceil((r + 10) / D)); i++) G[j * (X + 1) + i] = 3; });
    for (let j = 1; j <= Y; j++) { let run = 0; for (let i = 1; i <= X; i++) { const k = j * (X + 1) + i; run += G[k]; G[k] = run + G[k - X - 1]; } }
    const at = (x, y) => G[Math.max(0, Math.min(Y, Math.round(y / D))) * (X + 1) + Math.max(0, Math.min(X, Math.round(x / D)))], cover = (x, y, a, b) => (at(x + a, y + b) - at(x, y + b) - at(x + a, y) + at(x, y)) / ((a * b) / (D * D)), hit = (p, q, m) => Math.max(0, Math.min(p[0] + p[2], q[0] + q[2]) - Math.max(p[0], q[0]) + m) * Math.max(0, Math.min(p[1] + p[3], q[1] + q[3]) - Math.max(p[1], q[1]) + m);
    const lim = 8, top = 62 * this.u, right = W - (this.tall || this.slim ? lim : 54 * this.u), T = this.slim && s.tb ? Math.min(...s.tb.map((q) => q[1])) - 6 : H, L = s.tags.map((g) => ({ g, bw: g.el.offsetWidth, bh: g.el.offsetHeight, pts: own[+g.el.dataset.n], box: null }));
    const find = (l) => {
      const { bw, bh, pts } = l, x0 = Math.min(...pts.map((p) => p[0] - p[2])), x1 = Math.max(...pts.map((p) => p[0] + p[2])), y0 = Math.min(...pts.map((p) => p[1] - p[2])), y1 = Math.max(...pts.map((p) => p[1] + p[2])), mid = (x0 + x1) / 2; let best = 1e9, box = [mid - bw / 2, y1 + 4, bw, bh];
      const edge = (x, dir) => { let v = dir > 0 ? -1e9 : 1e9; for (const p of pts) if (p[0] + p[2] > x - 1 && p[0] - p[2] < x + bw + 1) v = dir > 0 ? Math.max(v, p[1] + p[2]) : Math.min(v, p[1] - p[2]); return Math.abs(v) > 1e8 ? (dir > 0 ? y1 : y0) : v; };
      const test = (x, y, cost) => { if (cost >= best) return; if (x < lim || x + bw > right || y < top || y + bh > Math.min(T, H - lim)) cost += 60; const B = [x, y, bw, bh]; cost += 16 * cover(x - 2, y - 1, bw + 4, bh + 2); for (const o of L) if (o !== l && o.box) { const q = hit(B, o.box, 5); if (q > 0) cost += 8 + (40 * q) / (bw * bh); } if (cost < best) { best = cost; box = B; } };
      for (let k = -8; k <= 8; k++) { const dx = (k / 8) * (bw + x1 - x0) * 0.5, x = mid + dx - bw / 2, far = (Math.abs(dx) / (bw * 0.5 + 20)) * 0.9, lo = edge(x, 1), up = edge(x, -1); for (let e = 0; e < 7; e++) { test(x, lo + 3 + e * 4, far + e * 0.22); test(x, up - bh - 4 - e * 5, far + 1.15 + e * 0.22); } }
      for (let k = -4; k <= 4; k++) { const y = (y0 + y1 - bh) / 2 + (k / 4) * (y1 - y0 + bh) * 0.4, far = 1.45 + Math.abs(k) * 0.12; for (let e = 0; e < 4; e++) { test(x0 - bw - 6 - e * 5, y, far + e * 0.2); test(x1 + 6 + e * 5, y, far + e * 0.2); } }
      l.box = box; l.cost = best;
    };
    L.slice().sort((p, q) => q.bw * q.bh - p.bw * p.bh).forEach(find); L.forEach(find); L.forEach(find); L.forEach((l) => { const p = see(l.g.at); l.g.o = [l.box[0] - p[0], l.box[1] - p[1]]; l.g.bw = l.bw; }); s.cost = L.map((l) => [l.g.el.textContent.slice(0, 16), +l.cost.toFixed(1)]); s.laid = 1;
  }
  place(s, c, w, h, t) {
    if (!s.tags.length) return; if (!s.laid) this.arrange(s, c, w, h); const W = s.w, H = this.tall ? s.h : this.H, see = this.eyes(this.camera(c, w, h), W, H), P = s.ways.map((r) => this.spot3(r, t));
    for (const g of s.tags) { const p = see(g.at), x = Math.max(8, Math.min(W - g.bw - 8, p[0] + g.o[0])); g.el.style.transform = `translate(${x.toFixed(1)}px,${(p[1] + g.o[1]).toFixed(1)}px)`; const hot = P.some((q) => Math.hypot(q[0] - g.n.at[0], q[2] - g.n.at[2]) < (g.n.reach || 1.1) * 0.75); if (hot !== g.hot) { g.hot = hot; g.el.classList.toggle('hot', hot); } }
  }

  /* where the page is: 2.4 means the shape is on its way from section 2 to section 3 */
  where() {
    const vh = this.H, S = this.secs; for (let i = S.length - 1; i >= 0; i--) { const r = S[i].el.getBoundingClientRect(); if (r.top <= 0.5 || i === 0) { const hold = r.height - vh, y = -r.top; this.turnBy = hold > 4 ? Math.min(1, Math.max(0, y / hold)) - 0.5 : 0; const f = (y - hold) / vh; return i + (i < S.length - 1 ? Math.min(1, Math.max(0, (f - 0.08) / 0.8)) : 0); } } return 0;
  }
  /* which shapes a section shows now: most have one, the internship has three */
  pick(i) { const s = this.secs[i], A = this.alt; return s.alts ? { a: s.alts[A.a], b: s.alts[A.b], m: this.paused ? 1 : A.p } : { a: i, b: i, m: 0 }; }
  shot(i, w, h, s) { const P = this.pick(i); if (P.a === P.b || P.m >= 1) { const c = this.frame(P.b, w, h, s); return { a: P.b, b: P.b, m: 0, c }; } const e = P.m * P.m * (3 - 2 * P.m); return Object.assign(P, { c: this.blend(this.frame(P.a, w, h, s), this.frame(P.b, w, h, s), e) }); }
  /* puts his portrait exactly over the photo on the page, on a plane that faces the camera */
  seat(c, w, h, s) {
    const [cx, cy, z] = s.sp, m = this.camera(c, w, h), r = this.ray(c, w, h, cx, cy), k = -r.ro[2] / r.rd[2], P = r.ro.map((v, j) => v + r.rd[j] * k), d = -[0, 1, 2].reduce((q, j) => q + m.B[6 + j] * (P[j] - m.eye[j]), 0), small = this.slim;
    c.bc = [P[0], P[1], P[2], (z * 2 * d) / m.pj[1]]; c.be = m.eye; c.bb = m.B; c.wy = P[1] - c.bc[3] * (small ? 0.50 : 0.425); const side = w / (z * h); c.ulo = small ? 0.02 : 0.5 + (s.tx + 26 / this.W - cx) * side; c.ring = Math.max(0.33, Math.min(small ? 0.46 : 0.50, (cx - s.tx - 62 / this.W) * side * 0.87));
  }
  /* the marked places of a section, as points in its 3D scene */
  spots(c, w, h, s, i) {
    const m = this.camera(c, w, h), out = new Float32Array(112), vh = (2 * c.D) / m.pj[1], big = i === 5 || c.k === 5; let us = 1;
    s.nd.forEach(([x, y, z], k) => { const r = this.ray(c, w, h, x, y), q = -r.ro[2] / r.rd[2]; out[k * 4] = r.ro[0] + r.rd[0] * q; out[k * 4 + 1] = r.ro[1] + r.rd[1] * q; const g = big ? [0, this.cl.w[k]] : this.nw[k]; out[k * 4 + 2] = g[0]; out[k * 4 + 3] = g[1]; us = (z * vh) / 2; }); return { nd: out, us, cp: big ? this.cl.x : (s.nd[19][2] * vh) / 2 };
  }
  /* his portrait: the pointer carries the lamp, his head turns towards it, the ring tilts with it. Left alone, the lamp goes round him */
  stage(c, w, h, s, dt, sec, away) {
    const H = this.he, C = this.cu, still = this.paused, here = !this.tall || this.px.sec === sec, bw = c.bc[3], M = c.bb, ax = (k) => [M[k * 3], M[k * 3 + 1], M[k * 3 + 2]], X = ax(0), Y = ax(1), Z = ax(2), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, hb = Math.max(0, this.hb), rate = (r) => (still ? 1 : 1 - Math.exp(-dt * r)), lim = (v) => Math.max(-1, Math.min(1, v));
    const on = still || !here ? 0 : this.px.on ? 1 : 0; H.hv += ((on && hb > 1 ? 1 : 0) - H.hv) * rate(on ? 3.4 : 1.7); const hv = ss(0, 1, H.hv);
    const turn = still ? 0 : (0.62 + 4.1 * ss(0.15, 0.5, hb) * (1 - ss(1.3, 2.3, hb))) * (hb > 0 ? 1 : 0); H.a += turn * dt; if (still) H.a = 4.62 + 7.6; const drawn = H.a - 4.62, small = this.slim, up = small ? 0.02 : 0.10 - 0.33 * (c.ring - 0.33);
    // where the pointer is in front of him, in photo widths
    let u = 0.5, v = 0.3, zf = 0.32; if (here) { const r = this.ray(c, w, h, C.x, C.y), k = (dot(c.bc.slice(0, 3).map((q, j) => q - r.ro[j]), Z) + zf * bw) / dot(r.rd, Z), p = r.ro.map((q, j) => q + r.rd[j] * k - c.bc[j]); u = Math.max(c.ulo, Math.min(1.34, dot(p, X) / bw + 0.5)); v = Math.max(-0.32, Math.min(1.02, 0.5 - dot(p, Y) / bw)); } zf *= 1 - 0.45 * ss(0.32, 0.8, Math.abs(u - 0.5));
    const dx = lim((u - 0.5) / 0.62), dy = lim((0.36 - v) / 0.55), f = rate(4.2); H.yw += (0.21 * dx * hv - H.yw) * f; H.pt += (0.10 * dy * hv - H.pt) * f; H.rx += (-0.17 * dy * hv - H.rx) * f; H.rz += (-0.20 * dx * hv - H.rz) * f;
    const t1 = 0.34 + H.rx, t2 = -0.20 + H.rz, orb = (a) => { const x = Math.cos(a) * c.ring, z0 = Math.sin(a) * c.ring, y = -Math.sin(t1) * z0, z = Math.cos(t1) * z0; return [c.bc[0] + (Math.cos(t2) * x - Math.sin(t2) * y) * bw, c.bc[1] + (Math.sin(t2) * x + Math.cos(t2) * y + up) * bw, c.bc[2] + (z - 0.10) * bw]; };
    const A = orb(H.a), B = [0, 1, 2].map((j) => c.bc[j] + (X[j] * (u - 0.5) + Y[j] * (0.5 - v) + Z[j] * zf) * bw), go = A.map((q, j) => q + (B[j] - q) * hv); if (!H.lp || still) { H.lp = go; for (let k = 0; k < 24; k++) H.tr.set(go, k * 4); } const lp = (H.lp = H.lp.map((q, j) => q + (go[j] - q) * rate(hb < 2.4 ? 40 : 12)));
    H.tr.set(lp, 0); const e = rate(30); for (let k = 1; k < 24; k++) for (let j = 0; j < 3; j++) H.tr[k * 4 + j] += (H.tr[k * 4 - 4 + j] - H.tr[k * 4 + j]) * e;
    const d = lp.map((q, j) => q - c.bc[j]), lu = dot(d, X) / bw + 0.5, lv0 = 0.5 - dot(d, Y) / bw, lz = dot(d, Z) / bw, lit = ss(0.1, 0.9, hb) * (1 - away);
    const over = lz > 0 ? Math.exp(-(((lu - 0.515) / 0.20) ** 4) - (((lv0 - 0.31) / 0.28) ** 4)) : 0; H.sz = (H.sz === undefined ? 1 : H.sz) + (1 - 1.05 * over - (H.sz === undefined ? 1 : H.sz)) * rate(9); // the light never comes from below his chin
    c.lq = [lu, Math.min(lv0, 0.42 + 0.05 * hv), lz > 0 ? Math.max(lz, 0.20) : lz]; c.rl = [1 - 0.52 * hv * (1 - away), lit * (0.26 + 1.24 * hv) * (1 - 0.24 * over * hv), this.lite ? 0 : 1, hv]; c.lp = lp; c.li = [lit * (1.0 + 1.15 * hv), 0.44 * bw, 0.74, 0.90 * lit]; c.near = 1; c.rail_ = this.slim || this.tall ? [0, 0] : [(92 * this.u) / this.W, (172 * this.u) / this.H]; c.veil = this.slim ? [2, 0, 1 - s.ty[0], 0.97 * (1 - away)] : [s.tx, -0.3, 1 - s.ty[0], 0.92 * (1 - away)]; c.lw = [1, 0.885, 0.73]; c.key = c.key.map((q) => q * (1 - 0.34 * hv * (1 - away)));
    c.bs = [H.yw + (still ? 0 : 0.035 * Math.sin(this.t * 0.5) * ss(0.4, 3, hb)), H.pt]; c.wx = Math.max(1, (((37.5 / (c.D * c.fit / c.R)) * w) / h + 0.8) / (this.wide || 21)); c.lo = this.slim ? 0.72 + 0.28 * ss(0, 1.4, hb) : ss(0, 1.4, hb); c.lv = away; c.ld = 1; c.hb = hb; c.og = [c.ring, t1, t2, drawn]; c.ob = [H.a, 1 - 0.85 * hv, up, 4.62]; c.tr = H.tr;
    const q = this.hit; c.sq = [0, 0, 0, 0]; if (q && (!this.tall || q.sec === sec) && q.at) { const g = q.at.map((k, j) => k - c.bc[j]); c.sq = [dot(g, X) / bw + 0.5, 0.5 - dot(g, Y) / bw, q.t * 0.62, Math.exp(-q.t * 1.7) * ss(0, 0.1, q.t)]; }
    return { bc: c.bc, bb: c.bb, be: c.be, bs: c.bs, lv: c.lv, lo: c.lo, wy: c.wy, wx: c.wx, hb, og: c.og, og2: Math.max(0, H.sz), ob: c.ob, lp, tr: H.tr };
  }
  frame(i, w, h, s) {
    const c = Object.assign({}, this.look[i]); let [cx, cy, z] = s.sp; const nar = this.slim || c.dia || c.full || c.portrait || c.marks || c.k === 7 ? 1 : Math.min(1, w / h / 1.5); z *= nar; cx += (cx > 0.5 ? (c.k === 1 ? 0.20 : 0.22) : c.k === 2 ? 0 : -0.22) * (1 - nar); if (c.k === 1) z *= 1 - 0.55 * (1 - nar); if (c.k === 2 && nar === 1 && !this.slim) { z *= 0.94; cx -= 0.022; } if (c.k === 7 && !this.slim && w / h < 1.5) { z *= 0.93; cx -= 0.018; } c.fit = z; c.ox = cx * 2 - 1; c.oy = 1 - cy * 2; c.spot = [cx, 1 - cy, Math.min(0.9, z * h / w * 0.85 + 0.12), Math.max(0.5, z * 0.72)]; if (this.slim) { const tab = Math.max(1, Math.min(1.5, w / h / 0.5)); c.fit *= c.ph * (c.k === 1 ? tab : c.dia ? 1 + (tab - 1) * 0.76 : c.k > 8 && c.k < 11 ? 1 + (tab - 1) * 0.3 : 1); } else if (c.dia) c.fit = Math.min(z * 1.12, (s.sp[3] * w) / h * 0.70); const V = s.vt, vk = V && !this.slim && !c.dia ? 0.82 : 0; c.veil = V && !V[0] ? [V[1], V[2], V[3], vk] : [0.4, 0, 1, 0]; c.veir = V && V[0] ? [V[1], V[2], V[3], vk] : [0.55, 0, 1, 0]; if (c.k === 1 && V && !V[0] && !this.slim) { const L = V[1] + 0.004, R = 1 - (46 * this.u) / this.W, a = (1.279 * h) / w; c.fit = Math.min(c.fit, (R - L) / a); const q = (c.fit * a) / 2; cx = Math.max(L + q * 1.09, Math.min(R - q * 0.95, cx)); c.ox = cx * 2 - 1; c.spot[0] = cx; } if (V && !this.slim && !c.dia && c.k > 1 && c.k < 5) { const a = (h / w) * c.fit, g = 22 / w, [e0, e1, e2] = [[0.36, 0.61, 0.61], [0.33, 0.365, 0.368], [0.40, 0.442, 0.492]][c.k - 2]; cx = V[0] ? Math.min(cx, Math.max(V[1] - g - e2 * a, e0 * a + 0.008)) : Math.max(cx, Math.min(V[1] + g + e1 * a, 1 - e0 * a - 0.008)); c.ox = cx * 2 - 1; c.spot[0] = cx; } if (c.full) { c.fit = Math.min(1, w / h * 0.72); c.spot = [0.5, 0.5, 0.8, 0.7]; } if (c.portrait) { c.fit = this.slim ? 0.64 : Math.min(1, w / h * 0.72); c.ox = c.oy = 0; c.spot = [s.sp[0], 1 - s.sp[1] + 0.03, Math.max(0.24, s.sp[2] * h / w * 0.62), s.sp[2] * 0.62]; if (this.sc) this.seat(c, w, h, s); } if (c.marks) { c.fit = 1; c.ox = c.oy = 0; c.spot = c.k === 5 ? [0.56, 0.62, 0.62, 0.62] : [s.nd[24][0], 1 - s.nd[24][1], 0.40, 0.62]; if (this.sc) s.pts = this.spots(c, w, h, s, i); } if (c.wait) { c.oy = -2.3; c.spot = [0.70, 0.52, 0.42, 0.62]; c.veil = [0.4, 0, 1, 0]; } return c;
  }
  /* the first screen has only the story to draw: a slower computer gets fewer pixels there */
  slow(raw) { const X = this.ta; X.seen = (X.seen || 0) + raw; if (X.seen > 2.5 && this.gap > 0.027 && !this.hold && X.q > 0.55) { X.q *= 0.82; X.seen = 0.8; this.gap = 0.018; } this.seen = 0; }
  blend(a, b, e) { if (e <= 0) return a; const o = {}; for (const k in a) if (typeof a[k] !== 'object' && typeof a[k] !== 'number') o[k] = a[k]; else if (k !== 'dia' && b[k] === undefined) o[k] = a[k]; else if (k !== 'dia') o[k] = Array.isArray(a[k]) ? a[k].map((v, j) => v + (b[k][j] - v) * e) : a[k] + (b[k] - a[k]) * e; return o; }
  ray(c, w, h, x, y) { const m = this.camera(c, w, h), B = m.B, u = (x * 2 - 1 - m.pj[2]) / m.pj[0], v = (1 - y * 2 - m.pj[3]) / m.pj[1]; const d = [0, 1, 2].map((k) => B[k] * u + B[3 + k] * v - B[6 + k]), l = Math.hypot(...d); return { ro: m.eye, rd: d.map((q) => q / l), B }; }
/* what the pointer does to the spheres: a small wide bend that follows it, a soft light, and a ripple where you click */
  touch(o, c, w, h, sec) {
    const C = this.cu, here = !this.tall || this.px.sec === sec, vh = (2 * c.R) / c.fit, f = this.tall ? 1 : 1 - Math.min(1, Math.abs(this.pos - Math.round(this.pos)) * 5), k = C.k * f; o.cu = [0.15 * vh, 0.026 * vh, 0.13, 0];
    if (here && k > 0.004) { const r = this.ray(c, w, h, C.x, C.y), top = 0.019 * vh; let x = C.vx * ((vh * w) / h) * 0.05, y = -C.vy * vh * 0.05; const l = Math.hypot(x, y) || 1, g = (top * Math.tanh(l / top)) / l; x *= g; y *= g; o.ro = r.ro; o.rd = r.rd; o.pv = [0, 1, 2].map((j) => r.B[j] * x + r.B[3 + j] * y); o.cu[3] = k; if (!c.bc) { c.lp = r.ro.map((v, j) => v + r.rd[j] * (c.D - 0.16 * vh)); c.li = [0.95 * k, 0.15 * vh, 0.45, 0]; c.lw = [1, 0.86, 0.66]; } }
    const q = this.hit; if (q && (!this.tall || q.sec === sec)) { if (q.fresh) { const r = this.ray(c, w, h, q.x, q.y); q.at = r.ro.map((v, j) => v + r.rd[j] * c.D); q.fresh = 0; } o.shock = [...q.at, q.t]; }
  }

  tick(now) {
    this.raf = 0; if (!this.alive) return; const raw = (now - (this.last || now - 16)) / 1000, dt = Math.min(0.05, Math.max(0.001, raw)); this.last = now;
    if (!this.paused) { this.t += Math.max(dt, Math.min(0.11, raw)); /* a slow computer still reaches the photo in time */ this.gap = this.gap * 0.94 + Math.min(0.2, raw) * 0.06; }
    if (this.need) { this.need = 0; this.fit(); } this.show(); this.paint(dt, raw); this.playTale(Math.min(0.1, raw)); if (!this.paused && (this.sc || this.ta)) this.wake();
  }
  show() {
    const S = this.secs, to = this.low ? S.reduce((k, s, i) => (s.el.getBoundingClientRect().top < 30 ? i : k), 0) : this.tall ? 0 : this.where(); this.to = to; const at = Math.round(to);
    this.root.classList.toggle('mv', !this.paused && !this.tall); this.root.classList.toggle('still', this.paused);
    if (at !== this.at || this.dirty) { this.at = at; this.dots.forEach((d, i) => d.classList.toggle('at', i === at)); }
    if (this.ta && this.ta.sets) this.root.classList.toggle('at-top', !this.tall && this.ta.s.el.getBoundingClientRect().bottom > 90);
    if (!this.tall) S.forEach((s, i) => { const r = s.el.getBoundingClientRect(); s.el.classList.toggle('on', r.top < this.H * 0.42 && r.bottom > this.H * 0.62); });
    if (!this.tall || this.low || !this.sc) { const a = this.look[Math.floor(to)], b = this.look[Math.min(S.length - 1, Math.floor(to) + 1)], e = to % 1; const v = a.bg.map((q, k) => Math.round((q + (b.bg[k] - q) * e) * 255)).join(' '); if (v !== this.hv) this.root.style.setProperty('--h', this.hv = v); }
  }
  paint(dt, raw) {
    const sc = this.sc; if (!sc) return; const p = this.px, S = this.secs, n = S.length - 1, still = this.paused;
    if (still) this.hb = 99; else if (this.lit) this.hb = this.hb > 90 ? 9 : this.hb + Math.min(0.11, raw); if (this.lit && this.hb > -0.05) this.reveal();
    if (!still) { const C = this.cu, soft = (r) => 1 - Math.exp(-dt * r); if (p.end && performance.now() > p.end) p.on = p.end = 0; if (p.on && C.k < 0.02) { C.x = p.x; C.y = p.y; C.vx = C.vy = 0; } const gx = (p.x - C.x) * soft(15), gy = (p.y - C.y) * soft(15), sv = soft(11); C.x += gx; C.y += gy; C.vx += (gx / dt - C.vx) * sv; C.vy += (gy / dt - C.vy) * sv; C.k += ((p.on ? 1 : 0) - C.k) * soft(p.on ? 5 : 2.6); p.sx += ((p.on ? p.x - 0.5 : 0) - p.sx) * soft(2.6); p.sy += ((p.on ? p.y - 0.5 : 0) - p.sy) * soft(2.6); if (this.hit) { this.hit.t += dt; if (this.hit.t > 2.6) this.hit = null; } if (!this.held && this.cols.length) { this.turn += dt; if (this.turn > 5) { this.turn = 0; this.mark((this.col + 1) % this.cols.length); } } const A = this.alt; if (A.p < 1) A.p = Math.min(1, A.p + dt / 1.9); if (this.subs.length && !this.keep && (this.tall || Math.round(this.pos) === this.at3)) { A.t += dt; if (A.t > 7) this.show3((A.b + 1) % this.subs.length); } else if (!this.keep) A.t = 0; }
    this.nw.forEach((v, k) => { for (const q of [0, 1]) v[q] += (this.want[k][q] - v[q]) * (still ? 1 : Math.min(1, dt * (q && k >= this.rows.length ? 2.8 : 5))); });
    if (this.steps.length) { const C = this.cl, g = C.wrap ? 2.98 : C.i, d = g - C.x; if (still) { C.x = C.i; C.wrap = 0; } else { C.x += Math.sign(d) * Math.min(Math.abs(d), dt * (C.x < 0 ? 0.85 : 0.52)); if (C.wrap && C.x > 2.97) { C.wrap = 0; C.x = -0.95; } if (Math.abs(d) < 0.002 && !C.wrap) { C.t += dt; if (C.t > 3.2 && !C.held) { C.t = 0; if (C.i === 2) C.wrap = 1; this.climb((C.i + 1) % 3); } } } C.w = C.w.map((v, k) => { const on = Math.abs(C.x - k) < 0.22 || (C.held && C.i === k) ? 1 : 0; return v + (on - v) * (still ? 1 : Math.min(1, dt * 3.5)); }); }
    const good = this.look.map((s) => s.T), sim = (st, o, d) => { let m = Math.max(1, Math.ceil(d / 0.034)); for (let j = m - 1; j >= 0; j--) sc.step(st, Object.assign({}, o, { dt: d / m, t: o.t - (d / m) * j, ta: o.ta - (d / m) * j, tb: o.tb - (d / m) * j })); };
    if (this.tall) {
      const all = this.dirty || (still && this.redraw !== this.paused); this.redraw = this.paused; if (still && !all) return; this.dirty = 0;
      // several pages can be open side by side on the canvas, so a page that is slow draws less often
      this.lazy = Math.max(0, Math.min(5, (this.lazy || 0) + (this.gap > 0.034 && (this.many || 1) <= 1.05 ? 0.03 : this.gap < 0.021 ? -0.01 : 0))); this.skipped = (this.skipped || 0) + 1; if (!all && this.skipped <= Math.floor(this.lazy)) return; this.skipped = 0;
      this.many = Math.max(1, Math.min(8, (this.many || (n > 5 ? 3 : 1)) + (this.gap < 0.019 ? 0.05 : this.gap > 0.030 ? -0.08 : 0))); const cnt = all ? 8 : Math.round(this.many), now2 = this.t; this.rr = this.rr || 0;
      for (let j = 0, g = 0; j < cnt && g <= n; g++) { const i = this.rr; this.rr = (this.rr + 1) % (n + 1); const s = S[i]; if (!s.vis && !all) continue; j++; const Q = this.shot(i, s.pw, s.ph, s), c = Q.c, fresh = still || !s.ran, d = fresh ? 0.016 : Math.min(0.1, now2 - s.at), T = still || (fresh && i) ? good[Q.b] : s.t + d; s.at = now2; s.ran = 1; const sw = p.sec === i ? c.sway : 0; if (sw) { c.yaw += p.sx * sw; c.pitch = Math.max(0.02, c.pitch + p.sy * sw * 0.45); }
        c.top = i ? this.look[i - 1].bg.map((v, k) => (v + c.bg[k]) / 2) : c.bg; c.bot = i < n ? this.look[i + 1].bg.map((v, k) => (v + c.bg[k]) / 2) : c.bg;
        const o = { ia: Q.a, ib: Q.b, mx: Q.m, grow: fresh && !still ? 1 : 0, t: T, ta: T, tb: T }; c.edge = 1; c.t = T; c.A = Q.a; if (c.marks) Object.assign(o, s.pts); if (fresh) s.st.fresh = 1; if (!still) this.touch(o, c, s.pw, s.ph, i); if (c.bc) Object.assign(o, this.stage(c, s.pw, s.ph, s, d, i, 0)); s.t = T; sim(s.st, o, d); sc.draw(s.st, c, s.pw, s.ph); this.place(s, c, s.pw, s.ph, T); s.cv.getContext('2d').drawImage(this.cv, 0, this.cv.height - s.ph, s.pw, s.ph, 0, 0, s.pw, s.ph); } this.lit = 1; if (still) this.reveal();
      return;
    }
    if (this.ta && this.to === 0 && this.pos === 0 && this.lit && !this.dirty && !this.busy) { this.slow(raw); return; }
    // one sculpture that follows the reader down the page
    const d = this.to - this.pos; this.pos = still || Math.abs(d) < 0.0004 ? this.to : this.pos + d * Math.min(1, dt * 7);
    const i = Math.min(n, Math.floor(this.pos)), j = Math.min(n, i + 1), f = this.pos - i, e = f * f * (3 - 2 * f), w = this.cv.width, h = this.cv.height; let c, ia, ib, mx = f; if (f <= 0 || i === j) { const Q = this.shot(i, w, h, S[i]); c = Q.c; ia = Q.a; ib = Q.b; mx = Q.m; } else { ia = this.pick(i).b; ib = this.pick(j).b; c = this.blend(this.frame(ia, w, h, S[i]), this.frame(ib, w, h, S[j]), e); }
    c.yaw += p.sx * c.sway; c.pitch = c.sway ? Math.max(0.02, c.pitch + p.sy * c.sway * 0.45) : c.pitch; c.top = c.bot = c.bg; c.edge = 0; c.A = ia; c.mx = mx; if (this.lite) { c.ap = 0; c.gloss = 0; }
    const T = (k) => (still ? good[k] : k ? this.t + good[k] : this.t), o = { ia, ib, mx, t: this.t, ta: T(ia), tb: T(ib) }; c.t = o.ta; if (this.look[ia].marks) Object.assign(o, S[i].pts); else if (this.look[ib].marks) Object.assign(o, S[j].pts); if (still) this.live.fresh = 1; else { if (this.live.fresh) o.grow = 1; this.touch(o, c, w, h); } if (c.bc) Object.assign(o, this.stage(c, w, h, S[i], dt, 0, Math.min(1, f / 0.16))); sim(this.live, o, still ? 0.016 : dt); if (!this.skip) { sc.draw(this.live, c, w, h); if (!this.lit) { this.lit = 1; this.root.classList.add('lit'); if (still) this.reveal(); } } this.dirty = 0; if (f < 0.3 || f > 0.7) { const q = f < 0.5 ? i : j; if (this.look[q].dia) this.place(S[q], c, w, h, T(q)); }
    // slower computers: draw fewer pixels first, then fewer effects
    this.seen = this.busy ? 0 : (this.seen || 0) + (still ? 0 : raw); if (this.busy) this.gap = 0.016;
    if (!still && this.seen > 2.5 && this.gap > 0.026 && !this.hold) { const bad = this.gap > 0.1; this.gap = 0.018; this.seen = 1; if (this.k > 0.8 && !bad) { this.q = Math.max(0.75, this.k * 0.8); this.size(); } else if (!this.lite) { this.lite = 1; this.q = 0.75; this.size(); } else if (bad) this.flatten(); }
  }

  /* ---------- the flow story on the first screen of a project page: a small solid world that acts out what the project does ---------- */
  tale(cv) {
    const gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); if (!gl) return null;
    const VS = `#version 300 es
layout(location=0) in vec3 c;layout(location=1) in vec3 n;layout(location=2) in vec4 q;layout(location=3) in vec4 p;layout(location=4) in vec4 h;layout(location=5) in vec4 k;layout(location=6) in vec4 m;layout(location=7) in vec4 a;
uniform mat4 M;out vec3 W,N;out vec4 K,G;out vec2 U;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vec3 s=h.xyz;s.xz*=mix(1.,h.w,c.y*.5+.5);vec3 v=h.w<0.?n*h.xyz:c*(s-p.w)+n*p.w;vec3 nn=h.w<0.||p.w<1e-5?normalize(n/max(h.xyz,vec3(1e-4))):n;W=p.xyz+rot(q,v);N=rot(q,nn);K=k;G=m;U=mix(a.xy,a.zw,vec2(c.x*.5+.5,.5-c.y*.5));gl_Position=M*vec4(W,1);}`;
    const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 W,N;in vec4 K,G;in vec2 U;uniform sampler2DShadow S,A;uniform sampler2D T;uniform mat4 L,Y;uniform vec3 ld,eye,rim,sky,gnd;uniform float low;out vec4 o;
float ca(vec3 p,float r,float b){float s=0.,t=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;int n=low>.5?4:9;for(int i=0;i<n;i++){float f=sqrt((float(i)+.5)/float(n)),g=float(i)*2.4+t;s+=texture(S,vec3(p.xy+vec2(cos(g),sin(g))*f*r,p.z-b));}return s/float(n);}
float ao(vec3 p,float t){float s=0.;int n=low>.5?5:10;for(int i=0;i<n;i++){float f=sqrt((float(i)+.5)/float(n)),g=float(i)*2.4+t;s+=texture(A,vec3(p.xy+vec2(cos(g),sin(g))*f*.052,p.z-.004-f*.012));}return s/float(n);}
void main(){if(G.y>.5){vec4 t=texture(T,U);float a=t.a*G.z;if(a<.004)discard;vec3 c=G.y>1.5?t.rgb/max(t.a,.001):K.rgb;o=vec4(pow(c,vec3(1.))*a,a);return;}
vec3 n=normalize(N),v=normalize(eye-W),h=normalize(ld+v);float nl=dot(n,ld);vec4 s=L*vec4(W+n*.03,1),y=Y*vec4(W+n*.03,1);vec3 sp=s.xyz*.5+.5,yp=y.xyz*.5+.5;
float sh=nl>0.?ca(sp,.0017,.0007):0.,oc=ao(yp,fract(sin(dot(gl_FragCoord.xy,vec2(39.3,11.1)))*4375.5)*6.283);oc=mix(.34,1.,oc);
vec3 am=mix(gnd,sky,n.y*.5+.5)*oc;float w=max(nl*.86+.14,0.);vec3 c=K.rgb*(am+vec3(1.,.93,.83)*1.72*w*sh);float f=pow(1.-max(dot(n,v),0.),3.5);c+=rim*f*.42*oc;c+=vec3(1.,.95,.88)*G.x*(pow(max(dot(n,h),0.),70.)*1.5*sh+f*.12);c=mix(c,K.rgb*1.9,clamp(K.w,0.,1.));
c=c*(1.+c*.09)/(1.+c*.46);o=vec4(pow(max(c,0.),vec3(.4545)),1.);}`;
    const DS = `#version 300 es
precision mediump float;void main(){}`;
    const mk = (v, f) => { const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(P, x); P.log = (P.log || '') + (gl.getShaderInfoLog(x) || ''); } gl.linkProgram(P); return P; };
    const P = mk(VS, FS), Q = mk(VS, DS); if (!gl.getProgramParameter(P, gl.LINK_STATUS) || !gl.getProgramParameter(Q, gl.LINK_STATUS)) { if (!gl.isContextLost()) this.err = 'story ' + P.log + Q.log; return null; }
    const u = (p, n) => gl.getUniformLocation(p, n), UP = {}; for (const n of ['M', 'L', 'Y', 'S', 'A', 'T', 'ld', 'eye', 'rim', 'sky', 'gnd', 'low']) UP[n] = u(P, n); const UQ = u(Q, 'M');
    /* solid shapes with soft edges: every corner is the same piece of a ball, moved apart by the size of the part */
    const rbox = (n) => { const V = [], I = [], ax = []; for (const s of [-1, 1]) for (let i = 0; i <= n; i++) ax.push([s, Math.tan(((s < 0 ? i / n - 1 : i / n) * Math.PI) / 4)]); const m = ax.length; for (let f = 0; f < 6; f++) { const d = f >> 1, e = (d + 1) % 3, g = (d + 2) % 3, s = f & 1 ? 1 : -1, b = V.length / 6; for (const [sa, a] of ax) for (const [sb, c] of ax) { const C = [0, 0, 0], N = [0, 0, 0], l = Math.hypot(a, c, 1); C[d] = s; C[e] = sa; C[g] = sb; N[d] = s / l; N[e] = a / l; N[g] = c / l; V.push(...C, ...N); } for (let i = 0; i < m - 1; i++) for (let j = 0; j < m - 1; j++) { const k = b + i * m + j, z = [k, k + m, k + 1, k + 1, k + m, k + m + 1]; I.push(...(s > 0 ? z : z.reverse())); } } return [V, I]; };
    const rcyl = (n, m) => { const V = [], I = [], pr = [[0, 1, 0, 1]]; for (let i = 0; i <= m; i++) { const a = (1 - i / m) * Math.PI / 2; pr.push([1, 1, Math.cos(a), Math.sin(a)]); } for (let i = 0; i <= m; i++) { const a = (-i / m) * Math.PI / 2; pr.push([1, -1, Math.cos(a), Math.sin(a)]); } pr.push([0, -1, 0, -1]); const R = pr.length; for (let j = 0; j <= n; j++) { const t = (j / n) * 2 * Math.PI, x = Math.cos(t), z = Math.sin(t); for (const [r, s, a, b] of pr) V.push(x * r, s, z * r, x * a, b, z * a); } for (let j = 0; j < n; j++) for (let i = 0; i < R - 1; i++) { const k = j * R + i; I.push(k, k + R, k + 1, k + 1, k + R, k + R + 1); } return [V, I]; };
    const leaf = () => { const V = [], I = [], n = 8; for (const s of [1, -1]) for (let i = 0; i <= n; i++) for (const b of [-1, 0, 1]) { const t = i / n, w = Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - t * 0.25), y = Math.sin(t * 2.2) * 0.9 + (b ? 0.35 * w : 0); V.push(b * w, y, t, -b * 0.55 * s, s, -0.2 * s); } for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const k = s * (n + 1) * 3 + i * 3 + j, z = [k, k + 3, k + 1, k + 1, k + 3, k + 4]; I.push(...(s ? z.reverse() : z)); } return [V, I]; };
    const quad = () => [[-1, -1, 0, 0, 0, 1, 1, -1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, -1, 1, 0, 0, 0, 1], [0, 1, 2, 0, 2, 3]];
    const NF = 24, MX = 1400, ms = [rbox(2), rbox(6), rcyl(30, 3), leaf(), quad(), quad()].map(([V, I]) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); for (const l of [0, 1]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, l * 12); } const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW); const ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, NF * 4 * MX, gl.DYNAMIC_DRAW); for (let k = 0; k < 6; k++) { gl.enableVertexAttribArray(2 + k); gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, NF * 4, k * 16); gl.vertexAttribDivisor(2 + k, 1); } return { a, ib, n: I.length, d: new Float32Array(NF * MX), c: 0 }; }); gl.bindVertexArray(null);
    const depth = (n) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, n, n); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); return { t, f, n }; };
    const SH = depth(2048), SK = depth(512); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    /* small pictures and words that stand in the world: signs, codes, ticks */
    const at = document.createElement('canvas'), cell = {}; at.width = at.height = 2048; const tx = gl.createTexture();
    const ink = () => {
      const g = at.getContext('2d'); g.clearRect(0, 0, 2048, 2048); let X = 4, Y = 4, R = 0; const F = '"Mona Sans","Mona Sans Fallback",system-ui,sans-serif';
      const add = (n, w, h, f) => { if (X + w > 2044) { X = 4; Y += R + 6; R = 0; } g.save(); g.beginPath(); g.rect(X, Y, w, h); g.clip(); g.translate(X, Y); f(g, w, h); g.restore(); cell[n] = [X / 2048, Y / 2048, (X + w) / 2048, (Y + h) / 2048, w / h]; X += w + 6; R = Math.max(R, h); };
      const B = { g, F, add, rr: (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }, ci: (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, li: (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, tt: (s, x, y, z, c, al, wt) => { g.fillStyle = c; g.font = (wt || 640) + ' ' + z + 'px ' + F; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); } };
      B.sign = (n, s, bg, fg) => { g.font = '660 66px ' + F; const w = Math.ceil(g.measureText(s).width) + 68; add(n || s, w, 116, () => { B.rr(3, 3, w - 6, 92, 46, bg); g.fillStyle = bg; g.beginPath(); g.moveTo(w / 2 - 15, 92); g.lineTo(w / 2, 113); g.lineTo(w / 2 + 15, 92); g.fill(); B.tt(s, w / 2, 51, 66, fg); }); };
      B.floor = (s) => { g.font = '640 62px ' + F; const w = Math.ceil(g.measureText(s).width) + 14; add('_' + s, w, 84, () => B.tt(s, w / 2, 44, 62, '#fff')); };
      add('ok', 160, 160, () => { B.ci(80, 80, 74, '#58c98a'); B.li([[48, 82], [71, 106], [114, 56]], 17, '#fff'); });
      add('no', 160, 160, () => { B.ci(80, 80, 74, '#e5563c'); B.li([[54, 54], [106, 106]], 17, '#fff'); B.li([[106, 54], [54, 106]], 17, '#fff'); });
      add('qr', 256, 256, () => { B.rr(0, 0, 256, 256, 18, '#fff'); let s = 7; for (let i = 0; i < 21; i++) for (let j = 0; j < 21; j++) { s = (s * 16807) % 2147483647; const c = (i < 8 && j < 8) || (i < 8 && j > 12) || (i > 12 && j < 8); if (!c && s % 100 < 48) { g.fillStyle = '#16180f'; g.fillRect(18 + i * 10.5, 18 + j * 10.5, 10.8, 10.8); } } for (const [i, j] of [[0, 0], [14, 0], [0, 14]]) { const x = 18 + i * 10.5, y = 18 + j * 10.5; g.fillStyle = '#16180f'; g.fillRect(x, y, 73.5, 73.5); g.fillStyle = '#fff'; g.fillRect(x + 10.5, y + 10.5, 52.5, 52.5); g.fillStyle = '#16180f'; g.fillRect(x + 21, y + 21, 31.5, 31.5); } });
      add('glow', 128, 128, () => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,.85)'); r.addColorStop(0.4, 'rgba(255,255,255,.26)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
      add('ring', 256, 256, () => { g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke(); });
      add('cross', 128, 128, () => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(46, 12, 36, 104, 7); g.roundRect(12, 46, 104, 36, 7); g.fill(); });
      this.signs(B);
      gl.bindTexture(gl.TEXTURE_2D, tx); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, at); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    };
    ink();
    const hex = {}, lin = (c) => hex[c] || (hex[c] = [1, 3, 5].map((i) => Math.pow(parseInt(c.slice(i, i + 2), 16) / 255, 2.2))), raw = (c) => hex['r' + c] || (hex['r' + c] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255));
    /* placing things: groups can be moved, turned and made bigger as one */
    const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], qr = (q, v) => { const [x, y, z, w] = q, a = y * v[2] - z * v[1] + w * v[0], b = z * v[0] - x * v[2] + w * v[1], c = x * v[1] - y * v[0] + w * v[2]; return [v[0] + 2 * (y * c - z * b), v[1] + 2 * (z * a - x * c), v[2] + 2 * (x * b - y * a)]; };
    const eu = (o) => { let q = [0, Math.sin((o.ry || 0) / 2), 0, Math.cos((o.ry || 0) / 2)]; if (o.rx) q = qm(q, [Math.sin(o.rx / 2), 0, 0, Math.cos(o.rx / 2)]); if (o.rz) q = qm(q, [0, 0, Math.sin(o.rz / 2), Math.cos(o.rz / 2)]); return q; };
    let G = { p: [0, 0, 0], q: [0, 0, 0, 1], s: 1 }, bill = [0, 0, 0, 1]; const Z = {};
    const push = (m, x, y, z, hx, hy, hz, r, tp, col, e, gs, tex, al, rc, q) => { const M = ms[m]; if (M.c >= MX) return; const s = G.s; if (s <= 0.002 || hx <= 0.0004) return; const w = qr(G.q, [x * s, y * s, z * s]); let i = M.c++ * NF; const d = M.d, Q = q === bill ? bill : qm(G.q, q); d[i++] = Q[0]; d[i++] = Q[1]; d[i++] = Q[2]; d[i++] = Q[3]; d[i++] = G.p[0] + w[0]; d[i++] = G.p[1] + w[1]; d[i++] = G.p[2] + w[2]; d[i++] = r * s; d[i++] = hx * s; d[i++] = hy * s; d[i++] = hz * s; d[i++] = tp; d[i++] = col[0]; d[i++] = col[1]; d[i++] = col[2]; d[i++] = e; d[i++] = gs; d[i++] = tex; d[i++] = al; d[i++] = 0; d[i++] = rc[0]; d[i++] = rc[1]; d[i++] = rc[2]; d[i] = rc[3]; };
    const D = {
      cell, group(x, y, z, o, f) { const g = G, s = o.s === undefined ? 1 : o.s; if (s <= 0.002) return; const w = qr(g.q, [x * g.s, y * g.s, z * g.s]); G = { p: [g.p[0] + w[0], g.p[1] + w[1], g.p[2] + w[2]], q: qm(g.q, eu(o)), s: g.s * s }; f(); G = g; },
      box(x, y, z, w, h, d, c, o = Z) { const r = Math.min(o.r === undefined ? 0.05 : o.r, w / 2, h / 2, d / 2); push(r > 0.16 ? 1 : 0, x, y + h / 2, z, w / 2, h / 2, d / 2, r, o.tp || 1, lin(c), o.e || 0, o.g === undefined ? 0.25 : o.g, 0, 1, Z4, eu(o)); },
      cyl(x, y, z, R, h, c, o = Z) { const r = Math.min(o.r === undefined ? 0.04 : o.r, R, h / 2); push(2, x, y + h / 2, z, R, h / 2, R, r, o.tp || 1, lin(c), o.e || 0, o.g === undefined ? 0.25 : o.g, 0, 1, Z4, eu(o)); },
      ball(x, y, z, r, c, o = Z) { push(1, x, y, z, r, r, r, r, 1, lin(c), o.e || 0, o.g === undefined ? 0.35 : o.g, 0, 1, Z4, eu(o)); },
      egg(x, y, z, a, b, d, c, o = Z) { push(1, x, y, z, a, b, d, 0, -1, lin(c), o.e || 0, 0.3, 0, 1, Z4, eu(o)); },
      leaf(x, y, z, w, l, c, o = Z) { push(3, x, y, z, w, l * 0.32, l, 0, 1, lin(c), o.e || 0, 0.15, 0, 1, Z4, eu(o)); },
      /* a picture on a surface (flat on the floor with rx) */
      pic(n, x, y, z, w, o = Z) { const k = cell[n]; if (!k || (o.a !== undefined && o.a <= 0.01)) return; push(4, x, y, z, w / 2, (o.h || w / k[4]) / 2, 1, 0, 1, raw(o.c || '#ffffff'), 0, 0, o.c ? 1 : 2, o.a === undefined ? 1 : o.a, k, eu(o)); },
      /* a sign that always faces the reader */
      tag(n, x, y, z, h, a, o = Z) { const k = cell[n]; if (!k || a <= 0.01) return; const s = o.flat ? 1 : 0.6 + 0.4 * a; push(5, x, y + (h * s) / 2 + (o.dy || 0), z, (h * k[4] * s) / 2, (h * s) / 2, 1, 0, 1, raw(o.c || '#ffffff'), 0, 0, o.c ? 1 : 2, Math.min(1, a), k, bill); },
    }, Z4 = [0, 0, 0, 0];
    const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
    const view = (e, x, y, z) => new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]), -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]), -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]), 1]), nrm = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ort = (l, n, f) => new Float32Array([1 / l, 0, 0, 0, 0, 1 / l, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);
    const ld = nrm([-0.52, 1, 0.42]), lx = nrm(crs([0, 1, 0], ld)), ly = crs(ld, lx), LM = mul(ort(9.4, 2, 34), view(ld.map((v) => v * 18), lx, ly, ld)), YM = mul(ort(8.6, 2, 22), view([0, 12, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]));
    const cam = (c, w, h) => { const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch), z = [sy * cp, sp, cy * cp], x = [cy, 0, -sy], y = crs(z, x), Dd = 46, e = c.at.map((v, k) => v + z[k] * Dd), f = (2 * Dd * c.px) / h, n = 20, r = 80, pj = new Float32Array([(f * h) / w, 0, 0, 0, 0, f, 0, 0, -c.ox, -c.oy, -(r + n) / (r - n), -1, 0, 0, (-2 * r * n) / (r - n), 0]); const t = x[0] + y[1] + z[2] + 1, s = Math.sqrt(t) * 2; bill = [(y[2] - z[1]) / s, (z[0] - x[2]) / s, (x[1] - y[0]) / s, s / 4]; return { M: mul(pj, view(e, x, y, z)), e, x, y }; };
    const run = (m, blend) => { const M = ms[m]; if (!M.c) return; gl.bindVertexArray(M.a); gl.drawElementsInstanced(gl.TRIANGLES, M.n, gl.UNSIGNED_SHORT, 0, M.c); };
    gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0);
    return {
      D, ink, cam, lost: () => gl.isContextLost(),
      draw(c, w, h, light, low, paint) {
        const C = cam(c, w, h); ms.forEach((m) => { m.c = 0; }); G = { p: [0, 0, 0], q: [0, 0, 0, 1], s: 1 }; paint(D); ms.forEach((m) => { if (m.c) { gl.bindBuffer(gl.ARRAY_BUFFER, m.ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, m.d.subarray(0, m.c * NF)); } });
        gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.useProgram(Q); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
        for (const [F, X] of [[SH, LM], [SK, YM]]) { gl.bindFramebuffer(gl.FRAMEBUFFER, F.f); gl.viewport(0, 0, F.n, F.n); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(UQ, false, X); for (const m of [0, 1, 2, 3]) run(m); } gl.disable(gl.POLYGON_OFFSET_FILL);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(P); gl.uniformMatrix4fv(UP.M, false, C.M); gl.uniformMatrix4fv(UP.L, false, LM); gl.uniformMatrix4fv(UP.Y, false, YM); gl.uniform3fv(UP.ld, ld); gl.uniform3fv(UP.eye, C.e); gl.uniform3fv(UP.rim, light.rim); gl.uniform3fv(UP.sky, light.sky); gl.uniform3fv(UP.gnd, light.gnd); gl.uniform1f(UP.low, low ? 1 : 0);
        [[SH.t, UP.S], [SK.t, UP.A], [tx, UP.T]].forEach(([t, l], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(l, i); }); for (const m of [0, 1, 2, 3]) run(m);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE); run(4); gl.disable(gl.DEPTH_TEST); run(5); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0);
      },
    };
  }
  /* people, plants, houses: the parts that all four stories share */
  kit(D, C) {
    const K = { D, C };
    K.man = (x, z, o = {}) => D.group(x, o.y || 0, z, { ry: o.ry || 0, s: (o.s === undefined ? 1 : o.s) * 1.0 }, () => { const w = o.walk ? Math.abs(Math.sin(o.walk * 9)) * 0.055 : 0, c = o.c || C.cream; D.cyl(0, w, 0, 0.21, 0.62, c, { tp: 0.62, r: 0.1 }); D.ball(0, 0.80 + w, 0, 0.165, '#e9b58d'); D.egg(0, 0.865 + w, -0.025, 0.172, 0.125, 0.168, o.hair || '#2b211d'); const up = o.up || 0; for (const s of [-1, 1]) D.group(s * 0.16, 0.52 + w, 0.02, { rx: -0.35 - 1.25 * (s > 0 || o.both ? up : 0), rz: s * 0.22 }, () => D.cyl(0, -0.27, 0, 0.055, 0.28, c, { r: 0.05 })); if (o.with) D.group(0.16, 0.52 + 0.2 * up + w, 0.27, {}, o.with); });
    K.tree = (x, z, s = 1, c = C.tree) => D.group(x, 0, z, { s }, () => { D.cyl(0, 0, 0, 0.05, 0.35, '#6b4a35'); D.ball(0, 0.58, 0, 0.32, c, { g: 0.05 }); D.ball(0.12, 0.8, 0.05, 0.2, c, { g: 0.05 }); });
    K.house = (x, z, o = {}) => D.group(x, 0, z, { ry: o.ry || 0, s: o.s || 1 }, () => { D.box(0, 0, 0, 1.7, 1.2, 1.4, o.c || C.cream); D.group(0, 1.17, 0, {}, () => { D.box(-0.46, 0.20, 0, 1.2, 0.12, 1.68, o.roof || C.a, { rz: 0.62, r: 0.04 }); D.box(0.46, 0.20, 0, 1.2, 0.12, 1.68, o.roof || C.a, { rz: -0.62, r: 0.04 }); D.box(0, -0.04, 0, 1.0, 0.34, 1.3, o.c || C.cream, { tp: 0.5 }); }); D.box(0.36, 0, 0.69, 0.42, 0.8, 0.06, C.dark); D.box(-0.38, 0.42, 0.69, 0.44, 0.42, 0.06, C.lamp, { e: 0.35 }); });
    K.phone = (x, y, z, o, f) => D.group(x, y, z, o, () => { D.box(0, 0, 0, 0.94, 1.78, 0.1, '#17191b', { r: 0.05, g: 0.7 }); if (o.scr) D.pic(o.scr, 0, 0.89, 0.056, 0.84); if (f) f(); });
    K.screen = (x, z, o, f) => D.group(x, 0, z, o, () => { D.box(0, 0, -0.02, 0.5, 0.06, 0.4, C.dark); D.cyl(0, 0.05, -0.05, 0.05, 0.4, C.dark); D.box(0, 0.4, 0, o.w || 1.7, o.h || 1.05, 0.09, '#17191b', { r: 0.045, g: 0.7 }); D.group(0, 0.4 + (o.h || 1.05) / 2, 0.05, {}, f); });
    K.desk = (x, z, o = {}) => D.group(x, 0, z, o, () => { const w = o.w || 1.5, d = o.d || 0.7, h = o.h || 0.55; D.box(0, h - 0.09, 0, w, 0.1, d, o.c || C.cream); for (const s of [-1, 1]) D.box(s * (w / 2 - 0.1), 0, 0, 0.1, h - 0.07, d - 0.12, o.c || C.cream); });
    /* a dotted way on the floor; the part that is done lights up */
    K.way = (P, a, o = {}) => { const st = o.st || 0.26, L = P.len; for (let d = st / 2; d < L; d += st) { const p = P.at(d / L), on = d / L <= a; D.cyl(p[0], (p[1] || 0) + 0.005, p[2], on ? 0.052 : 0.038, 0.03, on ? o.c || C.a : C.dot, { e: on ? 0.55 : 0, r: 0.012 }); } };
    K.path = (pts, y = 0) => { const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const len = s[s.length - 1]; return { len, at: (e) => { const d = Math.max(0, Math.min(1, e)) * len; let i = 1; while (i < s.length - 1 && s[i] < d) i++; const t = (d - s[i - 1]) / (s[i] - s[i - 1] || 1), a = pts[i - 1], b = pts[i]; return [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t, Math.atan2(b[0] - a[0], b[1] - a[1])]; } }; };
    /* corners made round */
    K.round = (pts, r = 0.5) => { const o = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const p = pts[i], a = pts[i - 1], b = pts[i + 1], u = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(r, l / 2) / l; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; }, A = u(a), B = u(b); for (let j = 0; j <= 6; j++) { const t = j / 6, s = 1 - t; o.push([s * s * A[0] + 2 * s * t * p[0] + t * t * B[0], s * s * A[1] + 2 * s * t * p[1] + t * t * B[1]]); } } o.push(pts[pts.length - 1]); return K.path(o); };
    K.hop = (a, b, h, e) => { const t = Math.max(0, Math.min(1, e)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + h * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; };
    K.beads = (x, y, z, r, n, left, c) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, on = i >= n - left; D.ball(x + Math.sin(a) * r, y, z - Math.cos(a) * r, on ? 0.062 : 0.032, on ? c || C.a : C.dot, { e: on ? 0.6 : 0 }); } };
    K.rod = (a, b, r, c, o = {}) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); D.group((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, { ry: Math.atan2(d[0], d[2]), rx: -Math.asin(d[1] / l) }, () => D.box(0, -r, 0, 2 * r, 2 * r, l, c, Object.assign({ r }, o))); };
    /* a dotted bow in the air from one place to another */
    K.arc = (a, b, h, e, o = {}) => { const n = o.n || 16; for (let i = 0; i <= n; i++) { const f = i / n; if (f > e) break; if (o.from && f < o.from) continue; const p = K.hop(a, b, h, f); D.ball(p[0], p[1], p[2], 0.045, o.c || C.a, { e: 0.6 }); } };
    K.pad = (x, z, w, d, c, o = {}) => D.box(x, -0.045, z, w, 0.06, d, c || C.pad, Object.assign({ r: 0.028, g: 0.05 }, o));
    K.pin = (x, z, s, c) => { if (s > 0) D.group(x, 0, z, { s }, () => { D.cyl(0, 0.02, 0, 0.03, 0.42, c || C.a, { tp: 3.2, r: 0.02, e: 0.15 }); D.ball(0, 0.60, 0, 0.21, c || C.a, { e: 0.2 }); D.ball(0, 0.62, 0.13, 0.10, C.cream); }); };
    K.isle = (w, d, o = {}) => { D.box(0, -0.62, 0, w, 0.62, d, C.g, { r: 0.24, g: 0.05 }); D.box(0, -0.98, 0, w - 0.7, 0.42, d - 0.7, C.g2, { r: 0.2, g: 0.02 }); };
    K.floor = (s, x, z, h = 0.34, o = {}) => D.pic('_' + s, x, 0.024, z, h * (D.cell['_' + s] || [0, 0, 0, 0, 1])[4], { rx: -Math.PI / 2, c: C.ink, a: o.a === undefined ? 0.85 : o.a });
    return K;
  }
  /* time in the story: q(step, from, to) runs from 0 to 1 between two moments of a step */
  clock(st, T) { const s0 = []; let n = 0; for (const s of st) { s0.push(n); n += s.d; } const E = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }; const q = (i, a, b) => E((T - s0[i] - a) / (b - a)); return { T, s0, all: n, E, q, l: (i, a, b) => Math.max(0, Math.min(1, (T - s0[i] - a) / (b - a))), pop: (i, a, d = 0.5) => { const x = Math.max(0, Math.min(1, (T - s0[i] - a) / d)); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); }, show: (i, a, b, f = 0.3) => E((T - s0[i] - a) / f) * (1 - E((T - s0[i] - b) / f)) }; }
  openTale() {
    const s = this.secs.find((q) => q.el.dataset.story !== undefined); if (!s || !this.act) return; s.story = 1; const cv = s.el.querySelector('[data-tale]'), A = this.act(); this.ta = { s, cv, A, T: this.paused ? A.steps[0].d * 0.8 : -1.1, at: -1, q: 1, li: [...s.el.querySelectorAll('[data-go]')], c: null, p: [0, 0] };
    const go = (k) => { const X = this.ta; let n = 0; for (let i = 0; i < k; i++) n += A.steps[i].d; X.T = n + (this.paused ? A.steps[k].d * (A.steps[k].f || 0.8) : 0.01); X.c = this.paused ? null : X.c; X.dirty = 1; this.wake(); };
    this.ta.li.forEach((b) => { const f = () => go(+b.dataset.go); b.addEventListener('click', f); this.off.push(() => b.removeEventListener('click', f)); });
    if (A.I) { const f = (e) => { const X = this.ta; if (X.hot >= 0 && !e.target.closest('a,button,.tx')) { const l = this.root.querySelector(`a[href^="${A.I[X.hot].to}."]`); if (l) l.click(); } }; s.el.addEventListener('click', f); this.off.push(() => s.el.removeEventListener('click', f)); }
    try { this.ta.gl = this.tale(cv); } catch (e) { this.err = String(e.stack || e); } if (!this.ta.gl) { s.el.classList.add('pics'); return; } const no = () => { this.ta.gl = null; s.el.classList.add('pics'); }; cv.addEventListener('webglcontextlost', no); this.off.push(() => cv.removeEventListener('webglcontextlost', no));
    this.ta.K = this.kit(this.ta.gl.D, A.C); if (document.fonts && document.fonts.load) document.fonts.load('640 60px "Mona Sans"').then(() => { if (this.alive && this.ta.gl) { this.ta.gl.ink(); this.ta.dirty = 1; this.wake(); } }, () => {});
  }
  /* the story runs while its screen is in view */
  playTale(dt) {
    const X = this.ta; if (!X) return; const s = X.s, A = X.A, still = this.paused, r = s.el.getBoundingClientRect(); if (r.bottom < 4 || r.top > innerHeight - 4) return; if (still && !X.dirty && !this.redo) return;
    if (!still) { X.T += dt; if (!X.all) X.all = A.steps.reduce((n, q) => n + q.d, 0); if (X.T >= X.all) { if (A.loop) X.T -= X.all; else { X.T = -0.45; X.c0 = 1; } } } X.still = still; X.dt = dt; X.life = still ? 9 : (X.life || 0) + dt; X.dirty = this.redo = 0;
    let k = 0, n = 0; while (k < A.steps.length - 1 && X.T >= n + A.steps[k].d) n += A.steps[k++].d; const f = Math.max(0, Math.min(1, (X.T - n) / A.steps[k].d));
    if (k !== X.at) { X.at = k; X.li.forEach((b) => { const on = +b.dataset.go === k; (b.closest('li') || b).classList.toggle('at', on); if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); } if (X.pr !== (f * 200 | 0)) { X.pr = f * 200 | 0; s.el.style.setProperty('--p1', f.toFixed(3)); }
    if (!X.gl) return; const dpr = Math.min(window.devicePixelRatio || 1, 2), W = X.cv.clientWidth, H = X.cv.clientHeight; if (!W || !H) return; const pr = Math.max(0.7, Math.min(Math.max(1.25, dpr), Math.sqrt(3.2e6 / (W * H))) * X.q), w = Math.round(W * pr), h = Math.round(H * pr); if (X.cv.width !== w || X.cv.height !== h) { X.cv.width = w; X.cv.height = h; X.c = null; }
    /* where the world stands on the page: the free space beside or above the words */
    const u = this.u, under = this.slim || (s.vt && s.vt[1] > 0.7), L = under ? 6 : (s.vt ? s.vt[1] * s.w : W * 0.4) + 20 * u, R = W - (this.slim ? 6 : under ? 40 : 52 * u), top = (this.slim ? 52 : 66) * (this.slim ? 1 : u), bot = under ? (s.vt ? (1 - s.vt[3]) * H : H * 0.6) - 6 : H - 20 * u, o = A.steps[k], all = A.cam, ap = R - L, bp = bot - top;
    const fit = Math.min(ap / all.w, bp / all.h), z = X.T < 0 || o.z === 0 ? 1 : 1 + ((o.z || 1.5) - 1) * (this.slim ? 1.12 : 1), tg = X.T < 0 || o.z === 0 ? all.at : o.at, to = [under && !this.slim ? tg[0] * 0.45 : tg[0], tg[1], tg[2], Math.log(fit * z)], e = still || !X.c ? 1 : 1 - Math.exp(-dt * 2.1); if (!X.c || e === 1) { X.c = to.slice(); X.v = [0, 0, 0, 0]; } if (e < 1) X.c = X.c.map((v, j) => { X.v[j] += ((to[j] - v) * 6.5 - X.v[j] * 4.9) * dt; return v + X.v[j] * dt; });
    const P = this.px, on = P.on && !this.slim ? 1 : 0; X.p[0] += ((on ? P.x - 0.5 : 0) - X.p[0]) * Math.min(1, dt * 2.5); X.p[1] += ((on ? P.y - 0.5 : 0) - X.p[1]) * Math.min(1, dt * 2.5);
    const c = { at: X.c.slice(0, 3), yaw: all.yaw + X.p[0] * 0.16 + (still ? 0 : Math.sin(this.t * 0.22) * 0.02), pitch: all.pitch + X.p[1] * 0.08, px: Math.exp(X.c[3]) * pr, ox: (L + R) / W - 1, oy: 1 - (top + bot) / H }, q = this.clock(A.steps, Math.max(0, X.T)), rise = still ? 1 : 1; q.t = still ? 1 : this.t;
    X.cv.style.opacity = still || X.T >= 0 ? 1 : X.c0 ? Math.abs(X.T + 0.22) / 0.23 : Math.min(1, (X.T + 1.1) / 0.5); if (!this.skip) X.gl.draw(c, w, h, A.light, this.lite || X.q < 0.8, () => { if (!A.bare) X.K.isle(all.iw, all.id); A.draw(X.K, q, this.px, X); }); if (A.I && on) { const M = X.gl.cam(c, w, h).M; let b = 0.16 * H, n = -1; A.I.forEach((i, j) => { const p = [i.x, 0.5, i.z], q = (r) => M[r] * p[0] + M[4 + r] * p[1] + M[8 + r] * p[2] + M[12 + r], d = Math.hypot(((q(0) / q(3) + 1) / 2 - P.x) * W, ((1 - q(1) / q(3)) / 2 - P.y) * H); if (d < b) { b = d; n = j; } }); if (n !== X.hot) { X.hot = n; s.el.style.cursor = n < 0 ? '' : 'pointer'; } } else X.hot = -1;
  }
  signs({ add, sign, floor, rr, ci, li, tt, g }) {
    add('shop', 300, 560, () => { rr(0, 0, 300, 560, 22, '#f6f1e7'); rr(22, 26, 150, 20, 10, '#1f5a49'); ci(262, 36, 14, '#e8a04e'); [['#8cc06a', 0, 0], ['#6f9fd8', 1, 0], ['#e58fa6', 0, 1], ['#4c5560', 1, 1]].forEach(([c, i, j]) => { rr(22 + i * 134, 74 + j * 172, 122, 156, 16, '#fff'); rr(40 + i * 134, 92 + j * 172, 86, 74, 14, c); rr(40 + i * 134, 182 + j * 172, 62, 11, 5, '#c9c2b2'); rr(40 + i * 134, 202 + j * 172, 38, 13, 6, '#1f5a49'); }); rr(22, 434, 256, 96, 26, '#e8a04e'); tt('Pay', 150, 483, 50, '#23170a'); });
    add('live', 300, 560, () => { rr(0, 0, 300, 560, 22, '#f6f1e7'); tt('Your order', 150, 62, 38, '#1f3a32'); });
    sign('60', '₹60', '#f6f1e7', '#1c2b26'); sign('57', '₹57', '#e8a04e', '#23170a'); sign('light', '5% lighter', '#f6f1e7', '#1c2b26'); sign('hold', 'Held for 15 min', '#f6f1e7', '#1c2b26'); sign('code', '4  8  2  1', '#e8a04e', '#23170a'); sign('pay', 'Paid', '#58c98a', '#0d2418'); sign('back', 'Refund', '#58c98a', '#0d2418'); sign('rel', 'Released', '#58c98a', '#0d2418');
    ['Customer', 'Operations', 'Warehouse', 'Packing', 'Returns', 'Finance'].forEach(floor);
    add('tape', 128, 128, () => { rr(50, 0, 28, 128, 0, '#e8a04e'); });
  }
  act() {
    const C = { g: '#2b5c4e', g2: '#19392f', cream: '#e6dccb', a: '#e8a04e', dark: '#24332e', lamp: '#ffd79a', tree: '#5f9b6c', dot: '#6da290', pad: '#34695a', ink: '#dcefe6', box: '#c99b66', wood: '#b98a5c', red: '#d9634a', blue: '#6f9fd8', pink: '#e58fa6', veg: '#8cc06a', gad: '#3d4650' };
    const col = [C.veg, C.blue, C.pink, C.gad];
    return { C, light: { rim: [0.35, 0.62, 0.52], sky: [0.62, 0.72, 0.70], gnd: [0.16, 0.20, 0.17] }, cam: { at: [0, 0.1, 0.1], yaw: 0.40, pitch: 0.66, w: 13.4, h: 9.9, iw: 12.8, id: 8.8 },
      steps: [{ d: 6.2, at: [-3.3, 0.7, 2.0], z: 1.75, f: 0.62 }, { d: 5, at: [-3.9, 0.6, -2.0], z: 1.7, f: 0.8 }, { d: 8.2, at: [0.7, 0.5, -1.9], z: 1.62, f: 0.92 }, { d: 5.4, at: [4.2, 0.6, -1.2], z: 1.75, f: 0.75 }, { d: 7.6, at: [0, 0.1, 0.3], z: 1.04, f: 0.62 }, { d: 7.4, at: [0.4, 0.5, 1.5], z: 1.35, f: 0.72 }],
      draw(K, q) {
        const { D } = K, { q: Q, l: Lq, pop, show, t } = q, W = this.W || (this.W = { a: K.round([[-3.0, 1.35], [-2.9, -0.4], [-3.3, -1.5]], 0.6), b: K.round([[-2.9, -2.1], [-1.2, -2.0], [-0.7, -1.2]], 0.6), c: K.round([[2.3, -0.75], [3.2, -0.75], [3.55, -1.2]], 0.5), d: K.round([[4.2, 0.0], [4.7, 1.2], [4.6, 3.35], [0, 3.35], [-1.95, 3.35]], 1.0), r: K.round([[-2.3, 2.3], [-1.1, 1.5], [0.0, 1.35]], 0.5), m: K.round([[2.6, 2.35], [0.6, 2.65], [-1.0, 2.6], [-2.6, 2.3]], 0.7) });
        const item = (k, x, y, z, s = 1, ry = 0) => D.group(x, y, z, { s, ry }, () => { if (k === 0) { D.ball(0, 0.15, 0, 0.15, C.veg); D.leaf(0, 0.27, -0.03, 0.05, 0.16, '#4d8a45'); } else if (k === 1) { D.box(0, 0, 0, 0.32, 0.1, 0.26, C.blue); D.box(0, 0.09, 0, 0.30, 0.06, 0.24, '#8fb6e4'); } else if (k === 2) { D.cyl(0, 0, 0, 0.09, 0.24, C.pink); D.cyl(0, 0.23, 0, 0.05, 0.09, '#f6f1e7'); } else D.box(0, 0, 0, 0.19, 0.34, 0.06, C.gad, { g: 0.9 }); });
        const parcel = (x, y, z, s, o = {}) => D.group(x, y, z, { s, ry: o.ry || 0 }, () => { D.box(0, 0, 0, 0.62, 0.44, 0.5, C.box, { r: 0.025 }); D.box(0, 0.435, 0, 0.62, 0.012, 0.1, C.a, { r: 0.004 }); D.box(0, 0.3, 0.251, 0.12, 0.14, 0.006, C.a, { r: 0.002 }); });
        /* the ways between the places */
        K.way(W.a, Q(1, 0.1, 1.3)); K.way(W.b, Q(2, 0, 0.9)); K.way(W.c, Q(3, 0, 0.8)); K.way(W.d, Q(4, 0.9, 5.0)); K.way(W.r, Q(5, 0.3, 1.8), { c: '#f0c9a0' }); K.way(W.m, Q(5, 4.3, 5.7), { c: '#58c98a' });
        K.pad(-4.3, 2.35, 3.5, 3.1); K.pad(-3.75, -2.55, 3.9, 2.3); K.pad(1.0, -2.75, 5.0, 2.75); K.pad(4.95, -1.9, 2.3, 2.3); K.pad(1.7, 1.25, 3.7, 1.75); K.floor('Customer', -3.6, 3.62); K.floor('Operations', -4.6, -1.62); K.floor('Warehouse', -0.55, -1.0); K.floor('Packing', 5.35, -0.42); K.floor('Returns', 0.62, 1.93, 0.27); K.floor('Finance', 2.85, 1.93, 0.27);
        /* 1 the customer: four departments, one basket */
        K.house(-5.05, 2.0, { ry: 0.45, s: 0.92 }); K.tree(-5.7, 3.6, 0.8); K.tree(-5.75, 0.6, 0.95); K.man(-3.0, 2.7, { ry: -0.5, c: '#d9634a', up: Math.max(show(0, 0.3, 4.6), show(4, 5.6, 7.4)) });
        const live = q.T > q.s0[1]; K.phone(-3.75, 0, 1.55, { ry: 0.25, s: 0.95 }, () => { D.pic(live ? 'live' : 'shop', 0, 0.89, 0.057, 0.84); if (live) { const n = [[1, 0.2], [1, 3.4], [2, 6.4], [3, 4.4], [4, 5.2]].map(([s, a]) => Q(s, a, a + 0.4)); n.forEach((v, k) => { D.ball(-0.24, 1.27 - k * 0.21, 0.07, 0.034 + 0.026 * v, v > 0.5 ? C.a : '#cfc6b4', { e: v * 0.45 }); D.box(0.10, 1.25 - k * 0.21, 0.062, 0.40, 0.045, 0.012, v > 0.5 ? '#1f5a49' : '#d5ccbb', { r: 0.005 }); }); } });
        const inB = [0, 1, 2, 3].map((k) => Lq(0, 1.0 + k * 0.62, 1.75 + k * 0.62)), gone = Q(0, 5.2, 5.6); D.group(-2.55, 0, 1.75, { ry: 0.2 }, () => { const o = 1 - gone; D.group(0, 0, 0, { s: Math.max(0, pop(0, 0.5) * o) }, () => { D.box(0, 0, 0, 0.74, 0.07, 0.54, C.a); for (const s of [-1, 1]) { D.box(0, 0.05, s * 0.25, 0.74, 0.27, 0.045, C.a); D.box(s * 0.35, 0.05, 0, 0.045, 0.27, 0.5, C.a); } }); });
        inB.forEach((e, k) => { if (e > 0 && gone < 1) { const to = [-2.72 + (k % 2) * 0.34, 0.09, 1.66 + (k >> 1) * 0.2], p = K.hop([-3.75 + (k % 2 ? 0.2 : -0.2), k < 2 ? 1.15 : 0.7, 1.65], to, 0.75, e); item(k, p[0], p[1], p[2], (0.4 + 0.75 * Math.min(1, e * 2)) * (1 - gone), e * 6.28); } });
        D.tag('pay', -3.75, 1.95, 1.7, 0.42, show(1, 2.6, 4.2));
        /* the order: a small amber card that goes from place to place */
        const card = (p, y, s) => D.group(p[0], y, p[2], { ry: 0.4 + t * 0.8, s }, () => { D.box(0, 0, 0, 0.44, 0.56, 0.06, C.a, { e: 0.42, r: 0.03 }); for (const k of [0, 1, 2]) D.box(k === 2 ? -0.06 : 0, 0.39 - k * 0.12, 0.032, k === 2 ? 0.16 : 0.28, 0.045, 0.012, '#6d3f0e', { r: 0.004 }); }); { const e = Q(1, 0, 1.4), p = W.a.at(e), o = pop(0, 5.3, 0.6) * (1 - Q(1, 1.5, 1.9)); card(p, 0.25 + 0.28 * Math.sin(e * 3.14) + 0.04 * Math.sin(t * 3), o); }
        /* 2 operations: stock is held, then the order is released */
        D.group(-4.35, 0, -2.45, { ry: 0.32 }, () => { K.desk(0, 0.35, { w: 1.7, c: C.cream }); K.screen(-0.1, 0.2, { s: 0.62 }, () => {}); D.group(-0.1, 0.55, 0.36, { s: 0.62 }, () => { [0, 1, 2, 3].forEach((k) => { const on = Q(1, 1.6 + k * 0.18, 2.0 + k * 0.18); D.box(-0.5 + k * 0.33, 0.62, -0.18, 0.26, 0.14 + 0.38 * on, 0.03, on > 0.5 ? C.a : '#41524b', { e: 0.35 * on, r: 0.01 }); }); }); K.man(-0.1, -0.62, { c: '#3f8a72', up: show(1, 1.5, 3.8) }); D.box(0.55, 0.55, 0.42, 0.3, 0.05, 0.22, C.dark); });
        const held = Q(1, 1.7, 2.1) * (1 - Q(1, 3.6, 4.0)); D.group(-2.45, 0, -3.0, { ry: 0.3 }, () => { D.box(0, 0, 0, 0.95, 0.14, 0.75, C.wood); for (const k of [0, 1, 2, 3]) item(k, -0.26 + (k % 2) * 0.5, 0.14, -0.14 + (k >> 1) * 0.3, 0.95); if (held > 0.02) { const y = 0.95 + 0.4 * (1 - held); D.box(0, y, 0, 0.36, 0.3, 0.14, C.a, { e: 0.2, r: 0.05 }); for (const s of [-1, 1]) D.cyl(s * 0.11, y + 0.27, 0, 0.03, 0.17, C.cream); D.box(0, y + 0.42, 0, 0.28, 0.06, 0.06, C.cream, { r: 0.03 }); } }); if (held > 0.02) K.beads(-2.45, 0.08, -3.0, 0.82, 15, 15, C.a);
        D.tag('hold', -2.45, 1.55, -3.0, 0.40, show(1, 1.5, 3.3)); D.tag('rel', -3.9, 1.75, -2.2, 0.42, show(1, 3.7, 5.2));
        /* 3 the warehouse: shelves, picking, the scale */
        const got = [0, 1, 2, 3].map((k) => Lq(2, 1.5 + k * 0.85, 2.1 + k * 0.85)), xs = [-0.55, 0.35, 1.2, 2.05]; for (const [r, z] of [[0, -3.7], [1, -2.55]]) D.group(0.75, 0, z, {}, () => { for (const x of [-1.5, -0.5, 0.5, 1.5]) D.box(x, 0, 0, 0.07, 1.45 - r * 0.45, 0.5, C.dark, { r: 0.015 }); for (const y of [0.18, 0.62, 1.05].slice(0, 3 - r)) D.box(0, y, 0, 3.1, 0.06, 0.56, C.cream, { r: 0.02 }); for (let y = 0; y < 3 - r; y++) for (let x = 0; x < 8; x++) { const k = (x * 5 + y * 3 + r) % 4, sl = r === 1 && y === 1 && [0, 3, 5, 7].includes(x); if (!sl) D.box(-1.32 + x * 0.377, 0.21 + y * 0.44, 0, 0.27, 0.2 + ((x * 7 + y) % 3) * 0.035, 0.34, col[k], { r: 0.03 }); } });
        const wx = -0.75 + 2.8 * Lq(2, 0.9, 4.6) - 0.35 * Q(2, 5.0, 5.6), wz = -1.55, moving = q.T > q.s0[2] + 0.9 && q.T < q.s0[2] + 4.6, out = Q(3, 0, 1.0), cx = wx + 0.55 + out * 1.1, cz = -1.25 + out * 0.25; K.man(wx - 0.1 + out * 1.0, wz + out * 0.2, { ry: 1.2, c: '#3f8a72', walk: moving || (out > 0 && out < 1) ? t : 0, both: 1, up: 0.5 });
        D.group(cx, 0, cz, {}, () => { D.box(0, 0.16, 0, 0.92, 0.07, 0.56, C.dark); for (const s of [-1, 1]) { D.box(0, 0.22, s * 0.26, 0.92, 0.2, 0.035, C.cream); D.box(s * 0.44, 0.22, 0, 0.035, 0.2, 0.52, C.cream); for (const k of [-1, 1]) D.group(s * 0.34, 0.08, k * 0.22, { rx: Math.PI / 2 }, () => D.cyl(0, -0.03, 0, 0.085, 0.06, '#17191b')); } });
        const wg = Q(2, 5.3, 6.0) * (1 - Q(2, 7.4, 7.9)); got.forEach((e, k) => { if (e <= 0) return; const a = Q(3, 1.2 + k * 0.25, 1.75 + k * 0.25), T = [cx - 0.27 + (k % 2) * 0.5, 0.24, cz - 0.1 + (k >> 1) * 0.22]; let p = K.hop([xs[k], 0.72, -2.4], T, 0.5, e); if (k === 0 && wg > 0) p = K.hop(T, [2.95, 0.62, -2.35], 0.6, wg); if (a > 0) p = K.hop(T, [4.3 - 0.13 + (k % 2) * 0.26, 0.62, -1.55 + (k >> 1) * 0.16], 0.7, a); if (Q(3, 2.4, 2.8) < 0.99) item(k, p[0], p[1], p[2], 0.95); });
        [0, 1, 2, 3].forEach((k) => { if (got[k] <= 0) item(k, xs[k], 0.7, -2.42, 0.95); });
        D.group(2.95, 0, -2.35, {}, () => { D.box(0, 0, 0, 0.62, 0.42, 0.5, C.cream); D.cyl(0, 0.42, 0, 0.07, 0.1, C.dark); D.cyl(0, 0.51, 0, 0.32, 0.06, '#d8d2c4', { g: 0.8 }); D.box(0, 0.1, 0.26, 0.36, 0.2, 0.02, C.lamp, { e: 0.3 + 0.4 * wg, r: 0.01 }); });
        D.tag('60', 2.95, 1.15, -2.35, 0.42, show(2, 5.9, 6.55, 0.2)); D.tag('light', 2.95, 1.60, -2.35, 0.36, show(2, 6.5, 8.0)); D.tag('57', 2.95, 1.12, -2.35, 0.46, show(2, 6.7, 8.0, 0.2));
        /* 4 packing: into the box, checked, closed */
        K.desk(4.3, -1.5, { w: 1.9, d: 0.95, h: 0.6 }); K.man(4.5, -2.45, { c: '#3f8a72', up: show(3, 1.2, 3.6), both: 1 }); D.box(5.3, 0, -2.6, 0.5, 0.5, 0.5, C.box); D.box(5.65, 0, -2.0, 0.4, 0.36, 0.4, C.box); D.box(5.3, 0.5, -2.6, 0.38, 0.34, 0.38, C.box);
        const cl = Q(3, 2.4, 2.9), ship = Q(3, 4.4, 5.2), ride = Q(4, 0.9, 5.2), RP = W.d.at(ride), done = Q(4, 5.4, 6.0), stop = [-2.45, 0, 2.6];
        if (cl < 1) D.group(4.3, 0.6, -1.5, {}, () => { for (const s of [-1, 1]) { D.box(0, 0, s * 0.24, 0.62, 0.42, 0.03, C.box, { r: 0.01 }); D.box(s * 0.3, 0, 0, 0.03, 0.42, 0.46, C.box, { r: 0.01 }); D.group(0, 0.42, s * 0.25, { rx: s * (2.2 - 2.2 * cl) }, () => D.box(0, 0, -s * 0.12, 0.62, 0.02, 0.24, C.box, { r: 0.006 })); } D.box(0, 0, 0, 0.6, 0.03, 0.46, C.box); });
        D.tag('ok', 4.3, 1.45, -1.5, 0.52, show(3, 3.0, 4.6));
        /* 5 the ride to the door, while the customer's page moves on by itself */
        const sc = [4.72 + (RP[0] - 4.7), 0, 0.2 + (RP[2] + 0.1) - 0.2], go = Q(4, 0.5, 0.9); D.group(RP[0], 0, RP[2], { ry: RP[3], s: 0.95 }, () => { D.group(0, 0.03 * Math.abs(Math.sin(t * 14)) * (ride > 0 && ride < 1 ? 1 : 0), 0, {}, () => { for (const z of [-0.42, 0.45]) D.group(0, 0.15, z, { rz: Math.PI / 2 }, () => { D.cyl(0, -0.045, 0, 0.16, 0.09, '#17191b'); D.cyl(0, -0.05, 0, 0.07, 0.1, C.cream); }); D.box(0, 0.16, 0, 0.24, 0.1, 0.72, C.a); D.box(0, 0.24, -0.26, 0.26, 0.24, 0.42, C.a); D.box(0, 0.47, -0.12, 0.24, 0.07, 0.4, '#17191b'); D.box(0, 0.2, 0.36, 0.2, 0.52, 0.09, C.a, { rx: -0.22 }); D.box(0, 0.76, 0.27, 0.5, 0.05, 0.06, '#17191b'); D.ball(0, 0.62, 0.36, 0.07, C.lamp, { e: 0.8 }); }); D.group(0, 0.42, -0.06, { s: 0.92 }, () => { D.cyl(0, 0, 0, 0.19, 0.5, C.cream, { tp: 0.66, r: 0.09 }); D.ball(0, 0.68, 0, 0.16, '#e9b58d'); D.egg(0, 0.75, -0.02, 0.185, 0.15, 0.19, C.a); for (const s of [-1, 1]) D.group(s * 0.15, 0.42, 0.04, { rx: -1.1, rz: s * 0.1 }, () => D.cyl(0, -0.3, 0, 0.05, 0.3, C.cream)); }); });
        if (cl >= 1) { let p, s = 1, ry = 0; if (ride <= 0 && go <= 0) p = K.hop([4.3, 0.6, -1.5], [4.2, 0.52, -0.42], 0.6, ship); else { const b = [RP[0] - Math.sin(RP[3]) * 0.42, 0.52, RP[2] - Math.cos(RP[3]) * 0.42]; if (go < 1 && ride <= 0) b[1] = 0.52; p = done > 0 ? K.hop(b, [stop[0], 0, stop[2] - 0.35], 0.5, done) : b; ry = RP[3]; } const rt = Q(5, 0.3, 2.0), up = Q(5, 0, 0.3); if (rt > 0 || up > 0) { const r = W.r.at(rt); p = [r[0], 0.06 + 0.3 * Math.sin(rt * 3.14), r[2]]; ry = 0.5 * rt; const L = K.hop([stop[0], 0, stop[2] - 0.35], [r[0], p[1], r[2]], 0, up); p = L; if (rt >= 1) p = [0.12 + 0.55 * Q(5, 1.9, 2.4), 0.06 + 0.5 * Q(5, 1.9, 2.4), 1.4 - 0.15 * Q(5, 1.9, 2.4)]; } parcel(p[0], p[1], p[2], s, { ry }); }
        D.tag('code', -2.3, 1.45, 2.9, 0.50, show(4, 5.7, 7.5)); D.tag('ok', -3.75, 1.95, 1.55, 0.48, show(4, 6.3, 7.5));
        /* 6 a return: checked by the warehouse, then paid by finance */
        K.desk(0.7, 1.25, { w: 1.35, d: 0.75, h: 0.55 }); K.man(0.6, 0.5, { c: '#3f8a72', up: show(5, 2.2, 3.6) }); const look = show(5, 2.4, 3.5); if (look > 0) D.group(0.75 + 0.22 * Math.sin(t * 3), 1.25, 1.55, { rx: -0.2, s: look }, () => { for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283; D.ball(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0, 0.04, C.a, { e: 0.3 }); } D.box(0.24, -0.42, 0, 0.07, 0.26, 0.07, C.dark, { rz: 0.7 }); }); D.tag('ok', 0.7, 1.55, 1.25, 0.46, show(5, 3.4, 4.9));
        K.desk(2.75, 1.3, { w: 1.3, d: 0.7, h: 0.55, c: '#dccfb8' }); K.man(2.75, 0.55, { c: '#8a6a3f', up: show(5, 3.6, 5.2) }); for (const [x, n] of [[2.45, 5], [2.72, 3], [3.0, 6]]) for (let k = 0; k < n; k++) D.cyl(x, 0.55 + k * 0.06, 1.35, 0.11, 0.055, C.a, { g: 0.9, r: 0.015 });
        for (let k = 0; k < 4; k++) { const e = Lq(5, 4.2 + k * 0.16, 5.6 + k * 0.16), p = W.m.at(q.E(e)); if (e > 0 && e < 1) D.group(p[0], 0.32 + 0.35 * Math.sin(e * 3.14), p[2], { rz: 1.2, ry: t * 5 }, () => D.cyl(0, -0.03, 0, 0.14, 0.055, C.a, { g: 0.9, e: 0.25, r: 0.015 })); } D.tag('back', -3.0, 1.35, 2.7, 0.44, show(5, 5.6, 7.3));
        K.tree(5.8, 2.6, 0.9); K.tree(5.5, 3.7, 0.7); K.tree(-1.5, -3.7, 0.8); K.tree(-5.8, -3.7, 0.9); K.tree(-5.9, -1.0, 0.7);
      } };
  }
  scenes() { return this.inside(1, [{ nodes: [ { s: 'slab', at: [-3.7, 0, -2.7], w: 1.7, h: 1.05, d: 0.16 }, { s: 'screens', n: 6, gap: 0.82, at: [2.1, 0, -2.7], w: 0.58, h: 0.82, d: 0.13, reach: 2.4 }, { s: 'slab', at: [-0.6, 0, 0.1], w: 4.3, h: 0.42, d: 1.05, reach: 2.2 }, { s: 'ball', at: [4.2, 0, 0.1], r: 0.42 }, { s: 'store', tint: -0.9, at: [-3.3, 0, 2.9], r: 0.78, h: 1.0 }, { s: 'clock', tint: -0.9, at: [0.4, 0, 2.9], r: 0.5 }, { s: 'store', tint: -0.9, at: [3.8, 0, 2.9], r: 0.52, h: 0.7 } ],
      links: [[0, 2, { both: 1 }], [1, 2, { both: 1 }], [2, 3, { both: 1 }], [2, 4, { both: 1 }], [2, 6, { both: 1 }], [6, 5], [5, 4]],
      path: [[0, 0.7, 1.1], [2, 0.5, 1.1], [4, 0.9, 1.0], [2, 0.3, 1.1], [6, 0.7, 1.1], [2, 0.3, 1.1], [1, 1.2, 1.1], [2, 0.3, 1.0], [0, 0.6, 0]] },
{ pr: 0.17, nodes: [ [-4.5,-2.9],[-1.5,-2.9],[1.5,-2.9],[4.5,-2.9],[4.5,0],[1.5,0],[-1.5,0],[-4.5,0],[-4.5,2.9],[-1.5,2.9],[1.5,2.9],[4.5,2.9] ].map(([x, z], i) => ({ s: 'ball', at: [x, 0, z], r: i === 11 ? 0.42 : 0.31, reach: 0.95, tint: i === 11 ? 0.55 : 0 })).concat([[0,-3.75],[3.0,-1.45],[0,-1.0],[-3.0,-1.0],[3.0,1.95],[-3.0,-3.75]].map(([x, z]) => ({ s: 'ball', at: [x, 0, z], r: 0.16, reach: 0.6 }))),
      links: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[1,12,{n:1}],[12,2,{n:1}],[3,13,{n:1}],[5,14,{n:1}],[6,15,{n:1}],[10,16,{n:1}],[0,17,{n:1}]],
      path: [[0,.5,.7],[1,.3,.7],[2,.3,.7],[3,.4,.7],[4,.3,.7],[5,.3,.7],[6,.5,.7],[7,.3,.7],[8,.3,.7],[9,.3,.7],[10,.5,.9],[11,1.4,0]] },
{ nodes: [ { s: 'ball', at: [-4.2, 0, -1.9], r: 0.4 }, { s: 'ball', at: [-4.2, 0, 1.9], r: 0.4 }, { s: 'lock', tint: -0.75, at: [0, 0, 0], w: 1.25, h: 0.55, d: 1.25, r: 1.35, reach: 1.5 }, { s: 'slab', at: [4.1, 0, -1.9], w: 1.5, h: 0.6, d: 1.1, tint: 0.5 }, { s: 'slab', at: [4.1, 0, 1.9], w: 1.5, h: 0.22, d: 1.1 } ],
      links: [[0, 2], [1, 2], [2, 3], [2, 4]],
      path: [[0, 0.8, 1.5], [2, 1.3, 1.4], [3, 3.6, 0]], path2: [[1, 0.9, 1.0], [[-2.3, 0.75, 1.05], 1.9, 0.7], [2, 0.7, 1.2], [4, 1.7, 0]] }]); }
  /* how each shape is lit and filmed */
  pal() {
    const base = { yaw: 0, pitch: 0.2, D: 14, R: 2.4, at: [0, 0, 0], S: 4.6, fy: -2.5, fa: 1, gloss: 0.34, wire: 0, ap: 0.010, foc: 0, fog0: 15, fog1: 30, expo: 1.0, sm: 1, key: [1.0, 0.95, 0.87], mt: [0.0, 0.85], sway: 0.20 };
    return [
      { bg: [0.066, 0.075, 0.082], pool: [0.185, 0.205, 0.215], ca: [0.80, 0.76, 0.68], cb: [0.86, 0.42, 0.20], rim: [0.55, 0.70, 0.80], yaw: -0.30, pitch: 0.16, D: 12, R: 4.4, at: [0, 0.2, -1], S: 9.5, fy: -3.1, ap: 0.020, foc: -1.5, fog0: 13, fog1: 23, wire: 0.10 },
      { bg: [0.040, 0.078, 0.070], pool: [0.115, 0.225, 0.195], ca: [0.80, 0.76, 0.67], cb: [0.93, 0.44, 0.17], rim: [0.45, 0.85, 0.72], yaw: -0.62, pitch: 0.20, D: 14, R: 3.45, S: 6.0, fy: -2.05 },
      { bg: [0.074, 0.046, 0.068], pool: [0.215, 0.115, 0.170], ca: [0.84, 0.79, 0.72], cb: [0.98, 0.34, 0.20], rim: [1.0, 0.45, 0.62], yaw: 0.10, pitch: 0.34, D: 14, R: 2.9, S: 7.2, fy: -2.35, gloss: 0.3 },
      { bg: [0.058, 0.074, 0.042], pool: [0.170, 0.215, 0.115], ca: [0.27, 0.46, 0.20], cb: [0.95, 0.80, 0.42], rim: [0.78, 0.95, 0.52], yaw: 0.25, pitch: 0.34, D: 13, R: 2.5, S: 4.6, fy: -2.3, mt: [0.0, 0.35], at: [0, -0.1, 0] },
      { bg: [0.044, 0.060, 0.098], pool: [0.130, 0.170, 0.270], ca: [0.66, 0.72, 0.80], cb: [1.0, 0.26, 0.16], rim: [0.45, 0.62, 1.0], yaw: 0, pitch: 0.18, D: 14, R: 3.1, S: 5.0, fy: -2.9, mt: [0.55, 0.4] },
      { bg: [0.070, 0.064, 0.060], pool: [0.215, 0.190, 0.160], ca: [0.80, 0.75, 0.66], cb: [0.94, 0.54, 0.22], rim: [0.90, 0.72, 0.50], marks: 1, sway: 0.03, yaw: 0, pitch: 0.15, D: 15, R: 4.4, S: 8.6, fy: -9, fa: 0, gloss: 0, ap: 0.006, fog0: 19, fog1: 30, mt: [0.05, 0.85] },
      { bg: [0.036, 0.066, 0.076], pool: [0.100, 0.190, 0.210], ca: [0.80, 0.77, 0.70], cb: [0.95, 0.52, 0.21], rim: [0.42, 0.80, 0.92], marks: 1, sway: 0, yaw: 0, pitch: 0, D: 15, R: 4.4, S: 8.6, fy: -9, fa: 0, gloss: 0, ap: 0.008, fog0: 19, fog1: 30, mt: [0.05, 0.85] },
      { bg: [0.090, 0.060, 0.044], pool: [0.300, 0.165, 0.095], ca: [0.84, 0.76, 0.64], cb: [0.95, 0.50, 0.20], rim: [1.0, 0.62, 0.34], yaw: 0, pitch: 0.0, D: 12, R: 2.9, S: 4.4, fy: -4, fa: 0, gloss: 0, mt: [0.2, 0.85] },
    ].map((s, k) => Object.assign({}, base, { k, T: [9,4.9,1.6,2.6,6.6,4,3,3][k], ph: [1,0.72,0.92,1.05,0.95,0.62,0.92,1][k], full: k === 0 }, s));
  }
  /* the home page: portrait, skills, internship, three projects, education, contact, then the internship's two other shapes */
  home() {
    const p = this.pal(), mk = (b, o) => Object.assign({}, b, o);
    const top = mk(p[0], { T: 9, wire: 0, wait: 1, sway: 0, full: false, bg: [0.050, 0.056, 0.063], pool: [0.150, 0.162, 0.176] });
    const ring = mk(p[1], { k: 9, T: 3, ph: 0.80, yaw: -0.30, pitch: 0.16, R: 3.15, S: 5.4, fy: -2.9, ca: [0.93, 0.88, 0.80], cb: [0.98, 0.66, 0.27], mt: [0.0, 0.88] });
    const chat = mk(p[1], { k: 10, T: 3.2, ph: 0.80, yaw: -0.24, pitch: 0.10, R: 3.25, at: [-0.15, 0.28, 0], S: 5.0, fy: -2.75, ca: [0.86, 0.82, 0.74] });
    return [top, p[6], p[1], p[2], p[3], p[4], p[5], p[7], ring, chat];
  }
  /* a project page: its own shape first, then three design diagrams, then the calm wave */
  inside(k, dias) { const p = this.pal(), b = p[k], w = { bg: b.bg, pool: b.pool, cb: b.cb, rim: b.rim, key: b.key }; const base = Object.assign({}, b, { k: 8, T: 2.2, ph: 0.83, full: false, yaw: -0.24, pitch: 0.62, D: 26, R: 4.1, S: 8.2, at: [0, 0.2, 0], fy: -0.06, fa: 0.72, gloss: 0.26, wire: 0, ap: 0.004, foc: 0, fog0: 34, fog1: 52, ca: k === 3 ? [0.62, 0.70, 0.52] : b.ca }); return [Object.assign({}, p[0], w, { T: 9, wire: 0, wait: 1, sway: 0 }), ...dias.map((d) => Object.assign({}, base, d.cam || {}, { dia: d })), Object.assign({}, p[0], w, { T: 9, wire: 0.05 })]; }

  /* ---------- the sculpture: thousands of lit spheres that take a new shape for each section ---------- */
  sculpture(cv, count) {
    const gl = cv.getContext('webgl2', { alpha: false, antialias: true, depth: true, powerPreference: 'high-performance' }); if (!gl) return null;
    const full = gl.getExtension('EXT_color_buffer_float'), half = full || gl.getExtension('EXT_color_buffer_half_float'); if (!half) return null;
    const W = 128, HT = Math.ceil(count / W), N = W * HT, self = this, par = gl.getExtension('KHR_parallel_shader_compile');
    // a program starts building here and is asked for its result only when it is needed, so the page does not wait for it
    const HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}\nfloat bump(float x){return exp(-x*x);}\nmat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}\n';
    const prog = (v, f) => { const p = gl.createProgram(), sh = []; for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, HEAD + s); gl.compileShader(o); gl.attachShader(p, o); sh.push(o); } gl.linkProgram(p); return { p, sh, u: null }; };
    const settle = (g) => { if (g.u) return g; if (!gl.getProgramParameter(g.p, gl.LINK_STATUS)) self.err = (self.err || '') + g.sh.map((o) => gl.getShaderInfoLog(o) || '').join('\n') + gl.getProgramInfoLog(g.p); const u = (g.u = {}), n = gl.getProgramParameter(g.p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(g.p, i); u[a.name.replace('[0]', '')] = [gl.getUniformLocation(g.p, a.name), a.type]; } return g; };
    const use = (g) => { settle(g); gl.useProgram(g.p); return g; };
    const put = (g, o) => { let unit = 0; for (const k in g.u) { const [l, t] = g.u[k], v = o[k]; if (v === undefined) continue; if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); } else if (t === gl.FLOAT) v.length ? gl.uniform1fv(l, v) : gl.uniform1f(l, v); else if (t === gl.INT) gl.uniform1i(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2f(l, v[0], v[1]); else if (t === gl.FLOAT_VEC3) gl.uniform3f(l, v[0], v[1], v[2]); else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else if (t === gl.FLOAT_MAT3) gl.uniformMatrix3fv(l, false, v); } };

    /* the portrait: his photo on a real relief. The head turns more than the shoulders. gone() says where it is spheres (1) and where it is the photo (0) */
    const BUST = `uniform sampler2D FD;uniform vec4 bc;uniform mat3 bb;uniform vec3 be;uniform vec2 bs;uniform float lv,lo;
float gone(vec2 u,float t){float e=mix(1.20,.872,lo);return clamp(max(ss(-.095,.095,u.y+.016*sin(u.x*9.+t*.7)-e),lv),0.,1.);}
vec3 bust(vec2 u,float up){vec3 X=bb[0],Y=bb[1],Z=bb[2];float z=(textureLod(FD,u,0.).r*130.-90.)/400.*bc.w+up;vec3 Q=bc.xyz+(X*(u.x-.5)+Y*(.5-u.y))*bc.w,e=Q-be,P=Q+e*(z/dot(e,Z));
float k=mix(.26,1.,ss(.62,.43,u.y)),a=bs.x*k,b=bs.y*k;vec3 o=bc.xyz-Z*.15*bc.w,v=P-o;v=vec3(dot(v,X),dot(v,Y),dot(v,Z));v=vec3(v.x*cos(a)+v.z*sin(a),v.y,v.z*cos(a)-v.x*sin(a));v=vec3(v.x,v.y*cos(b)+v.z*sin(b),v.z*cos(b)-v.y*sin(b));return o+X*v.x+Y*v.y+Z*v.z;}`;

    /* where every sphere wants to be, one small program for each shape.
       p place, s size, m tint; c the point the cursor acts on, w how far it may bend, h how far it may turn as one solid piece (below 0: each sphere by itself), e how much it swings like a string */
    const NEED = {
      5: `uniform vec4 nd[28];uniform float us,cp;/* nd: x y chosen lit */
vec2 plat(int i){return (i<3?nd[i].xy:nd[2].xy*2.-nd[1].xy)-vec2(0.,1.10*us);}
/* height of the ground at x between platform i and the next one: platform, nine steps, platform */
float ground(int i,float x,out float hop){vec2 A=plat(i),Z=plat(i+1);float a=A.x+1.02*us,z=Z.x-1.02*us;hop=0.;if(x<=a)return A.y;if(x>=z)return Z.y;float q=(x-a)/(z-a)*8.;hop=abs(sin(3.14159*fract(q)));return mix(A.y,Z.y,(floor(q)+1.)/9.);}
vec4 climber(float x){if(x<0.){vec2 A=plat(0);return vec4(A.x,A.y+x*x*7.*us,.86*us,ss(-1.,-.75,x));}int i=int(min(x,2.));float f=x-float(i);vec2 A=plat(i),Z=plat(i+1);float h;float X=mix(A.x,Z.x,f);float y=ground(i,X,h);return vec4(X,y+h*.24*us,.86*us,ss(2.95,2.6,x));}`,
      6: `uniform vec4 nd[28];uniform float us,cp;`,
      8: `uniform vec4 pw[128];uniform vec4 pn;uniform int w;
vec4 way(int w,int j,float t){int o=w*64+j*32;int n=int(w==0?(j==0?pn.x:pn.y):(j==0?pn.z:pn.w));if(n<2)return vec4(0.,-90.,0.,0.);
float L=pw[o+n-1].w,q=mod(t,L);vec3 r=pw[o].xyz;for(int i=0;i<n-1;i++){vec4 a=pw[o+i],b=pw[o+i+1];if(q>=a.w&&q<=b.w){float f=(q-a.w)/max(b.w-a.w,.001);r=mix(a.xyz,b.xyz,f*f*(3.-2.*f));}}
return vec4(r,ss(0.,.35,q)*ss(L,L-.35,q));}`,
      11: `${BUST}
uniform float wy,hb,og2,wx;uniform vec4 og,ob;uniform vec3 lp;uniform vec4 tr[24];/* og: ring size, two tilts, how much is drawn; ob: angle of the bright sphere, glow, height, start angle; tr: the pearls behind it */`,
    };
    const FORM = {
      /* the calm sea of the project pages */
      0: `float T=mod(t-3.,34.);
 float w1=.50*sin(a.x*.58-t*.8)+.36*sin(a.z*.85+a.x*.28+t*.55)+.15*sin(a.x*1.6-a.z*1.2-t*1.25);
 vec2 h=a.xz-vec2(2.2,-1.6);float r=length(h);float w2=.80*exp(-r*r*.10)*cos(r*1.75-t*1.7)+.1*sin(a.x-t);
 float w3=.85*sin(length(a.xz-vec2(-7.,3.))*.9-t*1.3)*.8;
 float s1=ss(8.,12.,T)*(1.-ss(17.,21.,T)),s2=ss(18.,22.,T)*(1.-ss(27.,30.,T));
 o.p.y=w1*(1.-s1)*(1.-s2)+w2*s1+w3*s2;o.m=ss(.42,1.05,o.p.y);`,
      1: `float u=fract(t/12.)*7.;float x0=(floor(u)+ss(.40,1.,fract(u))-3.5)*1.62;
 if(b.x<.5){float g=bump((a.x-x0)*1.25);float R=1.30*(1.+.15*g),r=.20*(1.+.35*g);float th=a.y+t*.16*(mod(b.y,2.)<.5?1.:-1.),ph=a.z+t*.35;
  float q=R+r*cos(ph);o.p=vec3(a.x+r*sin(ph),q*cos(th),q*sin(th));o.m=g*.95;o.s*=1.+.22*g;o.c=vec3(a.x,0.,0.);o.w=.45;o.h=1.;}
 else if(b.x<1.5){float x=mod(a.x+t*.85,12.4)-6.2;float th=a.y+x*.8+t*.2;float r=a.z*(1.+.25*sin(x*2.1-t));r+=.62*bump((x-x0)*1.7)*(1.-.3*fract(a.y*.618));o.p=vec3(x,r*cos(th),r*sin(th));o.s*=ss(5.9,4.5,abs(x))*(1.-.96*bump((x-x0)*1.9));o.m=.6*bump((x-x0)*1.6);o.w=.45;}
 else{vec3 n=vec3(0);if(b.x>2.5){float q=a.y+t*(.7+b.z);n=vec3(.16*sin(q*2.+a.z*2.),cos(q),sin(q))*(.52+.10*sin(a.z*5.));}
  o.p=vec3(x0,0.,0.)+n;o.s*=ss(0.,.35,u)*ss(7.,6.7,u);o.m=b.x>2.5?1.05:1.30;o.c=vec3(x0,0.,0.);o.w=.45;o.h=0.;}`,
      2: `float C=5.2,q=mod(t,C);float f=fract(t/1.55);float bt=bump((f-.10)/.055)+.62*bump((f-.31)/.07);
 if(b.x<.5){float f1=fract((t-b.y*.10)/1.55);float g=bump((f1-.10)/.055)+.62*bump((f1-.31)/.07);o.p*=1.+.075*g;o.m=.10+.62*g*ss(2.4,.2,b.y);o.p.xz=rt(.5*sin(t*.32)-.12)*o.p.xz;o.p.y+=.05*sin(t*.9);o.c=vec3(0.,.42,0.);o.w=.30;o.h=1.;}
 else if(b.x<1.5){float r=length(a.xz);float w=bump((r-q*2.1)*1.9)*ss(7.4,2.,r);float g=bump((r-f*3.4)*2.4)*ss(3.6,.4,r);o.p.y+=.62*w+.16*g+.03*sin(a.x*2.+t)*sin(a.z*2.-t);o.m=w*1.06+g*.3;o.s*=(1.+.55*w)*ss(5.0,2.9,r);o.w=.8;}
 else{float on=step(abs(mod(floor(t/C),5.)-b.y),.5);float r=length(a.xz),hit=r/2.1;float e=on*ss(hit,hit+1.7,q);vec2 d=normalize(a.xz);float rr=mix(r,1.0,e);o.p.xz=rt(e*.5)*d*rr;o.p.y=a.y+.30+.04*sin(t*2.+b.y);o.m=.35+on*.98*ss(hit-.1,hit+.15,q);o.s*=ss(C,C-.35,q*on)*(on>.5?1.:ss(0.,.5,q));o.w=.5;}`,
      3: `float gr=c.w;vec3 w=vec3(sin(t*.85+b.z*1.7),.55*sin(t*1.15+b.z*2.3),cos(t*.7+b.z*1.1));o.p+=w*gr*gr*.17;
 float h=max(0.,a.y+2.1);o.p.x+=.022*h*h*sin(t*.55);o.p.xz=rt(.42*sin(t*.22)+.1)*o.p.xz;
 float f=fract(t/5.2)*1.55-.12;float g=bump((b.y-f)*8.);o.m=b.x<.5?.05+.34*g:.34+.80*g;o.s*=1.+(b.x<.5?.15:.5)*g;o.w=.12+1.05*gr;o.e=.35*gr;`,
      4: `float C=10.,q=mod(t,C);float al=ss(.3,.8,q)*(1.-ss(8.6,9.6,q)),ct=ss(2.8,4.4,q)*(1.-ss(8.8,9.8,q));o.w=.9;
 if(b.x<.5){float at=c.y;vec3 n=b.yzw;float br=1.+.05*sin(t*1.7+c.x*2.);if(at>.5){n*=1.+.10*al*(1.-ct)*sin(t*19.+c.w*30.)*c.w+.12*al;o.m=al*(1.12+.25*sin(t*7.)*(1.-ct));}else o.m=.0+.30*bump((fract(t*.21+c.x*.137)-.5)*7.);o.p=a.xyz+n*br;o.c=a.xyz;o.h=0.;}
 else if(b.x<1.5){float at=c.z;float u=fract(c.x+t*(.05+.03*fract(c.y*.37))*(1.+at*al*(1.-ct)*2.));o.p=mix(a.xyz,b.yzw,u);o.p.y-=.10*sin(3.1416*u);o.s*=ss(0.,.12,u)*ss(1.,.88,u)*(1.+.9*bump((fract(c.y*.31+t*.22)-u)*9.))*(1.-.75*at*ct);o.m=at*al*(1.-ct)*1.1+.45*bump((fract(c.y*.31+t*.22)-u)*9.);}
 else{float th=b.y+t*.6;float R=mix(3.4,1.02,ct)+b.z*.06;vec3 n=vec3(cos(th),b.z*.085,sin(th));n.xy=rt(.45)*n.xy;o.p=a.xyz+n*vec3(R,1.,R);o.s*=ct;o.m=.0;o.c=a.xyz;o.h=0.;}
 o.p.xz=rt(t*.11)*o.p.xz;o.c.xz=rt(t*.11)*o.c.xz;`,
      /* cap, trophy and certificates on rising platforms; the bright sphere climbs from one to the next */
      5: `float U=us;vec4 B0=climber(cp);
 if(b.x<.5){int i=int(b.y);float w=nd[i].w;vec3 p=a.xyz;p.x+=b.z*.16*sin(t*1.6+b.z*2.);p.z+=b.z*.10*cos(t*1.3);p.xz=rt((i==2?.34:.52)*sin(t*.42+b.y*1.3)+(i==0?.2:0.))*p.xz;float g=bump((a.y-(fract(t/3.)*3.4-1.7))*2.2)*w;
  o.c=vec3(nd[i].xy,0.)+vec3(0.,(.13*w+.03*sin(t*1.2+b.y))*U,0.);o.p=o.c+p*U*(1.+.07*w);o.m=c.z<-.05?c.z:min(1.,mix(c.z,max(c.z,.26),w)+.62*g);o.s*=U*(1.+.12*g);o.w=.10;o.h=1.;}
 else if(b.x<1.5){int i=int(b.y);float w=nd[i].w;vec2 A=plat(i);float wv=bump((a.x-fract(t/2.2)*1.5)*4.)*w;o.p=vec3(A.x+a.x*cos(a.y+t*.12)*U,A.y+(a.z+.045*wv)*U,a.x*sin(a.y+t*.12)*U);o.m=max(wv*.8,c.z*(.25+.75*w));o.s*=U*(1.+.25*wv);o.w=0.;}
 else if(b.x<2.5){int i=int(b.y);vec2 A=plat(i),Z=plat(i+1);float x0=A.x+1.02*U,x1=Z.x-1.02*U,W=(x1-x0)/8.;float q=b.z;vec3 p=vec3(x0+(q+.5+(a.x-.5)*.80)*W,mix(A.y,Z.y,(q+1.)/9.),mix(.30,1.32,a.y)*U);float g=bump((p.x-B0.x)/(W*.62))*step(abs(p.y-B0.y),.75*U)*B0.w;float done=ss(.4,-.4,(p.x-B0.x)/W);p.y-=.05*U*g;o.p=p;o.s*=U*(1.+.18*g);o.m=max(g,.16*done);o.c=vec3(x0+(q+.5)*W,mix(A.y,Z.y,(q+1.)/9.),.81*U);o.w=.40;o.h=0.;o.e=.5;}
 else if(b.x<3.5){int i=int(b.y);vec2 A=plat(i),Z=plat(i+1);float u=a.x;o.p=vec3(mix(A.x,Z.x,u),mix(A.y,Z.y,ss(.12,.88,u))+(1.02+.05*sin(u*6.28+t))*U,-1.0*U);o.s*=U;float g=bump((o.p.x-B0.x)/U*.9)*B0.w;o.m=.9*g;o.w=1.1*sin(3.14159*u);o.e=1.;}
 else if(b.x<4.5){int i=int(b.y);float w=nd[i].w;float th=a.x+t*.9;vec3 n=vec3(cos(th),a.y*.035,sin(th))*1.36;n.yz=rt(.36)*n.yz;n.xy=rt(b.y<.5?.22:-.20)*n.xy;o.c=vec3(nd[i].xy,0.);o.p=o.c+n*U;o.s*=U*w;float dl=mod(t*1.7-th,6.28318);o.m=.95*exp(-dl*1.2);o.w=.10;o.h=1.;}
 else if(b.x<5.5){o.p=B0.xyz+vec3(0.,.17*U,0.);o.s*=U*B0.w;o.m=1.32;o.w=0.;}
 else if(b.x<6.5){vec4 P=climber(cp-a.x*.11);o.p=P.xyz+vec3(b.yzw-.5)*.20*U+vec3(0.,.17*U,0.);o.s*=U*P.w*(1.-a.x)*min(1.,distance(P.xy,B0.xy)/(.12*U));o.m=1.02;o.w=0.;}
 else{o.p=a.xyz+vec3(.2*sin(t*.3+b.y*9.),.25*sin(t*.24+b.z*9.),0.);o.m=-.2;}`,
      /* skills stand in two matching columns, each one a cable into the ring; the chosen project rises from its seat into the middle. Cables are held at both ends */
      6: `vec2 C=nd[24].xy;float U=us,V=cp,mid=(nd[0].y+nd[9].y)*.5,hf=max(.01,(nd[0].y-nd[9].y)*.5);o.w=0.;
 if(b.x<.5||b.x>4.5){vec4 A=nd[int(b.y)];float w=A.w,sd=A.x<C.x?1.:-1.,an=(A.y-mid)/hf*1.02;vec2 n=vec2(-sd*cos(an),sin(an)),p3=C+n*U*1.36;
  if(b.x>4.5){o.p=vec3(p3,.03*U);o.s*=V*(.115+.085*w);o.m=1.1*w;}
  else{vec2 p0=vec2(A.x+sd*.36*V,A.y);float dx=abs(p3.x-p0.x),thin=clamp(dx/(4.5*V),.40,1.);vec2 p1=p0+vec2(sd*dx*.56,0.),p2=p3+n*dx*.20;float u=fract(a.x+t*.040),v=1.-u;
   vec2 p=v*v*v*p0+3.*v*v*u*p1+3.*v*u*u*p2+u*u*u*p3,d=normalize(v*v*(p1-p0)+2.*v*u*(p2-p1)+u*u*(p3-p2));float mi=sin(3.14159*u),q=b.z*3.14159+u*20.-t*1.7,r=V*.125*thin*w*min(1.,mi*2.2);
   vec3 ax=vec3(p,.16*U*mi);o.p=ax+vec3(vec2(-d.y,d.x)*cos(q)*r,sin(q)*r);float g=bump((fract(t*.30+c.x)*1.3-.15-u)*7.)*w;
   o.s*=V*(.034+(.046*w+.040*g)*thin)*ss(0.,.02,u)*ss(1.,.985,u);o.m=mix(-.30,.60+.45*g,w);o.c=ax;o.w=1.15*mi*mi*thin;o.h=0.;o.e=1.;}}
 else if(b.x<1.5){vec4 A=nd[int(b.y)];float w=A.w;if(a.x<.5){o.p=vec3(A.xy,0.);o.s*=V*(.150+.060*w);o.m=1.12*w;}else{float th=a.y+t*.5;o.p=vec3(A.xy+vec2(cos(th),sin(th))*V*mix(.12,.36,w),0.);o.s*=V*.036*w;o.m=.75;}}
 else if(b.x<2.5){int i=int(b.y);vec4 Z=nd[i];float e=ss(0.,1.,Z.w),K=mix(.86*V,U,e*e);vec3 p=a.xyz;p.xz=rt(-.24+.42*sin(t*.5+b.y*1.7)+6.28318*e)*p.xz;float g=bump((a.y-(fract(t/3.2)*3.2-1.6))*2.4)*e;
  o.c=vec3(mix(Z.xy+vec2(0.,(.16+.04*sin(t*1.1+b.y))*V),C,e),1.1*U*sin(3.14159*e));o.p=o.c+p*K*(1.+.03*e*sin(t*1.3));o.s*=K*(1.+.14*g);o.m=c.z>.5?mix(.30+.5*Z.z,c.w>.5?1.18:.95,e):mix(.22*Z.z,.10,e)+.42*g;o.h=1.;}
 else if(b.x<3.5){float th=a.x+t*.10,q=a.y,r=.052*U;float R=1.36*U+r*cos(q);o.p=vec3(C+vec2(cos(th),sin(th))*R,r*sin(q)-.02*U);o.s*=U;float dl=mod(t*.75-th,6.28318);o.m=max(-.12,.95*exp(-dl*1.1));}
 else{int i=int(b.y);vec4 Z=nd[i];float w=max(Z.w,Z.z);float th=a.x+t*.4;o.p=vec3(Z.x+cos(th)*.84*V,Z.y-.84*V+sin(th)*.17*V,-sin(th)*.84*V);o.s*=V*(1.+.45*w);o.m=mix(-.25,.95,w);}`,
      /* a letter that opens and sends one bright sphere round the wreath */
      7: `if(b.x>.5){float q=mod(t,8.),op=ss(.4,1.1,q)*(1.-ss(2.5,3.3,q));
 if(b.x<1.5){vec3 p=a.xyz;if(b.y>=0.){float A=op*2.7;p.y=a.y+b.y-b.y*cos(A);p.z=a.z+b.y*sin(A)+.02;}float w=.30*sin(t*.5);p.xz=rt(w)*p.xz;o.c=vec3(0.,.05*sin(t*1.1),0.);o.p=p+o.c;o.m=c.z;o.w=.25;o.h=1.;}
 else{float up=ss(1.2,2.3,q),ou=ss(2.2,3.2,q);float th=1.5708-ss(2.6,6.8,q)*6.28318;vec3 p=mix(vec3(0.,.05+1.15*up,.10),vec3(2.26*cos(th),2.26*sin(th),.95),ou);o.p=p;o.s*=ss(1.1,1.4,q)*ss(7.6,7.0,q);o.m=1.3;o.w=0.;}}
 else{float th=a.x+t*.10;float w=.5+.5*sin(th*3.+t*.45)*sin(th*2.-t*.3);float ph=a.y+th*4.+t*.35;float r=a.z*(.62+.62*w);float R=2.26+r*cos(ph);o.p=vec3(R*cos(th),R*sin(th),r*sin(ph)*1.2);float an=atan(o.p.y,o.p.x);float g=bump(sin((an-t*.42)*.5)*2.1);o.m=g*.96;o.s*=.82+.42*w;o.w=.7;o.e=.25;}`,
      8: `vec4 P0=way(w,0,t),P1=way(w,1,t);o.w=0.;
 if(b.x<.5){vec3 n=b.yzw;float d=min(distance(n.xz,P0.xz)+4.*(1.-P0.w),distance(n.xz,P1.xz)+4.*(1.-P1.w));float g=bump(d/c.x);o.p=n+(a.xyz-n)*(1.+.05*g);o.p.y+=.03*sin(t*1.1+c.y)+.05*g;o.m=c.z+(.96-c.z)*g;o.s*=1.+.09*g;o.c=n;o.h=.30;}
 else if(b.x<1.5){float u=fract(c.x+t*c.y);o.p=mix(a.xyz,b.yzw,u);o.s*=ss(0.,.05,u)*ss(1.,.95,u);float d=min(distance(o.p.xz,P0.xz)+4.*(1.-P0.w),distance(o.p.xz,P1.xz)+4.*(1.-P1.w));float g=bump(d*1.25);o.m=c.z+.95*g*(1.-c.z);o.s*=1.+.9*g;}
 else if(b.x<2.5){vec4 P=b.y<.5?P0:P1;o.p=P.xyz;o.p.y+=.05*sin(t*2.4+b.y*2.);o.s*=P.w;o.m=1.3;}
 else{vec4 P=way(w,int(b.y),t-b.z);o.p=P.xyz+(c.xyz-.5)*.22;o.s*=P.w*(1.-b.z*.85);o.m=1.02;}`,
      /* two rings that hold each other, with petals falling round them */
      9: `if(b.x<1.5){float f=b.x<.5?1.:-1.;float ph=a.y+f*t*.22,q=a.z;float R=1.52,r=.19;float g=bump(sin((a.y-f*t*.55)*.5)*2.6);r*=1.+.10*g;float w=R+r*cos(q);vec3 p=vec3(w*cos(ph),w*sin(ph),r*sin(q)*1.25);
  if(b.x>.5)p=vec3(p.x,-p.z*.35+p.y*.94,p.y*.35+p.z*.94);p=b.x<.5?vec3(p.x-.80,p.y,p.z):vec3(p.x+.80,-p.z,p.y);if(b.x<.5)p.yz=rt(.18)*p.yz;o.p=p;o.m=.84+.22*g;o.s*=1.+.10*g;o.w=.25;o.h=1.;}
 else if(b.x<2.5){o.p=vec3(-.80,1.52,0.);vec3 g=a.xyz;g.xz=rt(t*.9)*g.xz;o.p+=g+vec3(0.,.38,0.);o.p.yz=rt(.18)*o.p.yz;o.m=-.0;o.s*=1.+.25*sin(t*5.+b.y*40.);o.w=.25;o.h=1.;}
 else{float f=fract(b.y+t*(.045+.03*b.z));vec3 c0=vec3((b.w-.46)*7.0,3.5-7.0*f,(b.z-.5)*4.6);c0.x+=.55*sin(t*.8+b.y*30.);vec3 p=a.xyz;p.xy=rt(t*(.5+b.z)+b.w*9.)*p.xy;p.yz=rt(t*(.7+b.w)+b.y*20.)*p.yz;o.p=c0+p;o.c=c0;o.w=1.5;o.h=0.;o.s*=ss(0.,.10,f)*ss(1.,.86,f)*ss(-3.4,-2.7,c0.x);o.m=.0;}
 o.p.xz=rt(.30*sin(t*.35))*o.p.xz;o.c.xz=rt(.30*sin(t*.35))*o.c.xz;`,
      /* a question and an answer; the answer is checked and gets a tick or a cross */
      10: `float q=mod(t,9.6);float d1=ss(1.5,2.1,q)*(1.-ss(4.4,4.8,q)),d2=ss(6.2,6.8,q)*(1.-ss(9.1,9.5,q));o.w=.25;o.h=1.;o.c=vec3(.75,-.62,0.);
 if(b.x<.5){o.p.y+=.05*sin(t*1.2);o.m=c.z;if(a.z<-.45)o.c=vec3(-1.55,1.85,-.9);}
 else if(b.x<1.5){vec3 dot_=a.xyz;dot_.y+=.17*max(0.,sin(t*5.2-c.w*.95));o.p=mix(dot_,vec3(b.yzw),d1);o.p=mix(o.p,c.xyz,d2);o.p.y+=.05*sin(t*1.2);o.p.z+=.28*(d1*(1.-d1)+d2*(1.-d2))*4.*sin(c.w*9.+a.x*20.);o.m=.12+.88*max(d1,d2);o.s*=1.+.18*max(d1,d2);}
 else{float sc=fract(t/4.8)*5.4-2.7;o.p=vec3(a.x,a.z,b.y);o.p.y+=.05*sin(t*1.2+1.2);o.m=c.z+.8*bump((a.x-sc)*2.)*b.z;o.c=vec3(-1.55,1.85,-.9);}
 o.p.xz=rt(-.10+.14*sin(t*.4))*o.p.xz;o.c.xz=rt(-.10+.14*sin(t*.4))*o.c.xz;`,
      /* the opening: a photo studio made of spheres. One sheet of them is the floor and curves up into the wall behind him; a ring goes round him, and the bright sphere is the lamp */
      11: `if(b.x<.5){a.x*=wx;float s=a.z;vec2 q,n;if(s<5.4){q=vec2(2.8-s,0.);n=vec2(0.,1.);}else if(s<8.54){float h=(s-5.4)/2.;q=vec2(-2.6-2.*sin(h),2.*(1.-cos(h)));n=vec2(sin(h),cos(h));}else{q=vec2(-4.6,2.+s-8.54);n=vec2(1.,0.);}
  float up=ss(4.4,8.6,s),e=length(vec2((a.x-bc.x)*.9,s-3.4));
  float w1=.46*sin(a.x*.58-t*.62+.30*sin(s*.7))+.34*sin(s*.95+a.x*.28-t*.80)+.14*sin(a.x*1.5-s*1.1-t*1.05);float cl=exp(-e*e*.30);w1*=1.-.55*cl*(1.-up);
  o.p=vec3(a.x,wy+q.y,q.x)+vec3(0.,n.y,n.x)*w1*mix(.62,.55,up);float hi=ss(-.62,.78,w1);o.m=ss(.42,1.0,w1)*mix(1.,.55,up)-.34*up*(1.-hi);
  vec3 rr=normalize(lp-be),dd=o.p-be;float far=length(dd-rr*dot(dd,rr))/bc.w,hv=(1.-ob.y)/.85;float pool_=exp(-far*far*7.5)*hv,wav=sin(far*21.-t*4.6)*exp(-far*far*2.6)*hv;/* the sheet answers the lamp: a pool of light and calm rings around it */
  o.s*=(mix(1.,.34+.96*hi,up)+up*(.62*pool_+.34*wav*ss(.0,.16,far))+(1.-up)*.14*wav)*ss(0.,1.,(hb*1.05-e*.085)/.42);o.m=mix(o.m,max(o.m,.42),pool_*.85);o.p+=vec3(0.,n.y,n.x)*wav*.10;o.w=.9;
  /* no sphere sits half inside him: near his suit they get small */
  vec3 ee=o.p-be,Qq=ee*(dot(bc.xyz-be,bb[2])/dot(ee,bb[2]))+be-bc.xyz;vec2 uq=vec2(dot(Qq,bb[0]),-dot(Qq,bb[1]))/bc.w+.5;if(uq.x>0.&&uq.x<1.&&uq.y>0.&&uq.y<1.1){vec3 fd=textureLod(FD,min(uq,vec2(.995)),0.).rgb;float ds=dot(o.p-bc.xyz,bb[2])/bc.w-(fd.r*130.-90.)/400.;o.s*=mix(1.,ss(.012,.045,abs(ds)),ss(.02,.3,fd.b));}}
 else if(b.x<1.5){float M=gone(a.xy,t),r=a.w*bc.w;o.p=bust(a.xy,r*.5);o.s=r*ss(.08,.80,M);o.w=0.;}
 else if(b.x<2.5){float th=a.x+t*.12;float R=(og.x+.008*b.z*sin(th*3.+t))*bc.w;vec3 n=vec3(cos(th)*R,b.z*.0185*bc.w,sin(th)*R);n.yz=rt(og.y)*n.yz;n.xy=rt(og.z)*n.xy;o.p=bc.xyz+vec3(0.,ob.z*bc.w,-.10*bc.w)+n;o.s*=bc.w/6.;
  float dl=mod(ob.x-th,6.28318);o.m=.98*exp(-dl*1.5)*ob.y;o.s*=(1.+.6*exp(-dl*2.2)*ob.y)*ss(0.,.20,og.w-mod(th-ob.w,6.28318));o.w=0.;}
 else if(b.x<3.5){o.p=lp;o.s*=bc.w/6.*ss(.05,.5,hb)*og2;o.m=2.;o.w=0.;}
 else{float j=a.x*22.99;int i=int(j);vec4 q=mix(tr[i],tr[i+1],fract(j));o.p=q.xyz;o.s*=bc.w/6.*(1.-.80*a.x)*ss(.10,.34,distance(q.xyz,lp)/bc.w*6.)*ss(.05,.5,hb)*og2*og2;o.m=.92-.5*a.x;o.w=0.;}`,
    };
    const quadV = `void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=vec4(q,0.,1.);}`;
    const kinds = {}, kind = (k) => kinds[k] || (kinds[k] = prog(quadV, `uniform sampler2D A0,A1,A2;uniform float T;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;layout(location=2)out vec4 o2;
struct S{vec3 p;float s;float m;vec3 c;float w;float h;float e;};
${NEED[k] || ''}
S form(vec4 a,vec4 b,vec4 c,float t){S o;o.p=a.xyz;o.s=a.w;o.m=0.;o.c=vec3(0.);o.w=1.;o.h=-1.;o.e=0.;
${FORM[k]}
return o;}
void main(){ivec2 i=ivec2(gl_FragCoord.xy);S x=form(texelFetch(A0,i,0),texelFetch(A1,i,0),texelFetch(A2,i,0),T);if(x.h<0.){x.c=x.p;x.h=0.;}o0=vec4(x.p,x.s);o1=vec4(x.c,x.w);o2=vec4(x.m,x.h,x.e,0.);}`));

    /* how the spheres get there. The cursor bends space a little: neighbours always move together, so nothing comes apart */
    const move = prog(quadV, `uniform sampler2D P,Q,X,A0,A1,A2,B0,B1,B2;uniform float t,dt,mx,jump,grow;uniform vec3 ro,rd,pv;uniform vec4 cu,shock;/* cu: reach, lift, spread, strength */
layout(location=0)out vec4 op;layout(location=1)out vec4 oq;layout(location=2)out vec4 ox;
vec3 cn(vec3 p){return vec3(sin(p.y*1.1+1.3)+cos(p.z*.9),sin(p.z*1.2+.4)+cos(p.x*.8),sin(p.x*1.05+2.1)+cos(p.y*.95));}
vec4 bend(vec3 p,vec4 c,float h){vec3 r=p-c.xyz,q=c.xyz;float m=0.;
if(cu.w>0.){vec3 d=c.xyz-ro;d-=rd*dot(d,rd);float l=length(d),g=exp(-l*l/(cu.x*cu.x))*cu.w;q+=(d*cu.z-rd*cu.y+pv)*g*c.w;
 if(h>0.&&l>1e-3){float s=l/(cu.x*2.5),an=h*.40*s*exp(.5*(1.-s*s))*cu.w;vec3 ax=cross(-rd,-d/l);r=r*cos(an)+cross(ax,r)*sin(an)+ax*dot(ax,r)*(1.-cos(an));}}
if(shock.w>=0.){vec3 d=c.xyz-shock.xyz;float l=length(d),g=bump((l-shock.w*cu.x*4.6)/(cu.x*.62))*exp(-shock.w*1.5)*ss(0.,.10,shock.w);q+=(d/max(l,.05)*.16-rd*.22)*cu.x*g*min(1.,c.w*1.4);m=g*.75;}
return vec4(q+r,m);}
void main(){ivec2 i=ivec2(gl_FragCoord.xy);float id=float(i.x+i.y*128);float h2=fract(sin(id*78.233)*24634.6345),h=mix(id/float(textureSize(P,0).x*textureSize(P,0).y),h2,.16);
vec4 p=texelFetch(P,i,0),q=texelFetch(Q,i,0),a=texelFetch(A0,i,0),a2=texelFetch(A2,i,0),y=bend(a.xyz,texelFetch(A1,i,0),a2.y);vec3 x=y.xyz;float s=a.w,m=a2.x+y.w,e=a2.z,fl=0.;
if(mx>0.){float f=clamp((mx-h*.42)/.58,0.,1.);f=f*f*(3.-2.*f);vec4 b=texelFetch(B0,i,0),b2=texelFetch(B2,i,0),z=bend(b.xyz,texelFetch(B1,i,0),b2.y);x=mix(x,z.xyz,f);s=mix(s,b.w,f);m=mix(m,b2.x+z.w,f);e=mix(e,b2.z,f);float k=sin(3.14159*f);x+=cn(x*.55+h2*.10+t*.12)*k*.46;s*=1.-.25*k;fl=ss(0.,.10,mx)*ss(1.,.90,mx);}
ox=vec4(x,1.);if(jump>.5){op=vec4(x,s*(1.-grow));oq=vec4(0.,0.,0.,m);return;}
vec3 vt=(x-texelFetch(X,i,0).xyz)/max(dt,1e-4);if(length(vt)>24.){op=vec4(x,0.);oq=vec4(0.,0.,0.,m);return;}
float k=mix(mix(70.,170.,e),mix(58.,38.,h),fl),c=2.*sqrt(k)*mix(mix(.86,.24,e),.72,fl);vec3 v=q.xyz+((x-p.xyz)*k-(q.xyz-vt)*c)*dt;v*=min(1.,22./max(length(v),.001));
op=vec4(p.xyz+v*dt,mix(p.w,s,1.-exp(-dt*9.)));oq=vec4(v,mix(q.w,m,1.-exp(-dt*11.)));}`);

    const CAM = `uniform mat3 B;uniform vec3 eye;uniform vec4 pj;/* fx fy ox oy */uniform vec2 res;
vec4 clip(vec3 v){float w=-v.z;return vec4(v.x*pj.x+pj.z*w,v.y*pj.y+pj.w*w,(w-.4)/39.6*2.*w-w,w);}`;
    const LIT = `uniform mat3 LB;uniform vec3 lc;uniform float lr;uniform sampler2D SH;
vec3 lspace(vec3 p){vec3 q=transpose(LB)*(p-lc);return vec3(q.xy/lr*.5+.5,.5-q.z/(lr*2.6)*.5);}`;
    const BACK = `uniform vec3 bg,pool,top,bot;uniform vec4 spot,veil;/* spot: cx cy rx ry in uv; veil: right end, bottom, top, how much */uniform vec2 res;uniform float edge;
uniform vec2 rail_;uniform vec4 veir;/* the same for words on the right side */float hush(vec2 u){float a=max(veil.w*ss(veil.x+.070,veil.x-.030,u.x)*ss(veil.y-.09,veil.y+.02,u.y)*ss(veil.z+.10,veil.z-.03,u.y),veir.w*ss(veir.x-.055,veir.x+.020,u.x)*ss(veir.y-.09,veir.y+.02,u.y)*ss(veir.z+.10,veir.z-.03,u.y));if(rail_.x>0.){vec2 e=vec2(1.-u.x,abs(u.y-.5))/rail_;a=max(a,.78*ss(1.,.35,e.x)*ss(1.,.72,e.y));}return a;}
float rim_(vec2 uv){return edge*(1.-ss(.0,.15,uv.y)*ss(.0,.15,1.-uv.y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 back(vec2 uv){vec2 d=(uv-spot.xy)/spot.zw;float g=exp(-dot(d,d)*.95);vec3 c=bg+(pool-bg)*g;float e=1.-uv.y;c=mix(top,c,ss(0.,.2,e));c=mix(bot,c,ss(0.,.2,uv.y));return c;}`;
    const ballV = `uniform sampler2D P,Q,CT,FC,FD;uniform int mode;uniform float fy,focus,ap,amt,sm,mx,ld,nf,near;uniform vec3 lp;uniform vec4 li;/* the lamp: strength, reach, how flat it falls on what is behind, his shadow */uniform vec4 bc;uniform mat3 bb;${CAM}${LIT}
out vec2 q;flat out vec4 inf;flat out vec3 wp;flat out vec4 bl;flat out vec4 tc;flat out vec4 la;
float shade(vec3 p,float r){vec3 s=lspace(p);if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;float z=s.z-r*1.35/(lr*5.2),a=0.,b=0.;
for(int i=0;i<7;i++){float t=float(i)*2.4+p.x*9.,k=sqrt((float(i)+.5)/7.);vec2 o=vec2(cos(t),sin(t))*k;a+=step(z,textureLod(SH,s.xy+o*.10/lr*.5,0.).r);b+=step(z-.006,textureLod(SH,s.xy+o*.62/lr*.5,0.).r);}
return a/7.*.62+b/7.*.38;}
/* his own shadow, thrown by the lamp on the floor and the wall behind him */
float him(vec3 p){vec3 Z=bb[2],L=lp+Z*bc.w*.62,r=p-L;float n=dot(r,Z);if(n>-.01)return 1.;float k=dot(bc.xyz-L,Z)/n;if(k<=0.||k>=1.)return 1.;vec3 h=L+r*k-bc.xyz;vec2 u=vec2(dot(h,bb[0]),-dot(h,bb[1]))/bc.w+.5;float in_=ss(-.06,.03,u.x)*ss(1.06,.97,u.x)*ss(-.06,.03,u.y);if(in_<=0.)return 1.;u.y=min(u.y,.96);return 1.-in_*textureLod(FD,u,2.6).b*ss(1.,.80,k);}
void main(){ivec2 i=ivec2(gl_InstanceID&127,gl_InstanceID>>7);vec4 p=texelFetch(P,i,0),v=texelFetch(Q,i,0);float r=p.w*sm;q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=vec4(2.,2.,2.,1.);bl=vec4(0.);la=vec4(0.);wp=p.xyz;tc=vec4(0.);if(r<.0025)return;
float own=1.;if(mode!=3){vec4 u=texelFetch(CT,i,0);own+=u.w;if(u.z>0.){float id=float(gl_InstanceID),h=mix(id/float(textureSize(P,0).x*textureSize(P,0).y),fract(sin(id*78.233)*24634.6345),.16),e=clamp((mx-h*.42)/.58,0.,1.);vec3 k=pow(textureLod(FC,u.xy,2.).rgb,vec3(2.2));tc=vec4(k*2.25+.016,u.z*ld*(1.-e*e*(3.-2.*e)));}}
if(mode==3){vec3 s=lspace(p.xyz);gl_Position=vec4(s.xy*2.-1.+q*r/lr,s.z*2.-1.,1.);return;}
float fl=1.;if(mode==2){fl=exp(-(p.y-fy)*1.15);p.y=2.*fy-p.y;if(p.y>fy-r*.3)return;}
vec3 c=transpose(B)*(p.xyz-eye);float w=-c.z;if(w<.5)return;float px=pj.y*res.y*.5/w,rp=r*px;
float co=ap*(w<focus?1.-near*.85:1.)*abs(w-focus)/w*res.y*.5;bool soft=co>rp*.2+.6||(near>0.&&ap>0.&&w>focus+1.4);
if(mode==0&&soft)return;if(mode==1&&(!soft||nf*(w-focus)<0.))return;if(mode==1)co=min(co,res.y*.05);if(mode==2)co=co*.6+1.5;if(mode==0)co=0.;
if(mode==4){if(v.w<1.02)return;float g=min(v.w-1.,.6);inf=vec4(g,0.,0.,v.w);c.xy+=q*r*(v.w>1.6?15.:mix(5.,9.,g));gl_Position=clip(c);bl=vec4(0.,0.,1.,1.);return;}
if(li.x>0.&&mode!=2){vec3 d=lp-p.xyz;vec3 f=d;float z=dot(f,B[2]);f-=B[2]*z*li.z;float n2=dot(f,f);la=vec4(normalize(d),li.x/(1.+n2/(li.y*li.y)));if(li.w>0.)la.w*=mix(1.,him(p.xyz),li.w);}
float mn=max(rp,.62);float cov=(rp*rp)/(mn*mn);float R=mn+co;q*=1.+1.2/R;
inf=vec4(mode==2?1.:shade(p.xyz,r),mode==2?fl*amt:own,cov,v.w>1.6?2.:p.w>.1&&v.w>1.?1.+(v.w-1.)*.22:v.w);bl=vec4(R/mn,clamp(2.*co/R,0.,1.),mode==1?clamp(1.35*mn*mn/(R*R),.03,.92):1.,1./R);
c.xy+=q*(R/px);gl_Position=clip(c);wp=p.xyz;}`;
    const ball = prog(ballV, `in vec2 q;flat in vec4 inf;flat in vec3 wp;flat in vec4 bl;flat in vec4 tc;flat in vec4 la;out vec4 o;uniform int mode;uniform mat3 B;uniform vec3 eye,ca,cb,rim,key,lw;uniform vec2 mt;uniform float fog0,fog1,expo,fy;${BACK}
vec3 env(vec3 d,float r){float up=d.y;vec3 c=mix(pool*.55,bg*1.6+.03,ss(-.6,.5,up));
float sb=ss(.60-r*.35,.93,dot(d,normalize(vec3(-.28,.92,.28))));c+=key*sb*2.5;
float st=ss(.13+r*.35,.0,abs(dot(d,normalize(vec3(.86,-.12,.5)))-.62))*ss(-.75,.2,d.y+.4);c+=key*st*.55*(1.-r*.5);
float rm=pow(max(dot(d,normalize(vec3(.62,.12,-.78))),0.),mix(14.,5.,r));c+=rim*rm*2.6;
float hz=(up+.02)*7.;hz=exp(-hz*hz);c+=pool*hz*.6;return c;}
vec3 film(vec3 x){x*=expo;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){float l=length(q);
if(mode==3){if(l>1.)discard;o=vec4(1);return;}
if(mode==4){float g=max(0.,1.-l);o=inf.w>1.6?vec4(vec3(1.,.70,.38)*(g*g*g*.34+pow(g,14.)*.9),0.):vec4(cb*g*g*g*inf.x*.85,0.);return;}
float a=clamp((1.-l)/fwidth(l)+.5,0.,1.);if(a<=0.)discard;
if(bl.y>0.)a*=ss(1.02,1.02-max(bl.y,.04)*.9,l);
vec2 qq=q*min(1.,1./max(l,1.))*mix(1.,.72,bl.y);vec3 n=vec3(qq,sqrt(max(0.,1.-dot(qq,qq))));if(mode==2)n.y=-n.y;
vec3 N=B*n;if(mode==2)N=B*vec3(qq,n.z)*vec3(1.,-1.,1.);vec3 V=normalize(eye-wp);vec3 R=reflect(-V,N);
float m=clamp(inf.w,0.,1.),sh=inf.x;float dk=clamp(-inf.w,0.,1.);vec3 al=mix(mix(mix(ca,tc.rgb,tc.a),cb,m),pool*1.15+.02,dk);float me=mix(mix(mt.x*(1.-tc.a),mt.y,m),.55,dk);
vec3 L=normalize(vec3(-.42,.86,.36));float nl=max(0.,dot(N,L)*.72+.28);float occ=mix(.30,1.,sh)*(.62+.38*clamp(N.y*.8+.6,0.,1.));
vec3 di=al*(key*nl*nl*mix(.10,1.05,sh)+(bg*1.4+pool*.7)*(.65+.35*N.y)*occ+rim*pow(max(dot(N,normalize(vec3(.62,.12,-.78))),0.),2.)*.55);
float fr=pow(1.-max(dot(N,V),0.),5.);vec3 e=env(R,.32)*occ;
vec3 dc=di+e*(.045+.5*fr)*.9;vec3 mc=al*(env(R,.42)*occ*1.02+key*nl*sh*.16)+e*fr*.5;
if(la.w>0.){float q2=max(dot(N,la.xyz)*.78+.22,0.);float sp=pow(max(dot(N,normalize(la.xyz+V)),0.),38.);float lw_=la.w/(1.+la.w*.16);dc+=(al*q2*q2*1.1+sp*.22)*lw*lw_;mc+=al*(q2*q2*.62+sp*.85)*lw*lw_;}
vec3 c=mix(dc,mc,me);c+=cb*max(0.,inf.w-1.)*2.4;c=film(c);if(inf.w>1.6)c=mix(vec3(1.,.96,.88),vec3(1.,.72,.38),pow(min(l,1.),2.6));
float w=distance(eye,wp);vec2 uv=gl_FragCoord.xy/res;float f=max(max(ss(fog0,fog1,w),rim_(uv)),inf.w>1.6||(mode<2&&inf.y>1.5)?0.:hush(uv));c=pow(c,vec3(.4545));c=mix(c,back(uv),f);
if(mode==2){o=vec4(c,1.)*a*inf.y;return;}
if(mode==1){float k=a*bl.z*min(1.,inf.z*1.2);o=vec4(c*k,k);return;}
o=vec4(c,a*min(1.,inf.z*1.25));}`);
    const floorP = prog(quadV, `out vec4 o;uniform mat3 B;uniform vec3 eye,key;uniform vec4 pj;uniform float fy,fa,focus;${LIT}${BACK}
void main(){vec2 uv=gl_FragCoord.xy/res;vec3 c=back(uv);vec2 n=uv*2.-1.;vec3 d=B*vec3((n.x-pj.z)/pj.x,(n.y-pj.w)/pj.y,-1.);
if(fa>0.&&d.y<-.001){float t=(fy-eye.y)/d.y;vec3 p=eye+d*t;vec3 r=p-lc;float fd=focus/13.;float fall=exp(-dot(r.xz,r.xz)*.028/(fd*fd))*ss(26.*fd,9.*fd,t);
vec3 s=lspace(p);float a=0.;float g=ign(gl_FragCoord.xy)*6.283;if(all(greaterThan(s.xy,vec2(.0)))&&all(lessThan(s.xy,vec2(1.)))){for(int i=0;i<18;i++){float q=float(i)*2.39996+g,k=sqrt((float(i)+.5)/18.);a+=step(textureLod(SH,s.xy+vec2(cos(q),sin(q))*k*.34/lr*.5,0.).r,s.z-.004);}a/=18.;}
c+=(pool*.55+key*.035)*fall*fa*(1.-a*.95);c*=1.-a*.42*fa*ss(24.*fd,8.*fd,t);}
c=mix(c,back(uv),rim_(uv));c+=(ign(gl_FragCoord.xy+17.)-.5)/255.*1.6;o=vec4(c,1.);}`);
    /* his photo, lit for real: every part knows which way it faces (FN) and how far forward it is (FD), so the lamp shades it and throws small shadows */
    const pic = prog(`${CAM}${BUST}out vec2 uv;out vec3 wp;void main(){int q=gl_VertexID/6,c=gl_VertexID%6;ivec2 g=ivec2(q%112,q/112),o=c==0?ivec2(0,0):c==1||c==4?ivec2(1,0):c==2||c==3?ivec2(0,1):ivec2(1,1);uv=vec2(g+o)/112.;wp=bust(uv,0.);gl_Position=clip(transpose(B)*(wp-eye));}`,
      `in vec2 uv;in vec3 wp;out vec4 o;uniform sampler2D FC,FN;uniform float t;uniform vec3 lq,lw;/* the lamp as seen from the photo */uniform vec4 rl;/* room light, lamp, small shadows, - */uniform vec4 sq;/* a click: place, size, strength */${BUST}
void main(){float M=gone(uv,t);vec4 k=texture(FC,uv);float a=k.a*(1.-ss(.34,.86,M));vec3 c=pow(k.rgb,vec3(2.2)),n=normalize(texture(FN,uv).xyz*2.-1.);if(a<.02)discard;vec2 g=textureLod(FD,uv,0.).rg;
if(rl.y>0.){vec3 P=vec3(uv,(g.r*130.-90.)/400.),d=lq-P;float r=length(d);vec3 l=vec3(d.x,-d.y,d.z)/r;float di=pow(clamp((dot(n,l)+.20)/1.20,0.,1.),1.35),at=1.9/(1.+r*r/.2116),s=1.;
if(rl.z>0.)for(int i=0;i<12;i++){float q=pow((float(i)+.5+.5*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))/12.5,1.5)*.62;vec3 p=P+d*q;s=min(s,1.-ss(0.,1.,((textureLod(FD,p.xy,0.).r*130.-90.)/400.-p.z-.005)/(.014+.06*q)));}
s=1.-(1.-s)*.75*rl.z;vec3 h=normalize(l+vec3(0.,0.,1.));float nh=max(dot(n,h),0.),sp=(pow(nh,24.)*.050+pow(nh,64.)*.038)*g.g*s,sd=pow(clamp(1.-n.z,0.,1.),2.2)*max(dot(n.xy,l.xy),0.)*.12;
c=c*(rl.x*mix(vec3(1.),vec3(.95,1.,1.07),rl.w)+rl.y*di*at*s*lw)+(sp+sd)*at*rl.y*lw;}
if(sq.w>0.){float q=length(uv-sq.xy)-sq.z;c+=c*lw*bump(q/.07)*sq.w*1.3;}
c=mix(c,.8+(1.-exp(-(c-.8)*2.2))/2.2,step(.8,c));o=vec4(pow(clamp(c,0.,1.),vec3(.4545)),a);}`);
    const wire = prog(`uniform sampler2D P,CT;uniform float ceil_,sm,wz;${CAM}out float al;void main(){int id=gl_InstanceID*3;ivec2 i=ivec2(id&127,id>>7);vec4 p=texelFetch(P,i,0);if(texelFetch(CT,i,0).z+texelFetch(CT,i,0).w>0.||p.z>wz)p.w=0.;float e=float(gl_VertexID);vec3 w=p.xyz;w.y=mix(p.y+p.w,ceil_,e);vec3 c=transpose(B)*(w-eye);al=(1.-e*.9)*ss(15.,6.,-c.z)*step(.004,p.w);gl_Position=-c.z<.6?vec4(2.,2.,2.,1.):clip(c);}`, `in float al;out vec4 o;uniform vec3 key;uniform float amt;void main(){o=vec4(key*al*amt,0.);}`);

    /* buffers */
    const tex = (d, w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const f = d || full ? gl.RGBA32F : gl.RGBA16F; gl.texImage2D(gl.TEXTURE_2D, 0, f, w, h, 0, gl.RGBA, d || full ? gl.FLOAT : gl.HALF_FLOAT, d); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; };
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const three = () => { const x = [0, 1, 2].map(() => tex(null, W, HT)), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); x.forEach((t, k) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + k, gl.TEXTURE_2D, t, 0)); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1, gl.COLOR_ATTACHMENT2]); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { p: x[0], q: x[1], x: x[2], f, ok }; };
    const state = () => { const b = [three(), three()]; return { i: 0, fresh: 1, b, ok: b[0].ok && b[1].ok }; }, aim = [three(), three()];
    const SM = 1024, sht = gl.createTexture(), shf = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, sht); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SM, SM, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sht, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const L = [-0.42, 0.86, 0.36], ln = Math.hypot(...L).valueOf(), lz = L.map((v) => v / ln), lx0 = [lz[2], 0, -lz[0]], ll = Math.hypot(lx0[0], lx0[2]), lx = lx0.map((v) => v / ll), ly = [lz[1] * lx[2] - lz[2] * lx[1], lz[2] * lx[0] - lz[0] * lx[2], lz[0] * lx[1] - lz[1] * lx[0]], LB = new Float32Array([...lx, ...ly, ...lz]);

    const none = tex(new Float32Array(4), 1, 1), zero = tex(new Float32Array(N * 4), W, HT), make = this.shapes(N), shapes = [], shape = (i) => shapes[i] || (shapes[i] = make[i]().map((a) => tex(a, W, HT)));
    const pic8 = () => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 255, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return x; };
    const FC = pic8(), FD = pic8(), FN = pic8(), face = this.look[0].k === 11; let left = face ? 3 : 0;
    if (face) [[FC, this.face.photo], [FD, this.face.shape], [FN, this.face.relief]].forEach(([x, src]) => { const im = new Image(); im.onload = () => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); left--; }; im.onerror = () => { self.err = 'photo'; left--; }; im.src = src; });

    const first = [move, kind(this.look[0].k), ball, floorP, wire].concat(face ? [pic] : []), api = { gl, N, state, ok: true };
    const built = (g) => g.u || !par || gl.getProgramParameter(g.p, par.COMPLETION_STATUS_KHR);
    /* called again and again while the photo appears: prepares one shape at a time, then says when everything for the first section is ready */
    api.ready = () => { for (let i = 0; i < make.length; i++) if (!shapes[i]) { shape(i); return false; } if (left > 0 || !first.every(built)) return false; first.forEach(settle); return true; };
    /* the programs of the other sections, built in the background while the reader looks at the first */
    api.more = () => { let wait = false; for (const s of this.look) { const g = kind(s.k); if (g.u) continue; if (!built(g)) { wait = true; continue; } settle(g); return true; } return wait; };
    const target = (f, i, w, T, o) => { const g = use(kind(self.look[i].k)), A = shape(i); gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); put(g, Object.assign({ us: 1, cp: 0, FD, pw: self.ways(self.look[o.ia], self.look[o.ib]), pn: self.pn }, o, { A0: A[0], A1: A[1], A2: A[2], T, w })); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    api.step = (st, o) => { const s = st.b[st.i], d = st.b[1 - st.i]; gl.bindVertexArray(vao); gl.viewport(0, 0, W, HT); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); target(aim[0], o.ia, 0, o.ta, o); if (o.mx > 0) target(aim[1], o.ib, 1, o.tb, o); const [a, b] = aim; use(move); gl.bindFramebuffer(gl.FRAMEBUFFER, d.f); put(move, Object.assign({ jump: st.fresh ? 1 : 0, grow: 0, ro: [0, 0, 0], rd: [0, 0, 1], pv: [0, 0, 0], cu: [1.3, 0, 0, 0], shock: [0, 0, 0, -1] }, o, { P: s.p, Q: s.q, X: s.x, A0: a.p, A1: a.q, A2: a.x, B0: b.p, B1: b.q, B2: b.x })); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); st.i = 1 - st.i; st.fresh = 0; };
    api.camera = (c, w, h) => self.camera(c, w, h);
    api.draw = (st, c, w, h) => {
      const s = st.b[st.i], cam = api.camera(c, w, h), all = Object.assign({ P: s.p, Q: s.q, SH: sht, LB, lc: c.at, lr: c.S, res: [w, h], sm: c.sm || 1, CT: (shapes[c.A || 0] || [])[3] || zero, FC, FD, FN, mx: c.mx || 0, ld: 0, wz: 99, amt: c.gloss, ap: c.ap, focus: c.D + (c.foc || 0), lp: [0, 0, 0], li: [0, 1, 0, 0], lw: [1, 0.8, 0.55], near: 0, veil: [0.4, 0, 1, 0], veir: [0.55, 0, 1, 0], rail_: [0, 0], bc: [0, 0, 0, 1], bb: cam.B }, cam, c);
      gl.bindVertexArray(vao); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LESS);
      use(ball); gl.bindFramebuffer(gl.FRAMEBUFFER, shf); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); put(ball, Object.assign({}, all, { mode: 3, SH: none })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); use(floorP); put(floorP, all); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST);
      use(ball);
      if (c.fa > 0 && c.gloss > 0) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); put(ball, Object.assign({}, all, { mode: 2 })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); }
      gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); put(ball, Object.assign({}, all, { mode: 0 })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      // spheres that are out of focus: with his portrait in the scene, those behind him first, those in front of him last
      const soft = (nf) => { if (!(c.ap > 0)) return; use(ball); gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); put(ball, Object.assign({}, all, { mode: 1, nf })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.depthMask(true); gl.disable(gl.BLEND); };
      const man = c.bc && c.ld && !(c.lv >= 1); if (man) { soft(1); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); use(pic); put(pic, all); gl.drawArrays(gl.TRIANGLES, 0, 112 * 112 * 6); gl.disable(gl.BLEND); }
      if (c.wire > 0) { use(wire); gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE); put(wire, Object.assign({}, all, { amt: c.wire, ceil_: 7 })); gl.drawArraysInstanced(gl.LINES, 0, 2, Math.floor(N / 3)); gl.depthMask(true); }
      soft(man ? -1 : 0); use(ball); gl.enable(gl.BLEND); gl.depthMask(false);
      gl.blendFunc(gl.ONE, gl.ONE); put(ball, Object.assign({}, all, { mode: 4 })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
      gl.depthMask(true); gl.disable(gl.BLEND);
    };
    return api;
  }

  /* the shapes, as numbers: a = place and size, b and c = what each sphere does */
  shapes(N) {
    let seed = 11; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, PI = Math.PI;
    const pack = (list) => { list.sort((p, q) => p.k - q.k); const out = (list[0].d ? [0, 1, 2, 3] : [0, 1, 2]).map(() => new Float32Array(N * 4)), n = list.length; for (let i = 0; i < N; i++) { const live = n <= N ? i < n || 0 : 1; const it = n >= N ? list[Math.floor((i * n) / N)] : list[Math.floor((i * n) / N)]; const first = n >= N || i === 0 || Math.floor((i * n) / N) !== Math.floor(((i - 1) * n) / N); out[0].set(it.a, i * 4); if (!first) out[0][i * 4 + 3] = 0; out[1].set(it.b, i * 4); out[2].set(it.c || [0, 0, 0, 0], i * 4); if (out[3]) out[3].set(it.d, i * 4); } return out; };
    const q = Math.sqrt(N / 12288), z = 1 / q; // fewer spheres on phones, each a little bigger
    const make = [
    () => { const l = [], gx = Math.floor(152 * q), gz = Math.floor(N / gx); for (let i = 0; i < gx; i++) for (let j = 0; j < gz; j++) { const x = (i / (gx - 1) - 0.5) * 21, y = (j / (gz - 1)) * 12.5 - 8.4; l.push({ k: x + R() * 0.3, a: [x + (j % 2) * 10.5 / gx, 0, y, 0.047 * z], b: [0, R(), R(), R()] }); } return pack(l); },
    () => { const l = [], per = Math.floor(N * 0.122), mi = Math.round(15 * q), ma = Math.floor(per / mi); for (let k = 0; k < 6; k++) for (let i = 0; i < ma; i++) for (let j = 0; j < mi; j++) { const x = (k - 2.5) * 1.62; l.push({ k: x, a: [x, ((i + (j % 2) * 0.5) / ma) * PI * 2, (j / mi) * PI * 2, 0.041 * z], b: [0, k, R(), R()] }); } const rest = N - l.length - 150; for (let i = 0; i < rest; i++) { const x = (i / rest) * 12.4; l.push({ k: x - 6.2, a: [x, i * 2.39996, 0.05 + 0.30 * Math.sqrt(R()), (0.014 + 0.020 * R()) * z], b: [1, 0, R(), R()] }); } l.push({ k: 0, a: [0, 0, 0, 0.33], b: [2, 0, 0, 0] }); for (let i = 0; i < 26; i++) l.push({ k: 0, a: [0, R() * PI * 2, Math.acos(1 - 2 * R()), 0.021 * z], b: [3, 0, R(), R()] }); return pack(l); },
    () => { const l = [], g = 0.092 * Math.sqrt(z), w = 0.58, s = 1.80, d = 0.37, inside = (x, y, e) => (Math.abs(x) <= w - e && Math.abs(y) <= s - e) || (Math.abs(y) <= w - e && Math.abs(x) <= s - e); const nx = Math.ceil(s / g), nz = Math.round(d / g); for (let i = -nx; i <= nx; i++) for (let j = -nx; j <= nx; j++) for (let k = -nz; k <= nz; k++) { const x = i * g, y = j * g; if (!inside(x, y, -0.001)) continue; if (inside(x, y, g * 1.01) && Math.abs(k) < nz) continue; l.push({ k: x, a: [x, y + 0.42, k * g, 0.0455 * Math.sqrt(z)], b: [0, Math.hypot(x, y), R(), R()] }); } for (let j = 0; j < 5; j++) { const t = j * 1.2566 + 0.5, r = 2.5 + (j % 3) * 0.75; l.push({ k: r * Math.cos(t), a: [r * Math.cos(t), -2.05, r * Math.sin(t), 0.135], b: [2, j, 0, 0] }); } const rest = N - l.length; const c = 5.05 / Math.sqrt(rest); for (let i = 0; i < rest; i++) { const r = c * Math.sqrt(i + 0.5), t = i * 2.39996; l.push({ k: r * Math.cos(t), a: [r * Math.cos(t), -2.05, r * Math.sin(t), 0.030 * z], b: [1, r, R(), R()] }); } return pack(l); },
    () => { const l = []; const stem = (h) => [0.16 * Math.sin(h * 2.6) - 0.05, -2.25 + h * 3.5, 0.10 * Math.cos(h * 3.1)]; const ns = Math.floor(520 * q * q); for (let i = 0; i < ns; i++) { const h = i / ns, p = stem(h), t = i * 2.4, r = 0.05 * (1.25 - h); l.push({ k: p[0], a: [p[0] + r * Math.cos(t), p[1], p[2] + r * Math.sin(t), 0.040 * z], b: [2, h * 0.5, 0, 0], c: [0, 0, 0, 0] }); }
      const leaves = []; const add = (h, az, len, up) => leaves.push({ h, az, len, up }); [[0.24, 2.05, 0.30], [0.46, 2.2, 0.42], [0.67, 1.85, 0.60], [0.85, 1.35, 0.85]].forEach(([h, len, up], i) => { const t = i * PI * 0.5 + 0.55; add(h, t, len, up); add(h + 0.012, t + PI, len * 0.96, up); }); add(0.99, 0.6, 1.0, 1.35); add(0.985, 0.6 + PI, 0.72, 1.2);
      const area = leaves.reduce((s, f) => s + f.len * f.len, 0), room = N - l.length; let dn = Math.sqrt((area * 0.40) / room), lf; do { dn *= 1.015; lf = [];
      leaves.forEach((f, id) => { const o = stem(f.h), nu = Math.floor(f.len / dn), wide = 0.33 * f.len; const pt = (u, v) => { const w = wide * Math.pow(Math.sin(PI * Math.pow(Math.min(1, u * 0.985 + 0.015), 0.82)), 0.85) * (1 + 0.035 * Math.sin(u * 60)); const pet = 0.12, r = pet + u * f.len * (1 - 0.16 * u), y = f.up * u * f.len * 0.8 - 0.42 * f.len * u * u * (1.25 - f.up * 0.5), x = v * w, cup = 0.26 * w * v * v + 0.012 * Math.cos((u - Math.abs(v) * 0.24) * 47); return [o[0] + Math.cos(f.az) * r - Math.sin(f.az) * x, o[1] + y + cup, o[2] + Math.sin(f.az) * r + Math.cos(f.az) * x, w]; };
        for (let i = 0; i <= nu; i++) { const u = i / nu, w = pt(u, 0)[3], nv = Math.max(0, Math.round(w / dn)); for (let j = -nv; j <= nv; j++) { const v = nv ? (j + (i % 2) * 0.5 * (j < nv ? 1 : 0)) / nv : 0; const p = pt(u, v), side = ((((u - Math.abs(v) * 0.24) * 7.5) % 1) + 1) % 1, vein = Math.abs(j) < 1 || (side < 0.16 && Math.abs(v) < 0.92 && u > 0.08); lf.push({ k: p[0], a: [p[0], p[1], p[2], dn * (vein ? 0.60 : 0.53)], b: [vein ? 1 : 0, f.h * 0.5 + (u + Math.abs(v) * 0.15) * 0.5, id, v], c: [0, 0, 0, u] }); } } }); } while (lf.length > room); l.push(...lf);
      return pack(l); },
    () => { const l = [], nodes = []; let guard = 0; while (nodes.length < 22 && guard++ < 9000) { const t = R() * PI * 2, y = R() * 2 - 1, r = Math.cbrt(R() * 0.85 + 0.15), s = Math.sqrt(1 - y * y); const p = [r * s * Math.cos(t) * 3.0, r * y * 1.95, r * s * Math.sin(t) * 2.7]; if (nodes.every((n) => Math.hypot(n[0] - p[0], n[1] - p[1], n[2] - p[2]) > 1.12)) nodes.push(p); }
      let atk = 0, best = 9; nodes.forEach((n, i) => { const s = Math.abs(Math.hypot(...n) - 1.1); if (s < best) { best = s; atk = i; } }); const E = []; nodes.forEach((n, i) => { nodes.map((m, j) => [Math.hypot(n[0] - m[0], n[1] - m[1], n[2] - m[2]), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([, j]) => { if (!E.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) E.push([i, j]); }); });
      const rad = nodes.map((_, i) => (i === atk ? 0.46 : 0.20 + 0.16 * R())), ar = rad.reduce((s, r) => s + r * r, 0), nb = N * 0.56; nodes.forEach((n, i) => { const c = Math.max(24, Math.floor((nb * rad[i] * rad[i]) / ar)); const sz = Math.min(0.05, rad[i] * 1.75 / Math.sqrt(c)); for (let j = 0; j < c; j++) { const y = 1 - (2 * (j + 0.5)) / c, r = Math.sqrt(1 - y * y), t = j * 2.39996; l.push({ k: n[0], a: [...n, sz], b: [0, r * Math.cos(t) * rad[i], y * rad[i], r * Math.sin(t) * rad[i]], c: [i, i === atk ? 1 : 0, 0, R()] }); } });
      const rg = Math.floor(330 * q * q); for (let j = 0; j < rg * 3; j++) l.push({ k: nodes[atk][0], a: [...nodes[atk], 0.026 * z], b: [2, ((j + (Math.floor(j / rg) % 2) * 0.5) / rg) * PI * 2, Math.floor(j / rg) - 1, 0], c: [0, 0, 0, 0] });
      const tot = E.reduce((s, [a, b]) => s + Math.hypot(...nodes[a].map((v, k) => v - nodes[b][k])), 0), room = N - l.length; E.forEach(([a, b], e) => { const len = Math.hypot(...nodes[a].map((v, k) => v - nodes[b][k])), c = Math.floor((room * len) / tot), at = a === atk || b === atk ? 1 : 0, [f, g] = b === atk ? [b, a] : [a, b]; for (let j = 0; j < c; j++) l.push({ k: nodes[a][0], a: [...nodes[f], 0.0165 * z], b: [1, ...nodes[g]], c: [j / c, e, at, R()] }); }); return pack(l); },
    /* education: a graduation cap, a trophy, three certificates, platforms and steps */
    () => { const l = [], cap = (g) => { const L = []; const n = Math.round(1.78 / g); for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const x = (i / n - 0.5) * 1.78, y = (j / n - 0.5) * 1.78, rim = i === 0 || j === 0 || i === n || j === n, X = (x + y) * 0.7071, Z = (y - x) * 0.7071; for (const h of rim ? [0, 1] : [0]) L.push([X, 0.40 - h * g * 0.95 - 0.10 * X * 0 + Z * -0.20, Z, 0, 0]); }
        const nr = Math.round(0.62 / g); for (let j = 0; j <= nr; j++) { const y = 0.34 - j * g, r = 0.60 + 0.05 * Math.sin((j / nr) * 2.6), m = Math.round((2 * PI * r) / g); for (let i = 0; i < m; i++) { const t = ((i + (j % 2) * 0.5) / m) * PI * 2; L.push([r * Math.cos(t), y - 0.20 * r * Math.sin(t) * (1 - j / nr), r * Math.sin(t), 0, j > nr - 2 ? 0.75 : 0]); } }
        const cord = Math.round(1.0 / (g * 0.7)); for (let i = 0; i <= cord; i++) { const u = i / cord; for (let k = 0; k < 3; k++) { const a = k * 2.09 + u * 20; L.push([0.90 * u + 0.018 * Math.cos(a), 0.47 - 0.10 * u * u * 0.4 + 0.018 * Math.sin(a), 0.30 * u, 0, 1]); } } const drop = Math.round(0.95 / (g * 0.8)); for (let i = 0; i <= drop; i++) { const u = i / drop, thick = u > 0.55 ? 0.05 + 0.10 * (u - 0.55) : 0.018, m = u > 0.55 ? 8 : 3; for (let k = 0; k < m; k++) { const a = (k / m) * PI * 2 + (u > 0.55 ? 0 : u * 20); L.push([0.90 + thick * Math.cos(a), 0.43 - 0.95 * u, 0.30 + thick * Math.sin(a), u, 1]); } } for (let i = 0; i < 40; i++) { const y = 1 - (2 * (i + 0.5)) / 40, r = Math.sqrt(1 - y * y), t = i * 2.4; L.push([0.075 * r * Math.cos(t), 0.47 + 0.075 * y, 0.075 * r * Math.sin(t), 0, 1]); } return L; };
      const cup = (g) => { const L = [], P = [[0, -1.02], [0.56, -1.02], [0.56, -0.84], [0.44, -0.82], [0.44, -0.66], [0.17, -0.60], [0.10, -0.42], [0.19, -0.32], [0.10, -0.22], [0.13, -0.10], [0.40, 0.02], [0.58, 0.26], [0.64, 0.56], [0.66, 0.92], [0.72, 0.96], [0.66, 0.99], [0.58, 0.92], [0.52, 0.50], [0.30, 0.20], [0, 0.12]]; for (let k = 0; k < P.length - 1; k++) { const d = Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]), n = Math.max(1, Math.round(d / g)); for (let i = 0; i < n; i++) { const u = i / n, r = P[k][0] + (P[k + 1][0] - P[k][0]) * u, y = P[k][1] + (P[k + 1][1] - P[k][1]) * u, m = Math.max(1, Math.round((2 * PI * r) / g)); for (let j = 0; j < m; j++) { const t = ((j + (i % 2) * 0.5) / m) * PI * 2, band = y > 0.86 || (y < -0.62 && y > -0.84); L.push([r * Math.cos(t), y, r * Math.sin(t), 0, band ? 0.80 : 0.46]); } } }
        for (const s of [-1, 1]) { const n = Math.round(1.75 / (g * 0.8)); for (let i = 0; i <= n; i++) { const u = i / n, a = 1.42 - u * 3.0, x = 0.62 + 0.40 * Math.cos(a) + 0.02, y = 0.50 + 0.36 * Math.sin(a); if (x < 0.50) continue; for (let k = 0; k < 7; k++) { const b = (k / 7) * PI * 2, r = 0.055; L.push([s * (x + r * Math.cos(b) * Math.cos(a)), y + r * Math.cos(b) * Math.sin(a), r * Math.sin(b), 0, 0.62]); } } }
        const u0 = g * 0.62; for (let x = -0.33; x <= 0.33; x += u0) for (let y = -0.33; y <= 0.33; y += u0) { const a = Math.atan2(x, y), r = Math.hypot(x, y), s = PI / 5, w = Math.abs((((a + s) % (2 * s)) + 2 * s) % (2 * s) - s), R1 = 0.33, R2 = 0.135, lim = (R1 * R2 * Math.sin(s)) / (R2 * Math.sin(s - w) + R1 * Math.sin(w)); if (r < lim) L.push([x, 0.47 + y, Math.sqrt(Math.max(0, 0.66 * 0.66 - x * x)) + 0.03, 0, 1, 0.66]); } return L; };
      const papers = (g) => { const L = []; [[-0.20, -0.30, -0.17], [0.20, -0.15, 0.13], [0, 0, 0]].forEach(([dx, dz, rot], id) => { const w = 1.92, h = 1.34, nx = Math.round(w / g), ny = Math.round(h / g); for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const x = (i / nx - 0.5) * w, y = (j / ny - 0.5) * h, ex = Math.min(i, nx - i), ey = Math.min(j, ny - j), frame = Math.min(ex, ey) === 2 && id === 2, row = Math.round((h / 2 - y) / g), line = id === 2 && ((Math.abs(y - 0.34) < g * 1.1 && Math.abs(x) < 0.46) || ([0.12, -0.05, -0.22].some((v) => Math.abs(y - v) < g * 0.95) && Math.abs(x) < 0.66) || (Math.abs(y + 0.42) < g * 0.55 && x > -0.68 && x < -0.22)); const X = x * Math.cos(rot) - y * Math.sin(rot), Y = x * Math.sin(rot) + y * Math.cos(rot); L.push([X + dx, Y - 0.10 + (id < 2 ? 0.16 : 0), dz + 0.10 * Math.cos(x * 1.7) - 0.05, 0, frame ? 0.85 : line ? (y > 0.2 ? 0.95 : -1) : id < 2 ? -0.30 : 0]); } });
        const R0 = 0.25; for (let i = 0; i < 150; i++) { const r = R0 * Math.sqrt((i + 0.5) / 150), t = i * 2.39996; L.push([0.50 + r * Math.cos(t), -0.50 + r * Math.sin(t), 0.15 + 0.05 * Math.cos(r * 9), 0, 1]); } for (let i = 0; i < 40; i++) { const t = (i / 40) * PI * 2, r = R0 + 0.035 * Math.cos(t * 12); L.push([0.50 + r * Math.cos(t), -0.50 + r * Math.sin(t), 0.12, 0, 0.9]); } for (const s of [-1, 1]) for (let i = 0; i < 12; i++) for (let j = -1; j <= 1; j++) { const u = i / 11; L.push([0.50 + s * (0.06 + 0.13 * u) + j * 0.055, -0.70 - 0.40 * u, 0.11 + 0.03 * Math.sin(u * 5), u * 0.4, 0.8]); } return L; };
      const each = Math.floor(N * 0.193); [cap, cup, papers].forEach((f, i) => { const low = [0.26, 0, 0.02][i]; let g = 0.045, L; do { g *= 1.03; L = f(g); } while (L.length > each); L.forEach((p) => l.push({ k: i * 4 - 4 + p[0], a: [p[0], p[1] - low, p[2], g * 0.53 * (p[5] || 1)], b: [0, i, p[3], 0], c: [0, 0, p[4], 0] })); });
      for (let i = 0; i < 3; i++) { let g = 0.05, L; do { g *= 1.03; L = []; for (let r = 1.0; r > 0.02; r -= g) { const m = Math.max(1, Math.round((2 * PI * r) / g)); for (let j = 0; j < m; j++) for (const h of r > 1 - g * 0.5 ? [0, -1, -2] : [0]) L.push([r, (j / m) * PI * 2, h * g * 0.95 - g * 0.5, h < 0 ? 1 : 0]); } } while (L.length > N * 0.035); L.forEach((p) => l.push({ k: i * 4 - 4, a: [p[0], p[1], p[2], g * 0.53], b: [1, i, 0, 0], c: [0, 0, p[3], 0] })); const rg = Math.floor(90 * q); for (let j = 0; j < rg * 2; j++) l.push({ k: i * 4 - 4, a: [((j % rg) / rg) * PI * 2, j < rg ? 0.9 : -0.9, 0, 0.026 * z], b: [4, i, 0, 0] }); }
      const nx = Math.max(4, Math.round(9 * q)), nz = Math.max(6, Math.round(12 * q)); for (let i = 0; i < 3; i++) { for (let s = 0; s < 8; s++) for (let x = 0; x < nx; x++) for (let y = 0; y < nz; y++) l.push({ k: i * 4 - 2 + s * 0.3, a: [x / (nx - 1), y / (nz - 1), 0, 0.040 * z], b: [2, i, s, 0] }); const m = Math.floor(120 * q); for (let j = 0; j < m; j++) l.push({ k: i * 4 - 4 + (j / m) * 4, a: [j / m, 0, 0, 0.022 * z], b: [3, i, 0, 0] }); }
      l.push({ k: -4, a: [0, 0, 0, 0.165], b: [5, 0, 0, 0] }); for (let i = 0; i < 24; i++) l.push({ k: -4, a: [(i + 1) / 25, 0, 0, 0.050], b: [6, R(), R(), R()] }); for (let i = 0; l.length < N; i++) l.push({ k: (R() - 0.5) * 10, a: [(R() - 0.5) * 17, 0.6 + 4.2 * R(), -3 - 4 * R(), i < 110 ? (0.010 + 0.014 * R()) * z : 0], b: [7, R(), R(), 0] }); return pack(l); },
    /* skills: a cable for every skill, a ring they all plug into, and a shape for each project */
    () => { const l = [], S = this.rows.length;
      const per = 2 * Math.floor(N * 0.0058), ma = Math.round(168 * q), mi = 5, each = Math.floor((N - S * (per + 18) - ma * mi - 5 * 44 - 8) / 5), torus = (R0, r0, g, f) => { const L = [], ma = Math.round((2 * PI * R0) / g), mi = Math.max(5, Math.round((2 * PI * r0) / g)); for (let i = 0; i < ma; i++) for (let j = 0; j < mi; j++) { const A = ((i + (j % 2) * 0.5) / ma) * PI * 2, B = (j / mi) * PI * 2, w = R0 + r0 * Math.cos(B); L.push(f(w * Math.cos(A), w * Math.sin(A), r0 * Math.sin(B))); } return L; };
      const ball = (x, y, z0, r, n, m) => Array.from({ length: n }, (_, i) => { const v = 1 - (2 * (i + 0.5)) / n, h = Math.sqrt(1 - v * v), t = i * 2.39996; return [x + r * h * Math.cos(t), y + r * v, z0 + r * h * Math.sin(t), m]; });
      const E = [(g) => [...torus(0.78, 0.17, g, (x, y, w) => [x, y, w, 0]), ...ball(0, 0, 0, 0.26, Math.max(30, Math.round(1.0 / (g * g))), 1)], (g) => [...torus(0.56, 0.10, g, (x, y, w) => [x - 0.32, y, w, 0]), ...torus(0.56, 0.10, g, (x, y, w) => [x + 0.32, y * 0.42 - w, y * 0.90, 1])],
        (g) => { const L = [], n = Math.ceil(0.86 / g), D = Math.round(0.24 / g), ins = (x, y, e) => (Math.abs(x) <= 0.30 - e && Math.abs(y) <= 0.86 - e) || (Math.abs(y) <= 0.30 - e && Math.abs(x) <= 0.86 - e); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -D; k <= D; k++) { const x = i * g, y = j * g; if (!ins(x, y, -0.001) || (ins(x, y, g * 1.01) && Math.abs(k) < D)) continue; L.push([x, y, k * g, 0]); } return L; },
        (g) => { const L = [], stem = (h) => [0.07 * Math.sin(h * 3.0) - 0.02, -0.98 + h * 1.25, 0.05 * Math.cos(h * 3)]; const ns = Math.round(1.25 / (g * 0.55)); for (let i = 0; i <= ns; i++) { const h = i / ns, p = stem(h), t = i * 2.4; L.push([p[0] + 0.030 * Math.cos(t), p[1], p[2] + 0.030 * Math.sin(t), 1]); }
          [[0.30, 0.25, 0.98, 0.30], [0.34, 0.25 + PI, 0.94, 0.34], [0.64, 0.62, 0.84, 0.62], [0.67, 0.62 + PI, 0.80, 0.66], [0.99, 0.3, 0.80, 2.4]].forEach(([h, az, len, up]) => { const o = stem(h), n = Math.round(len / g), el = Math.min(1.45, up); for (let i = 0; i <= n; i++) { const u = i / n, w = 0.29 * len * Math.pow(Math.sin(PI * Math.pow(u * 0.97 + 0.02, 0.8)), 0.85), m = Math.round(w / g), r = u * len * Math.cos(el) * (1 - 0.1 * u), y = u * len * Math.sin(el) - 0.22 * len * u * u * Math.cos(el); for (let j = -m; j <= m; j++) { const v = m ? j / m : 0, x = v * w, face = 0.55; L.push([o[0] + Math.cos(az) * r - Math.sin(az) * x * (1 - face) - Math.sin(el) * Math.sign(Math.cos(az)) * x * face, o[1] + y + x * face * Math.cos(el) + 0.10 * w * v * v, o[2] + Math.sin(az) * r + x * 0.75, j === 0 ? 1 : 0]); } } }); return L; },
        (g) => { const P = [[0, 0, 0, 0.27], [0.72, 0.42, 0.1, 0.17], [-0.62, 0.55, -0.2, 0.17], [-0.70, -0.42, 0.25, 0.17], [0.50, -0.66, -0.1, 0.17], [0.02, 0.88, 0.2, 0.13]], L = []; P.forEach((p, i) => L.push(...ball(p[0], p[1], p[2], p[3], Math.max(14, Math.round((9 * p[3] * p[3]) / (g * g))), i ? 0 : 1))); [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [2, 3], [1, 4]].forEach(([a, b]) => { const d = Math.hypot(...[0, 1, 2].map((k) => P[a][k] - P[b][k])), n = Math.round(d / (g * 0.62)); for (let i = 1; i < n; i++) L.push([...[0, 1, 2].map((k) => P[a][k] + (P[b][k] - P[a][k]) * (i / n)), 0, 0.5]); }); return L; }];
      E.forEach((f, i) => { let g = 0.05, L; do { g *= 1.03; L = f(g); } while (L.length > each); L.forEach((p) => l.push({ k: p[0] * 1.6, a: [p[0], p[1], p[2], g * 0.54 * (p[4] || 1)], b: [2, S + i, 0, 0], c: [0, 0, p[3], i === 0 || i === 4 ? 1 : 0] })); });
      for (let s = 0; s < S; s++) { const k = s < 10 ? -6 : 6, h = R(); l.push({ k, a: [0, 0, 0, 1], b: [1, s, 0, 0] }, { k: k * 0.4, a: [0, 0, 0, 1], b: [5, s, 0, 0] }); for (let j = 0; j < 16; j++) l.push({ k, a: [1, (j / 16) * PI * 2, 0, 1], b: [1, s, 0, 0] }); for (let i = 0; i < per; i++) l.push({ k: k * (1 - 0.6 * (i / per)), a: [i / per, 0, 0, z], b: [0, s, i % 2, 0], c: [h, 0, 0, 0] }); }
      for (let i = 0; i < ma; i++) for (let j = 0; j < mi; j++) { const t = ((i + (j % 2) * 0.5) / ma) * PI * 2; l.push({ k: 2.4 * Math.cos(t), a: [t, (j / mi) * PI * 2, 0, 0.0265 * z], b: [3, 0, 0, 0] }); }
      for (let p = 0; p < 5; p++) for (let j = 0; j < 44; j++) l.push({ k: p * 1.6 - 3.2, a: [(j / 44) * PI * 2, 0, 0, 0.058], b: [4, S + p, 0, 0] });
      return pack(l); },
    () => { const l = [], st = Math.round(18 * q), per = Math.floor((N * 0.72) / st); for (let i = 0; i < st; i++) for (let j = 0; j < per; j++) { const t = (j / per) * PI * 2, inner = i % 3 === 2; l.push({ k: Math.cos(t), a: [t, (i / st) * PI * 2, inner ? 0.30 : 0.52, (inner ? 0.029 : 0.038) * z], b: [0, 0, 0, 0] }); } let g = 0.07 * z; { let e; do { g *= 1.03; e = []; const w = 2.15, h = 1.42, nx = Math.round(w / g), ny = Math.round(h / g); for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const x = (i / nx - 0.5) * w, y = (j / ny - 0.5) * h, rim = i === 0 || j === 0 || i === nx || j === ny; const fold = Math.abs(y + h / 2 - (w / 2 - Math.abs(x)) * 0.62) < g * 0.72 && Math.abs(x) > w * 0.13; for (const zz of rim ? [-0.14, -0.05, 0.04, 0.12] : [-0.14, 0.12]) e.push({ k: x * 0.4, a: [x, y, zz, g * 0.52], b: [1, -1, 0, 0], c: [0, 0, fold && zz > 0 ? 0.9 : 0, 0] }); } for (let j = 0; j <= Math.round(0.84 / g); j++) { const d = j * g, half = (1 - d / 0.86) * w / 2, m = Math.max(1, Math.round(half * 2 / g)); for (let i = 0; i <= m; i++) { const edge = i === 0 || i === m || j === 0; e.push({ k: 0, a: [(i / m - 0.5) * half * 2, h / 2 - d, 0.12 + g * 0.95, g * 0.52], b: [1, d, 0, 0], c: [0, 0, edge ? 1 : 0.10, 0] }); } } } while (e.length > N * 0.2); l.push(...e, { k: 0, a: [0, 0, 0, 0.17], b: [2, 0, 0, 0] }); } const dust = N - l.length; for (let i = 0; i < dust; i++) { const t = R() * PI * 2; l.push({ k: Math.cos(t), a: [t, R() * PI * 2, 0.62 + 0.5 * R() * R(), (0.008 + 0.014 * R()) * z], b: [0, 0, 0, 0] }); } return pack(l); },
    null,
    /* wedding invitation: two linked rings, a stone, and petals */
    () => { const l = [], per = Math.floor(N * 0.33), mi = Math.round(17 * q), ma = Math.floor(per / mi); for (let k = 0; k < 2; k++) for (let i = 0; i < ma; i++) for (let j = 0; j < mi; j++) l.push({ k: k * 2 - 1, a: [0, ((i + (j % 2) * 0.5) / ma) * PI * 2, (j / mi) * PI * 2, 0.043 * z], b: [k, 0, 0, 0] }); const st = Math.floor(230 * q * q); for (let i = 0; i < st; i++) { const y = 1 - (2 * (i + 0.5)) / st, t = i * 2.39996, r = y > 0 ? (1 - y) * 0.9 + 0.1 : 1 + y * 0.98, s = 0.30; l.push({ k: -1, a: [r * Math.cos(t) * s, y * s * 0.86, r * Math.sin(t) * s, 0.034 * z], b: [2, R(), 0, 0] }); }
      const each = Math.round(26 * q), n = Math.floor((N - l.length) / each); for (let p = 0; p < n; p++) { const b = [3, R(), R(), R()]; for (let i = 0; i < each; i++) { const t = i * 2.39996, r = Math.sqrt((i + 0.5) / each), x = r * Math.cos(t) * 0.125 * (1 - 0.25 * r * Math.sin(t)), y = r * Math.sin(t) * 0.18; l.push({ k: (b[3] - 0.5) * 6, a: [x, y, 0.9 * (x * x + y * y), 0.030 * z], b }); } } return pack(l); },
    /* testing: a question bubble and an answer bubble with dots, a tick and a cross */
    () => { let g = 0.062, l; const bub = (w, h, r, cx, cy, cz, tail, dark, type) => { const P = [], inside = (x, y, e) => { const dx = Math.max(Math.abs(x) - (w / 2 - r), 0), dy = Math.max(Math.abs(y) - (h / 2 - r), 0); return Math.hypot(dx, dy) <= r - e || (tail && y < -h / 2 + 0.3 - e * 0.5 && y > -h / 2 - 0.62 + e * 1.6 && x * tail > w * 0.22 + e + (-h / 2 - y) * 0.10 && x * tail < w * 0.22 + 0.62 - e - (-h / 2 - y) * 0.75); }; const nx = Math.ceil((w / 2 + 0.2) / g), ny = Math.ceil((h / 2 + 0.8) / g), nz = Math.max(2, Math.round(0.42 / g)); for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) { const x = i * g + (j & 1 ? g / 2 : 0), y = j * g * 0.94; if (!inside(x, y, 0)) continue; const rim = !inside(x, y, 0.13); for (let k = rim ? 0 : 0; k <= (rim ? nz : 0); k++) P.push({ k: cx + x, a: [cx + x, cy + y, cz + k * g, g * 0.52], b: [0, 0, 0, 0], c: [0, 0, rim ? 0 : dark, 0] }); } return P; };
      do { g *= 1.025; l = [...bub(4.3, 2.35, 0.62, 0.75, -0.62, 0, 1, -0.92), ...bub(3.0, 1.35, 0.48, -1.55, 1.85, -0.9, -1, -0.80)]; [[-1.05, 2.12, 1.75], [-1.05, 1.86, 1.95], [-1.05, 1.60, 1.15]].forEach(([, y, w], r) => { for (let x = 0; x < w; x += g) for (let j = 0; j < 2; j++) l.push({ k: -2, a: [-2.62 + x, 0, y + j * g * 0.9, g * 0.52], b: [2, -0.9 + g * 1.4, 1, 0], c: [0, 0, 0.10, 0] }); });
        const mark = Math.floor(N * 0.105), tick = [[-0.62, -0.05], [-0.18, -0.50], [0.78, 0.52]], along = (P, u, th) => { const len = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), T = len.reduce((a, b) => a + b, 0); let d = u * T, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++]; const f = Math.min(1, d / len[i]); return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; };
        for (let i = 0; i < mark; i++) { const id = i % 3, m = Math.floor(mark / 3), j = Math.floor(i / 3), v = 1 - (2 * (j + 0.5)) / m, rr = Math.sqrt(Math.max(0, 1 - v * v)), t = j * 2.39996, D = [rr * Math.cos(t) * 0.23, v * 0.23, rr * Math.sin(t) * 0.23], ph = i * 2.39996, tr = 0.135, o = [tr * Math.cos(ph) * 0.8, tr * Math.sin(ph) * 0.8, tr * Math.cos(ph * 1.7)], A = along(tick, (i + 0.5) / mark), X = i % 2 ? along([[-0.52, -0.52], [0.52, 0.52]], (i + 0.5) / mark) : along([[-0.52, 0.52], [0.52, -0.52]], (i + 0.5) / mark); const cx = 0.75, cy = -0.62, cz = 0.30; l.push({ k: 0.7, a: [cx + (id - 1) * 0.92 + D[0], cy + D[1], cz + D[2], 0.034 * z], b: [1, cx + A[0] + o[0], cy + A[1] + o[1], cz + o[2]], c: [cx + X[0] + o[0], cy + X[1] + o[1], cz + o[2], id] }); }
      } while (l.length > N); return pack(l); },
    /* the opening: his portrait in spheres, the ring, the lamp with its string of pearls, and the sheet that is floor and wall */
    () => { const sp = this.face.edge, room = Math.floor(N * 0.36), hot = (u, v) => ((u - 0.512) / 0.185) ** 2 + ((v - 0.315) / 0.27) ** 2 < 1; let g = 0.0060, l; do { g *= 1.02; l = []; for (const [st, fine] of [[g, 1], [g * 1.75, 0]]) for (let j = 0; j * st * 0.87 < 1; j++) { const v = (j + 0.5) * st * 0.87, r = Math.min(99, Math.floor(v * 100)), x0 = sp[r * 2] / 255, x1 = sp[r * 2 + 1] / 255; if (x1 <= x0) continue; for (let u = x0 + st * (0.35 + (j % 2) * 0.5); u < x1 - st * 0.2; u += st) if (hot(u, v) === !!fine) l.push({ k: (u - 0.5) * 7 + 2.6, a: [u, v, 0, st * 0.59], b: [1, R(), R(), R()], d: [u, v, 1, 0] }); } } while (l.length > room);
      const rg = Math.floor(250 * q * q); for (let i = 0; i < rg * 3; i++) { const t = ((i + (Math.floor(i / rg) % 2) * 0.5) / rg) * PI * 2; l.push({ k: 2.6 + Math.cos(t) * 3.6, a: [t, 0, 0, 0.027 * z], b: [2, 0, Math.floor(i / rg) - 1, 0], d: [0, 0, 0, 1] }); } l.push({ k: 2.6, a: [0, 0, 0, 0.125], b: [3, 0, 0, 0], d: [0, 0, 0, 1] }); const pe = Math.round(84 * q); for (let i = 1; i <= pe; i++) l.push({ k: 2.6, a: [i / pe, 0, 0, 0.050], b: [4, 0, 0, 0], d: [0, 0, 0, 1] });
      const A = this.tall ? 1.6 : this.W / this.H, foc = (12.5 * (this.slim ? 0.64 : Math.min(1, A * 0.72))) / 4.4, left = N - l.length, wide = (this.wide = Math.max(9, Math.min(27, (37.5 / foc) * A + 0.8))), long = this.slim ? 17 : 17.9, from = this.slim ? 1.7 : 0, ns = Math.floor(Math.sqrt((left * (long - from)) / wide)), nx = Math.floor(left / ns); for (let i = 0; i < nx; i++) for (let j = 0; j < ns; j++) { const x = ((i + (j % 2) * 0.5) / nx - 0.5) * wide; l.push({ k: x, a: [x, 0, from + ((j + 0.5) / ns) * (long - from), (wide / nx) * 0.335], b: [0, R(), R(), R()], d: [0, 0, 0, 0] }); } return pack(l); },
    ];
    return this.look.map((s, i) => () => { seed = 11 + i * 977; return s.dia ? pack(this.diagram(N, s.dia, R)) : make[s.k](); });
  }

  /* solid parts for the diagrams, as points on a grid of size g */
  solid(n, g, R) {
    const P = [], T = Math.PI * 2, box = (w, h, d, ox, oy, oz) => { const a = Math.max(1, Math.round(w / g)), b = Math.max(1, Math.round(h / g)), c = Math.max(1, Math.round(d / g)); for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) for (let k = 0; k <= c; k++) if (!(i > 0 && i < a && j > 0 && j < b && k > 0 && k < c)) P.push([ox + (i / a - 0.5) * w, oy + (j / b) * h, oz + (k / c - 0.5) * d]); };
    const orb = (r, x, y, z) => { const m = Math.max(12, Math.round((12.6 * r * r) / (g * g * 0.88))); for (let i = 0; i < m; i++) { const v = 1 - (2 * (i + 0.5)) / m, q = Math.sqrt(1 - v * v), t = i * 2.39996; P.push([x + r * q * Math.cos(t), y + r * v, z + r * q * Math.sin(t)]); } };
    const hoop = (r, y, z, th, up) => { const m = Math.round((T * r) / g), q = Math.max(3, Math.round((T * th) / g)); for (let i = 0; i < m; i++) for (let j = 0; j < q; j++) { const t = ((i + (j % 2) * 0.5) / m) * T, f = (j / q) * T, e = r + th * Math.cos(f); P.push(up ? [e * Math.cos(t), y + e * Math.sin(t), z + th * Math.sin(f)] : [e * Math.cos(t), y + th * Math.sin(f), z + e * Math.sin(t)]); } };
    const { s, w = 1, h = 0.4, d = 1, r = 0.4 } = n;
    if (s === 'slab') box(w, h, d, 0, 0, 0);
    else if (s === 'screens') for (let i = 0; i < n.n; i++) box(w, h, d, (i - (n.n - 1) / 2) * n.gap, 0, 0);
    else if (s === 'table') { const k = n.n, bar = (h / k) * 0.62; for (let i = 0; i < k; i++) box(i === k - 1 ? w * 1.06 : w, i === k - 1 ? bar * 1.2 : bar, i === k - 1 ? d * 1.3 : d, 0, (h / k) * i, 0); }
    else if (s === 'store') { const k = 3, lay = Math.max(2, Math.round((h / k) * 0.72 / g)); for (let b = 0; b < k; b++) for (let j = 0; j <= lay; j++) { const y = (h / k) * b + ((h / k) * 0.72 * j) / lay, m = Math.round((T * r) / g); for (let i = 0; i < m; i++) { const t = ((i + (j % 2) * 0.5) / m) * T; P.push([r * Math.cos(t), y, r * Math.sin(t)]); } if (j === lay) for (let q = r - g; q > 0; q -= g) { const c = Math.max(1, Math.round((T * q) / g)); for (let i = 0; i < c; i++) P.push([q * Math.cos((i / c) * T), y, q * Math.sin((i / c) * T)]); } } }
    else if (s === 'ball') orb(r, 0, r + (n.y || 0), 0);
    else if (s === 'ring') hoop(r, n.y || 0.12, 0, n.th || 0.1);
    else if (s === 'lock') { box(w, h, d, 0, 0, 0); hoop(r, h * 0.5, 0, 0.09); hoop(r, h * 0.5 + 0.36, 0, 0.05); }
    else if (s === 'clock') { hoop(r, r + 0.1, 0, r * 0.2, 1); orb(r * 0.26, 0, r + 0.1, 0); for (let i = 1; i <= 5; i++) { P.push([0, r + 0.1 + (r * 0.66 * i) / 5, 0]); if (i < 5) P.push([(r * 0.5 * i) / 4, r + 0.1, 0]); } }
    else if (s === 'layer') { const [a, b] = n.grid; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) P.push([0, r + j * n.gap, (i - (a - 1) / 2) * n.gap, r]); }
    else if (s === 'cross') { const k = 0.3; for (const [a, b] of [[r, r * k], [r * k, r]]) box(a * 2, b * 2, r * 0.5, 0, r - b, 0); }
    return P;
  }
  diagram(N, d, R) {
    let g = 0.075, l; const z = Math.sqrt(12288 / N);
    do {
      g *= 1.04; l = [];
      d.nodes.forEach((n, i) => { const [x, y, q] = n.at; for (const p of this.solid(n, g, R)) l.push({ k: x + p[0], a: [x + p[0], y + p[1], q + p[2], p[3] || g * 0.53], b: [0, x, y + this.tall1(n) / 2, q], c: [n.reach || 1.1, i * 1.7, n.tint || 0, 0] }); });
      d.links.forEach(([a, b, o = {}], e) => { const A = a.length ? a : d.nodes[a].at, B = b.length ? b : d.nodes[b].at, st = o.n || 3, y = 0.07, dx = B[0] - A[0], dz = B[2] - A[2], len = Math.hypot(dx, dz, (B[1] || 0) - (A[1] || 0)) || 1, c = Math.round(len / 0.085), nx = (-dz / len) * 0.062, nz = (dx / len) * 0.062; for (let s = 0; s < st; s++) for (let i = 0; i < c; i++) { const q = s - (st - 1) / 2, back = o.both && s % 2 ? -1 : 1, F = [A[0] + nx * q, A[1] + y + (o.y || 0), A[2] + nz * q], G = [B[0] + nx * q, B[1] + y + (o.y || 0), B[2] + nz * q], [U, V] = back > 0 ? [F, G] : [G, F]; l.push({ k: A[0], a: [...U, 0.021 * z], b: [1, ...V], c: [(i + s * 0.33) / c, 0.32 / len, o.tint || 0, 0] }); } });
    } while (l.length > N - 70);
    [d.path, d.path2].forEach((p, j) => { if (!p) return; l.push({ k: 0, a: [0, 0, 0, d.pr || 0.19], b: [2, j, 0, 0] }); for (let i = 1; i <= 30; i++) l.push({ k: 0, a: [0, 0, 0, 0.036 * z], b: [3, j, i / 30 * 0.8, 0], c: [R(), R(), R(), 0] }); });
    return l;
  }
  tall1(n) { return n.s === 'ball' ? (n.r || 0.4) * 2 + (n.y || 0) * 2 : n.s === 'clock' ? (n.r || 0.4) * 2.2 : n.s === 'ring' ? 0.24 : n.s === 'layer' ? (n.grid[1] - 1) * n.gap + n.r * 2 : n.s === 'cross' ? n.r * 2 : n.s === 'lock' ? n.h + 0.5 : n.h || 0.4; }
  /* the route of the bright sphere: it stops above each part, then moves on */
  route(d, p) { if (!p) return null; if (p.pts) return p.pts; let t = 0; const out = []; for (const [n, wait, go] of p) { const at = Array.isArray(n) ? n : [d.nodes[n].at[0], d.nodes[n].at[1] + this.tall1(d.nodes[n]) + 0.3, d.nodes[n].at[2]]; out.push([...at, t]); t += wait; if (wait) out.push([...at, t]); t += go || 0; } return out; }
  ways(a, b) { const w = this.wbuf || (this.wbuf = new Float32Array(512)); if (this.wa === a && this.wb === b) return w; this.wa = a; this.wb = b; this.pn = [0, 0, 0, 0]; [a, b].forEach((s, i) => { if (!s.dia) return; [s.dia.path, s.dia.path2].forEach((p, j) => { const r = this.route(s.dia, p); if (!r) return; this.pn[i * 2 + j] = r.length; r.forEach((q, k) => w.set(q, (i * 64 + j * 32 + k) * 4)); }); }); return w; }
  spot3(r, t) { const L = r[r.length - 1][3], q = ((t % L) + L) % L; for (let i = 0; i < r.length - 1; i++) { const a = r[i], b = r[i + 1]; if (q >= a[3] && q <= b[3]) { let f = (q - a[3]) / Math.max(b[3] - a[3], 0.001); f = f * f * (3 - 2 * f); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; } } return r[0]; }
}
const site = new Component({});
site.rootRef(document.getElementById('root'));
site.componentDidMount();
document.querySelectorAll('[data-tog]').forEach((b) => { b.onclick = () => site.toggle(); });
