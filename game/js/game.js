window.LT=window.LT||{};
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
let s=LT.newState();let shadows=LT.makeShadows(s,8);
let holding=false,last=performance.now(),catchCardUntil=0;
s.msg='Fish shadows are circling the lantern light. Hold SPACE (or the cast button) to charge, release to cast.';
function setMsg(m){s.msg=m;$('msg').textContent=m}
function refreshPanels(){
 $('coins').textContent=s.coins;$('clock').textContent=LT.clockText(s);
 $('phase').textContent=LT.phaseName(s);$('spotName').textContent=LT.SPOTS[s.spot].name;
 $('rodName').textContent=LT.RODS[s.rod].name;
 const q=LT.QUESTS[s.quest];
 $('questText').innerHTML=q?`${q.text}<br><b>${Math.min(s.questProg,q.goal)} / ${q.goal}</b> · reward ${q.reward}🪙`
 :'🏆 All market quests complete — legend of Lantern Tide!';
 $('questBar').style.width=q?Math.min(100,s.questProg/q.goal*100)+'%':'100%';
 $('dayBar').style.width=Math.max(0,s.dayLeft/300*100)+'%';
 LT.renderLog(s,$('log'),$('logCount'));LT.renderInv(s,$('inv'));
 LT.Shop.render(s,$('shop'))}
function showCatch(f){const card=$('catchCard');card.classList.remove('hidden');
 card.innerHTML=`<div class="big">${f.rarity==='legendary'?'👑':f.rarity==='rare'?'✨':'🐟'}</div>
 <h2 class="r-${f.rarity}">${f.name}</h2>
 <p><b>${f.weight} kg</b> · ${f.rarity}<br>Market value <b>${f.price} coins</b><br>
 Caught at ${LT.SPOTS[s.spot].name}, ${LT.phaseName(s).toLowerCase()}</p>
 <p>Counted in your catch log ✓</p>`;
 catchCardUntil=performance.now()+5200}
function onCaught(f){s.catches.push(f);s.inventory.push(f);s.totalCaught++;
 LT.Audio.catchFish();showCatch(f);
 s.banner=f.rarity==='legendary'?'LEGENDARY!':'CAUGHT!';s.bannerUntil=performance.now()+1400;
 let done=LT.questCheck(s,'catch');
 if(f.rarity==='rare'||f.rarity==='legendary')done=LT.questCheck(s,'rare')||done;
 if(f.rarity==='legendary')done=LT.questCheck(s,'legendary')||done;
 setMsg(`Landed a ${f.weight} kg ${f.name} (${f.rarity}, ${f.price}🪙)! `+
 (done?`Quest complete: +${done.reward} coins! `:'')+'Sell it in the shop or keep fishing.');
 shadows=LT.makeShadows(s,8);refreshPanels()}
function pressDown(){LT.Audio.ensure();
 if(s.paused)return;
 if(s.phase==='idle')LT.Casting.startCharge(s);
 else if(s.phase==='bite'||s.phase==='waiting')LT.Casting.press(s,performance.now());
 holding=true;setMsg(s.msg)}
function pressUp(){holding=false;
 if(s.phase==='charging'){LT.Casting.releaseCast(s,performance.now());setMsg(s.msg)}}
$('castBtn').addEventListener('pointerdown',e=>{e.preventDefault();pressDown()});
addEventListener('pointerup',pressUp);
cv.addEventListener('pointerdown',e=>{e.preventDefault();pressDown()});
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();
 if(k===' '){e.preventDefault();pressDown()}
 else if(k==='1'||k==='2'||k==='3')setSpot(+k-1);
 else if(k==='s')toggleShop();else if(k==='l'){$('logPanel').scrollIntoView({behavior:'smooth'})}
 else if(k==='p')togglePause();else if(k==='h')$('help').classList.toggle('hidden');
 else if(k==='m'){LT.Audio.muted=!LT.Audio.muted;setMsg(LT.Audio.muted?'Sound muted.':'Sound on.')}});
addEventListener('keyup',e=>{if(e.key===' ')pressUp()});
function setSpot(i){if(s.phase==='fighting')return setMsg('Land this fish first!');
 s.spot=i;s.phase='idle';s.bobber=null;shadows=LT.makeShadows(s,9);
 setMsg(`Moved to ${LT.SPOTS[i].name}. ${LT.SPOTS[i].desc}`);refreshPanels()}
document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>setSpot(+b.dataset.spot));
function toggleShop(){$('shopPanel').classList.toggle('hidden');refreshPanels()}
function togglePause(){s.paused=!s.paused;$('pauseBtn').textContent=s.paused?'▶ Resume':'⏸ Pause';
 setMsg(s.paused?'Paused. Press P to resume.':s.msg)}
