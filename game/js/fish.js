window.LT=window.LT||{};
// species: spots[], phases[], weight kg range, value per kg, fight strength, colors, emoji-free shape params
LT.SPECIES=[
{name:'Silver Perch',rarity:'common',spots:[0,1],phases:['Day','Dawn','Dusk'],w:[.3,1.2],val:18,fight:.7,c1:'#c7d8e8',c2:'#5b84a8',shape:'perch'},
{name:'Lantern Koi',rarity:'uncommon',spots:[0],phases:['Dusk','Night'],w:[.8,2.6],val:42,fight:1,c1:'#ffb347',c2:'#e4572e',shape:'koi'},
{name:'Mud Catfish',rarity:'common',spots:[0,2],phases:['Night','Dusk'],w:[1,3.5],val:22,fight:1.1,c1:'#7a8b6f',c2:'#42503c',shape:'cat'},
{name:'Blue Tang',rarity:'uncommon',spots:[1],phases:['Day','Dawn'],w:[.2,.8],val:55,fight:.9,c1:'#2f7bff',c2:'#ffd23f',shape:'tang'},
{name:'Coral Puffer',rarity:'rare',spots:[1],phases:['Day','Dusk'],w:[.5,1.6],val:95,fight:1.2,c1:'#f4d35e',c2:'#ee964b',shape:'puffer'},
{name:'Ribbon Eel',rarity:'rare',spots:[1,2],phases:['Night','Dusk'],w:[.6,2],val:110,fight:1.35,c1:'#3ddad7',c2:'#145da0',shape:'eel'},
{name:'Moon Tuna',rarity:'rare',spots:[2],phases:['Night','Dawn'],w:[4,11],val:70,fight:1.7,c1:'#8fb8dd',c2:'#274c77',shape:'tuna'},
{name:'Stargazer',rarity:'uncommon',spots:[2],phases:['Night'],w:[.7,2.2],val:60,fight:1.05,c1:'#9d8bc4',c2:'#4a3b78',shape:'gazer'},
{name:'Golden Opah',rarity:'legendary',spots:[2,0],phases:['Dusk','Night','Dawn'],w:[5,14],val:160,fight:2,c1:'#ffd166',c2:'#ef476f',shape:'opah'},
{name:'Paper Carp',rarity:'common',spots:[0,1,2],phases:['Day','Dawn','Dusk','Night'],w:[.2,.9],val:14,fight:.55,c1:'#e8e3d5',c2:'#b08968',shape:'koi'}];
LT.rarityWeight={common:55,uncommon:28,rare:13,legendary:4};
LT.pickSpecies=(s,rng=Math.random)=>{const ph=LT.phaseName(s);
let pool=LT.SPECIES.filter(f=>f.spots.includes(s.spot)&&f.phases.includes(ph));
if(!pool.length)pool=LT.SPECIES.filter(f=>f.spots.includes(s.spot));
const lure=LT.LURES[s.lure].rare;let total=0;
const weighted=pool.map(f=>{let w=LT.rarityWeight[f.rarity];if(f.rarity==='rare'||f.rarity==='legendary')w*=1+lure*4;total+=w;return[f,w]});
let r=rng()*total;for(const[f,w]of weighted){r-=w;if(r<=0)return f}return pool[0]};
LT.makeFish=(s,rng=Math.random)=>{const sp=LT.pickSpecies(s,rng);
const weight=+(sp.w[0]+rng()*(sp.w[1]-sp.w[0])).toFixed(2);
const price=Math.max(5,Math.round(weight*sp.val*(sp.rarity==='legendary'?1.6:1)));
return{...sp,weight,price,id:Date.now()+Math.floor(rng()*1e6)}};
LT.makeShadows=(s,n=7)=>{const arr=[];for(let i=0;i<n;i++){const sp=LT.pickSpecies(s);
arr.push({sp,x:360+Math.random()*540,y:360+Math.random()*150,vx:(Math.random()<.5?-1:1)*(.25+Math.random()*.5),
size:16+Math.random()*30+ (sp.rarity==='legendary'?18:0),ph:Math.random()*6.28})}return arr};
