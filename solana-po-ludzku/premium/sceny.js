// PNUT: wejscie 100 tys. $ kapitalizacji, szczyt ok. 2,44 mld $ (listopad 2024); dzis: CoinGecko API, 29.12.2026
const LOW=1e5,ATH=2.44e9;let NOW=1.107e7;
let R1,FULL; // R1: wzrost 0..1, FULL: wzrost i spadek
function rnd(s){return()=>(s=s*16807%2147483647)/2147483647}
function prep(){const r=rnd(42),N=160,a=[];let n=0;for(let i=0;i<=N;i++){n=n*.86+(r()-.5)*.36;a.push(n*Math.sin(Math.PI*i/N))}
 const lin=(A,u)=>{const k=cl(u)*(A.length-1),i=Math.min(A.length-2,Math.floor(k)),f=k-i;return mix(A[i],A[i+1],f)};
 R1=u=>Math.exp(mix(Math.log(LOW),Math.log(ATH),Math.pow(cl(u),1.1))+lin(a,u)*1.1);
 const r2=rnd(9),b=[];n=0;for(let i=0;i<=N;i++){n=n*.8+(r2()-.5)*.3;b.push(n*Math.sin(Math.PI*i/N))}
 FULL=u=>u<.16?R1(u/.16):Math.exp(mix(Math.log(ATH),Math.log(NOW),Math.pow((u-.16)/.84,.42))+lin(b,(u-.16)/.84)*.8);
 if(DATA){NOW=DATA.at(-1);FULL=u=>lin(DATA,u)}}
const ymx=(V,h)=>{let m=0;for(let i=0;i<=80;i++)m=Math.max(m,V(h*i/80));return m*1.22};
const note=(s,a)=>al(inn(a,1)*.9,()=>tx(s,540,1868,21,MUT,'center',500,0));
// banknoty: spadaja i ukladaja sie od dolu, az zasypia ekran
let BIL,PILE;
function banknot(){const c=document.createElement('canvas');c.width=720;c.height=340;const q=c.getContext('2d');q.scale(2,2);q.shadowColor='#000b';q.shadowBlur=14;q.shadowOffsetY=6;const G=q.createLinearGradient(15,15,345,155);G.addColorStop(0,'#2F7F5B');G.addColorStop(.5,'#1F6146');G.addColorStop(1,'#174B37');q.fillStyle=G;q.beginPath();q.roundRect(15,12,330,142,10);q.fill();q.shadowColor='transparent';
 q.strokeStyle='#A9E8C8';q.globalAlpha=.55;q.lineWidth=2;q.beginPath();q.roundRect(25,22,310,122,6);q.stroke();q.globalAlpha=.16;for(let i=0;i<9;i++){q.beginPath();q.ellipse(180,83,60+i*11,20+i*5,0,0,7);q.stroke()}
 q.globalAlpha=1;q.fillStyle='#123D2D';q.beginPath();q.arc(180,83,44,0,7);q.fill();q.strokeStyle='#A9E8C8';q.lineWidth=2.5;q.stroke();q.fillStyle='#D5F7E5';q.textAlign='center';q.textBaseline='middle';q.font=`700 62px ${F}`;q.fillText('$',180,86);q.font=`700 25px ${F}`;for(const[x,y]of[[56,43],[304,43],[56,125],[304,125]])q.fillText('100',x,y);return c}
function dolary(t0,d){BIL??=banknot();if(!PILE){const r=rnd(77);PILE=[];for(let y=0;y<34;y++)for(let i=0;i<6;i++)PILE.push({x:-20+i*225+(y%2)*100-50+(r()-.5)*90,y:1930-y*60+(r()-.5)*50,a:(r()-.5)*1.1,s:(r()<.5?-1:1)*(2+r()*3),f:.75+r()*.35,w:(r()-.5)*260,o:(y+r()*2.2)/36})}
 for(const p of PILE){const u=(T-t0-p.o*d)/p.f+1;if(u<=0)continue;const q=Math.min(1,u),e=q*q*(2-q)*.999+.001*q,m=1-q;g.save();g.translate(p.x+p.w*m*Math.sin(q*3),mix(-220-p.y*.05,p.y,Math.pow(q,1.35)));g.rotate(p.a+p.s*m*.8);const fl=Math.cos(m*p.s*2.2);g.scale(1,Math.abs(fl)*.92+.08);g.drawImage(BIL,-180,-85,360,170);g.restore()}}
