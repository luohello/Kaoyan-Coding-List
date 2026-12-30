"use strict";
const $ = id => document.getElementById(id);
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const storageKey = "kaoyan-coding-list:v1";
const drinkSvg = `<svg class="practice-art" aria-hidden="true" viewBox="0 0 52 50" shape-rendering="crispEdges">
<path fill="#f0e6c4" d="M14 44h25v1h4v2h-5v1H14v-1h-4v-2h4z"/>
<path fill="#25221b" d="M25 15V6h2V4h2V2h12v6h-9v2h-1v5z"/>
<path fill="#ee553e" d="M27 13V7h2V5h2V4h8v2h-8v2h-2v5z"/>
<path fill="#25221b" d="M11 12h30v3h2v6h-3v8h-1v8h-1v6h-2v2H16v-2h-2v-6h-1v-8h-1v-8H9v-6h2z"/>
<path fill="#fff" d="M13 14h26v3h2v2H11v-2h2z"/>
<path fill="#b3e9ed" d="M14 21h24v8h-1v8h-1v5h-1v1H17v-1h-1v-5h-1v-8h-1z"/>
<path fill="#be5726" d="M15 25h21v9h-1v7H17v-6h-1v-7h-1z"/>
<path fill="#74351d" d="M16 34h19v7H17v-4h-1z"/>
<path fill="#ffe398" d="M16 23h5v-1h4v2h5v-1h6v3h-6v1h-9v-1h-5z"/>
<path fill="#7bc6d7" d="M18 21h6v7h-6zm10 2h6v1h1v4h-1v1h-6z"/>
<path fill="white" d="M19 21h4v4h-4zm10 3h4v3h-4zm-12 5h1v5h-1zm18-12h5v2h-5z"/>
<path fill="#25221b" d="M20 30h2v4h-2zm10 0h2v4h-2zm-7 4h2v1h2v-1h2v2h-1v1h-4v-1h-1z"/>
<path fill="#ff907a" d="M19 34h3v1h-3zm11 0h3v1h-3z"/>
<path fill="#efab13" d="M7 5h2v3h3v2H9v3H7v-3H4V8h3zm37 24h2v2h2v2h-2v2h-2v-2h-2v-2h2zM5 25h2v2H5zM45 9h2v2h-2z"/>
<path fill="#794223" d="M41 36h2v2h-2zM8 31h2v2H8zm11-26h2v2h-2z"/>
</svg>`;

// 插画只在展开后创建。重复出现的题号按小节分别配图。
function practiceArt(t) {
  const id = t.p.id.replaceAll(' ', '');
  if (id === 'P5706') return drinkSvg;
  const key = t.g.id + '/' + id;
  const basic = typeof basicArt === 'undefined' ? null : basicArt[id]?.();
  const shapes = basic || (typeof topicArt === 'function' && topicArt(key, id));
  if (!shapes) return '';
  return `<svg class="practice-art" aria-hidden="true" viewBox="0 0 32 32" shape-rendering="crispEdges">${shapes}</svg>`;
}

let mode = 'all';
let section = -1;
let done = new Set();

const grades = ['入门', '普及-', '普及', '普及+/提高-'];
const luoguBase = grade => 900.06 + 317.16 * grade;
const snapshot = typeof luoguStats === 'undefined' ? null : luoguStats;

function luoguAdjustment(id, level) {
  const data = snapshot?.problems[id];
  // 新题或档位变更时，等对应档位的统计更新再做修正。
  if (!data || data.grade !== level) return null;
  const size = snapshot.sizes[level - 1];
  const percentile = (data.lower + data.equal / 2) / size;
  const weight = data.submissions / (data.submissions + 1000);
  const limit = level === 1 ? 75 : 150;
  const delta = limit * weight * (1 - 2 * percentile);
  return { data, size, percentile, delta };
}
const bands = [
  { min: 0, label: '<1400', key: 'l0' },
  { min: 1400, label: '1400–1699', key: 'l1' },
  { min: 1700, label: '1700–1999', key: 'l2' },
  { min: 2000, label: '≥2000', key: 'l3' }
];
$('filters').innerHTML = [{ label: '全部', key: 'all' }, ...bands]
  .map(b => `<button type="button" data-mode="${b.key}">${esc(b.label)}</button>`).join('');

