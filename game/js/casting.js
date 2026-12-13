window.LT=window.LT||{};
// Casting + fight state machine. Phases: idle -> charging -> waiting -> bite -> fighting -> idle
LT.Casting={
startCharge(s){if(s.phase!=='idle')return false;s.phase='charging';s.power=0;s.powerDir=1;
s.msg='Charging… release to cast. Aim for the fish shadows!';return true},
releaseCast(s,now){if(s.phase!=='charging')return false;
const dist=180+s.power*5.2; // px from dock
s.bobber={x:250+dist,y:352+Math.sin(s.power*.09)*22+ (s.power>82?26:0),t:now};
s.phase='waiting';LT.Audio.cast();setTimeout(()=>LT.Audio.splash(),260);
// better casts (near shadows, mid-high power) bite sooner
const quality=1-Math.abs(s.power-68)/90;
s.biteAt=now+(2600-quality*1400)/LT.BAITS[s.bait].bite+Math.random()*2200;
s.msg='Bobber out… watch it. Press SPACE the instant you see !';return true},
press(s,now){ // context action: hook on bite
if(s.phase==='bite'){s.hooked=LT.makeFish(s);s.phase='fighting';s.tension=38;s.stamina=100;
s.distance=55+Math.random()*30;s.biteAt=0;LT.Audio.bite();
s.msg='Hooked! Hold to reel in the green, release in the red. Read the tension!';
s.banner='FISH ON!';s.bannerUntil=now+1100;return 'hooked'}
if(s.phase==='waiting'){s.msg='Too early — that spooked them. Wait for the !';s.biteAt+=900;return 'early'}
return null},
update(s,now,dt,holding){ // dt seconds
if(s.phase==='charging'){s.power+=s.powerDir*dt*95;if(s.power>=100){s.power=100;s.powerDir=-1}if(s.power<=0){s.power=0;s.powerDir=1}}
if(s.phase==='waiting'&&now>=s.biteAt){s.phase='bite';s.biteAt=now+950;LT.Audio.bite();
s.banner='!';s.bannerUntil=now+950;s.msg='BITE! Press SPACE now!'}
if(s.phase==='bite'&&now>s.biteAt){s.phase='idle';s.bobber=null;s.msg='It slipped away… cast again, closer to a shadow.'}
if(s.phase==='fighting'&&s.hooked){const f=s.hooked,rod=LT.RODS[s.rod];
const surge=Math.sin(now/620)*.5+Math.sin(now/173)*.5; // fish runs in pulses
if(holding){s.tension+=dt*(34*f.fight*rod.tension+surge*16);s.distance-=dt*11*rod.power;
s.stamina-=dt*(7+ (s.tension>55&&s.tension<86?7:0));if(Math.random()<dt*6)LT.Audio.reel()}
else{s.tension-=dt*46;s.distance+=dt*(3.2*f.fight+Math.max(0,surge)*4);s.stamina-=dt*1.2}
s.tension=Math.max(0,Math.min(118,s.tension));s.stamina=Math.max(0,s.stamina);
if(s.tension>=112){s.phase='idle';s.hooked=null;s.bobber=null;LT.Audio.snap();
s.msg='SNAP! Tension stayed in the red too long. Release earlier next fight.';return 'snapped'}
if(s.distance<=4||s.stamina<=0){const caught=s.hooked;s.phase='idle';s.hooked=null;s.bobber=null;
return{caught}}
if(s.distance>112){s.phase='idle';s.hooked=null;s.bobber=null;
s.msg='It ran to deep water and shook the hook. Reel during its rests.';return 'escaped'}}
return null}};