function deszcz(t0){BIL??=banknot();const r=rnd(31);for(let i=0;i<26;i++){const x=r()*1080,v=620+r()*420,t=T-t0-r()*1.1,a=r()*6,s=(r()-.5)*4,z=.45+r()*.5;if(t<=0)continue;al(.5*z,()=>{g.save();g.translate(x+40*Math.sin(t*2+a),-120+v*t);g.rotate(a+s*t*.5);g.scale(z,z*(Math.abs(Math.cos(t*3+a))*.9+.1));g.drawImage(BIL,-180,-85,360,170);g.restore()})}}
const S={
1(){const a=C.a1,h=mix(.03,1,io(pr(.35,2.1))),v=100*R1(h)/LOW;
 deszcz(1.5);al(.75,()=>chart({V:R1,head:h,x:-10,y:640,w:mix(300,900,io(pr(.35,2.1))),h:600,ymax:ymx(R1,h),col:UP,grid:false,area:.32}));
 tx('Wartość wkładu',540,330,36,MUT,'center',500,0);const s=sp(v)+' $';g.font=`700 170px ${F}`;const z=Math.min(1,940/g.measureText(s).width);at(540,490,z,()=>tx(s,0,0,170,TXT,'center',700,-.035));
 rise(C.a1.s+1.75,()=>moneta(540,700,100));note('Wyliczenie teoretyczne',.3)},
2(){const a=C.b1,b=C.b2,k=io(pr(b.s-.25,.8));
 al(1-k,()=>{if(!shot('pumpfun',a.s-.2,IMGCFG.pumpfun||{})){const r=rnd(5);for(let c=0;c<4;c++)for(let i=0;i<9;i++){const q=[r(),r(),r()],x=60+c*246,y=((i*250-(T-a.s)*(120+c%2*70)+c*110)%2250+2250)%2250-420;const e=cl((y+120)/400)*cl((1230-y)/300);if(e<=0||y>1230)continue;al(e*inn(a.s-.25+c*.08,.8),()=>{rr(x,y,222,222,28,CARD,'#ffffff14',2);dot(x+44,y+48,20,`hsl(${220+q[0]*20} 12% ${38+q[1]*22}%)`);rr(x+78,y+34,70+q[1]*40,10,5,'#ffffff30');rr(x+78,y+54,46,8,4,'#ffffff18');g.beginPath();const dn=q[2]>.14;for(let j=0;j<=12;j++){const yy=y+150+(dn?1:-1)*(j-6)*4.6+Math.sin(j*2.1+q[0]*9)*10;j?g.lineTo(x+24+j*14.5,yy):g.moveTo(x+24,yy)}g.lineWidth=4;g.lineJoin='round';g.strokeStyle=dn?'#ffffff3a':UP;g.stroke()})}}
 const e=inn(a.s-.1,1);al(e,()=>{const q=g.createRadialGradient(540,690,60,540,690,620);q.addColorStop(0,'#08090CF5');q.addColorStop(.55,'#08090CD0');q.addColorStop(1,'#08090C00');g.fillStyle=q;g.fillRect(0,70,1080,1240);at(540,690,mix(.94,1,e),()=>logo('solLogo',0,0,740))})});
 al(k,()=>{if(!shot('pnut_logo',b.s-.2,IMGCFG.pnut_logo||{})){const z=mix(.9,1,k);at(540,690,z,()=>{glow(0,0,430,'#8a93a8',.16);card(-340,-370,680,760,48);moneta(0,-150,165);tx('PNUT',0,150,140,TXT,'center',700,-.04);tx('Peanut the Squirrel',0,215,40,MUT,'center',500,0);logo('solLogo',0,310,270)})}})},
3(){const a=C.c1,b=C.c2,p=io(pr(b.s-.35,b.e-b.s+.05)),h=mix(.03,1,p),v=p>0?R1(h):LOW;
 rise(a.s-.1,()=>{card(60,250,460,190);tx('Wkład',100,318,32,MUT,'left',500,0);tx('100 $',100,398,72,TXT,'left',700)});
 rise(a.s+.05,()=>{card(560,250,460,190);tx('Wartość',600,318,32,MUT,'left',500,0);const s=sp(100*v/LOW)+' $';g.font=`700 72px ${F}`;const z=Math.min(1,380/g.measureText(s).width);at(600,398,z,()=>tx(s,0,0,72,p>0?UP:TXT,'left',700))});
 rise(a.s+.15,()=>{const c=chart({V:R1,head:h,x:60,y:540,w:mix(260,890,cl(p*1.6)),h:650,ymax:Math.max(1.5e5,ymx(R1,h)),col:UP});
  const e=inn(a.s+1.2,.7);al(e*(1-cl(p*6)),()=>{tx('Kapitalizacja 100 tys. $',c.hx+36,c.hy-30,34,TXT,'left',600,0)});
  al(inn(b.e-.55,.6),()=>{tx('Szczyt, listopad 2024',c.hx-40,c.hy-34,32,MUT,'right',500,0);const s='×24 400';tx(s,250,960,130,TXT,'left',700,-.04)})});
 },
4(){const a=C.d1;rise(a.s-.1,()=>{tx('Call',540,400,150,TXT,'center',700,-.04);tx('publiczny sygnał kupna tokena',540,470,40,MUT,'center',500,0)});
 const M=[['Nowy token. Wchodzę teraz.',.5],['Adres: 7xKp…pump',1.05],['Będzie ×100, nie śpij',1.6]];M.forEach(([s,d],i)=>rise(a.s+d,()=>{const y=570+i*200;card(110,y,860,164,40);dot(188,y+82,38,'#2b303c');tx('K',188,y+97,42,TXT,'center',600,0);tx('Kanał z sygnałami',252,y+66,30,MUT,'left',500,0);tx(s,252,y+118,44,TXT,'left',600)},70,.9))},
5(){const a=C.n1,b=C.n2,k=io(pr(b.s-.2,.5));
 al(1-k,()=>{rise(a.s-.1,()=>{tx('Narracja',540,390,150,TXT,'center',700,-.04);tx('temat, o którym zaraz będą mówić wszyscy',540,462,38,MUT,'center',500,0)});
  rise(a.s+.35,()=>{const p=mix(.04,1,io(pr(a.s+.5,3))),V=u=>.05+.95/(1+Math.exp(-(u-.62)*13));
   const c=chart({V,head:p,x:80,y:560,w:900,h:600,ymax:1.2,x1:1,col:UP,grid:false,area:.22});
   for(const[u,s,col,dx,dy,an]of[[.24,'Tu chcesz być',UP,0,-52,'center'],[.84,'Tu wiedzą już wszyscy',TXT,-40,-44,'right']]){const e=eo(cl((p-u)/.09));if(p>u)al(e,()=>{const X=c.X(u),Y=c.Y(V(u));if(col==UP)glow(X,Y,110,UP,.4+.15*Math.sin(T*4));dot(X,Y,20,BG);dot(X,Y,13,col);tx(s,X+dx,Y+dy,40,col,an,600,0)})}})});
 if(k>0){dolary(b.s-.15,b.e-b.s+.35);al(k,()=>{const q=g.createLinearGradient(0,150,0,640);q.addColorStop(0,'#08090C00');q.addColorStop(.3,'#08090CE0');q.addColorStop(.7,'#08090CE0');q.addColorStop(1,'#08090C00');g.fillStyle=q;g.fillRect(0,150,1080,490);const r=g.createLinearGradient(0,1200,0,1560);r.addColorStop(0,'#08090C00');r.addColorStop(.3,'#08090CE6');r.addColorStop(.72,'#08090CE6');r.addColorStop(1,'#08090C00');g.fillStyle=r;g.fillRect(0,1200,1080,360);
  tx('Bądź wcześnie',540,440,130,TXT,'center',700,-.04)})}},
6(){const a=C.f1;rise(a.s-.1,()=>{tx('mniej niż 1 na 100',540,370,96,TXT,'center',700,-.035);tx('opuszcza platformę startową',540,440,38,MUT,'center',500,0)});
 for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),x=180+c*80,y=540+r*70,e=inn(a.s-.05+(c+r)*.035,.6),on=i==44,f=io(pr(a.s+.9,.6));
  al(e*(on?1:mix(1,.55,f)),()=>{if(on)glow(x,y,70,UP,.6*f);dot(x,y,17*mix(.7,1,e),'#5a606e');if(on)al(f,()=>dot(x,y,mix(17,24,f),UP))})}},
