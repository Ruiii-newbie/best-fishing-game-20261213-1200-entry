window.LT=window.LT||{};
LT.drawFishShape=(c,x,y,size,sp,dir=1,alpha=1,label=false)=>{
c.save();c.translate(x,y);c.scale(dir,1);c.globalAlpha=alpha;
const L=size*2,H=size*(sp.shape==='puffer'?1.5:sp.shape==='eel'?.55:.85);
const g=c.createLinearGradient(0,-H/2,0,H/2);g.addColorStop(0,sp.c1);g.addColorStop(1,sp.c2);c.fillStyle=g;
// tail
c.beginPath();c.moveTo(-L*.42,0);c.lineTo(-L*.72,-H*.55);c.lineTo(-L*.66,0);c.lineTo(-L*.72,H*.55);c.closePath();c.fill();
// body
c.beginPath();c.ellipse(0,0,L*.5,H*.5,0,0,6.29);c.fill();
// fin + stripes
c.fillStyle=sp.c2;c.beginPath();c.moveTo(-L*.05,-H*.42);c.lineTo(L*.14,-H*.78);c.lineTo(L*.24,-H*.35);c.closePath();c.fill();
c.globalAlpha=alpha*.55;c.fillStyle='#ffffff';
[-.18,0,.18].forEach(o=>{c.beginPath();c.ellipse(L*o,0,L*.045,H*.42,0,0,6.29);c.fill()});
c.globalAlpha=alpha;
// eye + mouth (+ whiskers for catfish, spots for koi/opah)
c.fillStyle='#10202e';c.beginPath();c.arc(L*.32,-H*.12,Math.max(2,size*.09),0,6.29);c.fill();
c.strokeStyle='#10202e';c.lineWidth=2;c.beginPath();c.arc(L*.44,H*.08,size*.14,3.4,5.6);c.stroke();
if(sp.shape==='cat'){c.strokeStyle=sp.c1;c.beginPath();c.moveTo(L*.46,H*.1);c.quadraticCurveTo(L*.75,H*.3,L*.9,H*.05);
c.moveTo(L*.46,H*.16);c.quadraticCurveTo(L*.72,H*.45,L*.88,H*.32);c.stroke()}
if(sp.shape==='koi'||sp.shape==='opah'){c.fillStyle=sp.c2;[[.05,-.15],[-.22,.12],[.24,.18]].forEach(p=>{
c.beginPath();c.arc(L*p[0],H*p[1],size*.16,0,6.29);c.fill()})}
c.restore();
if(label){c.save();c.font='700 13px system-ui';c.textAlign='center';
c.fillStyle='rgba(4,20,32,.75)';const w=c.measureText(sp.name).width+16;
c.fillRect(x-w/2,y-size-30,w,20);c.fillStyle='#ffe9b0';c.fillText(sp.name,x,y-size-15);c.restore()}};
LT.Render={draw(c,s,shadows,now){
const W=960,H=560,spot=LT.SPOTS[s.spot],ph=LT.phaseName(s),t=now/1000;
const sky=c.createLinearGradient(0,0,0,330);spot.sky.forEach((col,i)=>sky.addColorStop(i/(spot.sky.length-1),col));
c.fillStyle=sky;c.fillRect(0,0,W,335);
// stars at night/dusk
if(ph==='Night'||ph==='Dusk'){c.fillStyle='rgba(255,255,255,.85)';
for(let i=0;i<70;i++){const x=(i*137)%W,y=(i*53)%190;c.globalAlpha=.35+((i*7)%10)/16;c.fillRect(x,y,2,2)}c.globalAlpha=1}
// sun / moon
const night=ph==='Night';c.beginPath();c.arc(790,night?78:120,night?30:42,0,6.29);
c.fillStyle=night?'#f4f1de':'#ffe29a';c.shadowColor=night?'#cdd7ff':'#ffb703';c.shadowBlur=42;c.fill();c.shadowBlur=0;
if(night){c.beginPath();c.arc(778,68,26,0,6.29);c.fillStyle=spot.sky[0];c.fill()}
// layered hills + pagoda silhouette
[[spot.hill,300,46],[ '#00000033',322,30]].forEach(([col,base,amp],li)=>{
c.fillStyle=col;c.beginPath();c.moveTo(0,base);
for(let x=0;x<=W;x+=40)c.lineTo(x,base-amp*Math.abs(Math.sin(x/170+li*2))-((x*13)%17));
c.lineTo(W,340);c.lineTo(0,340);c.closePath();c.fill()});
c.fillStyle='rgba(10,25,40,.85)';c.fillRect(88,196,54,104);
[0,1,2].forEach(i=>{c.beginPath();c.moveTo(76-i*4,214-i*34);c.lineTo(115,192-i*34);c.lineTo(154+i*4,214-i*34);c.closePath();c.fill()});
c.fillStyle='#ffd166';[222,256,290].forEach(y=>c.fillRect(106,y,18,16));
// water
const wat=c.createLinearGradient(0,330,0,H);wat.addColorStop(0,spot.water[0]);wat.addColorStop(1,spot.water[1]);
c.fillStyle=wat;c.fillRect(0,330,W,H-330);
// moon/sun reflection + sparkles + waves
for(let i=0;i<90;i++){const x=(i*97+Math.sin(t*1.4+i)*14)%W,y=342+((i*61)%200);
c.globalAlpha=.14+((i*11)%10)/22;c.fillStyle=i%5?'#bfe9ff':'#ffd98a';
c.fillRect(x,y,10+((i*7)%26),2)}c.globalAlpha=1;
c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=2;
for(let r=0;r<5;r++){c.beginPath();for(let x=0;x<=W;x+=24)
c.lineTo(x,356+r*42+Math.sin(x/55+t*2+r)*4);c.stroke()}
// coral / deep rocks per spot
if(s.spot===1){['#ff7b9c','#ffb35c','#c77dff'].forEach((col,i)=>{c.fillStyle=col;
for(let k=0;k<6;k++){c.beginPath();c.arc(430+i*190+k*22,532-((k*17)%28),13,3.14,0);c.fill()}})}
if(s.spot===2){c.fillStyle='rgba(6,18,30,.8)';[[520,540,90],[760,548,120],[350,550,70]].forEach(r=>{
c.beginPath();c.ellipse(r[0],r[1],r[2],26,0,3.14,0);c.fill()})}
// fish shadows (visible, labelled when near surface)
shadows.forEach(f=>{const bob=Math.sin(t*2+f.ph)*5;
LT.drawFishShape(c,f.x,f.y+bob,f.size,f.sp,f.vx>0?1:-1,.5,f.size>34);
c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(f.x,f.y-14+bob,f.size*1.25,7,0,0,6.29);c.stroke()});
LT.Render.dockAndAngler(c,s,t);
LT.Render.boatAndReeds(c,s,t);
if(s.phase==='fighting'&&s.hooked){const fx=300+s.distance*6.4,fy=392+Math.sin(t*7)*16;
LT.drawFishShape(c,fx,fy,30+s.hooked.weight*2.2,s.hooked,-1,1,true);
c.strokeStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){c.beginPath();
c.arc(fx+Math.sin(t*9+i)*34,fy+24,4+(i%3)*3,0,6.29);c.stroke()}}
// spot sign
c.fillStyle='rgba(4,20,32,.72)';c.fillRect(16,14,300,52);c.fillStyle='#ffd98a';
c.font='800 21px system-ui';c.fillText('📍 '+spot.name+' · '+ph,28,38);
c.fillStyle='#d9eefc';c.font='13px system-ui';c.fillText(spot.desc,28,58);
},
dockAndAngler(c,s,t){
 // dock planks + posts + crates + bucket
 c.fillStyle='#6b4a2f';c.fillRect(0,392,300,18);
 c.strokeStyle='#4a3018';for(let x=8;x<300;x+=34){c.beginPath();c.moveTo(x,392);c.lineTo(x,410);c.stroke()}
 c.fillStyle='#54381f';[26,140,268].forEach(x=>c.fillRect(x,410,16,110));
 c.fillStyle='#8a623d';c.fillRect(18,352,52,40);c.strokeStyle='#5d3f22';c.strokeRect(18,352,52,40);
 c.beginPath();c.moveTo(18,352);c.lineTo(70,392);c.moveTo(70,352);c.lineTo(18,392);c.stroke();
 c.fillStyle='#9fb6c4';c.beginPath();c.moveTo(84,366);c.lineTo(118,366);c.lineTo(112,392);c.lineTo(90,392);c.closePath();c.fill();
 c.fillStyle='#7dd3fc';c.fillRect(88,362,26,7);
 // lantern posts with glow
 [52,238].forEach((x,i)=>{c.fillStyle='#3d2a16';c.fillRect(x,286,7,108);
  const fl=.85+Math.sin(t*6+i*2)*.15;c.save();c.shadowColor='#ffb703';c.shadowBlur=34*fl;
  c.fillStyle='#ffd166';c.beginPath();c.ellipse(x+3,272,17,22,0,0,6.29);c.fill();c.restore();
  c.strokeStyle='#b45309';[-10,0,10].forEach(o=>{c.beginPath();c.moveTo(x+3+o,252);c.lineTo(x+3+o*.6,292);c.stroke()});
  c.fillStyle='#7c2d12';c.fillRect(x-10,246,27,7);c.fillRect(x-10,291,27,7)});
 // string lights to pagoda
 c.strokeStyle='rgba(255,220,150,.6)';c.beginPath();c.moveTo(55,262);
 c.quadraticCurveTo(150,300,241,262);c.stroke();
 for(let i=1;i<9;i++){const u=i/9,x=55+186*u,y=262+Math.sin(u*3.14)*26;
  c.fillStyle=['#ffd166','#ff8fa3','#8be9fd'][i%3];c.beginPath();c.arc(x,y,5,0,6.29);c.fill()}
 // angler (seated, hat, jacket) at x~205
 const ax=205,ay=392,bobY=Math.sin(t*2)*2;
 c.strokeStyle='#274156';c.lineWidth=11;c.lineCap='round';
 c.beginPath();c.moveTo(ax,ay-34);c.lineTo(ax+26,ay-8);c.lineTo(ax+30,ay+16);c.stroke(); // leg
 c.beginPath();c.moveTo(ax-6,ay-32);c.lineTo(ax+14,ay-4);c.stroke();
 c.fillStyle='#c7502e';c.beginPath();c.ellipse(ax,ay-58+bobY,19,27,.18,0,6.29);c.fill(); // jacket
 c.fillStyle='#f2c49b';c.beginPath();c.arc(ax+7,ay-94+bobY,14,0,6.29);c.fill(); // head
 c.fillStyle='#e9c46a';c.beginPath();c.ellipse(ax+7,ay-104+bobY,27,8,-.12,0,6.29);c.fill(); // straw hat
 c.fillRect(ax-6,ay-118+bobY,26,15);
 // arms to rod grip; rod bends with tension / charge
 const bend=s.phase==='fighting'?s.tension/112:(s.phase==='charging'?s.power/160:.12);
 const grip={x:ax+30,y:ay-62+bobY};
 const tip={x:grip.x+150-bend*44,y:grip.y-104+bend*58};
 const mid={x:grip.x+78,y:grip.y-72+bend*26};
 c.strokeStyle='#c7502e';c.lineWidth=9;c.beginPath();c.moveTo(ax+10,ay-66+bobY);c.lineTo(grip.x,grip.y);c.stroke();
 c.strokeStyle='#3b2a18';c.lineWidth=5;c.beginPath();c.moveTo(grip.x-16,grip.y+10);
 c.quadraticCurveTo(mid.x,mid.y,tip.x,tip.y);c.stroke();
 c.fillStyle='#d9d9d9';c.beginPath();c.arc(grip.x+4,grip.y+8,8,0,6.29);c.fill(); // reel
 // line to bobber / hooked fish
 let target=null;
 if(s.bobber)target={x:s.bobber.x,y:s.bobber.y+Math.sin(t*3.2)*3};
 if(s.phase==='fighting')target={x:300+s.distance*6.4,y:392+Math.sin(t*7)*16};
 if(target){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(tip.x,tip.y);
  c.quadraticCurveTo((tip.x+target.x)/2,Math.min(tip.y,target.y)+34,target.x,target.y);c.stroke()}
 if(s.bobber&&s.phase!=='fighting'){const b=s.bobber,by=b.y+Math.sin(t*3.2)*3;
  c.strokeStyle='rgba(255,255,255,.55)';for(let i=1;i<4;i++){c.beginPath();
   c.ellipse(b.x,by+5,i*13+((t*18)%9),4+i*2,0,0,6.29);c.stroke()}
  c.fillStyle='#ef476f';c.beginPath();c.arc(b.x,by,8,3.14,0);c.fill();
  c.fillStyle='#ffffff';c.beginPath();c.arc(b.x,by,8,0,3.14);c.fill();
  if(s.phase==='bite'){c.fillStyle='#fff';c.font='900 44px system-ui';c.textAlign='center';
   c.fillText('!',b.x,by-26);c.textAlign='left'}}
},
boatAndReeds(c,s,t){
 // moored boat right side
 const bx=812,by=452+Math.sin(t*1.6)*4;
 c.fillStyle='#7a4a26';c.beginPath();c.moveTo(bx-78,by);c.lineTo(bx+84,by);c.lineTo(bx+54,by+30);
 c.lineTo(bx-46,by+30);c.closePath();c.fill();
 c.fillStyle='#9a6236';c.fillRect(bx-78,by-8,162,10);
 c.fillStyle='#5d3a1e';c.fillRect(bx-6,by-72,7,66);
 c.fillStyle='rgba(255,248,230,.92)';c.beginPath();c.moveTo(bx+2,by-70);c.lineTo(bx+2,by-14);
 c.lineTo(bx+48,by-14);c.closePath();c.fill();
 c.save();c.shadowColor='#ffb703';c.shadowBlur=26;c.fillStyle='#ffd166';
 c.beginPath();c.arc(bx-52,by-20,10,0,6.29);c.fill();c.restore();
 c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(bx,by+38,86,8,0,0,6.29);c.stroke();
 // reeds + lily pads foreground
 c.strokeStyle='#2e7d5b';c.lineWidth=4;
 for(let i=0;i<26;i++){const x=330+i*25+((i*31)%13),h=34+((i*47)%42),sw=Math.sin(t*1.8+i)*5;
  c.beginPath();c.moveTo(x,560);c.quadraticCurveTo(x+sw,560-h*.6,x+sw*1.6,560-h);c.stroke();
  if(i%5===0){c.fillStyle='#8a623d';c.fillRect(x+sw*1.6-3,560-h-14,7,16)}}
 [[420,520],[640,536],[560,500]].forEach((p,i)=>{c.fillStyle='#2f9e6e';
  c.beginPath();c.ellipse(p[0]+Math.sin(t+i)*4,p[1],30,9,0,0,6.29);c.fill();
  c.fillStyle='#ffafcc';c.beginPath();c.arc(p[0]+8,p[1]-5,6,0,6.29);c.fill()});
}};