function difficulty(p) {
  const level = p.luoguGrade ?? p.estimatedGrade;
  const grade = grades[level - 1];
  const adjustment = grade ? luoguAdjustment(p.id, level) : null;
  const score = grade ? Math.round(luoguBase(level) + (adjustment?.delta ?? 0)) : p.rating ?? p.estimatedRating;
  if (score == null) return { band: 'unrated', text: '—', source: '暂无评分依据' };
  const band = bands.filter(b => score >= b.min).pop().key;
  let source = p.rating == null ? '按力扣难度和历史通过率估算' : 'Zerotrac 力扣竞赛题评分';
  if (grade) {
    source = `${p.estimatedGrade ? '题单估计' : '洛谷'}「${grade}」`;
    source += adjustment
      ? ` · 通过率 ${adjustment.data.rate.toFixed(2)}% · 同档百分位 ${(adjustment.percentile * 100).toFixed(1)}% · 详见评分说明`
      : ' · 暂用档位基础分';
  }
  return { score, band, text: String(score), source, adjustment };
}

function scoreLabel({ band, text, source }) {
  return `<span class="level ${band}" title="${esc(source)}">难度分 <b>${text}</b></span>`;
}

const tasks = [];
for (const ch of chapters) {
  for (const g of ch.sections) {
    for (const p of g.problems) {
      // 同一道题可以在不同章节练习不同解法
      const key = g.id + '/' + p.id;
      const hint = typeof hintsByTask !== 'undefined' && hintsByTask[key];
      tasks.push({
        ch,
        g,
        p,
        key,
        hint,
        difficulty: difficulty(p),
        lc: p.id.startsWith('LC'),
        text: [ch.title, g.id, g.title, p.id, p.title, hint?.first].join(' ').toLowerCase()
      });
    }
  }
}

// 进度始终基于整份题单。同一小节中任意一道题完成，知识点就计一次。
const metrics = [
  ['total', '总进度', tasks],
  ['leetcode', '力扣', tasks.filter(t => t.lc)],
  ['luogu', '洛谷', tasks.filter(t => !t.lc)],
  ['topics', '知识点', tasks]
].map(([id, label, list]) => {
  const count = rows => id === 'topics' ? new Set(rows.map(t => t.g.id)).size : rows.length;
  return { id, label, list, count, total: count(list) };
});

$('stats').innerHTML = metrics.map(({ id, label }) => `
  <div class="metric" id="${id}">
    <div class="values"><span>${label}</span><span class="fraction"></span><b></b></div>
    <div class="track" aria-hidden="true"><i></i></div>
  </div>`).join('');

function renderProgress() {
  for (const { id, list, count, total } of metrics) {
    const n = count(list.filter(t => done.has(t.key)));
    const percent = total ? 100 * n / total : 0;
    const row = $(id);
    row.querySelector('.fraction').textContent = n + ' / ' + total + (id === 'total' ? ' 题' : '');
    row.querySelector('b').textContent = Math.round(percent * 10) / 10 + '%';
    if (id === 'total') row.style.setProperty('--pct', percent + '%');
    row.querySelector('i').style.transform = 'scaleX(' + percent / 100 + ')';
  }
}

function storageWarning() {
  $('storage').textContent = '浏览器无法保存进度，本次打卡仅在当前页有效。';
}

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(stored)) done = new Set(stored);
  // 星期题并入日期模拟，保留两版题单上的进制转换打卡。
  if (done.delete('1.4/U172045')) done.add('1.3/U172045');
  for (const id of ['LC 504', 'P1143']) {
    if (done.delete('1.5/' + id)) done.add('1.4/' + id);
  }
  // 第 3 章删去前两节后，按题号把旧进度对应到新小节，避免串题。
  for (const t of tasks) {
    if (t.ch.number !== 3) continue;
    const previous = '3.' + (Number(t.g.id.split('.')[1]) + 2) + '/' + t.p.id;
    if (done.delete(previous)) done.add(t.key);
  }
} catch {
  storageWarning();
}

function saveDone() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...done]));
  } catch {
    storageWarning();
  }
}

function getSolution(key) {
  return typeof solutionFiles === 'undefined' ? null : solutionFiles[key] || null;
}

const navTitle = c => c.number + '　' + c.title;
$('jump').innerHTML = '<option value="-1">全部章节</option>' + chapters.map(c =>
  `<option value="${c.number}">${esc(navTitle(c))}</option>`).join('');

function setChapter(index) {
  section = index;
  $('search').value = '';
  $('jump').value = section;
  render();
  window.scrollTo(0, 0);
}

function openChapterLink() {
  const chapter = chapters.find(c => location.hash === '#chapter-' + c.number);
  setChapter(chapter?.number ?? -1);
}

function navigateChapter(index) {
  const hash = index === -1 ? '' : '#chapter-' + index;
  if (location.hash === hash) setChapter(index);
  else location.hash = hash;
}

