// Odcinek 1: jak dziala przelew
const NR=1;
const S={
1:{bg:MINT,f(){dots(INK);const a=C.a1,b=C.a2,cs=a.s+.12,os=a.s+(a.e-a.s)*.72;
 let o=1-io(pr(cs,.14));if(T>os)o=out(pr(os,.13));
 const k=io(pr(b.s-.1,.5)),z=1+.03*Math.sin(T*3),r=lerp(400,265,k);
 coin(540,lerp(760,570,k),r*z,{open:o,mood:T>os?1.3:.6,sq:1+.07*Math.sin(cl((T-os)/.5)*9)*(1-pr(os,.5))*(T>os)});
 if(T>os&&T<os+.6)burst(540,760,os,VIO,18,560);
 const p=pop(b.s+.05,.45);at(540,1030,p,-.03*(1-p),()=>{rr(-400+10,-125+13,800,250,48,INK,0);rr(-400,-125,800,250,48,W,9);
  tx('PRZELEW',-350,-55,38,'#7a7190','left');const d=T>b.s+1.35;tx(d?'Zatwierdzony':'Wysyłam…',-350,28,56,INK,'left');
  ci(320,0,52,d?MINT:'#e6e0f2',8);if(d)chk(318,0,52,pr(b.s+1.35,.25));else{g.beginPath();g.arc(320,0,30,T*9,T*9+4);g.lineWidth=10;g.strokeStyle=VIO;g.stroke()}});
 burst(860,1030,b.s+1.35,VIO,12,220)}},
2:{bg:VIO,f(){dots(W);const a=C.b1,q=C.b2,p=out(pr(a.s-.1,.6)),u=io(pr(q.s-.05,.35));
 at(540,650-u*20,1-u*.1,-.03+.015*Math.sin(T*2),()=>{const h=640*p;g.save();g.beginPath();g.rect(-400,-330,800,h+50);g.clip();
 g.beginPath();g.moveTo(-330,-310);g.lineTo(330,-310);g.lineTo(330,300);for(let i=0;i<11;i++)g.lineTo(330-60*i-30,i%2?300:335);g.lineTo(-330,300);g.closePath();g.fillStyle=W;g.fill();g.lineWidth=9;g.strokeStyle=INK;g.lineJoin='round';g.stroke();
 tx('PARAGON',0,-235,58);ln([[-270,-175],[270,-175]],6,'#cfc6e6');tx('Opłata bazowa',0,-115,42,'#7a7190');tx('0,000005',0,-20,82,VIO);tx('SOL',0,75,60,VIO);ln([[-270,140],[270,140]],6,'#cfc6e6');tx('mniej niż 1 grosz',0,215,46);g.restore()});
 rr(150,300,780,44,22,INK,0);
 coin(850,1040,120*pop(a.s+.75),{open:blink(),look:-1,mood:1.2,rot:.12*Math.sin(T*4)});
 at(270,1050,bk(pr(q.s,.4)),-.14+.04*Math.sin(T*7),()=>{tx('?!',8,10,250,INK);tx('?!',0,0,250,YEL)})}},
3:{bg:CREAM,f(){dots(CORAL);const a=C.c1;pill('1 KASA',540,370,62,CORAL,W,pop(a.s+1.15));
 rr(-20,1010,1120,24,0,INK,0);const st=(T-a.s)*.62,m=Math.floor(st),fr=io(cl((st-m)*2.2));
 till(880,930,1.15*pop(a.s+.2),CORAL,(st-m)<.35);
 for(let i=0;i<9;i++){const pos=i-fr,x=700-pos*150,id=i+m;if(pos<-.99)continue;const hop=Math.abs(Math.sin(fr*3.14))*26;
  const e=out(pr(a.s-.15+i*.05,.4)),s=pos<0?1+pos:1;coin(x+(1-e)*-600,935-hop,68*s,{open:blink(id*.7)*.62,mood:-1.1,look:1,col:[YEL,'#FF9BC2','#8FD3FF','#C6A6FF'][id%4]})}
 for(let i=0;i<3;i++){const p=((T*.45+i/3)%1);g.globalAlpha=Math.sin(p*3.14)*pr(a.s+1.8,.4);tx('Z',260+i*150+p*50,810-p*190,46+p*40,INK)}g.globalAlpha=1;
 const w=pr(C.c1.s+2.3,.4);at(540,630,bk(w),0,()=>{ci(8,10,110,INK,0);ci(0,0,110,W,9);const h=T*5;ln([[0,0],[Math.cos(h)*78,Math.sin(h)*78]],11,CORAL);ln([[0,0],[Math.cos(h/12-1)*48,Math.sin(h/12-1)*48]],13);})}},
4:{bg:MINT,f(){const a=C.d1,b=C.d2;pill('DUŻO KAS NARAZ',540,330,54,VIO,W,pop(a.s+.35));
 const cs=[YEL,'#FF9BC2','#8FD3FF','#C6A6FF',CORAL];for(let i=0;i<5;i++){const y=510+i*165,e=out(pr(a.s-.1+i*.08,.4));
 rr(60-(1-e)*1100,y-66,960,132,66,i%2?'#1fdc95':'#17c985',0);if(e>.99)for(let k=0;k<4;k++){ln([[150+((k*200+T*420)%800),y+40],[210+((k*200+T*420)%800),y+40]],7,'#ffffff66')}
 const sp=.95+.12*((i*3)%4);for(let k=0;k<3;k++){const u=((T-a.s)*sp+k/3+i*.17)%1,x=lerp(20,850,u);if(T>a.s+.25)coin(x,y-6,50*cl((1-u)*9)*cl(u*8),{mood:1.4,look:1,col:cs[(i+k)%5],rot:.18})}
 till(905+(1-e)*500,y+14,.62,VIO,((T-a.s)*sp*3+i*.51)%1<.5)}}},
5:{bg:VIO,f(){dots(W);const a=C.e1,b=C.e2,hit=a.s+.62,fl=io(pr(a.s+.8,.75)),k=io(pr(b.s-.15,.45));
 at(lerp(270,-260,k),720,pop(a.s-.15,.45),-.05,()=>{rr(-165+12,-300+14,330,600,48,INK,0);rr(-165,-300,330,600,48,W,10);rr(-50,-278,100,20,10,INK,0);tx('0,1 SOL',0,-120,48);tx('do: Ola',0,-55,34,'#7a7190');
  const pq=T>hit&&T<hit+.16?.9:1;at(0,150,pq,0,()=>{rr(-125,-50,250,100,50,T>hit?MINT:YEL,8);tx('WYŚLIJ',0,3,40)})});
 const cx=lerp(790,540,k),L=pop(a.s+1.15,.45);
 at(cx,lerp(720,600,k),lerp(1,1.2,k)*L,0,()=>{rr(-160+12,-130+14,320,280,40,INK,0);rr(-160,-130,320,280,40,YEL,10);rr(-120,-92,240,140,22,INK,0);for(const s of[-1,1]){rr(s*52-16,-62,32,54*blink(.4),14,MINT,0)}g.beginPath();g.arc(0,-6,30,.3,2.84);g.lineWidth=9;g.strokeStyle=MINT;g.stroke();for(let i=0;i<4;i++)ci(-90+i*60,100,13,(Math.floor(T*8)+i)%3?W:CORAL,5);
  at(0,-150,1,.05*Math.sin(T*5),()=>{g.beginPath();g.moveTo(-95,0);g.lineTo(-110,-110);g.lineTo(-48,-58);g.lineTo(0,-130);g.lineTo(48,-58);g.lineTo(110,-110);g.lineTo(95,0);g.closePath();g.fillStyle=CORAL;g.fill();g.lineWidth=10;g.strokeStyle=INK;g.lineJoin='round';g.stroke()})});
 if(T>a.s+.8&&fl<1)for(let j=3;j>=0;j--){const f=cl(fl-j*.045);g.globalAlpha=j?.18:1;coin(lerp(270,790,f),lerp(860,690,f)-Math.sin(f*3.14)*380,64,{mood:1.5,look:1,rot:f*6.28})}g.globalAlpha=1;
 burst(790,690,a.s+1.55,YEL,14,280);pill('LIDER',cx,lerp(950,850,k),50,W,INK,pop(a.s+1.5));
 for(let i=0;i<8;i++){const s=b.s+.05+i*.15,p=pr(s,.3);if(p<=0)continue;const x=270+(i%4)*180,y=1010+Math.floor(i/4)*130;const yy=lerp(700,y,bk(p));rr(x-78+6,yy-52+8,156,104,20,INK,0);rr(x-78,yy-52,156,104,20,[MINT,YEL,'#FF9BC2','#8FD3FF'][(i*3+(i>3))%4],7);chk(x,yy,40,pr(s+.25,.2))}}},
6:{bg:INK,f(){dots(VIO);const a=C.f1,b=C.f2,N=10,cy=740,v0=a.s+.45,dn=b.s+(b.e-b.s)*.5;let nv=0;
 for(let i=0;i<N;i++){const an=-1.571+i/N*6.283+T*.09,x=540+Math.cos(an)*365,y=cy+Math.sin(an)*365,vt=v0+i*.2+(i>=8?1.9:0),v=pr(vt,.3),s=pop(a.s-.1+i*.04);
  g.globalAlpha=.7;g.setLineDash([4,20]);g.lineDashOffset=-T*70;ln([[540+Math.cos(an)*200,cy+Math.sin(an)*200],[540+Math.cos(an)*295,cy+Math.sin(an)*295]],8,v?MINT:'#5b4d86');g.setLineDash([]);g.globalAlpha=1;
  if(v>0&&i<8)nv+=v;at(x,y,s*(1+.25*Math.sin(v*3.14)),0,()=>{rr(-58,-58,116,116,28,v>0?MINT:'#4a3b78',7,W);if(v>0)chk(0,0,54,v);else{ci(-18,-8,7,W,0);ci(18,-8,7,W,0);ln([[-14,18],[14,18]],6,W)}})}
 const pc=nv/8*.8,d=T>dn;g.beginPath();g.arc(540,cy,185,0,7);g.lineWidth=30;g.strokeStyle='#35285c';g.stroke();g.beginPath();g.arc(540,cy,185,-1.571,-1.571+pc*6.283);g.strokeStyle=d?MINT:YEL;g.lineCap='round';g.stroke();
 if(!d)tx(Math.round(pc*100)+'%',540,cy,104,W);else at(540,cy,bk(pr(dn,.4)),0,()=>{ci(0,0,150,MINT,0);chk(0,0,150,pr(dn+.05,.3))});
 burst(540,cy,dn,MINT,20,520);pill(d?'GOTOWE!':'GŁOSOWANIE SIECI',540,1215,d?60:42,d?MINT:VIO,d?INK:W,d?pop(dn,.35):pop(a.s+.1))}},
7:{bg:CREAM,f(){dots(VIO);const a=C.g1,b=C.g2,p=pr(a.s+.3,2.5),n=pr(b.s+1.65,.18);
 at(540,460,pop(a.s-.1),0,()=>{tx('KIEDYŚ',-420,-100,58,INK,'left');rr(-420,-40,840,130,40,W,9);if(p>0){g.save();g.beginPath();g.roundRect(-420,-40,840,130,40);g.clip();g.fillStyle=CORAL;g.fillRect(-420,-40,840*p,130);g.restore();rr(-420,-40,840,130,40,null,9)}
 tx((12.8*p).toFixed(1).replace('.',',')+' s',-420,175,110,CORAL,'left')});coin(lerp(150,900,p),470,66,{open:p<1?.55:blink(),mood:p<1?-1:.4,look:1,rot:.1*Math.sin(T*8)*(p<1)});
 at(540,900,pop(b.s-.05),0,()=>{tx('DZIŚ',-420,-100,58,INK,'left');rr(-420,-40,840,130,40,W,9);if(n>0)rr(-420,-40,70*n+1,130,40,MINT,9);if(n>0)at(-420,185,bk(pr(b.s+1.65,.4)),0,()=>tx('< 0,5 s',0,0,140,VIO,'left'))});
 burst(200,925,b.s+1.7,VIO,16,330);if(n>0)coin(265,925,66,{mood:1.5,open:blink(),rot:-.15*Math.sin(T*9)});pill('Alpenglow · od X 2026',700,800,32,YEL,INK,pop(b.s+.55),.02)}},
8:{bg:CORAL,f(){const a=C.h1,b=C.h2,k=io(pr(b.s-.2,.4));dots(INK);
 const sh=T<a.s+1?Math.sin(T*60)*8*(1-pr(a.s,1)):0;
 at(540+sh-k*1100,740,pop(a.s-.1),0,()=>{g.beginPath();g.moveTo(0,-330);g.lineTo(370,290);g.lineTo(-370,290);g.closePath();g.lineJoin='round';g.lineWidth=90;g.strokeStyle=INK;g.stroke();g.lineWidth=62;g.strokeStyle=YEL;g.stroke();g.fillStyle=YEL;g.fill();rr(-34,-160,68,240,34,INK,0);ci(0,170,42,INK,0)});
 at(540+(1-k)*1100,560,1,0,()=>{rr(-420+12,-170+14,840,340,48,INK,0);rr(-420,-170,840,340,48,W,10);tx('ADRES ODBIORCY',-365,-105,38,'#7a7190','left');const h=pr(b.s+1.55,.7);
  ['7xKp','3mVd','9fQz'].forEach((s,i)=>{const x=[-235,0,235][i];if(h>i*.35){rr(x-114,-45,228,130,28,MINT,0)}tx(s,x,20,82,INK,'center','JetBrains Mono')});
  const mx=lerp(-235,330,io(h));if(T>b.s+1.35)at(mx,60,pop(b.s+1.35,.3),0,()=>{ln([[75,75],[140,140]],30);g.globalAlpha=.12;ci(0,0,100,'#8FD3FF',0);g.globalAlpha=1;ci(0,0,100,null,18)})});
 at(540+(1-k)*1100,960,1,0,()=>{rr(-250+9,-70+11,500,140,70,INK,0);rr(-250,-70,500,140,70,'#e6e0f2',9);tx('COFNIJ',0,4,62,'#8e86a3');const x=pr(b.s+.75,.25);if(x>0){ln([[-290,-85],[lerp(-290,290,x),lerp(-85,85,x)]],26,INK);ln([[-290,-85],[lerp(-290,290,x),lerp(-85,85,x)]],13,YEL)}});
 }},
9:{bg:VIO,f(){dots(W);const a=C.i1,b=C.i2,k=io(pr(b.s-.2,.45));
 at(540,650-k*90,(1-k*.15)*pop(a.s-.1),0,()=>{rr(-300+14,-170+16,600,400,60,INK,0);rr(-300,-170,600,400,60,CORAL,11);rr(110,-20,220,110,40,YEL,10);ci(180,35,19,INK,0);
 });
 for(let i=0;i<5;i++){const u=((T-a.s)*.75+i/5)%1;if(T>a.s+.2&&k<.5)coin(440+u*(i%2?420:-330),500-Math.sin(u*2.6)*170,52*cl((1-u)*5)*cl(u*6),{mood:-1.4,open:1,rot:u*4})}
 at(540,lerp(900,880,k),pop(a.s+.7)*(1-k),0,()=>{coin(0,60,130,{col:'#C6A6FF',look:Math.sin(T*3),mood:1});g.save();g.beginPath();g.ellipse(0,45,133,52,0,0,7);g.fillStyle=INK;g.fill();for(const s of[-1,1]){ci(s*43,45,25,W,0);ci(s*43+Math.sin(T*3)*9,45,12,INK,0)}g.restore()});
 if(k>0){coin(540,600,190*bk(k),{open:blink(),mood:1.5,rot:.08*Math.sin(T*4)});const tap=b.s+.95,on=T>tap,q=T>tap&&T<tap+.15?.92:1;
 at(540,930,bk(k)*q,0,()=>{rr(-370+10,-85+14,740,170,85,INK,0);rr(-370,-85,740,170,85,on?MINT:W,10);tx(on?'OBSERWUJESZ':'OBSERWUJ',on?-45:0,4,on?58:74,INK);if(on)chk(290,0,58,pr(tap,.25))});burst(540,930,tap,YEL,22,520);
 const m=io(pr(b.s+.3,.6));at(lerp(1200,730,m),lerp(1250,985,m),1.5,0,()=>{g.beginPath();[[0,0],[0,78],[20,60],[34,92],[50,85],[37,54],[62,52]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=W;g.fill();g.lineWidth=6;g.strokeStyle=INK;g.lineJoin='round';g.stroke()});
 g.globalAlpha=k;tx('Materiał edukacyjny. To nie porada inwestycyjna.',540,1240,27,W);g.globalAlpha=1}}}};
