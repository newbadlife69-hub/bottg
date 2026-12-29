const cv=document.getElementById('c'),g=cv.getContext('2d');
const INK='#17102B',VIO='#6B35F5',MINT='#2BF0A5',CREAM='#FFF3DC',CORAL='#FF5C4D',YEL='#FFC93C',W='#FFFFFF';
let TL,C={},T=0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(a,d)=>cl((T-a)/d),lerp=(a,b,t)=>a+(b-a)*t;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const bk=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const pop=(a,d=.4)=>bk(pr(a,d));
function at(x,y,s,r,f){if(s<=0)return;g.save();g.translate(x,y);g.scale(s,s);if(r)g.rotate(r);f();g.restore()}
function rr(x,y,w,h,r,fill,lw=9,st=INK){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}}
function ci(x,y,r,fill,lw=9,st=INK){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}}
function tx(s,x,y,sz,col=INK,al='center',f='U'){g.font=`800 ${sz}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
function ln(p,lw,st=INK){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.lineWidth=lw;g.strokeStyle=st;g.lineCap=g.lineJoin='round';g.stroke()}
const chk=(x,y,s,p=1,col=INK,lw=.28)=>{if(p<=0)return;const a=[x-s*.5,y],b=[x-s*.1,y+s*.4],c=[x+s*.6,y-s*.4];const q=cl(p*3),w=cl((p-.33)*1.5);ln([a,[lerp(a[0],b[0],q),lerp(a[1],b[1],q)],...(w>0?[[lerp(b[0],c[0],w),lerp(b[1],c[1],w)]]:[])],s*lw,col)};
// moneta-bohater; open 0..1, mood -1..1
function coin(x,y,r,{open=1,mood=1,look=0,col=YEL,rot=0,sq=1}={}){g.save();g.translate(x,y);g.rotate(rot);g.scale(1/Math.sqrt(sq),sq);const l=Math.max(5,r*.075);
 ci(r*.07,r*.09,r,INK,l);ci(0,0,r,col,l);g.globalAlpha=.55;ci(0,0,r*.84,null,r*.045,W);g.globalAlpha=1;
 for(const s of[-1,1]){const ex=s*r*.33,ey=-r*.12;if(open<.08){g.beginPath();g.arc(ex,ey-r*.05,r*.2,.35,Math.PI-.35);g.lineWidth=r*.08;g.strokeStyle=INK;g.lineCap='round';g.stroke()}
 else{g.save();g.beginPath();g.ellipse(ex,ey,r*.23,r*.29*open,0,0,7);g.fillStyle=W;g.fill();g.lineWidth=l*.8;g.strokeStyle=INK;g.stroke();g.clip();ci(ex+look*r*.09,ey+r*.03,r*.13,INK,0);ci(ex+look*r*.09+r*.045,ey-r*.03,r*.045,W,0);g.restore()}}
 g.beginPath();g.moveTo(-r*.2,r*.42-mood*r*.05);g.quadraticCurveTo(0,r*.42+mood*r*.22,r*.2,r*.42-mood*r*.05);g.lineWidth=r*.075;g.strokeStyle=INK;g.lineCap='round';g.stroke();g.restore()}
const blink=(o=0)=>{const m=(T+o)%2.7;return m<.16?Math.abs(m-.08)/.08:1};
function pill(s,x,y,sz,bg,col,sc=1,rot=0){at(x,y,sc,rot,()=>{g.font=`800 ${sz}px U`;const w=g.measureText(s).width+sz*1.3,h=sz*1.9;rr(-w/2+7,-h/2+9,w,h,h/2,INK,0);rr(-w/2,-h/2,w,h,h/2,bg,7);tx(s,0,sz*.05,sz,col)})}
function burst(x,y,a,col,n=14,R=300){const p=pr(a,.6);if(p<=0||p>=1)return;for(let i=0;i<n;i++){const b=i/n*6.283+.2,q=out(p)*R*(.75+.25*(i%3));ci(x+Math.cos(b)*q,y+Math.sin(b)*q,(1-p)*(12+i%3*7),i%2?col:W,0)}}
function dots(col){g.globalAlpha=.09;for(let y=0;y<15;y++)for(let x=0;x<9;x++)ci(x*140+(y%2)*70-20,(y*140+T*28)%2100-90,13,col,0);g.globalAlpha=1}
function till(x,y,s,col,ring=0){at(x,y,s,0,()=>{rr(-95+8,-70+10,190,150,20,INK,0);rr(-95,-70,190,150,20,col,8);rr(-65,-130,130,80,14,INK,0);tx(ring?'✓':'',0,-90,40,MINT);rr(-55,-118,110,56,8,ring?MINT:'#3b3158',0);if(ring)chk(0,-92,34,1);rr(-65,0,130,26,10,INK,0)})}
let SC=[],CH=[];
function fits(ws){g.font='800 78px U';let n=1,w=0,c=0;for(const x of ws){const m=g.measureText(x.toUpperCase()).width;c+=x.length+1;if(w&&w+m>880){n++;w=0}w+=m+24}return n<=2&&c<=28}
function init(tl){TL=tl;for(const i of tl.items){C[i.id]=i;if(!SC.length||SC.at(-1).n!=i.scene)SC.push({n:i.scene,s:Math.max(0,i.s-.2)});
 const w=i.cap.split(' '),wt=w.map(x=>x.length+1.5+(/[.?!]$/.test(x)?4:/,$/.test(x)?2:0)),tot=wt.reduce((a,b)=>a+b)-(/[.?!]$/.test(i.cap)?4:0);let t=i.s,cur=null;
 w.forEach((x,j)=>{const d=wt[j]/tot*(i.e-i.s);if(!cur||!fits([...cur.w.map(q=>q.x),x])||cur.brk){cur={w:[],len:0,s:t};CH.push(cur)}cur.w.push({x,s:t,e:t+d});cur.len+=x.length+1;cur.brk=/[.?!]$/.test(x);cur.e=t=Math.min(i.e,t+d)})}
 for(let i=1;i<CH.length;i++){const c=CH[i],p=CH[i-1];if(c.w.length==1&&p.w.length>2&&!/[.?!]$/.test(p.w.at(-1).x)){c.w.unshift(p.w.pop());c.s=c.w[0].s;p.e=c.s}}
 CH[0].s=0;CH.forEach((c,i)=>{c.to=CH[i+1]&&CH[i+1].s-c.e<.5?CH[i+1].s:c.e+.4})}
function cap(){const c=CH.find(c=>T>=c.s-.03&&T<c.to-.03);if(!c)return;let sz=78;g.font=`800 ${sz}px U`;const up=c.w.map(w=>w.x.toUpperCase());
 // lamanie na max 2 linie
 let L=[[]],ww=0;const M=880,sp=24;up.forEach((u,i)=>{const w=g.measureText(u).width;if(ww+w>M&&L.at(-1).length){L.push([]);ww=0}L.at(-1).push({u,w,i});ww+=w+sp});
 const mw=Math.max(...L.map(l=>l.reduce((a,b)=>a+b.w+sp,-sp))),fit=Math.min(1,900/mw);
 at(540,1395,fit*(.86+.14*bk(pr(c.s-.03,.18))),0,()=>{L.forEach((l,li)=>{let x=-l.reduce((a,b)=>a+b.w+sp,-sp)/2,y=(li-(L.length-1)/2)*104;for(const q of l){const o=c.w[q.i],on=T>=o.s-.03;g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle=INK;g.strokeText(q.u,x,y);const act=on&&T<(c.w[q.i+1]?.s??c.to);g.fillStyle=act?YEL:W;g.fillText(q.u,x,y);x+=q.w+sp}})})}
function scene(s){g.fillStyle=S[s.n].bg;g.fillRect(0,0,1080,1920);S[s.n].f()}
function draw(t){T=t;g.setTransform(1,0,0,1,0,0);let i=SC.findLastIndex(s=>t>=s.s);if(i<0)i=0;const p=i?pr(SC[i].s,.38):1;
 if(p<1)scene(SC[i-1]);g.save();if(p<1){const y=1300;g.beginPath();g.arc(540,y,io(p)*1500+18,0,7);g.fillStyle=INK;g.fill();g.beginPath();g.arc(540,y,io(p)*1500,0,7);g.clip()}scene(SC[i]);g.restore();
 pill('SOLANA PO LUDZKU  #'+NR,540,185,30,W,INK);cap()}
async function boot(tl){await Promise.all([document.fonts.load('800 50px U','Aż'),document.fonts.load('800 50px U','ąęłśżźćńó…·')]);await document.fonts.ready;init(tl)}