$('nav').innerHTML = [{ number: -1, title: '全部章节' }, ...chapters].map(c => `
  <button type="button" data-ch="${c.number}">
    <span class="num">${c.number < 0 ? '☷' : String(c.number).padStart(2, '0')}</span>
    <span>${esc(c.title)}</span>
  </button>`).join('');

function tile(t) {
  const { lc, p, key } = t;
  const checked = done.has(key);
  const item = getSolution(key);
  return `<div class="task ${checked ? 'done' : ''}">
    <input type="checkbox" data-key="${esc(key)}" aria-label="完成 ${esc(p.id)} ${esc(p.title)}" ${checked ? 'checked' : ''}>
    <div class="task-body">
      <strong><a target="_blank" rel="noopener" href="${esc(p.url)}">${esc(p.title)}</a></strong>
      ${scoreLabel(t.difficulty)}
      <div class="meta"><b class="${lc ? 'lc' : 'lg'}">${lc ? '力扣' : '洛谷'}</b>${esc(p.id)}</div>
    </div>
    <div class="actions">
      <button type="button" class="hint" data-hint="${esc(key)}" aria-label="${esc(p.id)} 分层提示"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zm1 4h4"/></svg>提示</button>
      ${item ? `<button type="button" class="solution" data-solution="${esc(key)}" aria-label="查看小罗的 ${esc(p.id)} 题解">小罗题解</button>` : ''}
      <button type="button" class="practice" data-practice="${esc(key)}" aria-label="展开练习 ${esc(p.id)} ${esc(p.title)}">${checked ? '复习' : '练这题'}</button>
    </div>
  </div>`;
}

function learned(group) {
  return group.problems.some(p => done.has(group.id + '/' + p.id));
}

const guides = typeof guidesBySection === 'undefined' ? {} : guidesBySection;

function guideButton(g) {
  if (!guides[g.id]) return '';
  return `<button type="button" class="guideButton" data-guide="${esc(g.id)}"
    aria-label="${esc(g.id)} ${esc(g.title)} 导引" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>导引
  </button>`;
}

function chapterPanel(c, visible) {
  const count = visible.filter(t => t.ch === c).length;
  return `<section>
    <div class="chapter">
      <small>第 ${c.number} 章</small><h1>${esc(c.title)}</h1><span class="tally">${count} 题</span>
    </div>
    ${c.sections.map(g => {
      const entries = visible.filter(t => t.g === g);
      if (!entries.length) return '';
      return `<article><div class="topic">
        <h2><span>${esc(g.id)}</span> ${esc(g.title)}</h2>
        ${guideButton(g)}
        <small class="learned" ${learned(g) ? '' : 'hidden'}>已学</small>
        ${g.id === '0.1' ? '<button type="button" class="compare" id="compare">&lt;/&gt;　双栏代码对比</button>' : ''}
      </div><div class="pair">${entries.map(tile).join('')}</div></article>`;
    }).join('')}
  </section>`;
}

// 只在用户选中的题目原位展开。筛选重绘列表时自然收起，不代选下一题。
function closePractice(restoreFocus = true) {
  const panel = $('focus');
  if (!panel) return;
  const row = panel.previousElementSibling;
  panel.remove();
  row.hidden = false;
  if (restoreFocus) row.querySelector('.practice').focus();
}

function toggleDone(box) {
  const key = box.dataset.key;
  if (box.checked) done.add(key);
  else done.delete(key);
  saveDone();
  renderProgress();
  if ($('todo').checked) {
    render();
    return;
  }
  const row = box.closest('.task');
  row.classList.toggle('done', box.checked);
  row.querySelector('.practice').textContent = box.checked ? '复习' : '练这题';
  const group = tasks.find(t => t.key === key).g;
  row.closest('article').querySelector('.learned').hidden = !learned(group);
}

