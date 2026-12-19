/* Wspólne funkcje: formatowanie, rysowanie SVG, przeciąganie, matematyka geodezyjna.
   GEO.W  – narzędzia interaktywne {t:tytuł, d:stan domyślny, h:html, i:init(stan)->draw}
   GEO.L  – lekcje, GEO.SEC – działy, GEO.GL – słownik, GEO.SC – zlecenia (scenariusze) */
window.GEO={W:{},L:[],SEC:[],GL:[],SC:[]};
(()=>{
const $=i=>document.getElementById(i);
const PI=Math.PI,RG=200/PI,RCC=2e6/PI,CNS=.299792458;
const fx=(n,d=2)=>{if(n==null||!isFinite(n))return'—';if(Math.abs(n)<.5*10**-d)n=0;return n.toLocaleString('pl-PL',{minimumFractionDigits:d,maximumFractionDigits:d})};
const sg=(n,d=2)=>{const s=fx(Math.abs(n),d);return(/[1-9]/.test(s)?(n<0?'−':'+'):'')+s};
const num=s=>parseFloat(String(s).replace(/[\s\u00a0\u202f]/g,'').replace(',','.').replace('−','-'));
const n400=a=>(a%400+400)%400;
const n200=a=>{a=n400(a);return a>200?a-400:a};
const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const r2=v=>Math.round(v*100)/100;
const sv=(id,v)=>{const e=$(id);if(e&&document.activeElement!==e)e.value=v};
const f1=v=>(+v).toFixed(1);
const T=(x,y,s,a='')=>`<text x="${f1(x)}" y="${f1(y)}" ${a}>${s}</text>`;
const L=(a,b,c,d,s='')=>`<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" ${s}/>`;
const C=(x,y,r,s='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" ${s}/>`;
const HD=(id,x,y,inner)=>`<g class="hd" data-h="${id}">${C(x,y,22,'fill="transparent"')}${inner}</g>`;
const fit=(svg,ra,mn,mx)=>{if(!svg)return null;const W=Math.round(svg.clientWidth);if(!W)return null;const H=Math.round(cl(W*ra,mn,mx));svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';return[W,H]};
const nice=r=>{const p=10**Math.floor(Math.log10(r)),m=r/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
const dms=(v,p=1)=>{const s0=v<0?'−':'';v=Math.abs(v);let D=Math.floor(v),m=Math.floor((v-D)*60),s=+(((v-D)*60-m)*60).toFixed(p);if(s>=60){s-=60;m++}if(m>=60){m-=60;D++}return`${s0}${D}°${String(m).padStart(2,'0')}′${fx(s,p).padStart(p?p+3:2,'0')}″`};
const parseAng=s=>{const m=String(s).match(/\d+(?:[.,]\d+)?/g);if(!m)return NaN;const v=m.map(num);const d=v[0]+(v[1]||0)/60+(v[2]||0)/3600;return/^\s*[-−]/.test(s)?-d:d};
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const gauss=r=>{let u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*PI*r())};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function dragger(svg,fn){svg.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(!h)return;e.preventDefault();const id=h.dataset.h;try{svg.setPointerCapture(e.pointerId)}catch(_){}const mv=ev=>{const b=svg.getBoundingClientRect();fn(id,ev.clientX-b.left,ev.clientY-b.top)};const up=()=>{svg.removeEventListener('pointermove',mv);svg.removeEventListener('pointerup',up);svg.removeEventListener('pointercancel',up);fn(id,null,null)};svg.addEventListener('pointermove',mv);svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);mv(e)})}
const inv=M=>{const n=M.length,A=M.map((r,i)=>[...r,...M.map((_,j)=>+(i===j))]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;if(Math.abs(A[p][c])<1e-12)return null;[A[c],A[p]]=[A[p],A[c]];const d=A[c][c];for(let j=0;j<2*n;j++)A[c][j]/=d;for(let r=0;r<n;r++)if(r!==c){const f=A[r][c];for(let j=0;j<2*n;j++)A[r][j]-=f*A[c][j]}}return A.map(r=>r.slice(n))};
/* --- widok płaszczyzny geodezyjnej (X w górę, Y w prawo) --- */
function plane(W,H,pts,{pad=1.35,min=20,m=40}={}){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const sp=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),min)*pad;const s=Math.min((W-2*m)/sp,(H-2*m)/sp);const v={xc:(Math.max(...xs)+Math.min(...xs))/2,yc:(Math.max(...ys)+Math.min(...ys))/2,s,cx:W/2+6,cy:H/2-4};return v}
function grid(v,W,H,div=6){const PX=Y=>v.cx+(Y-v.yc)*v.s,PY=X=>v.cy-(X-v.xc)*v.s;v.Ya=v.yc-v.cx/v.s;v.Yb=v.yc+(W-v.cx)/v.s;v.Xa=v.xc-(H-v.cy)/v.s;v.Xb=v.xc+v.cy/v.s;const st=nice((v.Xb-v.Xa)/div);let o='';const d=st<1?2:0,big=Math.abs(v.xc)>9999||Math.abs(v.yc)>9999;
 for(let y=Math.ceil(v.Ya/st)*st;y<=v.Yb;y+=st){const p=PX(y);o+=L(p,0,p,H,'class="gr"')+(p>40&&p<W-50&&!big?T(p+3,H-6,fx(y,d),'class="mu"'):'')}
 for(let x=Math.ceil(v.Xa/st)*st;x<=v.Xb;x+=st){const p=PY(x);o+=L(0,p,W,p,'class="gr"')+(p<H-26&&p>48&&!big?T(4,p-4,fx(x,d),'class="mu"'):'')}
 o+=T(W-8,20,'X ↑','text-anchor="end" class="b hp"')+T(W-8,38,'Y →','text-anchor="end" class="b hp"');
 return{o,PX,PY,st}}
