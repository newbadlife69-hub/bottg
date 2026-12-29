const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const[,,mode,...a]=process.argv,EP=process.env.EP||'01',tl=JSON.parse(fs.readFileSync(`timeline-${EP}.json`));const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();
p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+__dirname+'/film.html');await p.addScriptTag({path:__dirname+`/sceny-${EP}.js`});await p.evaluate(t=>boot(t),tl);
const fr=(t,q)=>p.evaluate(([t,q])=>{draw(t);return cv.toDataURL('image/jpeg',q).slice(23)},[t,q]).then(s=>Buffer.from(s,'base64'));
if(mode=='shot'){for(const t of a)fs.writeFileSync(`shots/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,await fr(+t,.8))}
else{const FPS=60,N=Math.round(tl.dur*FPS),k=+a[0],n=+a[1],s=Math.floor(N*k/n),e=Math.floor(N*(k+1)/n);
const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17',`seg${k}.mp4`],{stdio:['pipe',1,2]});
for(let i=s;i<e;i++)if(!f.stdin.write(await fr(i/FPS,.94)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r));console.log('seg',k,e-s)}
await b.close()})();
