/* Aplikacja: routing, strony, quizy, fiszki (Leitner), egzamin próbny, wyszukiwarka, słownik, zlecenia */
(()=>{const{$,fx,esc}=GEO.h;const LS='geodezja-v2',DAY=864e5,IV=[0,0,1,3,7,14];
const DEF={done:{},q:{},cards:{},exams:[],time:{},sc:{},w:{},last:null,ex:null};
let S,ORDER=[],mounted=[],cur='',fq=null,sq='',lastW=0;
const save=()=>{try{const{done,q,cards,exams,time,sc,last,ex}=S;localStorage.setItem(LS,JSON.stringify({done,q,cards,exams,time,sc,last,ex}))}catch(_){}};
const clone=o=>JSON.parse(JSON.stringify(o));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
const NM={'ą':'a','ć':'c','ę':'e','ł':'l','ń':'n','ó':'o','ś':'s','ź':'z','ż':'z'};const nrm=s=>String(s).toLowerCase().replace(/[ąćęłńóśźż]/g,c=>NM[c]);
const les=id=>GEO.L.find(l=>l.id===id),sec=id=>GEO.SEC.find(s=>s.id===id),secN=id=>GEO.SEC.findIndex(s=>s.id===id)+1;
const hm=s=>{s=Math.round(s/60);return s<60?s+' min':Math.floor(s/60)+' h '+String(s%60).padStart(2,'0')+' min'};
const plural=(n,a,b,c)=>n===1?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?b:c;
const allCards=()=>ORDER.flatMap(l=>(l.cards||[]).map((c,i)=>({k:l.id+':'+i,l,c})));
const inDeck=l=>S.done[l.id]||S.time[l.id]>0;
const dueCards=list=>{const now=Date.now();return list.filter(x=>{const r=S.cards[x.k];return!r||r.d<=now})};
const quizStat=()=>{let a=0,ok=0;for(const id in S.q){const l=les(id);if(!l)continue;for(const i in S.q[id]){a++;if(l.quiz[i]&&l.quiz[i].a===S.q[id][i])ok++}}return{a,ok}};
function badge(){const n=dueCards(allCards().filter(x=>inDeck(x.l))).length;$('due').textContent=n?n>99?'99+':n:'';}

/* ---------- widgety ---------- */
function mount(root){mounted=[];root.querySelectorAll('[data-widget]').forEach(el=>{const n=el.dataset.widget,w=GEO.W[n];if(!w){el.innerHTML='';return}el.classList.add('wg');
 el.innerHTML=`<div class="wt"><span>${w.t}</span>${el.hasAttribute('data-solo')?'':`<a href="#t-${n}">otwórz jako osobne narzędzie</a>`}</div>${w.h}`;const st=S.w[n]??=clone(w.d);try{mounted.push(w.i(st))}catch(e){console.error(n,e)}});
 requestAnimationFrame(()=>mounted.forEach(d=>{try{d()}catch(e){console.error(e)}}))}

/* ---------- elementy wspólne ---------- */
const pbar=p=>`<div class="pbar" role="img" aria-label="${Math.round(p*100)}%"><i style="width:${(p*100).toFixed(1)}%"></i></div>`;
const secProg=s=>{const L=ORDER.filter(l=>l.sec===s.id);return{n:L.length,d:L.filter(l=>S.done[l.id]).length,L}};
const tick=l=>`<span class="tick${S.done[l.id]?' d':S.time[l.id]||S.q[l.id]?' h':''}" aria-label="${S.done[l.id]?'ukończona':'nieukończona'}"></span>`;
function side(curId){return`<nav class="side" aria-label="Spis lekcji">${GEO.SEC.map((s,i)=>{const p=secProg(s);return`<details${p.L.some(l=>l.id===curId)?' open':''}><summary>${i+1}. ${s.t} <small>${p.d}/${p.n}</small></summary><ol>${p.L.map(l=>`<li><a href="#${l.id}"${l.id===curId?' aria-current="page"':''}>${tick(l)}<span>${l.t}</span></a></li>`).join('')}</ol></details>`}).join('')}</nav>`}
const setNav=h=>{document.querySelectorAll('#mn a').forEach(a=>{const t=a.getAttribute('href').slice(1);if(t===h){a.setAttribute('aria-current','page');const n=a.parentElement;if(n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,a.offsetLeft-n.clientWidth/2+a.offsetWidth/2)}else a.removeAttribute('aria-current')})};
const V=html=>{$('view').innerHTML=html};

/* ---------- start ---------- */
function pStart(){setNav('start');const n=ORDER.length,d=ORDER.filter(l=>S.done[l.id]).length,qs=quizStat(),t=Object.values(S.time).reduce((a,b)=>a+b,0),due=dueCards(allCards().filter(x=>inDeck(x.l))).length,nx=(S.last&&les(S.last)&&!S.done[S.last])?les(S.last):ORDER.find(l=>!S.done[l.id])||ORDER[0],mins=ORDER.reduce((a,l)=>a+(l.min||30),0),nq=ORDER.reduce((a,l)=>a+(l.quiz||[]).length,0);
 V(`<div class="hero"><div><p class="kick">Kurs od zera do poziomu egzaminu na uprawnienia</p><h1>Geodezja od podstaw</h1><p class="lead">${n} lekcji w ${GEO.SEC.length} działach: matematyka i teoria błędów, instrumenty i metody pomiaru, obliczenia współrzędnych, mapy i ewidencja, prawo geodezyjne z podziałami i granicami oraz praca w terenie i w ośrodku dokumentacji. Każda lekcja ma narzędzie do samodzielnych obliczeń, quiz i fiszki.</p>
 <div class="btns"><a class="btn pri" href="#${nx.id}">${d?'Kontynuuj':'Zacznij'}: ${nx.t}</a><a class="btn" href="#kurs">Program kursu</a><a class="btn" href="#fiszki">Fiszki${due?' ('+due+')':''}</a></div></div>
 <div class="stats"><div><b>${d}/${n}</b><span>ukończonych lekcji</span></div><div><b>${qs.a?Math.round(qs.ok/qs.a*100)+'%':'—'}</b><span>poprawnych odpowiedzi (${qs.ok}/${qs.a})</span></div><div><b>${due}</b><span>fiszek do powtórki</span></div><div><b>${t?hm(t):'0 min'}</b><span>czasu w lekcjach</span></div></div></div>
 <h2 class="sm">Działy</h2><div>${GEO.SEC.map((s,i)=>{const p=secProg(s);return`<a class="secrow" href="#dzial-${s.id}"><b>${i+1}. ${s.t}</b><span>${s.d} · ${p.n} ${plural(p.n,'lekcja','lekcje','lekcji')}</span>${pbar(p.n?p.d/p.n:0)}</a>`}).join('')}</div>
 <h3>Jak się tu uczyć</h3><ol class="steps"><li><b>Czytaj z ołówkiem.</b> Każdy wzór przelicz raz ręcznie, potem sprawdź w narzędziu. Zmieniaj dane i zgaduj wynik, zanim go zobaczysz.</li><li><b>Quiz na końcu lekcji</b> pokazuje, co umknęło. Błędna odpowiedź ma wyjaśnienie — czytaj je, nie tylko klikaj dalej.</li><li><b>Fiszki codziennie, 10 minut.</b> Karty z lekcji, które otworzysz, trafiają do powtórek. Znane wracają po 1, 3, 7 i 14 dniach.</li><li><b>Zlecenia</b> to symulacje prawdziwej pracy: od zgłoszenia pracy po przekazanie wyników. Sprawdzają, czy wiesz, co zrobić i w jakiej kolejności.</li><li><b>Egzamin próbny</b> losuje pytania ze wszystkich działów. Rób go co kilka lekcji.</li></ol>
 <div class="grid" style="margin-top:20px"><a class="card" href="#zlecenia"><h4>Zlecenia geodety</h4><p>${GEO.SC.length} symulacji pracy z decyzjami i konsekwencjami.</p></a><a class="card" href="#narzedzia"><h4>Narzędzia</h4><p>${Object.keys(GEO.W).length} kalkulatorów z rysunkami — od azymutu po wyrównanie sieci.</p></a><a class="card" href="#egzamin"><h4>Egzamin próbny</h4><p>${nq} pytań w bazie${S.exams.length?', ostatni wynik: '+Math.round(S.exams[S.exams.length-1].ok/S.exams[S.exams.length-1].n*100)+'%':''}.</p></a><a class="card" href="#slownik"><h4>Słownik</h4><p>${GEO.GL.length} pojęć z odnośnikami do lekcji.</p></a></div>
 <p class="note" style="margin-top:20px">Cały kurs to ok. ${Math.round(mins/60)} godzin czytania i ćwiczeń, nie licząc powtórek.</p>`)}

/* ---------- kurs i działy ---------- */
function pKurs(){setNav('kurs');V(`<h1>Program kursu</h1><p class="lead">Działy są ułożone od podstaw do praktyki, ale możesz wejść w dowolną lekcję. Lekcje prawne (dział 5) są samodzielne — warto je czytać równolegle z działami technicznymi.</p>`+GEO.SEC.map((s,i)=>{const p=secProg(s);return`<h3><a href="#dzial-${s.id}" style="color:inherit;text-decoration:none">${i+1}. ${s.t}</a> <small class="mute" style="font:500 15px var(--sans)">${p.d}/${p.n}</small></h3><div class="grid">${p.L.map(l=>`<a class="card" href="#${l.id}"><h4 style="display:flex;gap:8px">${tick(l)}${l.t}</h4><p>${l.lead}</p><p>ok. ${l.min||30} min${l.law?' · prawo':''}</p></a>`).join('')}</div>`}).join(''))}
function pDzial(id){const s=sec(id);if(!s)return pKurs();setNav('kurs');const p=secProg(s),nx=p.L.find(l=>!S.done[l.id])||p.L[0];
 V(`<p class="kick"><a href="#kurs">Program kursu</a></p><h1>${secN(id)}. ${s.t}</h1><p class="lead">${s.long||s.d}</p><div class="btns" style="margin-bottom:16px">${nx?`<a class="btn pri" href="#${nx.id}">${p.d?'Kontynuuj':'Zacznij'}: ${nx.t}</a>`:''}</div>${pbar(p.n?p.d/p.n:0)}<p class="note" style="margin:6px 0 16px">${p.d} z ${p.n} lekcji ukończonych</p>
 <div class="grid">${p.L.map((l,i)=>`<a class="card" href="#${l.id}"><h4 style="display:flex;gap:8px">${tick(l)}${i+1}. ${l.t}</h4><p>${l.lead}</p><p>ok. ${l.min||30} min · ${(l.quiz||[]).length} pytań · ${(l.cards||[]).length} fiszek</p></a>`).join('')}</div>`)}

/* ---------- lekcja ---------- */
function pLesson(l){setNav('kurs');S.last=l.id;save();const i=ORDER.indexOf(l),pv=ORDER[i-1],nx=ORDER[i+1],s=sec(l.sec);
 V(`<div class="course">${side(l.id)}<article class="art"><p class="kick"><a href="#dzial-${s.id}">Dział ${secN(s.id)} · ${s.t}</a></p><h1>${l.t}</h1><div class="meta"><span>Lekcja ${i+1} z ${ORDER.length}</span><span>ok. ${l.min||30} min</span>${l.lv?`<span>poziom: ${l.lv}</span>`:''}${S.time[l.id]?`<span>Twój czas: ${hm(S.time[l.id])}</span>`:''}</div>
 <p class="lead">${l.lead}</p>${l.law?`<div class="law"><b>Lekcja o przepisach</b>Stan prawny sprawdzony w tekstach aktów z Dziennika Ustaw na 19 grudnia 2026 r. (m.in. Prawo geodezyjne i kartograficzne — tekst jedn. Dz.U. 2026 poz. 1389, ustawa o gospodarce nieruchomościami — Dz.U. 2026 poz. 399), uproszczony do nauki. Przepisy często się zmieniają: przed użyciem w pracy sprawdź aktualny tekst w ISAP (isap.sejm.gov.pl). Żółte oznaczenie wskazuje informacje spoza Dziennika Ustaw, które trzeba sprawdzić u źródła.</div>`:''}
 ${l.goals?`<div class="goals"><h4>Po tej lekcji będziesz umieć</h4><ul>${l.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:''}<div id="lbody">${l.body}</div>
 ${l.quiz&&l.quiz.length?`<section class="quiz" id="quiz"></section>`:''}
 <div class="btns" style="margin-top:24px"><button id="ldone" class="${S.done[l.id]?'':'pri'}">${S.done[l.id]?'✓ Ukończona — cofnij':'Oznacz lekcję jako ukończoną'}</button>${l.cards&&l.cards.length?`<a class="btn" href="#fiszki">Fiszki z tej lekcji: ${l.cards.length}</a>`:''}</div>
 <nav class="lnav" aria-label="Sąsiednie lekcje">${pv?`<a class="btn" href="#${pv.id}">← ${pv.t}</a>`:'<span></span>'}${nx?`<a class="btn pri" href="#${nx.id}">${nx.t} →</a>`:`<a class="btn pri" href="#egzamin">Egzamin próbny →</a>`}</nav></article></div>`);
 mount($('lbody'));if(l.quiz&&l.quiz.length)rq(l);
 $('ldone').onclick=()=>{if(S.done[l.id])delete S.done[l.id];else S.done[l.id]=Date.now();save();badge();pLessonKeep(l)}}
function pLessonKeep(l){const y=scrollY;const b=$('ldone');b.className=S.done[l.id]?'':'pri';b.textContent=S.done[l.id]?'✓ Ukończona — cofnij':'Oznacz lekcję jako ukończoną';const sd=document.querySelector('.side');if(sd)sd.outerHTML=side(l.id);scrollTo(0,y)}
function rq(l){const el=$('quiz');if(!el)return;const a=S.q[l.id]||{},n=l.quiz.length,done=Object.keys(a).length,ok=l.quiz.filter((q,i)=>a[i]===q.a).length;
 el.innerHTML=`<h3>Sprawdź się <span class="qs">${done?ok+' / '+done+' poprawnie'+(done<n?' · zostało '+(n-done):''):n+' pytań'}</span></h3>`+l.quiz.map((q,i)=>{const c=a[i];return`<div class="q"><p>${i+1}. ${q.q}</p><div class="opts">${q.o.map((o,j)=>`<button data-qa="${i}:${j}"${c!=null?' disabled':''} class="${c!=null?(j===q.a?'ok':j===c?'no':''):''}">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}</div>${c!=null?`<p class="exp ${c===q.a?'y':'n'}">${c===q.a?'Dobrze. ':'Niestety nie. '}${q.e||''}</p>`:''}</div>`}).join('')+(done?`<button class="qr" data-qreset>Wyczyść odpowiedzi i spróbuj jeszcze raz</button>`:'')+(done===n&&!S.done[l.id]?`<p class="note" style="margin-top:8px">Quiz zakończony${ok/n>=.8?' — wynik dobry, możesz oznaczyć lekcję jako ukończoną.':'. Wróć do fragmentów, w których się pomyliłeś, i spróbuj ponownie.'}</p>`:'');
 el.onclick=e=>{const b=e.target.closest('[data-qa]');if(b){const[i,j]=b.dataset.qa.split(':').map(Number);(S.q[l.id]??={})[i]=j;save();rq(l);return}if(e.target.closest('[data-qreset]')){delete S.q[l.id];save();rq(l)}}}

/* ---------- fiszki ---------- */
let FC=null;
function pFiszki(){setNav('fiszki');const all=allCards(),deck=fq==='all'?all:fq?all.filter(x=>x.l.sec===fq):all.filter(x=>inDeck(x.l)),due=dueCards(deck),box=[0,0,0,0,0,0];deck.forEach(x=>{const r=S.cards[x.k];box[r?r.b:0]++});
 if(!FC||FC.deck!==fq)FC={deck:fq,q:shuffle(due).map(x=>x.k),i:0,flip:false,ok:0,n:0};
 const head=`<h1>Fiszki</h1><p class="lead">Powtórki w systemie Leitnera: karta, którą znasz, przechodzi do kolejnego pudełka i wraca po 1, 3, 7, a potem 14 dniach. Karta, której nie znasz, wraca do pudełka 1 i pojawi się jeszcze w tej sesji.</p>
 <div class="chips" id="fdeck"><button data-d="" aria-pressed="${!fq}">Z moich lekcji</button>${GEO.SEC.map(s=>`<button data-d="${s.id}" aria-pressed="${fq===s.id}">${s.t}</button>`).join('')}<button data-d="all" aria-pressed="${fq==='all'}">Wszystkie</button></div>
 <div class="boxes"><span>nowe: ${box[0]}</span>${[1,2,3,4,5].map(b=>`<span>pudełko ${b}: ${box[b]}</span>`).join('')}</div>`;
 const k=FC.q[FC.i],x=k&&all.find(c=>c.k===k);
 if(!deck.length)V(head+`<p>Ta talia jest pusta. Fiszki z lekcji trafiają tu, gdy otworzysz lekcję. <a href="#kurs">Przejdź do kursu</a> albo wybierz talię działu powyżej.</p>`);
 else if(!x)V(head+`<div class="fc"><div class="fcin" style="cursor:default"><div>${FC.n?`<b>Sesja zakończona.</b><br>Znane: ${FC.ok} z ${FC.n}.`:'<b>Nic do powtórki w tej talii.</b>'}<br><small style="margin-top:10px">Następne karty: ${nextDue(deck)}</small></div></div></div><div class="btns" style="justify-content:center"><button id="fagain">Przejrzyj całą talię jeszcze raz</button></div>`);
 else V(head+`<p class="note" style="text-align:center">Karta ${FC.i+1} z ${FC.q.length} · z lekcji <a href="#${x.l.id}">${x.l.t}</a></p><div class="fc"><div class="fcin" id="fcard" tabindex="0" role="button" aria-label="Odwróć kartę">${FC.flip?`<div class="back"><small>Odpowiedź</small>${x.c[1]}</div>`:`<div><small>Pytanie</small>${x.c[0]}</div>`}</div></div>
 <div class="btns" style="justify-content:center">${FC.flip?`<button data-r="0">Nie wiem <small>(1)</small></button><button data-r="1">Prawie <small>(2)</small></button><button data-r="2" class="pri">Wiem <small>(3)</small></button>`:`<button id="fflip" class="pri">Pokaż odpowiedź <small>(spacja)</small></button>`}</div>`);
 $('fdeck').onclick=e=>{const b=e.target.closest('[data-d]');if(b){fq=b.dataset.d||null;FC=null;pFiszki()}};const fa=$('fagain');if(fa)fa.onclick=()=>{FC={deck:fq,q:shuffle(deck).map(x=>x.k),i:0,flip:false,ok:0,n:0};pFiszki()};
 const fl=()=>{FC.flip=!FC.flip;pFiszki()};const c=$('fcard');if(c)c.onclick=fl;const ff=$('fflip');if(ff)ff.onclick=fl;document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>rate(+b.dataset.r))}
function nextDue(deck){const t=deck.map(x=>S.cards[x.k]).filter(Boolean).map(r=>r.d).filter(d=>d>Date.now()).sort((a,b)=>a-b)[0];if(!t)return'brak zaplanowanych';const d=Math.ceil((t-Date.now())/DAY);return d<=1?'jutro':'za '+d+' dni'}
function rate(r){const k=FC.q[FC.i],o=S.cards[k]||{b:0,d:0};let b=o.b||1;if(r===2){b=Math.min(b+1,5);FC.ok++}else if(r===0){b=1;FC.q.push(k)}FC.n++;S.cards[k]={b,d:r===0?Date.now():r===1?Date.now()+DAY:Date.now()+IV[b]*DAY};FC.i++;FC.flip=false;save();badge();pFiszki()}

/* ---------- egzamin ---------- */
let exSecs=null,exN=30;
function pEgzamin(){setNav('egzamin');const E=S.ex;
 if(!E){const pool=ORDER.filter(l=>!exSecs||exSecs.includes(l.sec)).flatMap(l=>(l.quiz||[]).map((q,i)=>[l.id,i]));
  V(`<h1>Egzamin próbny</h1><p class="lead">Losowe pytania z wybranych działów, bez podpowiedzi w trakcie. Na końcu zobaczysz wynik, podział na działy i wyjaśnienia błędnych odpowiedzi.</p>
  <h4>Działy</h4><div class="chips" id="exs">${GEO.SEC.map(s=>`<button data-s="${s.id}" aria-pressed="${!exSecs||exSecs.includes(s.id)}">${s.t}</button>`).join('')}</div>
  <h4>Liczba pytań</h4><div class="seg" id="exn">${[10,20,30,50].map(n=>`<button data-n="${n}" aria-pressed="${exN===n}">${n}</button>`).join('')}</div>
  <p class="note" style="margin:10px 0">W puli: ${pool.length} pytań.</p><div class="btns"><button class="pri" id="exgo"${pool.length?'':' disabled'}>Rozpocznij egzamin</button></div>
  ${S.exams.length?`<h3>Historia</h3><div class="scroll"><table><thead><tr><th>Data</th><th>Pytań</th><th>Wynik</th>${GEO.SEC.map(s=>`<th>${s.t}</th>`).join('')}</tr></thead><tbody>${S.exams.slice().reverse().map(x=>`<tr><td>${new Date(x.t).toLocaleDateString('pl-PL')}</td><td>${x.n}</td><td><b>${Math.round(x.ok/x.n*100)}%</b></td>${GEO.SEC.map(s=>{const v=x.by[s.id];return`<td>${v?Math.round(v[0]/v[1]*100)+'%':'—'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`:''}`);
  $('exs').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const all=GEO.SEC.map(s=>s.id);let cur=exSecs||all.slice();cur=cur.includes(b.dataset.s)?cur.filter(x=>x!==b.dataset.s):[...cur,b.dataset.s];exSecs=cur.length===all.length?null:cur;pEgzamin()};
  $('exn').onclick=e=>{const b=e.target.closest('[data-n]');if(b){exN=+b.dataset.n;pEgzamin()}};$('exgo').onclick=()=>{const qs=shuffle(pool).slice(0,exN).map(([l,i])=>[l,i,shuffle(les(l).quiz[i].o.map((_,j)=>j))]);S.ex={qs,a:[],t0:Date.now()};save();pEgzamin()};return}
 const qs=E.qs.filter(([l,i])=>les(l)&&les(l).quiz[i]);E.qs=qs;
 if(E.a.length<qs.length){const k=E.a.length,[lid,qi,perm]=qs[k],q=les(lid).quiz[qi];
  V(`<h1>Egzamin próbny</h1><p class="note">Pytanie ${k+1} z ${qs.length} · dział: ${sec(les(lid).sec).t}</p>${pbar(k/qs.length)}<div class="q" style="margin-top:18px;max-width:780px"><p style="font-size:18.5px">${q.q}</p><div class="opts">${perm.map((j,p)=>`<button data-ea="${j}">${String.fromCharCode(65+p)}. ${q.o[j]}</button>`).join('')}</div></div><div class="btns"><button id="exq">Przerwij egzamin</button></div>`);
  document.querySelectorAll('[data-ea]').forEach(b=>b.onclick=()=>{E.a.push(+b.dataset.ea);if(E.a.length===qs.length){const by={};let ok=0;qs.forEach(([l,i],n)=>{const s=les(l).sec,g=E.a[n]===les(l).quiz[i].a;by[s]??=[0,0];by[s][1]++;if(g){by[s][0]++;ok++}});S.exams.push({t:Date.now(),n:qs.length,ok,by});if(S.exams.length>30)S.exams.shift()}save();pEgzamin();scrollTo(0,0)});
  $('exq').onclick=()=>{S.ex=null;save();pEgzamin()};return}
 const last=S.exams[S.exams.length-1],pc=Math.round(last.ok/last.n*100),bad=qs.map((x,n)=>[x,E.a[n]]).filter(([[l,i],a])=>les(l).quiz[i].a!==a);
 V(`<h1>Wynik: ${pc}%</h1><p class="lead">${last.ok} z ${last.n} poprawnie. ${pc>=80?'Bardzo dobrze — utrwalaj fiszkami i przejdź do trudniejszych działów.':pc>=60?'Nieźle, ale są luki. Przejrzyj błędy poniżej i wróć do wskazanych lekcji.':'Sporo do powtórki. Wróć do lekcji, z których pochodzą błędne odpowiedzi, i rozwiąż ich quizy.'}</p>
 <div class="scroll"><table><thead><tr><th>Dział</th><th>Poprawnie</th><th>Wynik</th></tr></thead><tbody>${GEO.SEC.filter(s=>last.by[s.id]).map(s=>{const v=last.by[s.id];return`<tr><td>${s.t}</td><td>${v[0]} / ${v[1]}</td><td>${Math.round(v[0]/v[1]*100)}%</td></tr>`}).join('')}</tbody></table></div>
 ${bad.length?`<h3>Błędne odpowiedzi</h3>${bad.map(([[l,i],a])=>{const L=les(l),q=L.quiz[i];return`<div class="q"><p>${q.q}</p><p class="exp n">Twoja odpowiedź: ${q.o[a]}</p><p class="exp y">Poprawna: ${q.o[q.a]}</p><p class="note">${q.e||''} <a href="#${l}">Lekcja: ${L.t}</a></p></div>`}).join('')}`:''}
 <div class="btns"><button class="pri" id="exnew">Nowy egzamin</button></div>`);$('exnew').onclick=()=>{S.ex=null;save();pEgzamin()}}

/* ---------- narzędzia ---------- */
const TOOLS=[['Podstawy i teoria',['ksztalt','katy','azymut','xyz','uklady','skala','bledy']],['Pomiary',['dwapol','niwelacja','niwdz','niwtryg','redukcja','gnss','biegun']],['Obliczenia',['poligon','wciecia','domiary','helmert','mnk','pole']],['Mapy, ewidencja, podziały',['egib','podzial','fotogram']],['Geodezja inżynieryjna',['luk','objetosc','przem']]];
const usedIn=n=>ORDER.filter(l=>l.body&&l.body.includes(`data-widget="${n}"`));
function pNarzedzia(){setNav('narzedzia');const seen=new Set(TOOLS.flatMap(t=>t[1])),rest=Object.keys(GEO.W).filter(k=>!seen.has(k));
 V(`<h1>Narzędzia</h1><p class="lead">Wszystkie kalkulatory z lekcji w jednym miejscu. Każdy pokazuje rysunek i kolejne kroki obliczeń, więc nadaje się też do sprawdzania rachunków robionych ręcznie.</p>`+[...TOOLS,...(rest.length?[['Inne',rest]]:[])].map(([t,a])=>`<h3>${t}</h3><div class="grid">${a.filter(k=>GEO.W[k]).map(k=>{const u=usedIn(k);return`<a class="card" href="#t-${k}"><h4>${GEO.W[k].t}</h4><p>${u.length?'W lekcji: '+u.map(l=>l.t).join(', '):''}</p></a>`}).join('')}</div>`).join(''))}
function pTool(n){const w=GEO.W[n];if(!w)return pNarzedzia();setNav('narzedzia');const u=usedIn(n);V(`<p class="kick"><a href="#narzedzia">Narzędzia</a></p><h1>${w.t}</h1>${u.length?`<p class="lead">Teoria w lekcji: ${u.map(l=>`<a href="#${l.id}">${l.t}</a>`).join(', ')}.</p>`:''}<div data-widget="${n}" data-solo></div>`);mount($('view'))}

/* ---------- słownik ---------- */
function pSlownik(){setNav('slownik');const G=GEO.GL.slice().sort((a,b)=>a.t.localeCompare(b.t,'pl')),first=t=>t[0].toUpperCase(),lt=[...new Set(G.map(g=>first(g.t)))];
 V(`<h1>Słownik</h1><p class="lead">${G.length} pojęć z geodezji, kartografii i prawa geodezyjnego. Kliknij odnośnik, żeby przejść do lekcji, w której pojęcie jest omówione.</p><input type="text" id="glf" placeholder="Filtruj pojęcia" aria-label="Filtruj pojęcia" style="max-width:420px"><div class="letters">${lt.map(c=>`<a href="#slownik" data-l="${esc(c)}">${esc(c)}</a>`).join('')}</div><dl class="gl" id="gll"></dl>`);
 const draw=f=>{const q=nrm(f||'');$('gll').innerHTML=G.filter(g=>!q||nrm(g.t+' '+strip(g.d)).includes(q)).map((g,i,a)=>`${!i||first(a[i-1].t)!==first(g.t)?`<dt id="gl-${esc(nrm(first(g.t)))}" style="color:var(--red);font-size:26px;margin-top:22px">${esc(first(g.t))}</dt>`:''}<dt>${g.t}</dt><dd>${g.d}${g.l&&les(g.l)?` <a href="#${g.l}">→ ${les(g.l).t}</a>`:''}</dd>`).join('')||'<p>Brak pojęć pasujących do filtra.</p>'};draw('');
 $('glf').addEventListener('input',e=>draw(e.target.value));document.querySelector('.letters').onclick=e=>{const a=e.target.closest('[data-l]');if(!a)return;e.preventDefault();$('glf').value='';draw('');const t=document.getElementById('gl-'+nrm(a.dataset.l));if(t)t.scrollIntoView()}}

/* ---------- wyszukiwanie ---------- */
let IDX=null;
function buildIdx(){IDX=[];ORDER.forEach(l=>{const raw=strip([l.t,l.lead,l.body,(l.quiz||[]).map(q=>q.q+' '+q.e).join(' '),(l.cards||[]).map(c=>c.join(' ')).join(' ')].join(' '));IDX.push({k:'Lekcja',t:l.t,h:'#'+l.id,raw,n:nrm(raw),tn:nrm(l.t)})});
 GEO.GL.forEach(g=>{const raw=strip(g.t+' — '+g.d);IDX.push({k:'Słownik',t:g.t,h:g.l?'#'+g.l:'#slownik',raw,n:nrm(raw),tn:nrm(g.t)})});Object.entries(GEO.W).forEach(([k,w])=>IDX.push({k:'Narzędzie',t:w.t,h:'#t-'+k,raw:w.t,n:nrm(w.t),tn:nrm(w.t)}));GEO.SC.forEach(s=>IDX.push({k:'Zlecenie',t:s.t,h:'#zl-'+s.id,raw:strip(s.t+' '+s.d),n:nrm(strip(s.t+' '+s.d)),tn:nrm(s.t)}))}
function pSzukaj(){setNav('');if(!IDX)buildIdx();const q=sq.trim(),terms=nrm(q).split(/\s+/).filter(t=>t.length>1);let res=[];
 if(terms.length)res=IDX.map(e=>{let sc=0;for(const t of terms){if(!e.n.includes(t))return null;sc+=(e.tn.includes(t)?10:0)+Math.min(5,e.n.split(t).length-1)}return{e,sc}}).filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,40);
 const snip=e=>{const p=e.n.indexOf(terms[0]),a=Math.max(0,p-80),b=Math.min(e.raw.length,p+160);let s=e.raw.slice(a,b),n=e.n.slice(a,b),out='',i=0;const re=new RegExp(terms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');let m;while((m=re.exec(n))){out+=esc(s.slice(i,m.index))+'<mark>'+esc(s.slice(m.index,m.index+m[0].length))+'</mark>';i=m.index+m[0].length}return(a?'… ':'')+out+esc(s.slice(i))+(b<e.raw.length?' …':'')};
 V(`<h1>Wyniki wyszukiwania</h1>${q?`<p class="lead">Szukano: „${esc(q)}” — ${res.length?res.length+(res.length===40?'+ wyników':' '+plural(res.length,'wynik','wyniki','wyników')):'brak wyników'}.</p>`:'<p class="lead">Wpisz co najmniej dwie litery w polu wyszukiwania u góry.</p>'}${res.map(({e})=>`<div style="margin:0 0 18px;max-width:80ch"><p class="kick" style="margin:0">${e.k}</p><a href="${e.h}" style="font:700 20px var(--disp)">${esc(e.t)}</a><p class="note">${snip(e)}</p></div>`).join('')}`)}

/* ---------- zlecenia ---------- */
let ZL=null;
function pZlecenia(){setNav('zlecenia');V(`<h1>Zlecenia geodety</h1><p class="lead">Symulacje typowych prac geodezyjnych. W każdym kroku wybierasz, co robisz — część decyzji jest dobra, część kosztuje czas, pieniądze albo kończy się odrzuceniem operatu. Na końcu dostajesz ocenę i omówienie.</p><div class="grid">${GEO.SC.map(s=>{const r=S.sc[s.id];return`<a class="card" href="#zl-${s.id}"><h4>${s.t}</h4><p>${s.d}</p><p>${r?'Najlepszy wynik: '+r.best+'%':'Nierozpoczęte'}</p></a>`}).join('')}</div>`)}
function pZl(id){const s=GEO.SC.find(x=>x.id===id);if(!s)return pZlecenia();setNav('zlecenia');if(!ZL||ZL.id!==id)ZL={id,st:s.start,pts:0,max:0,fb:null,path:[]};const stp=s.steps[ZL.st];
 const fin=stp.end,pc=ZL.max?Math.round(ZL.pts/ZL.max*100):100;if(fin){const r=S.sc[id]||{best:0,n:0};if(!ZL.saved){r.best=Math.max(r.best,pc);r.n++;S.sc[id]=r;ZL.saved=true;save()}}
 V(`<div class="scn"><p class="kick"><a href="#zlecenia">Zlecenia</a></p><h1>${s.t}</h1>${ZL.path.length?`<p class="note">Krok ${ZL.path.length+1} · dobre decyzje: ${ZL.pts}/${ZL.max}</p>`:`<p class="lead">${s.intro||s.d}</p>`}
 ${ZL.fb?`<div class="fb ${ZL.fb.ok>=1?'y':'n'}"><b>${ZL.fb.ok>=1?'Dobra decyzja.':ZL.fb.ok>0?'Da się, ale nie najlepiej.':'Zła decyzja.'}</b> ${ZL.fb.f}</div>`:''}
 <div class="sit">${stp.x}</div>${fin?`<p class="big">Wynik: <b>${pc}%</b></p><div class="btns"><button class="pri" id="zlagain">Zagraj jeszcze raz</button><a class="btn" href="#zlecenia">Inne zlecenia</a>${s.les?s.les.filter(les).map(l=>`<a class="btn" href="#${l}">Lekcja: ${les(l).t}</a>`).join(''):''}</div>`:`<div class="opts">${stp.o.map((o,j)=>`<button data-zo="${j}">${o.t}</button>`).join('')}</div>`}</div>`);
 document.querySelectorAll('[data-zo]').forEach(b=>b.onclick=()=>{const o=stp.o[+b.dataset.zo];ZL.max++;ZL.pts+=o.ok||0;ZL.fb=o;ZL.path.push(ZL.st);ZL.st=o.go;pZl(id);scrollTo(0,0)});const g=$('zlagain');if(g)g.onclick=()=>{ZL=null;pZl(id)}}

/* ---------- router ---------- */
function route(){const h=decodeURIComponent(location.hash.slice(1))||'start';if(h!==cur)scrollTo(0,0);cur=h;mounted=[];
 if(h==='start')pStart();else if(h==='kurs')pKurs();else if(h.startsWith('dzial-'))pDzial(h.slice(6));else if(h==='fiszki')pFiszki();else if(h==='egzamin')pEgzamin();else if(h==='narzedzia')pNarzedzia();else if(h.startsWith('t-'))pTool(h.slice(2));else if(h==='slownik')pSlownik();else if(h==='szukaj')pSzukaj();else if(h==='zlecenia')pZlecenia();else if(h.startsWith('zl-'))pZl(h.slice(3));
 else{const l=les(h);if(l)pLesson(l);else pStart()}
 const t=document.querySelector('#view h1');document.title=(t&&h!=='start'?t.textContent+' · ':'')+'Geodezja od podstaw'}

function init(){ORDER=GEO.SEC.flatMap(s=>GEO.L.filter(l=>l.sec===s.id));badge();addEventListener('hashchange',route);
 let tm;$('q').addEventListener('input',e=>{clearTimeout(tm);tm=setTimeout(()=>{sq=e.target.value;if(sq.trim().length<2)return;if(location.hash!=='#szukaj')location.hash='szukaj';else pSzukaj()},250)});
 $('srch').addEventListener('submit',e=>{e.preventDefault();sq=$('q').value;if(location.hash!=='#szukaj')location.hash='szukaj';else pSzukaj()});
 document.addEventListener('keydown',e=>{if(cur!=='fiszki'||!FC||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;if(e.key===' '&&!FC.flip&&FC.q[FC.i]){e.preventDefault();FC.flip=true;pFiszki()}else if(FC.flip&&'123'.includes(e.key))rate(+e.key-1)});
 const ro=new ResizeObserver(()=>{const w=$('view').clientWidth;if(w!==lastW){lastW=w;requestAnimationFrame(()=>mounted.forEach(d=>{try{d()}catch(_){}}))}});ro.observe($('view'));
 setInterval(()=>{const l=les(cur);if(l&&document.visibilityState==='visible'){S.time[l.id]=(S.time[l.id]||0)+15;if(S.time[l.id]%60===0)save()}},15000);
 document.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches('td input')){/* po edycji tabeli: przerysuj, by dopasować widok */requestAnimationFrame(()=>mounted.forEach(d=>{try{d()}catch(_){}}))}});route()}

function start(d){d=d||{};S=clone(DEF);let src=d;if(!d.done){try{src=JSON.parse(localStorage.getItem(LS)||'null')||{}}catch(_){src={}}if(d.w)src.w=d.w}
 for(const k in DEF)if(src[k]!=null&&(DEF[k]===null||typeof src[k]===typeof DEF[k]))S[k]=src[k];window.claude?.hot?.snapshot?.(()=>S);init()}
const hot=window.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data??{});
})();