/* --- geodezja --- */
const GA=6378137,GF=1/298.257222101,GN=GF/(2-GF),GE2=GF*(2-GF),GEP=GE2/(1-GE2),GE=Math.sqrt(GE2),GB=GA*(1-GF);
const GAA=GA/(1+GN)*(1+GN**2/4+GN**4/64);
const AL=[GN/2-2*GN**2/3+5*GN**3/16+41*GN**4/180,13*GN**2/48-3*GN**3/5+557*GN**4/1440,61*GN**3/240-103*GN**4/140,49561*GN**4/161280];
function tm(lat,lon,L0){const f=lat*PI/180,l=(lon-L0)*PI/180,sf=Math.sin(f);
 const t=Math.sinh(Math.atanh(sf)-GE*Math.atanh(GE*sf)),xi=Math.atan2(t,Math.cos(l)),eta=Math.atanh(Math.sin(l)/Math.sqrt(1+t*t));
 let x=xi,y=eta;AL.forEach((a,j)=>{const k=2*(j+1);x+=a*Math.sin(k*xi)*Math.cosh(k*eta);y+=a*Math.cos(k*xi)*Math.sinh(k*eta)});
 const A=l*Math.cos(f),Tt=Math.tan(f)**2,Cc=GEP*Math.cos(f)**2;
 const k=1+(1+Cc)*A*A/2+(5-4*Tt+42*Cc+13*Cc*Cc-28*GEP)*A**4/24+(61-148*Tt+16*Tt*Tt)*A**6/720;
 return[GAA*x,GAA*y,k]}
const pl2000=(lat,lon)=>{const z=cl(Math.round(lon/3),5,8),[x,y,k]=tm(lat,lon,3*z),m=.999923;return{z,X:m*x,Y:m*y+5e5+z*1e6,m:m*k}};
const pl1992=(lat,lon)=>{const[x,y,k]=tm(lat,lon,19),m=.9993;return{X:m*x-53e5,Y:m*y+5e5,m:m*k}};
function blh2xyz(B,Lg,h){const b=B*PI/180,l=Lg*PI/180,N=GA/Math.sqrt(1-GE2*Math.sin(b)**2);return[(N+h)*Math.cos(b)*Math.cos(l),(N+h)*Math.cos(b)*Math.sin(l),(N*(1-GE2)+h)*Math.sin(b)]}
function xyz2blh(X,Y,Z){const p=Math.hypot(X,Y),l=Math.atan2(Y,X);let b=Math.atan2(Z,p*(1-GE2)),h=0;for(let i=0;i<10;i++){const N=GA/Math.sqrt(1-GE2*Math.sin(b)**2);h=p/Math.cos(b)-N;b=Math.atan2(Z,p*(1-GE2*N/(N+h)))}return[b*180/PI,l*180/PI,h]}
const azi=(p,q)=>n400(Math.atan2(q[1]-p[1],q[0]-p[0])*RG);
const dist=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const polar=(p,A,d)=>[p[0]+d*Math.cos(A/RG),p[1]+d*Math.sin(A/RG)];
function area(P){const n=P.length;let s=0;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[(i+1)%n];s+=P[i][0]*(b[1]-a[1])}return s/2}
GEO.h={$,PI,RG,RCC,CNS,fx,sg,num,n400,n200,cl,r2,sv,f1,T,L,C,HD,fit,nice,dms,parseAng,rng,gauss,esc,dragger,inv,plane,grid,G:'<sup>g</sup>',CC:'<sup>cc</sup>'};
GEO.geo={GA,GF,GE2,GB,tm,pl2000,pl1992,blh2xyz,xyz2blh,azi,dist,polar,area};
/* rejestracja treści */
GEO.sec=(id,t,d)=>GEO.SEC.push({id,t,d});
/* opcje quizu tasowane deterministycznie (ziarno z treści pytania), żeby poprawna odpowiedź nie stała zawsze w tym samym miejscu */
GEO.lesson=o=>{(o.quiz||[]).forEach(q=>{let h=2166136261;for(const c of q.q)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const ix=q.o.map((_,i)=>i);for(let i=ix.length-1;i>0;i--){h=Math.imul(h^(h>>>13),1597334677)>>>0;const j=h%(i+1);[ix[i],ix[j]]=[ix[j],ix[i]]}const nv=q.o.map(t=>{const c=t.replace(/<[^>]+>/g,'').replace(/\s/g,'').replace('−','-');return /^[-+]?[\d,.]+[^\d]{0,6}$/.test(c)?parseFloat(c.replace(',','.')):NaN});if(nv.every(isFinite)&&new Set(nv).size===nv.length)ix.sort((a,b)=>nv[a]-nv[b]);q.o=ix.map(i=>q.o[i]);q.a=ix.indexOf(q.a)});GEO.L.push(o)};
})();