function openPractice(button) {
  closePractice(false);
  const t = tasks.find(t => t.key === button.dataset.practice);
  const row = button.closest('.task');
  const box = row.querySelector('input');
  const panel = document.createElement('div');
  panel.id = 'focus';
  panel.dataset.task = t.key;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', '当前练习');
  row.after(panel);
  row.hidden = true;
  const { p, g, key, lc } = t;
  const source = lc ? '力扣' : '洛谷';
  const hasSolution = Boolean(getSolution(key));

  panel.innerHTML = `<button type="button" id="fold" aria-label="收起当前练习">收起</button>
  <div class="fg">
    <div class="kicker"><b></b><span>${esc(g.id)}　${esc(g.title)}</span></div>
    <div class="big">${esc(p.title)}</div>
    <div class="sub">${source}　${esc(p.id)}　·　${scoreLabel(t.difficulty)}</div>
    <div class="go">
      <a href="${esc(p.url)}" target="_blank" rel="noopener">去${source}做题　↗</a>
      <button type="button" id="mark"></button>
      <div class="quick">
        <button type="button" id="promptMe">提示</button>
        ${hasSolution ? '<button type="button" id="readMe">小罗题解</button>' : ''}
      </div>
    </div>
  </div>
  ${practiceArt(t)}`;

  $('promptMe').onclick = () => showHint(t);
  if ($('readMe')) $('readMe').onclick = () => showSolution(t);
  function syncMark() {
    const badge = panel.querySelector('.kicker b');
    badge.textContent = box.checked ? '已完成' : '当前练习';
    badge.classList.toggle('done', box.checked);
    $('mark').textContent = box.checked ? '已打卡 · 撤销' : '✓　完成打卡';
    $('mark').setAttribute('aria-pressed', String(box.checked));
  }
  syncMark();
  $('mark').onclick = () => {
    box.click();
    if (panel.isConnected) syncMark();
  };
  $('fold').onclick = () => closePractice();
  panel.onkeydown = e => {
    if (e.key === 'Escape') closePractice();
  };
  panel.querySelector('a').focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'nearest' });
}

function render() {
  const pool = tasks.filter(t => mode === 'all' || t.difficulty.band === mode);
  const q = $('search').value.trim().toLowerCase();
  const baseVisible = pool.filter(t => (section === -1 || t.ch.number === section) && (!q || t.text.includes(q)));
  const visible = $('todo').checked ? baseVisible.filter(t => !done.has(t.key)) : baseVisible;
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.mode === mode);
  for (const b of $('nav').children) b.setAttribute('aria-pressed', Number(b.dataset.ch) === section);
  $('result').textContent = `共 ${visible.length} 条`;
  const emptyHtml = $('todo').checked && baseVisible.length > 0
    ? '<div class="empty">当前筛选下的练习已全部完成。<button type="button" id="showAll">查看已完成</button></div>'
    : '<div class="empty">当前筛选下没有练习。<button type="button" id="reset">显示全部练习</button></div>';
  $('content').innerHTML = chapters
    .filter(c => visible.some(t => t.ch === c))
    .map(c => chapterPanel(c, visible))
    .join('') || emptyHtml;
}

$('filters').onclick = e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  mode = btn.dataset.mode;
  render();
};

$('nav').onclick = e => {
  const btn = e.target.closest('button');
  if (btn) navigateChapter(+btn.dataset.ch);
};

$('jump').onchange = e => navigateChapter(+e.target.value);
$('todo').onchange = () => render();
$('search').oninput = () => render();

$('content').onchange = e => {
  if (e.target.matches('input[data-key]')) toggleDone(e.target);
};

function show(title, html, kind) {
  $('modal').className = kind;
  $('dialogTitle').textContent = title;
  $('details').innerHTML = html;
  $('modal').showModal();
  $('modal').scrollTop = 0;
}

function snippet(code, cpp = true) {
  const highlight = line => esc(line).replace(
    /(\/\/.*)|\b(int|public|class|return|using|namespace|double|while|if|false|nullptr)\b|\b(cout|cin|sum|main|getline|string|Solution)\b/g,
    (part, comment, word) => `<span class="${comment ? 'comment' : word ? 'keyword' : 'fn'}">${part}</span>`
  );
  return '<pre><code>' + code.split('\n').map((line, i) =>
    `<span class="line"><i>${i + 1}</i>${cpp ? highlight(line) : esc(line)}</span>`
  ).join('\n') + '</code></pre>';
}

const unavailable = '<p class="unavailable">暂无</p>';