$('shopBtn').onclick=toggleShop;$('logBtn').onclick=()=>$('logPanel').scrollIntoView({behavior:'smooth'});
$('pauseBtn').onclick=togglePause;$('helpBtn').onclick=()=>$('help').classList.toggle('hidden');
$('closeHelp').onclick=()=>$('help').classList.add('hidden');
$('sellBtn').onclick=()=>{const r=LT.Shop.sellAll(s);setMsg(r.msg);
 if(r.earned){const done=LT.questCheck(s,{earn:r.earned});
 if(done)setMsg(r.msg+` Quest complete: +${done.reward} coins!`)}refreshPanels()};
$('shop').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;
 const[kind,idx]=b.dataset.buy.split(':');setMsg(LT.Shop.buy(s,kind,+idx));refreshPanels()});
function tick(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!s.paused){s.clock+=dt*1.6;if(s.clock>=1440)s.clock-=1440;
  s.dayLeft-=dt;if(s.dayLeft<=0){s.dayLeft=300;s.clock=6*60;s.coins+=30;
   setMsg('🌅 A new day at Lantern Tide! +30 coins market stipend. Quests continue.')}
  const res=LT.Casting.update(s,now,dt,holding);
  if(res&&res.caught)onCaught(res.caught);
  else if(typeof res==='string')setMsg(s.msg);
  shadows.forEach(f=>{f.x+=f.vx;if(f.x<330||f.x>930)f.vx*=-1});
  if(Math.random()<dt*.04)shadows=LT.makeShadows(s,8)}
 LT.Render.draw(ctx,s,shadows,now);
 $('powerBar').style.width=s.power+'%';
 $('tensionBar').style.width=Math.min(100,s.tension)+'%';
 $('stamBar').style.width=(s.phase==='fighting'?s.stamina:100)+'%';
 $('banner').textContent=now<s.bannerUntil?s.banner:'';
 if(now>catchCardUntil)$('catchCard').classList.add('hidden');
 if(now-(tick._r||0)>900){tick._r=now;refreshPanels()}
 requestAnimationFrame(tick)}
// ---- deterministic screenshot staging: ?shot=1..4 (dense scenes, no empty title) ----
(function stageShot(){
 const shot=+new URLSearchParams(location.search).get('shot')||0;s.shot=shot;
 if(!shot){ // default load is already dense: pre-seed log + a waiting bobber scene
  const seed=[['Lantern Koi',1.84,'uncommon',77],['Silver Perch',.72,'common',13],['Blue Tang',.44,'uncommon',24]];
  seed.forEach(([name,weight,rarity,price])=>{const sp=LT.SPECIES.find(f=>f.name===name);
   const f={...sp,weight,price};s.catches.push(f);s.inventory.push(f)});
  s.totalCaught=3;s.questProg=2;refreshPanels();return}
 const mk=(name,weight,price)=>{const sp=LT.SPECIES.find(f=>f.name===name);return{...sp,weight,price}};
 const seedLog=[mk('Lantern Koi',1.84,77),mk('Silver Perch',.72,13),mk('Coral Puffer',1.1,105),
  mk('Mud Catfish',2.4,53),mk('Ribbon Eel',1.3,143)];
 s.catches=[...seedLog];s.inventory=[...seedLog];s.totalCaught=5;s.coins=286;
 if(shot===1){ // mid-fight: fish on line, tension in green, log + shop visible
  s.spot=0;s.clock=18*60+47;s.phase='fighting';s.hooked=mk('Lantern Koi',2.31,97);
  s.tension=68;s.stamina=46;s.distance=38;s.power=72;s.quest=0;s.questProg=2;
  s.banner='FISH ON!';s.bannerUntil=performance.now()+999999;
  $('shopPanel').classList.remove('hidden');
  setMsg('Hooked! Hold to reel in the green, release in the red. Read the tension!')}
 if(shot===2){ // catch card + log
  s.spot=1;s.clock=17*60+20;s.quest=1;s.questProg=0;
  const f=mk('Coral Puffer',1.42,135);s.catches.push(f);s.inventory.push(f);
  showCatch(f);catchCardUntil=performance.now()+999999;
  s.banner='CAUGHT!';s.bannerUntil=performance.now()+999999;
  setMsg('Landed a 1.42 kg Coral Puffer (rare, 135🪙)! Counted in your catch log ✓')}
 if(shot===3){ // shop open with upgrades + sell value
  s.spot=0;s.clock=19*60+5;s.coins=412;s.rod=1;s.quest=2;s.questProg=140;
  $('shopPanel').classList.remove('hidden');
  setMsg('Night market open — sell the creel, upgrade rod, lure and bait.')}
 if(shot===4){ // dusk deep spot + quest progress
  s.spot=2;s.clock=18*60+52;s.quest=3;s.questProg=5;s.phase='waiting';
  s.bobber={x:720,y:378};s.biteAt=performance.now()+999999;
  s.banner='';setMsg('Deep Channel at dusk — moon tuna and golden opah rise now. Quest: 5 / 8 fish.')}
 shadows=LT.makeShadows(s,9);refreshPanels();
 // freeze day timer drift in staged shots so the scene stays composed
 s.dayLeft=shot===4?196:238;refreshPanels();
})();
refreshPanels();requestAnimationFrame(tick);
