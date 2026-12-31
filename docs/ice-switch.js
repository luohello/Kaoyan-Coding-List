// 只给桌面端的飘雪开关加触感反馈。开关本身仍由 snow.js 处理一次原生 click。
(() => {
  const button = document.getElementById('snowSwitch');
  const speaker = document.getElementById('snowSound');
  if (button.hidden) return;
  const desktop = matchMedia('(min-width: 921px) and (min-height: 511px) and (hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  button.append(canvas);

  const Audio = window.AudioContext || window.webkitAudioContext;
  const soundKey = 'kaoyan-ice-sound';
  let audible = true, audio, source;
  try { audible = localStorage.getItem(soundKey) !== 'off'; } catch { /* 本次有效 */ }
  function showSound() {
    speaker.setAttribute('aria-pressed', String(audible));
    speaker.title = audible ? '关闭冰裂音效' : '开启冰裂音效';
  }
  speaker.addEventListener('click', () => {
    audible = !audible;
    if (!audible) source?.stop();
    try { localStorage.setItem(soundKey, audible ? 'on' : 'off'); } catch { /* 本次有效 */ }
    showSound();
  });

  // 短噪声模拟破裂瞬间，几次衰减更快的细响模拟冰屑落下。连点时不叠加音量。
  function crack(volume, pieces) {
    if (!audible || !Audio) return;
    try {
      audio ??= new Audio({ latencyHint: 'interactive' });
      if (audio.state === 'suspended') audio.resume().catch(() => {});
      source?.stop();
      const rate = audio.sampleRate;
      const buffer = audio.createBuffer(1, Math.ceil(rate * .18), rate);
      const samples = buffer.getChannelData(0);
      let start = 0;
      for (let i = 0; i < pieces; i++) {
        const strength = volume / (1 + i * .5);
        const freq = 1500 + Math.random() * 2900;
        let last = 0;
        for (let j = 0; j < rate * .043 && start + j < samples.length; j++) {
          const t = j / rate;
          const noise = Math.random() * 2 - 1;
          const snap = (noise - .65 * last) * Math.exp(-t * 300);
          const ring = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 160);
          samples[start + j] += strength * (.65 * snap + .35 * ring);
          last = noise;
        }
        start += Math.round((.007 + Math.random() * .019) * rate);
      }
      source = audio.createBufferSource();
      source.buffer = buffer;
      source.connect(audio.destination);
      source.start();
    } catch {
      // 音频设备不可用时，保留原生开关和视觉反馈。
      speaker.hidden = true;
      audible = false;
    }
  }

  let frame, pressedAt, releasedAt, pointer, pieces, width, height;
  const rand = Math.random;
  const margin = 40;
  const clamp = (n, max = 1) => Math.min(max, Math.max(0, n));

  // 沿冰壳周边取点，相邻碎片共享同一条折线，裂缝与碎片边缘吻合。
  function fracture(x, y) {
    const rays = [];
    for (const [ax, ay, bx, by, count] of [
      [0, 0, width, 0, 5], [width, 0, width, height, 3],
      [width, height, 0, height, 5], [0, height, 0, 0, 3]
    ]) {
      for (let i = 0; i < count; i++) {
        const k = (i + (i ? rand() * .5 - .25 : 0)) / count;
        const dx = ax + k * (bx - ax) - x, dy = ay + k * (by - ay) - y;
        const tilt = (rand() - .5) * .14;
        rays.push([[x, y], [x + dx * .34 - dy * tilt, y + dy * .34 + dx * tilt],
          [x + dx * .7 + dy * tilt, y + dy * .7 - dx * tilt], [x + dx, y + dy]]);
      }
    }
    return rays.map((ray, i) => {
      const next = rays[(i + 1) % rays.length];
      const cx = (ray[3][0] + next[3][0] + x) / 3;
      const cy = (ray[3][1] + next[3][1] + y) / 3;
      const angle = Math.atan2(cy - y, cx - x);
      const shard = new Path2D();
      for (const [px, py] of [...ray, ...next.slice().reverse()]) shard.lineTo(px, py);
      shard.closePath();
      return { ray, shard, cx, cy, vx: Math.cos(angle) * (18 + rand() * 18),
        vy: Math.sin(angle) * 16 - 12 - rand() * 12, spin: rand() * 4 - 2,
        tint: ['#e5fcff', '#8cd2e6', '#fff'][i % 3] };
    });
  }

  function shell(progress) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(1, 2, width - 2, height - 4, 12);
    ctx.clip();
    ctx.lineJoin = 'round';
    for (const [i, { ray }] of pieces.entries()) {
      const reach = 3 * clamp(progress * 1.6 - (i % 3) * .3);
      if (!reach) continue;
      ctx.beginPath();
      ctx.moveTo(...ray[0]);
      for (let j = 0; j < reach; j++) {
        const k = Math.min(1, reach - j);
        const [x, y] = ray[j], [u, v] = ray[j + 1];
        ctx.lineTo(x + (u - x) * k, y + (v - y) * k);
      }
      ctx.strokeStyle = '#05425d85';
      ctx.lineWidth = i % 3 ? 1.15 : 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#ffffffed';
      ctx.lineWidth = i % 3 ? .55 : .85;
      ctx.stroke();
    }
    ctx.restore();
  }

  function burst(t) {
    for (const p of pieces) {
      ctx.save();
      ctx.translate(p.cx + p.vx * t, p.cy + p.vy * t + 42 * t * t);
      ctx.rotate(p.spin * t);
      const size = (1 - t) ** 2;
      ctx.scale(size, size);
      ctx.translate(-p.cx, -p.cy);
      ctx.globalAlpha = .84 * (1 - t);
      ctx.fillStyle = p.tint;
      ctx.fill(p.shard);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#fff';
      ctx.stroke(p.shard);
      ctx.restore();
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    pointer = null;
    button.classList.remove('pressing');
    canvas.hidden = true;
  }

  function draw(now) {
    ctx.clearRect(-margin, -margin, width + margin * 2, height + margin * 2);
    if (releasedAt) {
      const t = (now - releasedAt - 38) / 255;
      if (t >= 1) return stop();
      if (t < 0) shell(1);
      else burst(t);
    } else {
      const pressure = clamp((now - pressedAt) / 390);
      shell(.24 + .76 * pressure);
      if (pressure === 1) return;
    }
    frame = requestAnimationFrame(draw);
  }

  button.addEventListener('pointermove', e => {
    if (!desktop.matches || reduced.matches) return;
    const box = button.getBoundingClientRect();
    button.style.setProperty('--glint', (e.clientX - box.left) + 'px');
  });
  button.addEventListener('pointerdown', e => {
    if (!desktop.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
    stop();
    pointer = e.pointerId;
    pressedAt = performance.now();
    releasedAt = 0;
    crack(.034, 2);
    if (reduced.matches || !ctx.roundRect) return;
    const box = button.getBoundingClientRect();
    width = box.width;
    height = box.height;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    canvas.style.width = width + margin * 2 + 'px';
    canvas.style.height = height + margin * 2 + 'px';
    canvas.width = Math.ceil((width + margin * 2) * scale);
    canvas.height = Math.ceil((height + margin * 2) * scale);
    ctx.setTransform(scale, 0, 0, scale, margin * scale, margin * scale);
    pieces = fracture(5 + clamp(e.clientX - box.left - 5, width - 10),
      5 + clamp(e.clientY - box.top - 5, height - 10));
    canvas.hidden = false;
    button.classList.add('pressing');
    draw(pressedAt);
  });
  button.addEventListener('pointerup', e => {
    if (pointer !== e.pointerId || e.button !== 0) return;
    pointer = null;
    button.classList.remove('pressing');
    releasedAt = performance.now();
    const held = clamp((releasedAt - pressedAt) / 390);
    crack(.092 + .025 * held, 5 + Math.round(3 * held));
    if (!canvas.hidden) {
      cancelAnimationFrame(frame);
      draw(releasedAt);
    }
  });
  button.addEventListener('pointerleave', () => { if (pointer != null) stop(); });
  button.addEventListener('pointercancel', stop);
  window.addEventListener('blur', stop);
  function updateMode() {
    stop();
    button.parentElement.classList.toggle('ice-controls', desktop.matches);
    speaker.hidden = !desktop.matches || !Audio;
    showSound();
  }
  desktop.addEventListener('change', updateMode);
  reduced.addEventListener('change', updateMode);
  updateMode();
})();
