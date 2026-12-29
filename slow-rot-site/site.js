{
  const list = document.getElementById('list');
  const zoom = document.getElementById('zoom');
  const zoomed = document.getElementById('zoomed');
  const works = ARTWORKS.filter(w => SHOW_UNFINISHED || !w.unfinished);

  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const k in props) k in e ? e[k] = props[k] : e.setAttribute(k, props[k]);
    e.append(...kids.filter(Boolean));
    return e;
  };

  const picture = (s, w) => {
    if (!s.src) return el('div', { className: 'empty' }, `${s.label}: photo to come`);
    const img = el('img', { src: s.src, alt: s.alt || `${w.title} by ${w.creator}`, loading: 'lazy' });
    const b = el('button', { type: 'button' }, img);
    b.setAttribute('aria-label', `Enlarge: ${img.alt}`);
    b.addEventListener('click', () => { zoomed.src = s.src; zoomed.alt = img.alt; zoom.showModal(); });
    return b;
  };

  const stages = (w, i) => {
    const pics = w.stages.map(s => picture(s, w));
    const stack = el('div', { className: 'stack' }, ...pics);
    if (pics.length < 2) return [stack];
    const range = el('input', { type: 'range', id: `stage-${i}`, min: 0, max: pics.length - 1, step: 0.01, value: 0 });
    range.setAttribute('aria-label', `Stage of decay for ${w.title}`);
    const marks = w.stages.map((s, n) => {
      const b = el('button', { type: 'button' }, s.label);
      b.addEventListener('click', () => { range.value = n; show(); });
      return b;
    });
    const show = () => {
      const v = +range.value, now = Math.round(v);
      pics.forEach((p, n) => {
        p.style.opacity = n ? Math.min(1, Math.max(0, v - n + 1)) : 1;
        p.inert = n !== now;
        p.style.pointerEvents = n === now ? '' : 'none';
        marks[n].setAttribute('aria-pressed', n === now);
      });
      range.setAttribute('aria-valuetext', w.stages[now].label);
    };
    // Arrow keys move one whole stage at a time.
    range.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) { e.preventDefault(); range.value = Math.round(+range.value) + d; show(); }
    });
    range.addEventListener('input', show);
    show();
    return [stack, range, el('div', { className: 'marks' }, ...marks)];
  };

  const media = (w, i) => {
    const out = [];
    if (w.stages?.length) out.push(...stages(w, i));
    if (w.details) out.push(el('div', { className: 'details' }, ...w.details.map(s => picture(s, w))));
    if (w.video) {
      const v = el('video', { controls: true, preload: 'metadata', playsInline: true, src: w.video.src });
      if (w.video.captions) v.append(el('track', { kind: 'captions', src: w.video.captions, srclang: 'en', label: 'Captions', default: true }));
      out.push(v);
    }
    if (w.youtube) out.push(el('iframe', { src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtube)}`, title: `${w.title}, video`, allowFullscreen: true, loading: 'lazy' }));
    if (w.audio) out.push(el('audio', { controls: true, preload: 'metadata', src: w.audio }));
    if (w.text) out.push(el('p', { className: 'verse' }, w.text));
    return el('div', { className: 'media' }, ...out);
  };

  // Spots of mold spread between one work and the next, more of them each time.
  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const tones = ['#33544a', '#26302d', '#7c8a6d', '#8a5a2c'];
  const blob = (x, y, r) => {
    const pts = Array.from({ length: 12 }, (_, k) => {
      const a = k / 12 * Math.PI * 2, q = r * (.82 + rnd() * .3);
      return [x + Math.cos(a) * q, y + Math.sin(a) * q];
    });
    const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
    return 'M' + mid(pts[11], pts[0]) + pts.map((q, k) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mid(q, pts[(k + 1) % 12])}`).join('') + 'Z';
  };
  const spread = i => {
    const age = works.length < 2 ? 1 : (i + 1) / (works.length - 1);
    const flip = i % 2, count = Math.round(14 + 62 * age);
    let out = '';
    for (let k = 0; k < count; k++) {
      const far = Math.pow(rnd(), 1.5) * (.35 + .65 * age);
      const x = (flip ? 1 - far : far) * 1200, y = 90 + (rnd() + rnd() - 1) * 78;
      const r = 1.5 + Math.pow(rnd(), 4) * (12 + 26 * age) * (1 - far * .5), c = tones[Math.floor(rnd() * 4)];
      out += `<g class="spot" style="--far:${far.toFixed(2)}">` + (r > 7 ? `<path d="${blob(x, y, r * 1.3)}" fill="#fbfaf3" opacity=".8"/>` : '') +
        `<path d="${blob(x, y, r)}" fill="${c}"/>` + (r > 7 ? `<path d="${blob(x, y, r * .5)}" fill="#17211e" opacity=".35"/>` : '') + '</g>';
    }
    const t = document.createElement('template');
    t.innerHTML = `<svg class="spread" viewBox="0 0 1200 180" preserveAspectRatio="${flip ? 'xMaxYMid' : 'xMinYMid'} slice" aria-hidden="true">${out}</svg>`;
    return t.content.firstChild;
  };

  works.forEach((w, i) => {
    const facts = [w.size, w.medium].filter(Boolean);
    const a = el('article', { className: 'work', id: `work-${i + 1}` },
      media(w, i),
      el('div', { className: 'label' },
        el('h3', {}, w.title),
        ...facts.map(f => el('p', { className: 'fact' }, f)),
        el('p', { className: 'by' }, w.creator),
        ...w.description.split('\n\n').map(t => el('p', { className: 'about' }, t)),
        w.subject && el('p', { className: 'meta' }, `Subject: ${w.subject}`),
        w.transcript && el('details', {}, el('summary', {}, 'Transcript'), el('p', {}, w.transcript))));
    a.setAttribute('aria-label', `${w.title}, ${w.creator}`);
    list.append(a);
    if (i < works.length - 1) list.append(spread(i));
  });
  if (!works.length) list.append(el('p', { className: 'work' }, 'The artworks are being installed.'));

  // The gallery wall ages a little with every work.
  list.parentElement.style.background = 'linear-gradient(#eef0ea,#e6e3d6 45%,#d8c8ae)';

  document.getElementById('people').append(...ARTWORKS.map(w => {
    const n = works.indexOf(w) + 1;
    return el('li', {}, n ? el('a', { href: `#work-${n}` }, w.creator) : w.creator);
  }));

  document.getElementById('close').addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const patches = [...document.querySelectorAll('.spread')];
    let queued = false;
    const grow = () => {
      queued = false;
      for (const s of patches) {
        const seen = (innerHeight - s.getBoundingClientRect().top) / (innerHeight * .65);
        s.style.setProperty('--seen', Math.min(1, Math.max(0, seen)).toFixed(3));
      }
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(grow); } }, { passive: true });
    addEventListener('resize', grow);
    grow();
  }
}
