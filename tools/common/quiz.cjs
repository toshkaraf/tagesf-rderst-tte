// Reusable quiz module for the web/APK decks (see QUIZ_README.md).
// Usage in a deck's gen.cjs:
//   const Q = require('../common/quiz.cjs');
//   ... while building sections push to `out` and set ends[slideNo] = out.length after the slide's last section ...
//   const all = Q.inject(out, ends, JSON.parse(fs.readFileSync(__dirname + '/quiz.json', 'utf8')), THEME);
//   html: <style>${Q.css(THEME)}</style> ... <script> core ...; ${Q.js} </script>   (core must expose window.__deck and call window.__onShow)
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// theme: { bg, fg, accent, btn, btnHover, ok, bad }
exports.css = (t) => {
  t = Object.assign({ ok: '#2e9e5b', bad: '#c0392b' }, t);
  return `
.s.quiz,.s.final{background:${t.bg};color:${t.fg}}
.qh{position:absolute;left:60px;top:34px;font-size:17px;font-weight:700;letter-spacing:2px;color:${t.accent}}
.qq{position:absolute;left:60px;top:80px;width:880px;font:700 36px/1.25 Cambria,'Noto Serif',Georgia,serif}
.qa{position:absolute;left:60px;top:250px;width:880px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.qb{min-height:96px;padding:12px 18px;font:600 21px/1.25 Calibri,Carlito,'Segoe UI',Roboto,Arial,sans-serif;text-align:left;color:${t.fg};background:${t.btn};border:2px solid ${t.accent};border-radius:12px;cursor:pointer;transition:background .15s}
.qb:hover{background:${t.btnHover}}
.qb.ok{background:${t.ok};border-color:${t.ok};color:#fff}
.qb.bad{background:${t.bad};border-color:${t.bad};color:#fff}
.qb:disabled{cursor:default}
.ql{display:inline-block;min-width:34px;font-weight:800;color:${t.accent}}.qb.ok .ql,.qb.bad .ql{color:#fff}
.qres{position:absolute;left:0;right:0;top:90px;text-align:center}
.qres .big{font:700 110px Cambria,Georgia,serif;color:${t.accent}}
.qres p{font-size:26px;margin-top:6px}
.qbar{margin:26px auto 0;width:560px;height:18px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}
.qbar i{display:block;height:100%;background:${t.ok}}
.s.qintro{background:${t.bg};color:${t.fg}}
.qi{position:absolute;left:70px;top:130px;width:860px}.qi .k{font:700 16px/1 Calibri,Carlito,'Segoe UI',Roboto,Arial,sans-serif;letter-spacing:4px;color:${t.accent}}
.qi h2{margin-top:22px;font:700 52px/1.12 Cambria,'Noto Serif',Georgia,serif}.qi p{margin-top:22px;font:22px/1.4 Calibri,Carlito,'Segoe UI',Roboto,Arial,sans-serif;opacity:.85}
.qi .qb{display:inline-block;min-height:0;margin-top:36px;padding:14px 34px;font-size:24px}
.rvslide{z-index:25}
.rv{position:absolute;left:0;right:0;bottom:0;height:58px;display:none;align-items:center;justify-content:space-between;gap:16px;padding:0 20px;background:${t.bg};color:${t.fg};border-top:3px solid ${t.accent};z-index:30;font:600 17px/1.25 Calibri,Carlito,'Segoe UI',Roboto,Arial,sans-serif}.rv span{flex:1}.rv b{color:${t.accent}}.rv .qb{min-height:0;padding:8px 22px;font-size:18px;white-space:nowrap}
.qres .qb{display:inline-block;min-height:0;margin:30px 10px 0;padding:12px 26px;text-align:center}
`;
};
function qsection(q, i, n, label) {
  const html = q.a.map((a, k) => `<button class="qb" data-k="${k}">${esc(a)}</button>`);
  // deterministic placement of the correct answer: rotates through positions (q.a[0] is always the correct one in quiz.json)
  const pos = i % 4;
  const order = q.a.map((_, k) => k).filter((k) => k !== 0);
  order.splice(pos, 0, 0);
  return `<section class="s quiz" data-correct="${order.indexOf(0)}"><div class="qh">${esc(label)} · FRAGE ${i + 1} / ${n}</div><h2 class="qq">${esc(q.q)}</h2><div class="qa">${order.map((k, p) => `<button class="qb" data-k="${k}"><span class="ql">${'ABCD'[p]}</span>${esc(q.a[k])}</button>`).join('')}</div></section>`;
}
exports.inject = (out, ends, quiz, theme) => {
  // tag the first section of every slide that a question refers to (q.s = slide number) so the final test can show it after a wrong answer
  for (const g of quiz.groups) for (const q of g.q) if (q.s) { const at = q.s === 1 ? 1 : ends[q.s - 1]; if (out[at] && !/data-n=/.test(out[at])) out[at] = out[at].replace('<section ', `<section data-n="${q.s}" `); }
  const byAfter = {};
  for (const g of quiz.groups) byAfter[g.after] = g;
  const insertAt = {}; // out index (exclusive end) -> html[]
  for (const g of quiz.groups) {
    const at = ends[g.after];
    if (at === undefined) throw new Error('quiz: no slide ' + g.after);
    insertAt[at] = g.q.map((q, i) => qsection(q, i, g.q.length, 'QUIZ'));
  }
  const res = [];
  out.forEach((h, i) => {
    res.push(h);
    if (insertAt[i + 1]) res.push(...insertAt[i + 1]);
  });
  const all = quiz.groups.flatMap((g) => g.q);
  res.push(`<section class="s qintro"><div class="qi"><div class="k">ABSCHLUSSQUIZ</div><h2>Abschlussquiz zum Thema „${esc(quiz.title || '')}“</h2><p>${all.length} Fragen · Antworten A–D<br>Nach einer falschen Antwort zeigt die Präsentation die passende Folie.</p><button class="qb" data-go="+1">Quiz starten ▶</button></div></section>`);
  res.push(`<section class="s final" data-total="${all.length}"><div class="qh" id="fh"></div><h2 class="qq" id="fq"></h2><div class="qa" id="fa"></div><div class="qres" id="fr" style="display:none"></div><script type="application/json" id="fdata">${JSON.stringify(all).replace(/</g, '\\u003c')}</script></section>`);
  res.push('<div class="rv" id="rv"><span id="rvt"></span><button class="qb" id="rvn">Weiter ▶</button></div>');
  return res;
};
exports.js = `
(function(){
var D=window.__deck,T=null,ac=null;
function clr(){if(T){clearTimeout(T);T=null}}
function snd(ok){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var t=ac.currentTime,ns=ok?[523.25,659.25,783.99,1046.5]:[196,147];
ns.forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain(),s=t+i*(ok?0.11:0.18);o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(0.25,s+0.02);g.gain.exponentialRampToValueAtTime(0.0001,s+(ok?0.4:0.32));o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+0.45)})}catch(e){}}
function mark(btns,pick,right){btns.forEach(function(b){b.disabled=true});right.classList.add('ok');if(pick!==right)pick.classList.add('bad')}
function reset(sec){[].forEach.call(sec.querySelectorAll('.qb'),function(b){b.disabled=false;b.classList.remove('ok','bad')})}
// per-group quiz questions
document.addEventListener('click',function(e){var b=e.target.closest('.s.quiz .qb');if(!b||b.disabled)return;var sec=b.closest('.s.quiz'),btns=[].slice.call(sec.querySelectorAll('.qb')),right=btns[+sec.getAttribute('data-correct')];
mark(btns,b,right);snd(b===right);clr();var at=D.cur();T=setTimeout(function(){T=null;if(D.cur()===at)D.show(at+1)},2000)});
// final test
var Q=null,order,i,score,fsec=document.querySelector('.s.final'),clone=null,rv=document.getElementById('rv'),stage=document.getElementById('stage');
function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function start(){if(!Q)Q=JSON.parse(document.getElementById('fdata').textContent);order=shuffle(Q.map(function(_,k){return k}));i=0;score=0;document.getElementById('fr').style.display='none';['fq','fa'].forEach(function(id){document.getElementById(id).style.display=''});render()}
function render(){var q=Q[order[i]],opts=shuffle(q.a.map(function(t,k){return{t:t,ok:k===0}})),fa=document.getElementById('fa');
document.getElementById('fh').textContent='ABSCHLUSSTEST · FRAGE '+(i+1)+' / '+Q.length;document.getElementById('fq').textContent=q.q;fa.innerHTML='';
opts.forEach(function(o,p){var b=document.createElement('button');b.className='qb';b.innerHTML='<span class="ql">'+'ABCD'.charAt(p)+'</span>';b.appendChild(document.createTextNode(o.t));b.setAttribute('data-ok',o.ok?'1':'0');b.onclick=function(){pickF(b)};fa.appendChild(b)})}
function pickF(b){var btns=[].slice.call(document.querySelectorAll('#fa .qb')),right=btns.filter(function(x){return x.getAttribute('data-ok')==='1'})[0];if(btns[0].disabled)return;
mark(btns,b,right);var ok=b===right;snd(ok);if(ok)score++;clr();var q=Q[order[i]];
if(!ok&&q.s&&document.querySelector('.s[data-n="'+q.s+'"]')){T=setTimeout(function(){T=null;if(D.cur()===D.n()-1)review(q)},1500);return}
T=setTimeout(function(){T=null;if(D.cur()!==D.n()-1)return;next()},2000)}
function next(){i++;if(i<Q.length)render();else result()}
// after a wrong answer: show a COPY of the deck slide that contains the answer on top of the test (the deck position does not change), with a "Weiter" bar
function review(q){var tgt=document.querySelector('.s[data-n="'+q.s+'"]');if(!tgt){next();return}clone=tgt.cloneNode(true);clone.removeAttribute('data-n');[].forEach.call(clone.querySelectorAll('[data-go]'),function(e){e.removeAttribute('data-go')});clone.classList.add('on','rvslide');stage.appendChild(clone);document.getElementById('rvt').innerHTML='Richtig: <b></b> – so steht es auf dieser Folie.';document.querySelector('#rvt b').textContent=q.a[0];rv.style.display='flex'}
function closeRv(){if(clone){clone.remove();clone=null}rv.style.display='none'}
function cont(){if(!clone)return;closeRv();next()}
document.getElementById('rvn').onclick=cont;
// while the review slide is shown, the deck navigation means "Weiter" (forward) or is ignored (back)
document.addEventListener('keydown',function(e){if(!clone)return;if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();cont()}else if(['ArrowLeft','PageUp','Home','End'].indexOf(e.key)>=0){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('click',function(e){if(!clone)return;if(e.target.closest('#next')){e.preventDefault();e.stopImmediatePropagation();cont()}else if(e.target.closest('#prev')){e.preventDefault();e.stopImmediatePropagation()}},true);
stage.addEventListener('touchend',function(e){if(clone)e.stopImmediatePropagation()},true);
var qz=document.getElementById('qz');if(qz)qz.onclick=function(){var el=document.querySelector('.s.qintro');if(el)D.show([].indexOf.call(document.querySelectorAll('.s'),el))};
function result(){var p=Math.round(score*100/Q.length),r=document.getElementById('fr');['fq','fa'].forEach(function(id){document.getElementById(id).style.display='none'});document.getElementById('fh').textContent='ABSCHLUSSTEST · ERGEBNIS';
r.style.display='block';r.innerHTML='<div class="big">'+p+' %</div><p>'+score+' von '+Q.length+' Fragen richtig</p><div class="qbar"><i style="width:'+p+'%"></i></div><button class="qb" id="again">Test wiederholen</button><button class="qb" id="home">Zur ersten Folie</button>';
document.getElementById('again').onclick=start;document.getElementById('home').onclick=function(){D.show(0)}}
window.__onShow=function(s){clr();closeRv();if(s.classList.contains('quiz'))reset(s);else if(s.classList.contains('final'))start()};
})();
`;
