window.LT=window.LT||{};
LT.Audio={ctx:null,muted:false,
ensure(){if(!this.ctx){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume()},
tone(f,d=.12,type='sine',g=.06,slide=0){if(this.muted)return;this.ensure();if(!this.ctx)return;const t=this.ctx.currentTime,o=this.ctx.createOscillator(),v=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(this.ctx.destination);o.start(t);o.stop(t+d)},
cast(){this.tone(700,.25,'sine',.04,-450)},splash(){this.tone(220,.18,'triangle',.07,-120)},
bite(){this.tone(980,.1,'square',.05);setTimeout(()=>this.tone(1240,.12,'square',.05),110)},
reel(){this.tone(520,.05,'triangle',.025,80)},snap(){this.tone(160,.3,'sawtooth',.08,-90)},
catchFish(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>this.tone(f,.18,'triangle',.06),i*110))},
coin(){this.tone(1320,.09,'square',.04);setTimeout(()=>this.tone(1760,.14,'square',.04),80)},
buy(){this.coin();setTimeout(()=>this.tone(880,.15,'triangle',.05),160)}};
