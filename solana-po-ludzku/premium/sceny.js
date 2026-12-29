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
const note=(s,a)=>al(inn(a,1)*.9,()=>tx(s,540,1500,25,MUT,'center',500,0));
const S={
1(){const a=C.a1,h=mix(.03,1,io(pr(.35,2.1))),v=100*R1(h)/LOW;
 al(.75,()=>chart({V:R1,head:h,x:-10,y:640,w:mix(300,900,io(pr(.35,2.1))),h:600,ymax:ymx(R1,h),col:UP,grid:false,area:.32}));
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
 note('Wykres poglądowy',a.s)},
4(){const a=C.d1;rise(a.s-.1,()=>{tx('Call',540,400,150,TXT,'center',700,-.04);tx('publiczny sygnał kupna tokena',540,470,40,MUT,'center',500,0)});
 const M=[['Nowy token. Wchodzę teraz.',.5],['Adres: 7xKp…pump',1.05],['Będzie ×100, nie śpij',1.6]];M.forEach(([s,d],i)=>rise(a.s+d,()=>{const y=570+i*200;card(110,y,860,164,40);dot(188,y+82,38,'#2b303c');tx('K',188,y+97,42,TXT,'center',600,0);tx('Kanał z sygnałami',252,y+66,30,MUT,'left',500,0);tx(s,252,y+118,44,TXT,'left',600)},70,.9));note('Przykładowe wiadomości',a.s+.6)},
5(){const a=C.e1,b=C.e2,c=C.e3,has=1,k=io(pr(b.s-.3,.7));
 if(k<1)al(1-k,()=>{if(shot('pnut',a.s-.25,IMGCFG.pnut||{}))return;rise(a.s-.25,()=>{card(90,420,900,620,48);moneta(195,492,45);tx('PNUT dziś',262,506,42,MUT,'left',500,0);tx('0,011 $',150,676,140,TXT,'left',700,-.035);
  [['Kapitalizacja','11,07 mln $',TXT],['Najwyższa cena','2,44 $',TXT],['Od szczytu','−99,5 %',DN]].forEach(([n,v,c],i)=>rise(a.s+.15+i*.14,()=>{const y=780+i*92;g.fillStyle='#ffffff14';g.fillRect(150,y-58,780,2);tx(n,150,y,38,MUT,'left',500,0);tx(v,930,y,42,c,'right',650,-.01)},20,.6))},60)});
 al(k,()=>{const p=io(pr(has?b.s-.1:a.s,has?1.9:b.e-a.s-.3)),h=mix(.16,1,p),v=FULL(h);
  chart({V:FULL,head:h,x:60,y:600,w:mix(300,900,p),h:590,ymax:ATH*1.12,col:DN,area:.2});
  const d=(1-v/ATH)*100,q=io(pr(c.s-.15,.6));al(1-q,()=>{tx('Od szczytu',540,340,36,MUT,'center',500,0);tx((d>99?'ponad 99':'−'+Math.round(d))+' %',540,490,150,DN,'center',700,-.035)});
  al(q,()=>{tx('100 $ ze szczytu to dziś',540,340,36,MUT,'center',500,0);tx('0,45 $',540,490,170,TXT,'center',700,-.035)})});
 al(k,()=>note('Wykres poglądowy',b.s))},
6(){const a=C.f1;rise(a.s-.1,()=>{tx('mniej niż 1 na 100',540,370,96,TXT,'center',700,-.035);tx('opuszcza platformę startową',540,440,38,MUT,'center',500,0)});
 for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),x=180+c*80,y=540+r*70,e=inn(a.s-.05+(c+r)*.035,.6),on=i==44,f=io(pr(a.s+.9,.6));
  al(e*(on?1:mix(1,.55,f)),()=>{if(on)glow(x,y,70,UP,.6*f);dot(x,y,17*mix(.7,1,e),'#5a606e');if(on)al(f,()=>dot(x,y,mix(17,24,f),UP))})}},