7(){const a=C.g1,b=C.g2,p=mix(.12,1,io(pr(a.s+.6,b.e-a.s-.3))),K=[[0,.1],[.22,.13],[.34,.15],[.46,.34],[.6,.86],[.68,.97],[.74,.9],[.84,.36],[1,.12]];
 const V=u=>{let i=K.findIndex(k=>k[0]>u);if(i<0)return K.at(-1)[1];i=Math.max(1,i);const A=K[i-1],B=K[i];return mix(A[1],B[1],io((u-A[0])/(B[0]-A[0])))+.012*Math.sin(u*70)};
 rise(a.s-.1,()=>{tx('Kto zarabia na callu?',540,370,84,TXT,'center',700,-.03);const y=540,h=620,c=chart({V,head:p,x:80,y,w:900,h:h,ymax:1.18,x1:1,col:p>.72?DN:UP,grid:false,area:.18});
 for(const[u,s,col,dx,dy,an]of[[.18,'Autor kupuje',UP,0,-56,'center'],[.4,'Publikuje call',TXT,-24,-60,'right'],[.63,'Ty kupujesz',TXT,-34,6,'right'],[.72,'Autor sprzedaje',DN,34,-20,'left']]){const e=eo(cl((p-u)/.08));if(p>u)al(e,()=>{const X=c.X(u),Y=c.Y(V(u));dot(X,Y,18,BG);dot(X,Y,12,col);tx(s,X+dx,Y+dy,36,col,an,600,0)})}})},
