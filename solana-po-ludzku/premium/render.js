const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const[,,mode,...a]=process.argv,J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):null,tl=J('timeline.json'),cfg=J('screeny/kadry.json')||{},data=J('dane.json');
const im={};for(const k in cfg)im[k]='data:image/png;base64,'+fs.readFileSync(`screeny/${cfg[k].plik}`).toString('base64');
for(const[k,f,m]of[['pnutLogo','pnut.png','png'],['solLogo','solana-logo.svg','svg+xml'],['telegram','telegram.svg','svg+xml'],['solZnak','solana-znak.svg','svg+xml']])im[k]=`data:image/${m};base64,`+fs.readFileSync('grafika/'+f).toString('base64');
im.profil='data:image/png;base64,'+fs.readFileSync('grafika/profil.png').toString('base64');
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+__dirname+'/film.html');
await p.evaluate(([t,i,c,d])=>{IMGCFG=c;return boot(t,i,d)},[tl,im,cfg,data]);
const fr=(t,q,s)=>p.evaluate(([t,q,s])=>{draw(t,s);return out.toDataURL('image/jpeg',q).slice(23)},[t,q,s]).then(s=>Buffer.from(s,'base64'));
if(mode=='shot')for(const t of a)fs.writeFileSync(`shots/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,await fr(+t,.85,1));
else{const FPS=60,N=Math.round(tl.dur*FPS),k=+a[0],n=+a[1],s=Math.floor(N*k/n),e=Math.floor(N*(k+1)/n);
const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:v','libx264','-threads','1','-preset','veryfast','-crf','16',`seg${k}.mp4`],{stdio:['pipe',1,2]});
for(let i=s;i<e;i++)if(!f.stdin.write(await fr(i/FPS,.95,1)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})();