7(){const a=C.g1,b=C.g2,p=mix(.12,1,io(pr(a.s+.6,b.e-a.s-.3))),K=[[0,.1],[.22,.13],[.34,.15],[.46,.34],[.6,.86],[.68,.97],[.74,.9],[.84,.36],[1,.12]];
 const V=u=>{let i=K.findIndex(k=>k[0]>u);if(i<0)return K.at(-1)[1];i=Math.max(1,i);const A=K[i-1],B=K[i];return mix(A[1],B[1],io((u-A[0])/(B[0]-A[0])))+.012*Math.sin(u*70)};
 rise(a.s-.1,()=>{tx('Kto zarabia na callu?',540,370,84,TXT,'center',700,-.03);const y=540,h=620,c=chart({V,head:p,x:80,y,w:900,h:h,ymax:1.18,x1:1,col:p>.72?DN:UP,grid:false,area:.18});
 for(const[u,s,col,dx,dy,an]of[[.18,'Autor kupuje',UP,0,-56,'center'],[.4,'Publikuje call',TXT,-24,-60,'right'],[.63,'Ty kupujesz',TXT,-34,6,'right'],[.72,'Autor sprzedaje',DN,34,-20,'left']]){const e=eo(cl((p-u)/.08));if(p>u)al(e,()=>{const X=c.X(u),Y=c.Y(V(u));dot(X,Y,18,BG);dot(X,Y,12,col);tx(s,X+dx,Y+dy,36,col,an,600,0)})}});note('Schemat mechanizmu, nie konkretny token',a.s+.3)},
8(){const a=C.h1,b=C.h2,k=io(pr(b.s-.25,.6));
 al(1-k,()=>rise(a.s-.1,()=>{tx('Tylko tyle, ile możesz',540,600,82,MUT,'center',600,-.03);tx('stracić w całości.',540,710,104,TXT,'center',700,-.035);const p=io(pr(a.s+.6,1.3));rr(190,810,700,10,5,'#ffffff18');if(p<1)rr(190,810,700*(1-p),10,5,DN)}));
 al(k,()=>{tx('Następny odcinek',540,430,36,MUT,'center',500,0);tx('Jak sprawdzić call',540,540,98,TXT,'center',700,-.035);
 ['Kto trzyma tokeny','Czy da się je sprzedać','Czy autor już kupił'].forEach((s,i)=>rise(b.s+.35+i*.3,()=>{const y=620+i*118;card(190,y,700,98,30);g.beginPath();g.moveTo(232,y+50);g.lineTo(246,y+64);g.lineTo(272,y+36);g.lineWidth=6;g.lineCap=g.lineJoin='round';g.strokeStyle=UP;g.stroke();tx(s,304,y+64,42,TXT,'left',600)}));
 const e=b.s+2.4;rise(e-.4,()=>{rr(330,1050,420,112,56,TXT);tx('Zaobserwuj',540,1122,46,BG,'center',700)})});note('Materiał edukacyjny. To nie porada inwestycyjna.',a.s+.3)}};
// ostrzezenie przed plansza koncowa
S[10]=()=>{const a=C.w1;rise(a.s-.1,()=>{at(540,470,1,()=>{g.beginPath();g.moveTo(0,-105);g.lineTo(122,100);g.lineTo(-122,100);g.closePath();g.lineJoin='round';g.lineWidth=12;g.strokeStyle=DN;g.stroke();rr(-7,-38,14,74,7,DN);dot(0,66,9,DN)});glow(540,470,300,DN,.13)});
 rise(a.s+.02,()=>tx('Uważaj',540,770,150,TXT,'center',700,-.04));rise(a.s+(a.e-a.s)*.38,()=>{tx('Większość traderów',540,900,82,MUT,'center',600,-.03);tx('traci',540,1030,130,DN,'center',700,-.035)})};
// stala plansza koncowa kazdego odcinka
S[9]=()=>{const a=C.i1,t=a.s,p=inn(t-.25,1.1),y=560,R=235;
 glow(540,y,430,'#8a93a8',.16*p);al(p,()=>at(540,y,mix(.9,1,p)+.012*Math.sin(T*.9),()=>{g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.imageSmoothingQuality='high';g.drawImage(IMG.profil,-R,-R,2*R,2*R);g.restore();g.beginPath();g.arc(0,0,R+1,0,7);g.lineWidth=3;g.strokeStyle='#ffffff40';g.stroke()}));
 g.beginPath();g.arc(540,y,R+20,-1.571,-1.571+6.283*io(pr(t,1.5)));g.lineWidth=5;g.lineCap='round';g.strokeStyle=UP;g.stroke();
 rise(t+.1,()=>{tx('Dołącz do naszego',540,930,66,MUT,'center',600,-.03);tx('community',540,1035,122,TXT,'center',700,-.04)});
 rise(t+.85,()=>{rr(345,1095,390,100,50,TXT);tx('Link w bio',540,1160,46,BG,'center',700)});
 rise(t+1.4,()=>{tx('lub napisz do',540,1275,38,MUT,'center',500,0);tx('@mrbtcszef',540,1355,72,TXT,'center',700,-.025)});note('Materiał edukacyjny. To nie porada inwestycyjna.',t+.3)};
let IMGCFG={};
