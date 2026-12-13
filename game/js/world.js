window.LT=window.LT||{};
LT.SPOTS=[
{name:'Lantern Pier',sky:['#2b4a7a','#e88ca0','#ffd98a'],water:['#1d6f8e','#0b3d5c'],hill:'#23405e',desc:'Warm lantern light draws koi at dusk.'},
{name:'Coral Reef',sky:['#3a7bd5','#9fd8ef','#fff3c4'],water:['#19a7a0','#0b5e73'],hill:'#2e6b5e',desc:'Bright reef fish, quick and darting.'},
{name:'Deep Channel',sky:['#101b3d','#33477d','#8a7bb8'],water:['#123a63','#061c33'],hill:'#16263f',desc:'Moonlit deep water. Heavy, rare fish.'}];
LT.RODS=[{name:'Bamboo Rod',power:1,tension:1,price:0},{name:'Carbon Rod',power:1.35,tension:.85,price:180},{name:'Lantern Pro Rod',power:1.8,tension:.68,price:420}];
LT.LURES=[{name:'Plain Hook',rare:0,price:0},{name:'Glow Lure',rare:.12,price:90},{name:'Moon Pearl Lure',rare:.28,price:260}];
LT.BAITS=[{name:'Bread Bait',bite:1,price:0},{name:'Shrimp Bait',bite:1.5,price:60},{name:'Star Anise Bait',bite:2.2,price:150}];
LT.QUESTS=[
{text:'Catch 3 fish for the night market stall',goal:3,type:'catch',reward:60},
{text:'Catch a rare or better fish',goal:1,type:'rare',reward:120},
{text:'Earn 250 coins from selling fish',goal:250,type:'earn',reward:100},
{text:'Catch 8 fish in one day',goal:8,type:'catch',reward:180},
{text:'Catch a legendary fish',goal:1,type:'legendary',reward:400}];
LT.newState=()=>({coins:120,spot:0,rod:0,lure:0,bait:0,clock:18*60+40,dayLeft:300,paused:false,
phase:'idle',power:0,powerDir:1,bobber:null,biteAt:0,hooked:null,tension:0,stamina:100,distance:0,
catches:[],inventory:[],quest:0,questProg:0,earned:0,totalCaught:0,msg:'',banner:'',bannerUntil:0,shot:0});
LT.phaseName=s=>{const h=s.clock/60;return h<6?'Night':h<9?'Dawn':h<16?'Day':h<19.5?'Dusk':'Night'};
LT.clockText=s=>{const h=Math.floor(s.clock/60)%24,m=Math.floor(s.clock%60);return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')};
LT.questCheck=(s,ev)=>{const q=LT.QUESTS[s.quest];if(!q)return null;let inc=0;
if(q.type==='catch'&&ev==='catch')inc=1;if(q.type==='rare'&&ev==='rare')inc=1;
if(q.type==='legendary'&&ev==='legendary')inc=1;if(q.type==='earn'&&ev&&ev.earn)inc=ev.earn;
if(!inc)return null;s.questProg+=inc;
if(s.questProg>=q.goal){s.coins+=q.reward;const done=q;s.quest++;s.questProg=0;return done}return null};