8(){const a=C.h1,b=C.h2,k=io(pr(b.s-.25,.6));
 al(1-k,()=>rise(a.s-.1,()=>{tx('Tylko tyle, ile możesz',540,600,82,MUT,'center',600,-.03);tx('stracić w całości.',540,710,104,TXT,'center',700,-.035);const p=io(pr(a.s+.6,1.3));rr(190,810,700,10,5,'#ffffff18');if(p<1)rr(190,810,700*(1-p),10,5,DN)}));
 al(k,()=>{tx('Następny odcinek',540,430,36,MUT,'center',500,0);tx('Jak sprawdzić call',540,540,98,TXT,'center',700,-.035);
 ['Kto trzyma tokeny','Czy da się je sprzedać','Czy autor już kupił'].forEach((s,i)=>rise(b.s+.35+i*.3,()=>{const y=620+i*118;card(190,y,700,98,30);g.beginPath();g.moveTo(232,y+50);g.lineTo(246,y+64);g.lineTo(272,y+36);g.lineWidth=6;g.lineCap=g.lineJoin='round';g.strokeStyle=UP;g.stroke();tx(s,304,y+64,42,TXT,'left',600)}));
 const e=b.s+2.4;rise(e-.4,()=>{rr(330,1050,420,112,56,TXT);tx('Zaobserwuj',540,1122,46,BG,'center',700)})});note('Materiał edukacyjny. To nie porada inwestycyjna.',a.s+.3)}};
