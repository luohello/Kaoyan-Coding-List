// 飘雪只读题框的可见位置，不参与题单渲染或打卡存储。
(() => {
  const toggle = document.getElementById('snowSwitch');
  const content = document.getElementById('content');
  const dialog = document.getElementById('modal');
  const sidebar = document.querySelector('aside');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !window.IntersectionObserver || !window.ResizeObserver) return;
  canvas.id = 'snowfall';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  toggle.hidden = false;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'kaoyan-snow';
  let preference = null;
  try { preference = localStorage.getItem(key); } catch { /* 本页仍可切换 */ }

  const pointer = { x: -500, y: -500 };
  const wind = { x: 0, y: 0, vx: 0, vy: 0, spin: 0, radius: 0 };
  const trail = [];
  const flakes = [], powder = [];
  const visible = new Set();
  const drifts = new WeakMap();
  let width, height, side, art, banks = [];
  let enabled = false, dirty = true, frame = 0, last = 0, time = 0;
  const random = Math.random;
  const step = 5;

  function clearPointer() {
    pointer.x = pointer.y = -500;
    trail.length = 0;
    wind.spin = wind.vx = wind.vy = 0;
  }

  // 最近约半秒的轨迹。直线只带风，绕圈时用有向面积判断转向，避免来回划动误触。
  function trackWind(x, y, now) {
    while (trail.length && now - trail[0].t > 460) trail.shift();
    const prev = trail[trail.length - 1];
    if (prev && now - prev.t < 7) return;
    trail.push({ x, y, t: now });
    if (!prev) return;
    const elapsed = now - prev.t;
    const dx = x - prev.x, dy = y - prev.y;
    const speed = Math.min(1000 / elapsed, 1400 / Math.max(1, Math.hypot(dx, dy)));
    const mix = 1 - Math.exp(-elapsed / 48);
    wind.vx += (dx * speed - wind.vx) * mix;
    wind.vy += (dy * speed - wind.vy) * mix;
    if (trail.length < 6) return;

    const first = trail[0];
    let left = x, right = x, top = y, bottom = y, area2 = 0, length = 0;
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i];
      left = Math.min(left, a.x);
      right = Math.max(right, a.x);
      top = Math.min(top, a.y);
      bottom = Math.max(bottom, a.y);
      length += Math.hypot(b.x - a.x, b.y - a.y);
      area2 += (a.x - first.x) * (b.y - first.y) - (a.y - first.y) * (b.x - first.x);
    }
    const radius = Math.max(right - left, bottom - top) / 2;
    const pace = length * 1000 / (now - first.t);
    if (length < 108 || pace < 320 || Math.hypot(x - first.x, y - first.y) > length * .76
        || Math.abs(area2) < length * radius * .42) return;
    const blend = Math.abs(wind.spin) < .1 ? 1 : 1 - Math.exp(-elapsed / 75);
    wind.x += ((left + right) / 2 - wind.x) * blend;
    wind.y += ((top + bottom) / 2 - wind.y) * blend;
    wind.radius = 190 + Math.min(135, radius);
    const target = Math.sign(area2) * Math.min(1, pace / 900);
    wind.spin += (target - wind.spin) * blend;
  }

  function flake() {
    const depth = random();
    return {
      x: random() * width, y: random() * height,
      radius: 0.8 + depth * 1.8, speed: 17 + depth * 27,
      phase: random() * 6.28, vx: 0, vy: 0, opacity: 1,
      crystal: depth > .87 && random() < .6
    };
  }

  function resize() {
    if (!enabled) return;
    const newWidth = canvas.clientWidth, newHeight = canvas.clientHeight;
    for (const f of flakes) {
      f.x *= newWidth / width;
      f.y *= newHeight / height;
    }
    width = newWidth;
    height = newHeight;
    const ratio = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(180, Math.ceil(width * height / (width < 700 ? 10500 : 7500)));
    flakes.length = Math.min(count, flakes.length);
    while (flakes.length < count) flakes.push(flake());
    dirty = true;
  }

  // 上沿为较厚的雪帽，题目分隔处只留薄雪。每个位置有高度上限，避免盖住标题。
  function makeBank(el, span) {
    const thick = el.matches('article');
    const phase = random() * 12;
    const size = Math.floor(span / step) + 1;
    const limit = new Float32Array(size);
    const depth = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      const x = i * step;
      const wave = Math.sin(x / 42 + phase) + .62 * Math.sin(x / 13 - phase)
        + .4 * Math.cos(x / 5 + phase) + .6 * Math.sin(x / 87 - phase);
      const mound = thick ? 7.4 + 2.5 * wave : .8 + 1.9 * wave;
      const end = Math.min(1, i / 3, (size - 1 - i) / 3);
      limit[i] = Math.min(thick ? 13 : 4, Math.max(0, mound + random() * 1.6)) * end;
      depth[i] = limit[i] * .83;
    }
    return { span, thick, depth, limit };
  }

  function measure() {
    side = sidebar.getBoundingClientRect();
    const illustration = content.querySelector('.practice-art');
    art = illustration && { el: illustration, box: illustration.parentElement.getBoundingClientRect() };
    banks = [];
    for (const el of visible) {
      const rect = el.getBoundingClientRect();
      if (!rect.width || rect.top < -16 || rect.top > height + 16) continue;
      const span = rect.width - (el.matches('article') ? 14 : 6);
      let bank = drifts.get(el);
      if (!bank || bank.span !== span) {
        bank = makeBank(el, span);
        drifts.set(el, bank);
      }
      bank.x = rect.left + (rect.width - span) / 2;
      bank.y = rect.top + (bank.thick ? 2 : 1);
      banks.push(bank);
    }
    dirty = false;
  }

  function drawBank(bank, dt) {
    const { x, y, depth, limit, thick } = bank;
    const brush = Math.abs(pointer.y - y + 2) < (thick ? 12 : 7);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let i = 1; i < depth.length; i++) {
      const px = x + i * step;
      const distance = Math.abs(pointer.x - px);
      if (brush && distance < 42) {
        if (depth[i] > 2 && powder.length < 60 && random() < .24) {
          powder.push({ x: px, y: y - depth[i], vx: (px - pointer.x) * 2, vy: -25 - random() * 42, life: .55 });
        }
        depth[i] = Math.min(depth[i], limit[i] * (distance / 42) ** 2);
      } else {
        depth[i] = Math.min(limit[i], depth[i] + dt * .4);
      }
      const mid = (depth[i - 1] + depth[i]) / 2;
      ctx.quadraticCurveTo(px - step, y - depth[i - 1], px - step / 2, y - mid);
    }
    ctx.lineTo(x + bank.span, y);
    ctx.strokeStyle = thick ? '#b1d1db' : '#d1e4ea';
    ctx.lineWidth = 1;
    ctx.stroke();
    const snow = ctx.createLinearGradient(0, y - 4, 0, y + 1);
    snow.addColorStop(0, '#ffffff');
    snow.addColorStop(1, thick ? '#cae4f0' : '#e6f4fa');
    ctx.fillStyle = snow;
    ctx.fill();
  }

  function settle(f, previousY) {
    for (const bank of banks) {
      if (f.y < bank.y - 13 || previousY > bank.y) continue;
      const i = Math.round((f.x - bank.x) / step);
      if (i < 0 || i >= bank.depth.length || f.y < bank.y - bank.depth[i]) continue;
      if (Math.abs(pointer.y - bank.y) < 12 && Math.abs(pointer.x - f.x) < 42) continue;
      for (let j = Math.max(0, i - 1); j <= Math.min(bank.depth.length - 1, i + 1); j++) {
        bank.depth[j] = Math.min(bank.limit[j], bank.depth[j] + (i === j ? 1.4 : .6));
      }
      return true;
    }
    return false;
  }

  function drawFlake(f, dt) {
    const dx = pointer.x - f.x, dy = pointer.y - f.y;
    const reach = Math.max(0, 1 - Math.hypot(dx, dy) / 215) ** 2;
    // 静止时仍然慢慢落下，移动时能沿手势带起雪花。
    const pullX = dx * reach * 3.4;
    const pullY = Math.max(-f.speed * .8, dy * reach * 1.5);
    const rx = f.x - wind.x, ry = f.y - wind.y;
    const falloff = wind.spin ? Math.max(0, 1 - (rx * rx + ry * ry) / wind.radius ** 2) : 0;
    const angular = wind.spin * falloff * 6;
    const lift = Math.min(1, Math.abs(angular) / 2);
    const ease = 1 - Math.exp(-dt * (8 + lift * 9));
    const vx = (pullX + wind.vx * reach * .32) * (1 - lift) - ry * angular - rx * lift * 1.35;
    const vy = (pullY + wind.vy * reach * .32) * (1 - lift) + rx * angular - (ry * 1.35 + f.speed) * lift;
    f.vx += (vx - f.vx) * ease;
    f.vy += (vy - f.vy) * ease;
    const previousY = f.y;
    f.x += (f.vx + 4 + 12 * Math.sin(time * .88 + f.phase)) * dt;
    f.y += (f.speed + f.vy) * dt;
    if (f.x > width + 6) f.x = -6;
    if (f.x < -6) f.x = width + 6;
    if (f.y > height + 6 || f.y < -80 || (lift < .2 && f.y > previousY && settle(f, previousY))) {
      // 从不同景深补入雪花，第一排题框下方也能继续飘雪。
      f.y = f.y > height + 6 || random() < .18 ? -6 : random() * height;
      f.x = random() * width;
      f.vx = f.vy = 0;
      f.opacity = 0;
    }
    const dark = f.x < side.right && f.y < side.bottom;
    f.opacity = Math.min(1, f.opacity + dt * 2);
    if (lift > .3) {
      // 只在雪旋内画十几毫秒的拖尾，离开后恢复清晰的雪点。
      ctx.globalAlpha = f.opacity * lift * .42;
      ctx.beginPath();
      ctx.moveTo(f.x - f.vx * .019, f.y - (f.vy + f.speed) * .019);
      ctx.lineTo(f.x, f.y);
      ctx.strokeStyle = dark ? '#e5ffff' : '#65abc5';
      ctx.stroke();
    }
    ctx.globalAlpha = f.opacity * ((dark ? .62 : .52) + lift * .34);
    ctx.beginPath();
    if (f.crystal) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.phase + time * .35);
      for (let i = 0; i < 6; i++) {
        ctx.moveTo(0, 0); ctx.lineTo(0, -5.6);
        ctx.moveTo(-1.7, -4.7); ctx.lineTo(0, -3); ctx.lineTo(1.7, -4.7);
        ctx.rotate(Math.PI / 3);
      }
      ctx.strokeStyle = dark ? '#fff' : lift > .25 ? '#4e9fbd' : '#78b4cd';
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.arc(f.x, f.y, f.radius, 0, 2 * Math.PI);
      ctx.fillStyle = dark || f.radius > 1.65 ? '#fff' : lift > .25 ? '#559dbb' : '#8ab8cc';
      ctx.fill();
      if (!dark && f.radius > 1.65) {
        ctx.strokeStyle = lift > .25 ? '#68aaca' : '#bcdae6';
        ctx.stroke();
      }
    }
  }

  // 插画只移动几像素，题名、打卡按钮和链接保持原位。
  function followPointer() {
    if (!art || reduced.matches || !art.el.isConnected) return;
    const { box, el } = art;
    const x = (pointer.x - box.left) / box.width - .5;
    const y = (pointer.y - box.top) / box.height - .5;
    el.style.transform = Math.abs(x) <= .5 && Math.abs(y) <= .5
      ? 'translate(' + x * 14 + 'px,' + y * 10 + 'px) rotate(' + x * 8 + 'deg)' : '';
  }

  function paint(now) {
    frame = requestAnimationFrame(paint);
    const active = Math.abs(wind.spin) > .1;
    if (now - last < 1000 / (active ? 64 : 32) && !dirty) return;
    const dt = Math.min(.06, (now - last) / 1000);
    last = now;
    time += dt;
    wind.vx *= Math.exp(-dt * 6);
    wind.vy *= Math.exp(-dt * 6);
    wind.spin *= Math.exp(-dt * 1.7);
    if (Math.abs(wind.spin) < .01) wind.spin = 0;
    if (dirty) {
      measure();
      followPointer();
    }
    ctx.clearRect(0, 0, width, height);
    for (const bank of banks) drawBank(bank, dt);
    for (const f of flakes) drawFlake(f, dt);
    for (let i = powder.length - 1; i >= 0; i--) {
      const p = powder[i];
      p.life -= dt;
      if (p.life <= 0) { powder.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.vy += 240 * dt;
      p.y += p.vy * dt;
      ctx.globalAlpha = p.life * 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = '#97c5d7';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function pauseOrPlay() {
    cancelAnimationFrame(frame);
    if (!enabled || document.hidden || dialog.open) {
      clearPointer();
      if (art) art.el.style.transform = '';
      return;
    }
    dirty = true;
    last = performance.now();
    frame = requestAnimationFrame(paint);
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && target.isConnected) visible.add(target);
      else visible.delete(target);
    }
    dirty = true;
  }, { rootMargin: '100px' });

  function observeRows() {
    observer.disconnect();
    visible.clear();
    content.querySelectorAll('article, .task, #focus').forEach(el => observer.observe(el));
    dirty = true;
  }
  const listChanges = new MutationObserver(records => {
    if (records.some(r => r.target === content || r.target.matches('.pair'))) observeRows();
    else dirty = true;
  });
  const layoutChanges = new ResizeObserver(() => { dirty = true; });
  function apply() {
    enabled = preference === null ? !reduced.matches : preference === 'on';
    document.documentElement.classList.toggle('winter', enabled);
    toggle.setAttribute('aria-checked', String(enabled));
    toggle.title = enabled ? '关闭飘雪' : '开启飘雪';
    canvas.hidden = !enabled;
    if (enabled) {
      resize();
      observeRows();
      listChanges.observe(content, { childList: true, subtree: true });
      layoutChanges.observe(content);
      layoutChanges.observe(sidebar);
    } else {
      observer.disconnect();
      listChanges.disconnect();
      layoutChanges.disconnect();
      visible.clear();
      banks = [];
      powder.length = 0;
      ctx.clearRect(0, 0, width || 0, height || 0);
    }
    pauseOrPlay();
  }
  toggle.addEventListener('click', () => {
    preference = enabled ? 'off' : 'on';
    try { localStorage.setItem(key, preference); } catch { /* 仅本页生效 */ }
    apply();
  });
  window.addEventListener('pointermove', e => {
    if (!enabled || dialog.open || e.pointerType !== 'mouse') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    if (!reduced.matches) trackWind(pointer.x, pointer.y, e.timeStamp);
    followPointer();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    clearPointer();
    followPointer();
  });
  window.addEventListener('blur', clearPointer);
  window.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', pauseOrPlay);
  new MutationObserver(pauseOrPlay).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  reduced.addEventListener('change', apply);
  apply();
})();
