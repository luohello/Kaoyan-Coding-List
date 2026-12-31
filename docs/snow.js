// 飘雪只读组件的可见位置，不参与题单渲染或打卡存储。
(() => {
  const toggle = document.getElementById('snowSwitch');
  const content = document.getElementById('content');
  const dialog = document.getElementById('modal');
  const sidebar = document.querySelector('aside');
  const nav = document.getElementById('nav');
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
  const wind = { vx: 0, vy: 0 };
  let lastMove = null;
  const flakes = [], powder = [];
  const falling = [];
  let chapter, landing;
  const visible = new Set();
  const drifts = new WeakMap();
  let width, height, side, art, roll, banks = [];
  let enabled = false, dirty = true, frame = 0, last = 0, time = 0;
  const random = Math.random;
  const step = 5;

  function clearPointer() {
    pointer.x = pointer.y = -500;
    roll = null;
    lastMove = null;
    wind.vx = wind.vy = 0;
  }

  // 只用相邻两次采样估计指针速度，所有移动路径使用同一套扰动。
  function trackWind(x, y, now) {
    const prev = lastMove;
    if (prev && now - prev.t < 7) return;
    lastMove = { x, y, t: now };
    if (!prev || now - prev.t > 460) return;
    const elapsed = now - prev.t;
    const dx = x - prev.x, dy = y - prev.y;
    const speed = Math.min(1000 / elapsed, 1400 / Math.max(1, Math.hypot(dx, dy)));
    const mix = 1 - Math.exp(-elapsed / 48);
    wind.vx += (dx * speed - wind.vx) * mix;
    wind.vy += (dy * speed - wind.vy) * mix;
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

  // 题框积厚雪，小控件只堆一层薄雪，进度环的积雪沿圆弧分布。
  function makeBank(el, span, radius) {
    const thick = el.matches('article');
    const row = el.matches('.task, #focus');
    const cap = thick ? 13 : row ? 4 : span < 80 ? 5 : 8;
    const brushSize = Math.min(42, span * .3);
    const phase = random() * 12;
    const size = Math.max(9, Math.ceil(span / step) + 1);
    const spacing = span / (size - 1);
    const limit = new Float32Array(size);
    const depth = new Float32Array(size);
    const base = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      const x = i * spacing;
      if (radius) base[i] = radius - Math.sqrt(radius ** 2 - (x - span / 2) ** 2);
      const wave = Math.sin(x / 42 + phase) + .62 * Math.sin(x / 13 - phase)
        + .4 * Math.cos(x / 5 + phase) + .6 * Math.sin(x / 87 - phase);
      const mound = thick ? 9.6 + 2.7 * wave : row ? 1.4 + 1.9 * wave : cap * (.65 + wave * .18);
      const end = Math.min(1, i / 3, (size - 1 - i) / 3);
      limit[i] = Math.min(cap, Math.max(0, mound + random() * 1.6)) * end;
      depth[i] = limit[i] * (thick || row ? .48 : .76);
    }
    return { span, thick, depth, limit, spacing, base, brushSize };
  }

  function surface(bank, x) {
    const i = Math.round((x - bank.x) / bank.spacing);
    return bank.y + (bank.base[i] || 0);
  }

  // 原章节的雪按实际厚度散开。坐标相对侧栏内容，滚动目录时仍能落到正确的行。
  function changeChapter(next) {
    const old = drifts.get(chapter);
    const rect = chapter?.getBoundingClientRect();
    drifts.delete(chapter);
    chapter = next;
    if (!old || !rect.width || !next || reduced.matches) return;
    const x = rect.left - side.left + (rect.width - old.span) / 2;
    const y = rect.top - side.top + sidebar.scrollTop + 1;
    const phase = random() * Math.PI * 2;
    for (let i = 1; i < old.depth.length - 1; i++) {
      const h = old.depth[i];
      if (h < .25) continue;
      falling.push({
        x: x + i * old.spacing, y, h, vx: (random() - .5) * 33,
        vy: 0, gravity: 880 + random() * 540,
        age: -.045 * (1 + Math.sin(i * .52 + phase)) - random() * .055,
        turn: (random() - .5) * 5
      });
    }
  }

  // 每帧用当前选中的章节接雪。连续切换时，已经落空的雪不会倒飞。
  function drawFalling(dt) {
    if (!falling.length) return;
    if (!chapter || reduced.matches) {
      falling.length = 0;
      return;
    }
    const offset = side.top - sidebar.scrollTop;
    for (let k = falling.length - 1; k >= 0; k--) {
      const p = falling[k];
      const previous = p.y + offset;
      p.age += dt;
      if (p.age > 0) {
        p.x += p.vx * dt;
        p.vy += p.gravity * dt;
        p.y += p.vy * dt;
      }
      const x = side.left + p.x, y = p.y + offset;
      if (landing && previous <= landing.y && y >= landing.y - 8) {
        const i = Math.round((x - landing.x) / landing.spacing);
        if (i >= 0 && i < landing.depth.length && y >= landing.y - landing.depth[i]) {
          const { depth, limit } = landing;
          for (let j = Math.max(0, i - 1); j <= Math.min(depth.length - 1, i + 1); j++) {
            depth[j] = Math.min(limit[j], depth[j] + p.h * (i === j ? .6 : .2));
          }
          if (random() < .23 && powder.length < 60) {
            powder.push({ x, y: landing.y - depth[i], vx: p.vx * 2, vy: -25 - random() * 24, life: .31 });
          }
          falling.splice(k, 1);
          continue;
        }
      }
      if (y > side.bottom + 10 || p.age > 1.8) {
        falling.splice(k, 1);
        continue;
      }
      // 松落后逐渐碎成较轻的雪粒，掠过目录文字时仍能看清章名。
      const crumble = Math.min(1, Math.max(0, p.age) * 5);
      ctx.globalAlpha = 1 - .38 * crumble;
      ctx.fillStyle = '#eefbff';
      ctx.beginPath();
      ctx.ellipse(x, y - p.h / 2, 2.65 - .8 * crumble, Math.max(.55, p.h / 2),
        Math.max(0, p.age) * p.turn, 0, Math.PI * 2);
      ctx.fill();
      if (p.h > 3 && crumble > 0) {
        ctx.beginPath();
        ctx.arc(x - p.vx * p.age * .5, y - p.h - p.vy * .022, .9 * crumble, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function measure() {
    side = sidebar.getBoundingClientRect();
    const next = nav.offsetHeight ? nav.querySelector('[aria-pressed="true"]') : null;
    const changed = chapter !== next;
    if (changed) changeChapter(next);
    landing = null;
    const illustration = content.querySelector('.practice-art');
    art = illustration && { el: illustration, box: illustration.parentElement.getBoundingClientRect() };
    banks = [];
    // 目录不等异步可见性回调，以免短距离切换时错过落点。
    for (const el of chapter ? [...visible, chapter] : visible) {
      const rect = el.getBoundingClientRect();
      if (!rect.width || rect.top < -16 || rect.top > height + 16) continue;
      const radius = el.id === 'total' ? rect.width / 2 : 0;
      if (radius && rect.width !== rect.height) continue;
      const span = radius ? radius * 1.2 : rect.width - (el.matches('article, #snowSwitch') ? 14 : 8);
      if (span < 12) continue;
      let bank = drifts.get(el);
      if (!bank || bank.span !== span) {
        bank = makeBank(el, span, radius);
        drifts.set(el, bank);
      }
      bank.x = rect.left + (rect.width - span) / 2;
      bank.y = rect.top + (bank.thick ? 2 : 1);
      if (el === chapter) {
        if (changed && falling.some(p => p.y + side.top - sidebar.scrollTop < bank.y)) bank.depth.fill(0);
        landing = bank;
      }
      banks.push(bank);
    }
    dirty = false;
  }

  // 沿同一条边滚动。把扫过的整段都算进去，快速移动时也不会漏掉中间的雪。
  function trackRoll() {
    // 成球后，指针移到球身或略微偏离上沿也能继续推。
    const onBall = roll?.r && banks.includes(roll.bank)
      && pointer.x >= roll.bank.x && pointer.x <= roll.bank.x + roll.bank.span
      && Math.abs(pointer.y - surface(roll.bank, pointer.x) + roll.r) < roll.r + 13;
    const bank = onBall ? roll.bank : banks.find(b => pointer.x >= b.x && pointer.x <= b.x + b.span
      && Math.abs(pointer.y - surface(b, pointer.x) + 2) < (b.thick ? 12 : 7));
    if (roll && (roll.bank !== bank || reduced.matches)) {
      const { x, y, r } = roll;
      if (r && !reduced.matches) {
        for (let i = 0; i < r * 1.5 && powder.length < 60; i++) {
          const angle = random() * Math.PI * 2;
          const speed = 35 + random() * 3 * r;
          powder.push({ x: x + Math.cos(angle) * r * .65, y: y - r + Math.sin(angle) * r * .65,
            vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 35, life: .35 + random() * .3 });
        }
      }
      roll = null;
    }
    if (!bank || reduced.matches) return;
    if (!roll) {
      roll = { bank, x: pointer.x, y: bank.y, start: pointer.x, area: 0, angle: 0, r: 0 };
    }
    roll.prev = roll.x;
    roll.x = pointer.x;
    roll.y = surface(bank, roll.x);
    roll.angle += (roll.x - roll.prev) / Math.max(4, roll.r);
  }

  function drawBank(bank, dt) {
    const { x, y, depth, limit, thick, spacing, base, brushSize } = bank;
    const brush = roll?.bank === bank;
    const from = brush ? Math.min(roll.prev, roll.x) : 0;
    const to = brush ? Math.max(roll.prev, roll.x) : 0;
    ctx.beginPath();
    ctx.moveTo(x, y + base[0]);
    for (let i = 1; i < depth.length; i++) {
      const px = x + i * spacing;
      const distance = Math.max(0, from - px, px - to);
      if (brush && distance < brushSize) {
        const remaining = Math.min(depth[i], limit[i] * (distance / brushSize) ** 2);
        const removed = depth[i] - remaining;
        if (removed > 1 && powder.length < 60 && random() < .24) {
          const vx = Math.max(-90, Math.min(90, (px - pointer.x) * 2));
          powder.push({ x: px, y: y + base[i] - depth[i], vx, vy: -25 - random() * 42, life: .55 });
        }
        if (roll.x !== roll.prev) roll.area += removed * spacing;
        depth[i] = remaining;
      } else {
        depth[i] = Math.min(limit[i], depth[i] + dt * (thick ? .48 : .2));
      }
      const prev = base[i - 1] - depth[i - 1];
      ctx.quadraticCurveTo(px - spacing, y + prev, px - spacing / 2, y + (prev + base[i] - depth[i]) / 2);
    }
    ctx.lineTo(x + bank.span, y + base[0]);
    ctx.strokeStyle = thick ? '#b1d1db' : '#d1e4ea';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (base[0]) {
      for (let i = base.length - 2; i >= 0; i--) ctx.lineTo(x + i * spacing, y + base[i]);
    }
    const snow = ctx.createLinearGradient(0, y - 4, 0, y + 1);
    snow.addColorStop(0, '#ffffff');
    snow.addColorStop(1, thick ? '#cae4f0' : '#e6f4fa');
    ctx.fillStyle = snow;
    ctx.fill();
  }

  function drawBall() {
    if (!roll || !roll.area || (!roll.r && Math.abs(roll.x - roll.start) < 10)) return;
    // 半径随实际收集的雪量增长，在已经扫空的地方来回滚不会凭空长大。
    const r = roll.r = Math.sqrt(9 + roll.area * .13);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(roll.x, roll.y - r);
    ctx.fillStyle = '#477d983d';
    ctx.beginPath();
    ctx.ellipse(0, r, r * .85, r * .12, 0, 0, Math.PI * 2);
    ctx.fill();
    const shade = ctx.createRadialGradient(-r * .32, -r * .38, r * .14, 0, 0, r);
    shade.addColorStop(0, '#fff');
    shade.addColorStop(.68, '#eaf8ff');
    shade.addColorStop(1, '#a9d4e9');
    ctx.fillStyle = shade;
    ctx.strokeStyle = '#84b7d0';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // 雪粒随球面转动，高光留在左上方。
    ctx.rotate(roll.angle);
    for (let i = 0; i < 13; i++) {
      const d = r * (.28 + i % 5 * .14);
      ctx.rotate(2.4);
      ctx.fillStyle = i % 2 ? '#8cbcd688' : '#fff';
      ctx.beginPath();
      ctx.arc(d, 0, r * (.035 + i % 3 * .024), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function settle(f, previousY) {
    for (const bank of banks) {
      if (f.y < bank.y - 13 || previousY > bank.y + bank.base[0]) continue;
      const i = Math.round((f.x - bank.x) / bank.spacing);
      if (i < 0 || i >= bank.depth.length || f.y < bank.y + bank.base[i] - bank.depth[i]) continue;
      if (roll?.bank === bank && Math.abs(pointer.x - f.x) < bank.brushSize) continue;
      for (let j = Math.max(0, i - 1); j <= Math.min(bank.depth.length - 1, i + 1); j++) {
        bank.depth[j] = Math.min(bank.limit[j], bank.depth[j] + (i === j ? 1.4 : .6));
      }
      return true;
    }
    return false;
  }

  function drawFlake(f, dt) {
    const dx = pointer.x - f.x, dy = pointer.y - f.y;
    const reach = reduced.matches ? 0 : Math.max(0, 1 - Math.hypot(dx, dy) / 215) ** 2;
    const pullX = dx * reach * 3.4;
    const pullY = Math.max(-f.speed * .8, dy * reach * 1.5);
    const ease = 1 - Math.exp(-dt * 8);
    const vx = pullX + wind.vx * reach * .32;
    const vy = pullY + wind.vy * reach * .32;
    f.vx += (vx - f.vx) * ease;
    f.vy += (vy - f.vy) * ease;
    const previousY = f.y;
    f.x += (f.vx + 4 + 12 * Math.sin(time * .88 + f.phase)) * dt;
    f.y += (f.speed + f.vy) * dt;
    if (f.x > width + 6) f.x = -6;
    if (f.x < -6) f.x = width + 6;
    if (f.y > height + 6 || f.y < -80 || (f.y > previousY && settle(f, previousY))) {
      // 从不同景深补入雪花，第一排题框下方也能继续飘雪。
      f.y = f.y > height + 6 || random() < .18 ? -6 : random() * height;
      f.x = random() * width;
      f.vx = f.vy = 0;
      f.opacity = 0;
    }
    const dark = f.x < side.right && f.y < side.bottom;
    f.opacity = Math.min(1, f.opacity + dt * 2);
    ctx.globalAlpha = f.opacity * (dark ? .62 : .52);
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
      ctx.strokeStyle = dark ? '#fff' : '#78b4cd';
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.arc(f.x, f.y, f.radius, 0, 2 * Math.PI);
      ctx.fillStyle = dark || f.radius > 1.65 ? '#fff' : '#8ab8cc';
      ctx.fill();
      if (!dark && f.radius > 1.65) {
        ctx.strokeStyle = '#bcdae6';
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
    const active = falling.length || (roll && pointer.x !== roll.x);
    if (now - last < 1000 / (active ? 64 : 32) && !dirty) return;
    const dt = Math.min(.06, (now - last) / 1000);
    last = now;
    time += dt;
    wind.vx *= Math.exp(-dt * 6);
    wind.vy *= Math.exp(-dt * 6);
    if (dirty) {
      measure();
      followPointer();
    }
    ctx.clearRect(0, 0, width, height);
    drawFalling(dt);
    trackRoll();
    for (const bank of banks) drawBank(bank, dt);
    for (const f of flakes) drawFlake(f, dt);
    drawBall();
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
    document.querySelectorAll([
      'article', '.task', '#focus', '.practice', '#mark', '#focus .go > a',
      '.search', '#templates', '#filters', '#jump', '#snowSwitch', '#total'
    ].join(',')).forEach(el => observer.observe(el));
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
      chapter = landing = null;
      falling.length = 0;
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
  sidebar.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', pauseOrPlay);
  new MutationObserver(pauseOrPlay).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  reduced.addEventListener('change', apply);
  apply();
})();
