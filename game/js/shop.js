window.LT=window.LT||{};
LT.Shop={
render(s,el){const rows=[];
const item=(kind,idx,arr,label)=>{const it=arr[idx];if(!it)return;
const owned=(kind==='rod'&&s.rod>=idx)||(kind==='lure'&&s.lure>=idx)||(kind==='bait'&&s.bait>=idx);
rows.push(`<div class="shopItem"><span>${label}: <b>${it.name}</b><br>${it.price?it.price+' coins':'starter'}</span>
<button data-buy="${kind}:${idx}" ${owned?'disabled':''}>${owned?'Owned':'Buy'}</button></div>`)};
item('rod',s.rod+1,LT.RODS,'🎣 Rod upgrade');item('lure',s.lure+1,LT.LURES,'✨ Lure');
item('bait',s.bait+1,LT.BAITS,'🦐 Bait');
rows.push(`<div class="shopItem"><span>🏮 Lantern oil<br>extends day +60s</span><button data-buy="oil:0">40 coins</button></div>`);
el.innerHTML=rows.join('')||'<p>Fully upgraded!</p>'},
buy(s,kind,idx){if(kind==='oil'){if(s.coins<40)return'Not enough coins for lantern oil.';
s.coins-=40;s.dayLeft+=60;LT.Audio.buy();return'Lantern oil bought — day extended +60s.'}
const arr=kind==='rod'?LT.RODS:kind==='lure'?LT.LURES:LT.BAITS;const it=arr[idx];
if(!it)return'Nothing to buy.';if(s.coins<it.price)return`Need ${it.price} coins for ${it.name}. Sell fish first!`;
s.coins-=it.price;s[kind]=idx;LT.Audio.buy();return`Bought ${it.name}!`},
sellAll(s){if(!s.inventory.length)return{msg:'No fish to sell yet — catch some first!',earned:0};
const earned=s.inventory.reduce((a,f)=>a+f.price,0);s.coins+=earned;s.earned+=earned;
const n=s.inventory.length;s.inventory=[];LT.Audio.coin();
return{msg:`Sold ${n} fish for ${earned} coins at the night market.`,earned}}};
LT.renderLog=(s,el,countEl)=>{countEl.textContent=`(${s.catches.length} caught)`;
el.innerHTML=s.catches.slice(-9).reverse().map(f=>
`<li><span class="r-${f.rarity}">●</span> <b>${f.name}</b> — ${f.weight} kg · ${f.rarity} · ${f.price}🪙</li>`).join('')
||'<li>No catches yet. The lanterns are lit…</li>'};
LT.renderInv=(s,el)=>{const by={};s.inventory.forEach(f=>{by[f.name]=(by[f.name]||0)+1});
const total=s.inventory.reduce((a,f)=>a+f.price,0);
el.innerHTML=(Object.entries(by).map(([n,c])=>`<div class="invRow"><span>🐟 ${n}</span><b>×${c}</b></div>`).join('')
||'<div class="invRow"><span>Creel empty</span><b>0</b></div>')
+`<div class="invRow"><span>🎣 ${LT.RODS[s.rod].name}</span><b>${LT.LURES[s.lure].name}</b></div>
<div class="invRow"><span>🦐 ${LT.BAITS[s.bait].name}</span><b>sell value ${total}🪙</b></div>`};
