const out=document.getElementById('c'),og=out.getContext('2d');
const mk=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;return c.getContext('2d')};
const base=mk(),lay=mk();let g=base,T=0,TL,C={},SC=[],CH=[],IMG={},DATA=null;
const BG='#08090C',TXT='#F4F5F7',MUT='#868C99',DIM='#2A2D36',UP='#4ADE9A',DN='#F0616D',CARD='#12141A',F='"Inter Display"';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(a,d)=>cl((T-a)/d),mix=(a,b,t)=>a+(b-a)*t;
const eo=x=>x>=1?1:1-Math.pow(1-x,4),io=x=>x*x*x*(x*(x*6-15)+10); // bez podskokow
const inn=(a,d=.8)=>eo(pr(a,d));
function al(a,f){if(a<=.002)return;g.save();g.globalAlpha*=a;f();g.restore()}
function at(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);f();g.restore()}
function rise(a,f,dy=36,d=.8){const p=inn(a,d);al(cl(p*1.15),()=>at(0,(1-p)*dy,1,f))}
function tx(s,x,y,sz,col=TXT,a='left',w=600,ls=-.02){g.font=`${w} ${sz}px ${F}`;g.letterSpacing=(sz*ls)+'px';g.textAlign=a;g.textBaseline='alphabetic';g.fillStyle=col;g.fillText(s,x,y);const m=g.measureText(s).width;g.letterSpacing='0px';return m}
function rr(x,y,w,h,r,fill,st,lw=2){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(st){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}}
function card(x,y,w,h,r=36){g.save();g.shadowColor='#000a';g.shadowBlur=60;g.shadowOffsetY=30;rr(x,y,w,h,r,CARD);g.restore();const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#ffffff26');q.addColorStop(1,'#ffffff0a');rr(x,y,w,h,r,null,q,2)}
function dot(x,y,r,col){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=col;g.fill()}
function glow(x,y,r,col,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col+'00');al(a,()=>{g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)})}
function logo(k,cx,cy,w){const i=IMG[k],h=w*i.height/i.width;g.imageSmoothingQuality='high';g.drawImage(i,cx-w/2,cy-h/2,w,h)}
function moneta(cx,cy,r){g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();logo('pnutLogo',cx,cy,2*r);g.restore();g.beginPath();g.arc(cx,cy,r,0,7);g.lineWidth=3;g.strokeStyle='#ffffff40';g.stroke()}
const sp=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u202f');
const cap=v=>v>=1e9?(v/1e9).toFixed(2).replace('.',',')+' mld $':v>=1e6?(v/1e6).toFixed(v<1e7?1:0).replace('.',',')+' mln $':sp(v/1e3)+' tys. $';
// wykres: V(u) u=0..1, rysowany do head, os Y plynnie sie skaluje
function chart({V,head,x,y,w,h,ymax,col,grid=true,lab=cap,x1=head,area=.28,lw=7}){
 const X=u=>x+u/Math.max(x1,1e-4)*w,Y=v=>y+h-v/ymax*h;
 if(grid){const st=Math.pow(10,Math.floor(Math.log10(ymax)));for(const s of[st/10*2,st/2,st,st*2,st*5]){const v=s,yy=Y(v);const a=cl((yy-y+10)/70)*cl((y+h-yy)/110);if(a>0)al(a,()=>{g.fillStyle='#ffffff14';g.fillRect(x,yy,w,2);tx(lab(v),x,yy-14,28,MUT,'left',500,0)})}}
 const N=520;g.beginPath();for(let i=0;i<=N;i++){const u=head*i/N;i?g.lineTo(X(u),Y(V(u))):g.moveTo(X(u),Y(V(u)))}
 const hx=X(head),hy=Y(V(head));g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.save();g.shadowColor=col;g.shadowBlur=34;g.strokeStyle=col;g.stroke();g.restore();
 g.lineTo(hx,y+h);g.lineTo(x,y+h);g.closePath();const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,col);q.addColorStop(1,col+'00');al(area,()=>{g.fillStyle=q;g.fill()});
 g.fillStyle='#ffffff22';g.fillRect(x,y+h,w,2);glow(hx,hy,90,col,.55);dot(hx,hy,13,'#fff');return{X,Y,hx,hy}}