function solutionSection(title, markdown = '') {
  const text = markdown.trim();
  const heading = text.match(/^#{1,6}\s+([^\n]+)\n?/);
  const hasTitle = heading && heading[1].startsWith(title);
  const body = hasTitle ? text.slice(heading[0].length).trim() : text;
  const name = hasTitle && body ? heading[1] : title;
  function paragraphs(part) {
    return part.trim().split(/\n{2,}|\n(?=#{1,6} )/).filter(Boolean).map(block => {
      const h = block.match(/^#{1,6} +([^\n]+)\n?/);
      const b = h ? block.slice(h[0].length) : block;
      const prose = rich(b).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
      return (h ? '<h3>' + rich(h[1]) + '</h3>' : '') + (b ? '<p>' + prose + '</p>' : '');
    }).join('');
  }
  // 先取出思路中的代码模板，保留缩进和空行，避免按段落或公式解析。
  let content = '';
  let offset = 0;
  for (const block of body.matchAll(/^```([^\n`]*)\n([\s\S]*?)^```[ \t]*$/gm)) {
    content += paragraphs(body.slice(offset, block.index));
    content += snippet(block[2].replace(/\n$/, ''), /^(c|cpp|cc|cxx|c\+\+)$/i.test(block[1].trim()));
    offset = block.index + block[0].length;
  }
  content += paragraphs(body.slice(offset));
  return '<h3>' + rich(name) + '</h3>' + (content || unavailable);
}

function renderMath(body) {
  if (!window.renderMathInElement || !window.katex) return;
  renderMathInElement(body, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ],
    throwOnError: false,
    trust: false
  });
}

function showGuide(g) {
  const guide = guides[g.id];
  const concepts = guide.concepts.map(([name, text]) =>
    `<li><strong>${esc(name)}</strong>　${rich(text)}</li>`).join('');
  const problems = g.problems.map(p => {
    const tags = guide.tags[p.id].map(tag => `<span>${esc(tag)}</span>`).join('');
    return `<li>
      <a href="${esc(p.url)}" target="_blank" rel="noopener">
        <span class="${p.id.startsWith('LC') ? 'lc' : 'lg'}">${esc(p.id)}</span>${esc(p.title)}
      </a>
      <div class="guideTags">${tags}</div>
    </li>`;
  }).join('');
  show(`${g.id} ${g.title} · 导引`, `
    <p>${rich(guide.intro)}</p>
    <h3>本节知识点</h3>
    <ul class="guideConcepts">${concepts}</ul>
    <h3>每题考点</h3>
    <ul class="guideProblems">${problems}</ul>`, 'hints guide');
  renderMath($('details'));
}

function showHint(t) {
  const paragraph = text => text ? '<p>' + rich(text) + '</p>' : unavailable;
  show(
    t.p.id + ' · ' + t.p.title,
    `<h3>提示一　从这里入手</h3>${paragraph(t.hint?.first)}
    <details><summary>提示二　展开具体步骤</summary>${paragraph(t.hint?.second)}</details>`,
    'hints'
  );
  renderMath($('details'));
}

function solutionBody(item) {
  const note = solutionSection('思路', item.note);
  const analysis = solutionSection('复杂度', item.complexity);
  const code = (item.code || []).filter(block => block.text && block.text.trim()).map(({ lang, text }) => {
    const name = lang ? ' · ' + esc(lang) : '';
    return `<details><summary>展开代码${name}</summary>${snippet(text, /^(c|cpp|cc|cxx|c\+\+)$/i.test(lang))}</details>`;
  }).join('');
  const files = (item.files || []).map(path =>
    `<a target="_blank" rel="noopener" href="https://github.com/luohello/Kaoyan-Coding-List/blob/main/solutions/${encodeURI(path)}">${esc(path.split('/').pop())}</a>`
  ).join(' · ');
  return note + analysis + '<h3>代码</h3>' + (code || unavailable) +
    (files ? '<div class="sources">GitHub 原文　' + files + '</div>' : '');
}

function showSolution(t) {
  const item = getSolution(t.key);
  if (!item) return;
  const methods = item.methods || [item];
  const buttons = methods.map((m, i) =>
    `<button type="button" data-method="${i}" aria-pressed="${i === 0}">解法 ${i + 1}${m.title ? ' · ' + esc(m.title) : ''}</button>`
  ).join('');
  const choices = methods.length > 1
    ? `<div id="choices" role="group" aria-label="切换解法">${buttons}</div>` : '';
  show(t.p.id + ' · ' + t.p.title, choices + '<div id="methodBody"></div>', 'answer');

  function selectMethod(index) {
    const body = $('methodBody');
    body.innerHTML = solutionBody(methods[index]);
    renderMath(body);
    $('modal').scrollTop = 0;
  }
  if (choices) $('choices').onclick = e => {
    const btn = e.target.closest('button');
    if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
    for (const b of $('choices').children) b.setAttribute('aria-pressed', b === btn);
    selectMethod(Number(btn.dataset.method));
  };
  selectMethod(0);
}

function compare() {
  const sides = comparison.map((code, i) => `<div class="side">
    <div class="caption"><b class="${i ? 'lg' : 'lc'}">${i ? '洛谷' : '力扣'}</b>${i ? 'P1001 · 标准输入输出' : 'LC 2235 · 函数模式'}</div>
    ${snippet(code)}
    <p>${i ? '读入 <code>12 5</code>，只输出 <code>17</code>。' : '平台调用 <code>sum(12, 5)</code>，返回 <code>17</code>。'}</p></div>`);
  show('同一道加法，两种提交方式', `<div class="sides">${sides.join('')}</div>`, 'wide');
}

function renderTemplate(name) {
  $('sample').innerHTML = snippet(templates[name]);
  for (const b of $('choices').children) b.setAttribute('aria-pressed', b.textContent === name);
}

function openTemplates() {
  show(
    '考场模板 · C++',
    `<div id="choices">${Object.keys(templates).map(n => '<button type="button">' + esc(n) + '</button>').join('')}</div><div id="sample"></div>`,
    'templates'
  );
  $('choices').onclick = e => {
    const btn = e.target.closest('button');
    if (btn) renderTemplate(btn.textContent);
  };
  renderTemplate('单组输入');
}

$('content').onclick = e => {
  const b = e.target.closest('button');
  if (!b) {
    if (e.target.closest('a, input') || window.getSelection()?.isCollapsed === false) return;
    if (e.target.closest('#focus')) return closePractice();
    const practice = e.target.closest('.task')?.querySelector('.practice');
    if (practice) openPractice(practice);
    return;
  }
  if (b.dataset.practice) return openPractice(b);
  if (b.dataset.guide) {
    const group = tasks.find(t => t.g.id === b.dataset.guide)?.g;
    if (group) showGuide(group);
    return;
  }
  if (b.id === 'showAll') {
    $('todo').checked = false;
    render();
    return;
  }
  if (b.id === 'reset') {
    mode = 'all';
    $('todo').checked = false;
    navigateChapter(-1);
    return;
  }
  if (b.id === 'compare') {
    compare();
    return;
  }
  if (b.dataset.solution) {
    const t = tasks.find(x => x.key === b.dataset.solution);
    if (t) showSolution(t);
    return;
  }
  if (b.dataset.hint) {
    const t = tasks.find(x => x.key === b.dataset.hint);
    if (t) showHint(t);
  }
};

$('templates').onclick = openTemplates;

function showLuoguCalculation({ p, difficulty }) {
  const { data, size, percentile, delta } = difficulty.adjustment;
  const count = n => n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(2) + 'k' : n;
  const grade = grades[data.grade - 1] + (p.estimatedGrade ? '（估计）' : '');
  $('ratingCalculation').innerHTML = `
    <p>${grade} · 提交 ${count(data.submissions)} 次，通过 ${count(data.accepted)} 次，通过率 ${data.rate.toFixed(2)}%。</p>
    <p>同档 ${size} 题中，${data.lower} 题通过率更低，${data.equal} 题相同${p.estimatedGrade ? '' : '（含本题）'}。通过率处于第 ${(percentile * 100).toFixed(1)} 百分位。</p>
    <p>基础分 ${luoguBase(data.grade).toFixed(2)}，${delta >= 0 ? '加' : '减'} ${Math.abs(delta).toFixed(2)} 分后取整，<b>难度分 ${difficulty.text}</b>。</p>`;
}

$('ratingHelp').onclick = () => {
  const examples = grades.map((name, i) =>
    `<div><span>${name}</span><b>${Math.round(luoguBase(i + 1))}</b></div>`).join('');
  const rated = tasks.filter(t => t.difficulty.adjustment);
  const options = rated.map(t => `<option value="${esc(t.key)}">${esc(t.p.id)} · ${esc(t.p.title)}</option>`).join('');
  const total = snapshot?.sizes.reduce((a, b) => a + b, 0);
  show('难度分怎么算？', `
    <p>难度分越高，题目通常越难。分数相近时，先挑你想练的知识点就好。</p>
    <h3>力扣</h3>
    <p>有竞赛评分的题沿用 <a href="https://zerotrac.github.io/leetcode_problem_rating/#/" target="_blank" rel="noopener">Zerotrac</a> 的分数。其余题按官方难度和<a href="https://huggingface.co/datasets/kaysss/leetcode-problem-detailed" target="_blank" rel="noopener">历史通过率</a>分组，参考同组竞赛题的评分中位数。</p>
    <h3>洛谷</h3>
    <p>我们选了 32 组解题目标相同的跨站题，用力扣竞赛分估算各个<a href="https://help.luogu.com.cn/manual/luogu/problem/difficulty" target="_blank" rel="noopener">洛谷档位</a>的基础分。通过率低于同档中位数就加分，高于中位数就减分。提交越少，调整幅度越小。</p>
    <div class="ratingExamples">${examples}</div>
    ${rated.length ? `
    <label for="ratingProblem">查看单题评分明细</label>
    <select id="ratingProblem">${options}</select>
    <div id="ratingCalculation" aria-live="polite"></div>
    <details>
      <summary>计算公式与数据来源</summary>
      <p>从入门起，档位 L 依次取 1 到 4。先算基础分 B，加上修正分后再四舍五入。</p>
      <div class="ratingFormula">$$B=900.06+317.16L$$</div>
      <div class="ratingFormula">$$D=B+K\\frac{N}{N+1000}(1-2P)$$</div>
      <p>N 是提交次数。P 是同档通过率百分位，用通过率更低的题数加上一半的并列题数，再除以同档总题数。入门的 K 取 75，其他三档取 150。</p>
      <p>${snapshot.date} 的<a href="https://www.luogu.com.cn/problem/list?type=luogu&amp;difficulty=1%7C4" target="_blank" rel="noopener">洛谷题库</a>快照中，剔除 6 道通过数超过提交数的题，保留 ${total} 道。提交量按页面的 k、M 缩写折算，通过率取自题库列表。</p>
      <p>U172045 和 T493246 分别按普及-、入门估计档位，通过率用题目页的实际通过数除以提交数。缺少统计的题暂用档位基础分。</p>
      <p>用前四档 29 组跨站题分组验证，平均绝对误差从 169.8 分变为 175.1 分。修正后能区分同档题目，跨站估分还没有更准。</p>
    </details>` : '<p>暂未加载洛谷统计，当前使用档位基础分。</p>'}`, 'hints ratingInfo');
  if (rated.length) {
    const select = $('ratingProblem');
    const current = $('focus')?.dataset.task;
    const first = $('content').querySelector('.task .lg')?.closest('.task').querySelector('input').dataset.key;
    const index = rated.findIndex(t => t.key === current);
    select.selectedIndex = index >= 0 ? index : Math.max(0, rated.findIndex(t => t.key === first));
    select.onchange = () => showLuoguCalculation(rated[select.selectedIndex]);
    select.onchange();
  }
  renderMath($('details'));
};

// 两张图共用章节顺序和分页，按题单中的练习条目统计，不受打卡和筛选影响。
function chapterRatings() {
  return chapters.map(ch => {
    const rows = tasks.filter(t => t.ch === ch && Number.isFinite(t.difficulty.score));
    const counts = bands.map(b => rows.filter(t => t.difficulty.band === b.key).length);
    const total = rows.reduce((sum, t) => sum + t.difficulty.score, 0);
    return { number: ch.number, title: ch.title, counts, count: rows.length, mean: rows.length ? total / rows.length : null };
  });
}

function openCharts() {
  const data = chapterRatings();
  const count = data.reduce((sum, c) => sum + c.count, 0);
  const countStep = Math.max(1, Math.ceil(Math.max(...data.map(c => c.count)) / 4));
  // 按全部章节确定同一纵轴，翻页时保持刻度不变，给折线标注留出空间。
  const means = data.map(c => c.mean).filter(Number.isFinite);
  const low = count ? Math.floor((Math.min(...means) - 85) / 100) * 100 : 0;
  const high = count ? Math.ceil((Math.max(...means) + 85) / 100) * 100 : 100;
  const meanHeight = mean => 100 * (mean - low) / (high - low);
  const legend = bands.map(b => `<span class="swatch ${b.key}">${esc(b.label)}</span>`).join('');
  function plot(id, min, max, step) {
    const divisions = (max - min) / step;
    const ticks = Array.from({ length: divisions + 1 }, (_, i) =>
      `<span style="bottom:${100 * i / divisions}%">${min + i * step}</span>`).join('');
    return `<div class="plot" id="${id}">
      <div class="scale" aria-hidden="true">${ticks}<small>章</small></div>
      <div class="columns" style="--grid-step:${100 / divisions}%"></div>
    </div>`;
  }
  show($('difficultyCharts').textContent.trim(), `
    <div class="chartTools">
      <span>第 ${data[0].number}–${data.at(-1).number} 章 · ${count} 条练习</span>
      <div id="chartPages" hidden>
        <button type="button" id="chartPrev" aria-label="上一组章节">‹</button>
        <span id="chartRange"></span>
        <button type="button" id="chartNext" aria-label="下一组章节">›</button>
      </div>
    </div>
    <figure>
      <figcaption><h3>各难度段题量（题）</h3><div class="legend">${legend}</div></figcaption>
      ${plot('distribution', 0, countStep * 4, countStep)}
    </figure>
    <figure>
      <figcaption><h3>平均难度分</h3><span>章内所有练习的算术平均数</span></figcaption>
      ${plot('averages', low, high, 100)}
    </figure>
    <div id="chapterReadout" aria-live="polite"></div>`, 'wide chartView');

  const dist = $('distribution').querySelector('.columns');
  const avg = $('averages').querySelector('.columns');
  let selected = Math.max(0, data.findIndex(ch => ch.number === section));
  let pageCount = 0;
  const pageFor = index => Math.floor(index * pageCount / data.length);
  const pageStart = page => Math.ceil(page * data.length / pageCount);
  const meanLabel = c => c.mean == null ? '—' : Math.round(c.mean * 10) / 10;
  function highlight(index) {
    selected = index;
    const ch = data[index];
    for (const el of $('details').querySelectorAll('[data-col]')) {
      el.setAttribute('aria-pressed', Number(el.dataset.col) === index);
    }
    $('chapterReadout').innerHTML = `<b>第 ${ch.number} 章　${esc(ch.title)}</b>
      <span>${ch.count} 题　·　平均 ${meanLabel(ch)} 分</span>`;
  }

  function draw() {
    const page = pageFor(selected);
    const start = pageStart(page);
    const visible = data.slice(start, pageStart(page + 1));
    $('chartPages').hidden = pageCount === 1;
    $('chartPrev').disabled = page === 0;
    $('chartNext').disabled = page === pageCount - 1;
    $('chartRange').textContent = `第 ${visible[0].number}–${visible.at(-1).number} 章`;
    const column = (ch, i, label, body) => `
      <button type="button" data-col="${start + i}" aria-label="第 ${ch.number} 章 ${esc(ch.title)}，${esc(label)}">
        ${body}<span class="chapterTick">${ch.number}</span>
      </button>`;
    dist.innerHTML = visible.map((ch, i) => {
      const label = bands.map((b, j) => `${b.label} 分 ${ch.counts[j]} 题`).join('，');
      const stack = ch.counts.map((n, j) => n ?
        `<span class="block ${bands[j].key}" style="height:${100 * n / (4 * countStep)}%"><b>${n}</b></span>` : '').join('');
      return column(ch, i, label, stack);
    }).join('');
    // 多画相邻的半段折线，窄屏翻页时仍能看到跨页的升降。无评分的章节断开。
    const path = data.map((ch, i) => {
      if (ch.mean == null || i < start - 1 || i > start + visible.length) return '';
      const move = i === start - 1 || data[i - 1]?.mean == null;
      return `${move ? 'M' : 'L'}${(i - start + 0.5) * 100} ${100 - meanHeight(ch.mean)}`;
    }).join(' ');
    const line = `<svg class="meanLine" aria-hidden="true" viewBox="0 0 ${visible.length * 100} 100" preserveAspectRatio="none">
      <path d="${path}" vector-effect="non-scaling-stroke"/></svg>`;
    avg.innerHTML = line + visible.map((ch, i) => {
      const before = data[start + i - 1]?.mean ?? ch.mean;
      const after = data[start + i + 1]?.mean ?? ch.mean;
      const below = ch.mean < (before + after) / 2;
      const slope = (ch.mean - before) * (after - ch.mean) > 0;
      const point = ch.mean == null ? '' : `<span class="meanPoint${below ? ' below' : ''}${slope ? ' slope' : ''}" style="bottom:${meanHeight(ch.mean)}%">
        <b>${meanLabel(ch)}</b></span>`;
      return column(ch, i, `平均难度分 ${meanLabel(ch)}`, point);
    }).join('');
    highlight(selected);
  }
  for (const chart of [dist, avg]) {
    const choose = e => {
      const col = e.target.closest('[data-col]');
      if (col && Number(col.dataset.col) !== selected) highlight(Number(col.dataset.col));
    };
    chart.onclick = chart.onfocusin = choose;
    chart.onpointermove = e => { if (e.pointerType === 'mouse') choose(e); };
  }
  function turn(direction) {
    selected = pageStart(pageFor(selected) + direction);
    draw();
  }
  $('chartPrev').onclick = () => turn(-1);
  $('chartNext').onclick = () => turn(1);
  // 保证分数和章号不重叠，窄屏尽量均分各页。
  const resize = () => {
    const capacity = Math.max(1, Math.floor(dist.clientWidth / 48));
    const pages = Math.ceil(data.length / capacity);
    if (pages === pageCount) return;
    pageCount = pages;
    draw();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(dist);
  $('modal').addEventListener('close', () => observer.disconnect(), { once: true });
}
$('difficultyCharts').onclick = openCharts;
$('close').onclick = () => $('modal').close();
$('modal').onclick = e => {
  const box = $('modal').getBoundingClientRect();
  if (e.target === $('modal') && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) {
    $('modal').close();
  }
};

renderProgress();
window.addEventListener('hashchange', openChapterLink);
openChapterLink();