// ostrzezenie: wachlarz wynikow, wiekszosc konczy pod kreska
let FAN;
S[10]=()=>{const a=C.w1,t=a.s;if(!FAN){const r=rnd(12);FAN=[];for(let i=0;i<30;i++){const up=i%8==5,A=[];let n=0;for(let j=0;j<=60;j++){n=n*.88+(r()-.5)*26;A.push(n*Math.min(1,j/8))}FAN.push({up,A,e:up?-(70+r()*190):70+r()*330,k:.8+r()*.7})}FAN.sort((x,y)=>x.up-y.up)}
 rise(t-.1,()=>{at(540,270,.62,()=>{g.beginPath();g.moveTo(0,-105);g.lineTo(122,100);g.lineTo(-122,100);g.closePath();g.lineJoin='round';g.lineWidth=14;g.strokeStyle=DN;g.stroke();rr(-8,-38,16,74,8,DN);dot(0,66,10,DN)});tx('Uważaj',540,490,150,TXT,'center',700,-.04)});
 const p=io(pr(t+.1,2)),X0=70,W=940,Y0=760;al(inn(t,.8),()=>{g.setLineDash([6,14]);g.beginPath();g.moveTo(X0,Y0);g.lineTo(X0+W,Y0);g.lineWidth=2;g.strokeStyle='#ffffff40';g.stroke();g.setLineDash([])});
 for(const f of FAN){const c=f.up?UP:DN;g.beginPath();let x,y;const n=60*p;for(let j=0;j<=n+1;j++){const q=Math.min(j,n),i=Math.min(59,Math.floor(q));x=X0+q/60*W;y=Y0+f.e*Math.pow(q/60,f.k)+mix(f.A[i],f.A[i+1],q-i);j?g.lineTo(x,y):g.moveTo(x,y)}g.lineWidth=f.up?4:3;g.lineJoin='round';g.strokeStyle=c;al(f.up?.9:.5,()=>g.stroke());al(.9,()=>dot(x,y,f.up?8:6,c))}
 rise(t+(a.e-t)*.36,()=>{tx('Większość traderów',540,1290,84,TXT,'center',600,-.03);tx('traci',540,1420,130,DN,'center',700,-.035)});note('Materiał edukacyjny. To nie porada inwestycyjna.',t)};
// stala plansza koncowa kazdego odcinka
S[9]=()=>{const a=C.i1,t=a.s,p=inn(t-.25,1.1),y=440,R=205;
 glow(540,y,430,'#8a93a8',.16*p);al(p,()=>at(540,y,mix(.9,1,p)+.012*Math.sin(T*.9),()=>{g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.imageSmoothingQuality='high';g.drawImage(IMG.profil,-R,-R,2*R,2*R);g.restore();g.beginPath();g.arc(0,0,R+1,0,7);g.lineWidth=3;g.strokeStyle='#ffffff40';g.stroke()}));
 g.beginPath();g.arc(540,y,R+20,-1.571,-1.571+6.283*io(pr(t,1.5)));g.lineWidth=5;g.lineCap='round';g.strokeStyle=UP;g.stroke();
 rise(t+.1,()=>{tx('Dołącz do naszego',540,770,62,MUT,'center',600,-.03);tx('community',540,872,118,TXT,'center',700,-.04)});
 rise(t+.7,()=>{card(215,930,650,136,68);logo('telegram',286,998,92);tx('Publiczny kanał',358,985,32,MUT,'left',500,0);tx('na Telegramie',358,1033,44,TXT,'left',650)});
 rise(t+1.2,()=>{rr(345,1100,390,96,48,TXT);tx('Link w bio',540,1163,45,BG,'center',700)});
 rise(t+1.7,()=>{tx('lub napisz do',540,1275,38,MUT,'center',500,0);tx('@mrbtcszef',540,1352,72,TXT,'center',700,-.025)});note('Materiał edukacyjny. To nie porada inwestycyjna.',t+.3)};
let IMGCFG={};
