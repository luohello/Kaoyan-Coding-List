"use strict";
const $ = id => document.getElementById(id);
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const rich = s => esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const storageKey = "kaoyan-coding-list:v1";
let mode = 'all', section = -1, done = new Set();
const tasks = [];
for (const ch of chapters) {
  for (const g of ch.sections) {
    for (const p of g.problems) {
      // 同一道题可以在不同章节练习不同解法
      tasks.push({ch,g,p,key:g.id+'/'+p.id,lc:p.id.startsWith('LC'),
        text:[ch.title,g.id,g.title,p.id,p.title,p.focus].join(' ').toLowerCase()});
    }
  }
}
const completed = list => list.filter(t => done.has(t.key)).length;
function storageWarning(){
  $('storage').textContent = '浏览器未允许保存进度';
  $('summary').textContent = '进度仅本次有效';
}
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(stored)) done = new Set(stored);
} catch { storageWarning(); }

const navTitle = c => c.number+'　'+c.title;
$('jump').innerHTML = '<option value="-1">全部章节</option>'+chapters.map(c =>
  `<option value="${c.number}">${navTitle(c)}</option>`).join('');
function setChapter(index) {
  section = index;
  $('search').value = '';
  $('jump').value = section;
  render();
  window.scrollTo(0,0);
}
function renderNav(pool) {
  const n = completed(tasks);
  $('counter').textContent = n+' / '+tasks.length;
  $('overall').style.width = (100*n/tasks.length)+'%';
  if (!$('summary').textContent.includes('有效')) $('summary').textContent = '已完成 '+n+' / '+tasks.length;
  $('nav').innerHTML = [{number:-1,title:'全部章节'},...chapters].map(c=>{
    const sub = c.number===-1 ? pool : pool.filter(t=>t.ch===c);
    return `<button data-ch="${c.number}" aria-pressed="${section===c.number}">
      <span class="num">${c.number<0?'☷':String(c.number).padStart(2,'0')}</span>
      <span>${c.title}</span><small>${completed(sub)}/${sub.length}</small></button>`;
  }).join('');
}
function tile(t) {
  const {lc,p,key} = t;
  const checked = done.has(key);
  const item = typeof solutionFiles === 'undefined' ? null : solutionFiles[key];
  return `<div class="task ${checked?'done':''}">
    <input type="checkbox" data-key="${key}" aria-label="完成 ${p.id} ${esc(p.title)}" ${checked?'checked':''}>
    <a target="_blank" rel="noopener" href="${p.url}">
      <div class="meta"><b class="${lc?'lc':'lg'}">${lc?'力扣':'洛谷'}</b>${p.id}<span class="level l${['简单','中等','困难'].indexOf(p.level)}">${p.level}</span></div>
      <strong>${esc(p.title)}</strong>
    </a>
    <div class="actions">
      <button class="hint" data-hint="${key}" aria-label="${p.id} 分层提示"><svg viewBox="0 0 24 24"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zm1 4h4"/></svg>提示</button>
      ${item ? `<button class="solution" data-solution="${key}" aria-label="查看小罗的 ${p.id} 题解">题解</button>` : ''}
    </div>
  </div>`;
}
function chapterPanel(c, visible, pool) {
  const list=pool.filter(t=>t.ch===c);
  const n=completed(list);
  return `<section>
    <div class="chapter">
      <div><small>第 ${c.number} 章</small><h1>${c.title}</h1></div>
      <div class="progress"><div>本章进度 <b><em>${n}</em> / ${list.length}</b></div>
      <div class="track"><i data-progress="${c.number}" style="width:${100*n/list.length}%"></i></div></div>
    </div>
    ${c.sections.map(g=>{
      const entries=visible.filter(t=>t.g===g);
      if (!entries.length) return '';
      return `<article><div class="topic">
        <h2><span>${g.id}</span> ${esc(g.title)}</h2>
        ${g.id==='0.1'?'<button class="compare" id="compare">&lt;/&gt;　双栏代码对比</button>':''}
      </div><div class="pair">${entries.map(tile).join('')}</div></article>`;
    }).join('')}
  </section>`;
}
function render(animate=false) {
  const prev = new Map([...document.querySelectorAll('[data-progress]')].map(el=>[el.dataset.progress,el.style.width]));
  const pool=tasks.filter(t=>mode==='all'||t.p.level===mode);
  const q=$('search').value.trim().toLowerCase();
  const visible=pool.filter(t=>(section===-1||t.ch.number===section)&&
    (!q||t.text.includes(q))&&(!$('todo').checked||!done.has(t.key)));
  for(const b of $('filters').children) b.setAttribute('aria-pressed',b.dataset.mode===mode);
  renderNav(pool);
  $('result').textContent = (mode==='all'?'全部练习':mode)+'  ·  '+visible.length+' 条';
  $('content').innerHTML=chapters.filter(c=>visible.some(t=>t.ch===c)).map(c=>chapterPanel(c,visible,pool)).join('')||
    '<div class="empty">当前筛选下没有练习。<button id="reset">显示全部练习</button></div>';
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for(const el of document.querySelectorAll('[data-progress]')){
      const width=prev.get(el.dataset.progress);
      if(width && width!==el.style.width) el.animate([{width},{width:el.style.width}],{duration:520,easing:'ease-out'});
    }
  }
}
$('filters').onclick = e=>{
  const btn=e.target.closest('button');
  if (!btn) return;
  mode=btn.dataset.mode;
  render();
};
$('nav').onclick = e=>{
  const btn=e.target.closest('button');
  if(btn) setChapter(+btn.dataset.ch);
};
$('jump').onchange=e=>setChapter(+e.target.value);
$('todo').onchange=()=>render();
$('search').oninput=()=>render();
$('content').onchange = e=>{
  const k=e.target.dataset.key;
  if(!k) return;
  if(e.target.checked) done.add(k); else done.delete(k);
  try {localStorage.setItem(storageKey,JSON.stringify([...done]));} catch {storageWarning();}
  render(true);
  for (const box of document.querySelectorAll('[data-key]')) {
    if(box.dataset.key===k) box.focus({preventScroll:true});
  }
};
function show(title,html,kind) {
  $('modal').className=kind;
  $('dialogTitle').textContent=title;
  $('details').innerHTML=html;
  $('modal').showModal();
  $('modal').scrollTop=0;
}
function snippet(code,cpp=true){
  const highlight=line=>esc(line).replace(/(\/\/.*)|\b(int|public|class|return|using|namespace|double|while|if|false|nullptr)\b|\b(cout|cin|sum|main|getline|string|Solution)\b/g,
    (part,comment,word)=>`<span class="${comment?'comment':word?'keyword':'fn'}">${part}</span>`);
  return '<pre><code>'+code.split('\n').map((line,i)=>`<span class="line"><i>${i+1}</i>${cpp?highlight(line):esc(line)}</span>`).join('\n')+'</code></pre>';
}
const unavailable='<p class="unavailable">暂无</p>';
function solutionSection(title,markdown='') {
  const text=markdown.trim();
  const heading=text.match(/^#{1,6}\s+([^\n]+)\n?/);
  const hasTitle=heading && heading[1].startsWith(title);
  const body=hasTitle ? text.slice(heading[0].length).trim() : text;
  const name=hasTitle && body ? heading[1] : title;
  const content=body.split(/\n{2,}|\n(?=#{1,6} )/).filter(Boolean).map(block=>{
    const heading=block.match(/^#{1,6} +([^\n]+)\n?/);
    const body=heading ? block.slice(heading[0].length) : block;
    return (heading ? '<h3>'+rich(heading[1])+'</h3>' : '')+(body ? '<p>'+rich(body)+'</p>' : '');
  }).join('');
  return '<h3>'+rich(name)+'</h3>'+(content||unavailable);
}
function showSolution(t) {
  const item=solutionFiles[t.key];
  const note=solutionSection('我的思路',item.note);
  const analysis=solutionSection('复杂度',item.complexity);
  const code=item.code.filter(block=>block.text.trim()).map(({lang,text})=>{
    const name=lang ? ' · '+esc(lang) : '';
    return `<details><summary>展开代码${name}</summary>${snippet(text,/^(c|cpp|cc|cxx|c\+\+)$/i.test(lang))}</details>`;
  }).join('');
  const files=item.files.map(path=>
    `<a target="_blank" rel="noopener" href="https://github.com/luohello/Kaoyan-Coding-List/blob/main/solutions/${path}">${esc(path.split('/').pop())}</a>`
  ).join(' · ');
  show(t.p.id+' · '+t.p.title, note+analysis+'<h3>代码</h3>'+(code||unavailable)+
    (files?'<div class="sources">GitHub 原文　'+files+'</div>':''), 'answer');
}
function compare() {
  const sides=comparison.map((code,i)=>`<div class="side">
    <div class="caption"><b class="${i?'lg':'lc'}">${i?'洛谷':'力扣'}</b>${i?'P1001 · 标准输入输出':'LC 2235 · 函数模式'}</div>
    ${snippet(code)}
    <p>${i?'读入 <code>12 5</code>，只输出 <code>17</code>。':'平台调用 <code>sum(12, 5)</code>，返回 <code>17</code>。'}</p></div>`);
  show('同一道加法，两种提交方式',`<div class="sides">${sides.join('')}</div>`,'wide');
}
$('content').onclick = e=>{
  const b=e.target.closest('button');
  if(!b) return;
  if(b.id==='reset'){mode='all';$('todo').checked=false;setChapter(-1);return;}
  if(b.id==='compare'){compare();return;}
  if(b.dataset.solution){showSolution(tasks.find(t=>t.key===b.dataset.solution));return;}
  const t=tasks.find(x=>x.key===b.dataset.hint);
  if(t)show(t.p.id+' · '+t.p.title,`<h3>提示一　从这里入手</h3><p>${rich(t.p.focus)}</p>
    <details><summary>提示二　展开解题思路</summary><p>${rich(t.lc?t.g.lcHint:t.g.lgHint)}</p></details>`,'hints');
};
function renderTemplate(name) {
  $('sample').innerHTML=snippet(templates[name]);
  for (const b of $('choices').children) b.setAttribute('aria-pressed',b.textContent===name);
}
$('templates').onclick=()=>{
  show('考场模板 · C++',`<div id="choices">${Object.keys(templates).map(n=>'<button>'+n+'</button>').join('')}</div><div id="sample"></div>`,'templates');
  $('choices').onclick=e=>{if(e.target.closest('button'))renderTemplate(e.target.textContent);};
  renderTemplate('单组输入');
};
$('close').onclick=()=>$('modal').close();
$('modal').onclick=e=>{
  const box=$('modal').getBoundingClientRect();
  if(e.target===$('modal') && (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)) $('modal').close();
};
render();