// prawdziwy screen: kamera najezdza na fokus [x,y,w,h] w pikselach obrazu
function shot(name,a,{x=60,y=300,w=960,h=840,from,to,foc,t1=.7,d=1.5,src}){const im=IMG[name];if(!im)return false;const p=inn(a,.9),z=io(pr(a+t1,d));
 const r=[0,1,2].map(i=>mix(from[i],to[i],z)),k=w/r[2];
 al(p,()=>at(0,(1-p)*60,1,()=>{g.save();g.shadowColor='#000c';g.shadowBlur=80;g.shadowOffsetY=30;rr(x,y,w,h,34,CARD);g.restore();
  g.save();g.beginPath();g.roundRect(x,y,w,h,34);g.clip();g.imageSmoothingQuality='high';g.drawImage(im,x-r[0]*k,y-r[1]*k,im.width*k,im.height*k);
  const f=io(pr(a+t1+d*.6,.7));if(f>0&&foc){const R=[x+(foc[0]-r[0])*k,y+(foc[1]-r[1])*k,foc[2]*k,foc[3]*k];g.beginPath();g.rect(x,y,w,h);g.roundRect(...R,18);g.fillStyle=`rgba(4,5,8,${.68*f})`;g.fill('evenodd');al(f,()=>rr(...R,18,null,UP,4))}
  g.restore();rr(x,y,w,h,34,null,'#ffffff22',2);}));return true}
const ns=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),d=q.createImageData(256,256);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}q.putImageData(d,0,0);return c})();
let NP;
function back(){g.fillStyle=BG;g.fillRect(0,0,1080,1920);const q=g.createRadialGradient(540,620+30*Math.sin(T*.3),0,540,700,1150);q.addColorStop(0,'#171A22');q.addColorStop(1,'#08090C00');g.fillStyle=q;g.fillRect(0,0,1080,1920);NP??=g.createPattern(ns,'repeat');al(.022,()=>{g.fillStyle=NP;g.fillRect(0,0,1080,1920)})}
function init(tl){TL=tl;for(const i of tl.items){C[i.id]=i;if(!SC.length||SC.at(-1).n!=i.scene)SC.push({n:i.scene,s:Math.max(0,i.s-.3)});
 const w=i.cap.split(' '),wt=w.map(x=>x.length+1.6+(/[.?!]$/.test(x)?4:/,$/.test(x)?2:0)),tot=wt.reduce((a,b)=>a+b)-(/[.?!]$/.test(i.cap)?4:0);let t=i.s,cur=null;
 w.forEach((x,j)=>{const d=wt[j]/tot*(i.e-i.s);if(!cur||cur.len+x.length>30||cur.brk)CH.push(cur={w:[],len:0,s:t});cur.w.push({x,s:t});cur.len+=x.length+1;cur.brk=/[.?!]$/.test(x);cur.e=t=Math.min(i.e,t+d)})}
 for(let i=1;i<CH.length;i++){const c=CH[i],p=CH[i-1];if(c.w.length==1&&p.w.length>2&&!/[.?!]$/.test(p.w.at(-1).x)){c.w.unshift(p.w.pop());c.s=c.w[0].s}}
 CH[0].s=-1;CH.forEach((c,i)=>c.to=CH[i+1]&&CH[i+1].s-c.e<.6?CH[i+1].s:c.e+.5)}
function subs(){if(SC.findLast(s=>T>=s.s)?.n>=9)return;const c=CH.find(c=>T>=c.s&&T<c.to);if(!c)return;g.font=`650 66px ${F}`;g.letterSpacing='-1.3px';const s=17;let L=[[]],ww=0;for(const o of c.w){const w=g.measureText(o.x).width;if(ww+w>800&&L.at(-1).length){L.push([]);ww=0}L.at(-1).push({...o,w});ww+=w+s}
 al(eo(pr(c.s,.22)),()=>{L.forEach((l,k)=>{let x=540-l.reduce((a,b)=>a+b.w+s,-s)/2;for(const o of l){const q=io(pr(o.s-.05,.16));g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=`rgba(244,245,247,${mix(.38,1,q)})`;g.fillText(o.x,x,1390+(k-(L.length-1)/2)*84);x+=o.w+s}})});g.letterSpacing='0px'}
function one(t){T=t;g=base;g.globalAlpha=1;back();let i=SC.findLastIndex(s=>t>=s.s);if(i<0)i=0;const p=i?io(pr(SC[i].s,.55)):1;
 const L=(n,a,z)=>{if(a<=0)return;if(a>=1&&z==1){S[n]();return}g=lay;g.clearRect(0,0,1080,1920);S[n]();g=base;g.save();g.globalAlpha=a;g.translate(540,760);g.scale(z,z);g.drawImage(lay.canvas,-540,-760);g.restore()};
 if(p<1)L(SC[i-1].n,1-cl(p*2.4),1+p*.06);L(SC[i].n,cl((p-.38)/.62),mix(.96,1,p));subs()}
function draw(t,sub=1,fps=60){for(let k=0;k<sub;k++){one(t+k/sub/fps*.6);og.globalAlpha=1/(k+1);og.drawImage(base.canvas,0,0)}og.globalAlpha=1}
async function boot(tl,imgs,data){DATA=data;for(const w of[500,600,650,700])await document.fonts.load(`${w} 40px ${F}`);for(const k in imgs){const i=new Image;i.src=imgs[k];await i.decode();IMG[k]=i}prep();init(tl)}
