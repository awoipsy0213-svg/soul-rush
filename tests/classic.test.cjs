const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {test}=require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'../classic/index.html'),'utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const run=code=>vm.runInNewContext(engine+'\n'+code,{console});

const ui=html.match(/<script id="ui">([\s\S]*?)<\/script>/)[1];
const makeFresh=()=>run('fresh()');
function environment(seed={},writeFail=false,search=''){
 const storage=new Map(Object.entries(seed).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)])),nodes=new Map(),frames=new Map(),events=new Map();let now=0,seq=0;
 function ensure(id=''){if(id&&nodes.has(id))return nodes.get(id);const cls=new Set(),el={id,hidden:false,disabled:false,open:false,style:{setProperty(k,v){this[k]=String(v)}},dataset:{},children:[],scrollLeft:0,scrollTop:0,value:'',textContent:'',files:[],classList:{add(k){cls.add(k)},remove(k){cls.delete(k)},contains(k){return cls.has(k)},toggle(k,v){if(v)cls.add(k);else cls.delete(k)}},getBoundingClientRect(){return {left:0,top:0,width:320,height:220}},setAttribute(){},removeAttribute(){},addEventListener(k,fn){events.set(id+':'+k,fn)},querySelectorAll(s){return s==='.character-card'?Array.from({length:7},()=>({scrollIntoView(){}})):[]},appendChild(x){this.children.push(x)},remove(){},showModal(){this.open=true},close(){this.open=false},select(){},click(){}};let str='';Object.defineProperty(el,'innerHTML',{get(){return str},set(v){str=String(v);for(const m of str.matchAll(/\bid="([^"]+)"/g))ensure(m[1]);if(!str)el.children=[]}});if(id)nodes.set(id,el);return el}
 for(const m of html.slice(0,html.indexOf('<script id="engine">')).matchAll(/\bid="([^"]+)"/g))ensure(m[1]);
 const context={console,document:{hidden:false,getElementById:id=>nodes.get(id)||null,createElement:()=>ensure(),addEventListener(k,fn){events.set(k,fn)}},localStorage:{getItem:k=>storage.get(k)??null,setItem(k,v){if(writeFail)throw Error('denied');storage.set(k,v)}},location:{protocol:'http:',hostname:'example.test',search},navigator:{},performance:{now:()=>now},requestAnimationFrame(fn){const n=++seq;frames.set(n,fn);return n},cancelAnimationFrame(n){frames.delete(n)},setTimeout:()=>++seq,clearTimeout(){},confirm:()=>true};
 const api=vm.runInNewContext(engine+'\n'+ui+'\n({classicHasRewardReturn,classicResultStage,classicCueNotes,classicAudioPlan,classicMusicProfile,playSound,stopClassicSounds,syncMusic,voiceCount:()=>classicVoices.size,audioTestContext:x=>{audioContext=x;soundEnabled=true;musicUnlocked=true},classicEnemyRole,classicEnemyPose,classicEnemyReactions,roadEnemyArt,classicRiderRig,classicRiderPose,classicHeldWeapon,riderArt,classicScreenImpact,classicFeedbackPlan,classicDamageLabel,classicBackdropAt,classicUpgradePlan,classicRewardUpgradeReady,classicFarmCandidates,classicFarmTrial,classicFarmComparison,classicFarmSort,classicSourceTrialState,classicSourceComparison,classicSourceNote,classicSlotContext,classicCombatNumber,classicGrowthLabel,soulIcon,classicRewardGroups,classicArenaModel,classicStageModel,classicBossRole,classicBossDefense,classicImpactGlyph,classicImpactPlan,classicRuneTrial,classicRuneTrialState,classicGaugeState,classicRangeModel,classicRangeDiagram,classicFitGeometry,classicSocketPositions,dispatch,showScene,startBattle,pauseBattle,resumeBattle,abortBattle,settleBattle,updateBattle,renderResult,openSoul,selectPreset,seed:x=>{state=x},state:()=>state,battle:()=>battle,result:()=>resultData,scene:()=>scene,paused:()=>paused,running:()=>running,protect:()=>protectSave,snapshot:()=>JSON.stringify(state)})',context);
 return {api,nodes,storage,events,context,el:id=>nodes.get(id),advance(ms){now+=ms;const jobs=[...frames.values()];frames.clear();jobs.forEach(fn=>fn(now))},clock(ms){now+=ms},get now(){return now}};
}

test('classic uses 24 seconds, seven original-role weapons and 33 runes',()=>{const x=run('({limit:LIMIT,record:RECORD_TIME_LIMIT,slots:MONSTERS.map(x=>x.slots),names:MONSTERS.map(x=>x.name),runes:SOULS.length,sprint:stageData(80).limit,swarm:stageData(20).count,barrier:stageData(60).count})');assert.equal(x.limit,24);assert.equal(x.record,24);assert.equal(x.runes,33);assert.equal(x.sprint,6);assert.equal(x.swarm,310);assert.equal(x.barrier,4);assert.equal(x.slots.length,7);assert.equal(x.slots[0],5);assert.equal(x.names[0],'包丁')});
test('classic save is isolated from main and rejects main backup',()=>{const old=makeFresh();delete old.edition;old.money=12345;const e=environment({'soul_rush_prototype_v9':old}),a=e.api;a.dispatch('enter');assert.equal(a.state().money,0);assert.equal(a.state().edition,'classic-reference-v1');assert.equal(JSON.parse(e.storage.get('soul_rush_prototype_v9')).money,12345);assert.ok(e.storage.has('soul_rush_classic_v9'));assert.throws(()=>run('parseBackup('+JSON.stringify(JSON.stringify(old))+')'))});
test('classic home, five build slots, weapon grid and rune sockets',()=>{const e=environment(),a=e.api;a.dispatch('enter');assert.equal(a.scene(),'terminal');assert.equal(e.el('classicNav').hidden,false);assert.equal((e.el('heroSockets').innerHTML.match(/class="socket /g)||[]).length,5);assert.ok(e.el('heroSelect').innerHTML.includes('包丁'));a.dispatch('characters');assert.equal((e.el('characters').innerHTML.match(/data-character="/g)||[]).length,7);a.dispatch('slot',{index:'0'});assert.equal(a.scene(),'souls');assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,33);assert.ok(e.el('classicRuneHeader').innerHTML.includes('soul-slot'));assert.equal((e.el('classicRuneHeader').innerHTML.match(/data-action="classic-preset"/g)||[]).length,5);a.dispatch('classic-preset',{index:'1'});assert.equal(a.state().preset,1);assert.equal(a.scene(),'souls')});
test('rune selection and explicit upgrade persist to isolated save',()=>{const s=makeFresh();s.souls.haste=1;s.money=1000;s.copies.haste=2;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});a.dispatch('choose-soul',{id:'haste'});a.dispatch('equip-soul');assert.ok(a.state().monsters.moss.equip.includes('haste'));a.dispatch('choose-soul',{id:'haste'});a.dispatch('upgrade-soul');assert.equal(a.state().souls.haste,2);assert.ok(a.state().money<1000);const reload=environment({'soul_rush_classic_v9':e.storage.get('soul_rush_classic_v9')});assert.equal(reload.api.state().souls.haste,2)});
test('classic combat shows actual equipment and 24 second timer, clear and rewards',()=>{const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');assert.equal(a.battle().limit,24);assert.equal(e.el('classicNav').hidden,true);assert.ok(e.el('classicBattleWeapon').innerHTML.includes('classic-static-socket'));e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true);assert.equal(a.result().fragments,0);assert.equal(a.state().unlocked,2);assert.equal(a.state().gems,4);assert.equal(a.state().materials.soulFragment,0);assert.equal(e.el('resultGrowth').hidden,true)});
test('pause and resume preserve classic clock, abort settles once',()=>{const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');e.advance(5000);a.dispatch('pause');const elapsed=a.battle().elapsed;e.advance(40000);assert.equal(a.battle().elapsed,elapsed);a.dispatch('resume');e.advance(1000);assert.ok(Math.abs(a.battle().elapsed-elapsed-1)<1e-6);a.dispatch('pause');a.dispatch('abort');assert.equal(a.scene(),'result');const before=a.snapshot();assert.equal(a.settleBattle(),false);assert.equal(a.snapshot(),before)});
test('classic hides original extensions and refuses workshop and optimizer actions',()=>{const s=makeFresh();s.materials.soulFragment=1000;s.copies.might=6;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot();a.dispatch('workshop-open');a.dispatch('workshop-salvage');a.dispatch('lab-optimize');a.dispatch('diagnostic-upgrade',{id:'might',kind:'soul'});assert.equal(a.snapshot(),before);assert.equal(e.el('workshopDialog').open,false);assert.equal(e.el('infoDialog').open,false)});
test('classic deterministic engine and original 24 second rules survive replay',()=>{assert.equal(run('(()=>{const s=fresh(),a=createBattle(s),b=createBattle(s);advanceBattle(a,a.limit);for(let t=.05;t<24;t+=.113)advanceBattle(b,t);advanceBattle(b,24);return JSON.stringify(a)===JSON.stringify(b)&&JSON.stringify(replaySummary(a))===JSON.stringify(replaySummary(replayBattle(a.replay)))})()'),true)});


test('classic inventory displays actual level, equipped check, lock and material readiness',()=>{const s=makeFresh();s.souls.haste=1;s.copies.haste=2;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');assert.equal(e.el('classicGearNew').hidden,false);a.dispatch('slot',{index:'1'});const g=e.el('soulGrid').innerHTML;assert.ok(g.includes('LEVEL 1'));assert.ok(g.includes('classic-equipped'));assert.ok(g.includes('classic-lock'));assert.ok(g.includes('classic-copies ready'));assert.ok(g.includes('classic-tile-new'));a.dispatch('choose-soul',{id:'haste'});assert.equal(e.el('classicGearNew').hidden,true);a.dispatch('equip-soul');assert.ok(a.state().monsters.moss.equip.includes('haste'));assert.equal((e.el('soulGrid').innerHTML.match(/class="classic-equipped"/g)||[]).length,2)});
test('classic battle header crate and centered clock display actual run data',()=>{const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');assert.ok(e.el('classicCrate').innerHTML.includes('classicLootCount'));assert.ok(e.el('timer').innerHTML.includes(':'));assert.equal(e.el('classicLootCount').textContent,'0');assert.ok(e.el('classicBattleWeapon').innerHTML.includes('classic-battle-art'));e.advance(4000);assert.equal(e.el('classicLootCount').textContent,String(a.battle().loot.length));assert.ok(e.el('classicSPD').textContent.length>0)});


test('classic inventory is fully visible until an item is explicitly inspected',()=>{const s=makeFresh();s.souls.haste=1;s.copies.haste=2;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});assert.equal(e.el('soulDetail').hidden,true);assert.equal(e.el('classicFilterTools').hidden,true);const before=a.snapshot();a.dispatch('classic-filter');assert.equal(e.el('classicFilterTools').hidden,false);a.dispatch('classic-filter');assert.equal(e.el('classicFilterTools').hidden,true);a.dispatch('choose-soul',{id:'haste'});assert.equal(e.el('soulDetail').hidden,false);assert.ok(e.el('soulDetail').innerHTML.includes('classic-rune-close'));assert.equal(a.snapshot(),before);a.dispatch('equip-soul');assert.equal(e.el('soulDetail').hidden,true);assert.ok(a.state().monsters.moss.equip.includes('haste'));a.dispatch('choose-soul',{id:'haste'});a.dispatch('classic-rune-close');assert.equal(e.el('soulDetail').hidden,true)});
test('weapon selection and upgrade sheet uses actual ownership and commits only explicit upgrades',()=>{const s=makeFresh();s.monsters.moss.duplicates=5;s.money=10000;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('characters');assert.equal(e.el('classicWeaponDetail').hidden,true);assert.equal((e.el('characters').innerHTML.match(/data-action="classic-weapon-inspect"/g)||[]).length,7);const before=a.snapshot();a.dispatch('classic-weapon-inspect',{id:'fang'});assert.equal(e.el('classicWeaponDetail').hidden,false);assert.ok(e.el('classicWeaponDetail').innerHTML.includes('LOCK'));assert.equal(a.snapshot(),before);a.dispatch('classic-weapon-close');assert.equal(e.el('classicWeaponDetail').hidden,true);a.dispatch('classic-weapon-inspect',{id:'moss'});assert.ok(e.el('classicWeaponDetail').innerHTML.includes('LEVEL UP'));a.dispatch('rank-up',{id:'moss'});assert.equal(a.state().monsters.moss.level,2);assert.ok(e.el('classicWeaponDetail').innerHTML.includes('LEVEL 2'));a.dispatch('home');assert.equal(e.el('classicWeaponDetail').hidden,true)});
test('classic battle icons and compact UI do not affect the run',()=>{const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');assert.ok(e.el('classicATKIcon').innerHTML.includes('<svg'));assert.ok(e.el('classicSPDIcon').innerHTML.includes('<svg'));e.advance(30000);assert.equal(a.result().clear,true);assert.equal(a.result().limit,24)});

test('reference demo: four seeded builds clear the intended stage with no persistent changes',()=>{const old=makeFresh();old.money=321;const seed={'soul_rush_classic_v9':old,'soul_rush_prototype_v9':JSON.stringify(old),'soul_rush_classic_sound_v1':'on','soul_rush_classic_music_v1':'on'};for(const [n,id,count] of [[29,'lancet',30],[30,'golem',1],[20,'cross',310],[60,'wyrm',4]]){const e=environment(seed,false,'?demo='+n),a=e.api,original=JSON.stringify([...e.storage]);assert.equal(e.el('classicDemoPanel').hidden,false);assert.equal(e.el('demoBanner').hidden,false);a.dispatch('enter');assert.equal(a.scene(),'battle');assert.equal(a.battle().stage.n,n);assert.equal(a.battle().monster,id);assert.equal(a.battle().initialSeed,123);e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true);assert.equal(a.result().kills,count);assert.equal(JSON.stringify([...e.storage]),original);a.dispatch('settings');a.dispatch('sound');a.dispatch('music');a.dispatch('export');assert.equal(e.el('backupDialog').open,false);assert.equal(JSON.stringify([...e.storage]),original)}});
test('normal game hides demo controls and ignores demo actions',()=>{const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot();a.dispatch('demo-select',{id:'29'});assert.equal(a.snapshot(),before);assert.equal(e.el('classicDemoPanel').hidden,true);assert.equal(e.el('demoBanner').hidden,true)});
test('equipped rune slots light up only on an actual combat activation',()=>{const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');assert.ok(e.el('classicBattleWeapon').innerHTML.includes('id="classic-battle-rune-spark"'));let activated=false;for(let i=0;i<150&&a.scene()==='battle';i++){e.advance(100);if(e.el('classic-battle-rune-spark').dataset.live==='1'){activated=true;assert.ok(a.battle().sourceStats.spark?.activations>0);break}}assert.ok(activated)});

test('individual hit telemetry exactly sums to applied damage, block and kill events',()=>{assert.ok(run(`(()=>{let hits=0;for(const m of MONSTERS)for(const n of [1,10,20,40,60,80,100]){const s=fresh();s.unlocked=n;grantCharacter(s,m.id);s.active=m.id;s.monsters[m.id].level=15;s.monsters[m.id].equip=['might','haste','assassin','burst','tempo','opening'].slice(0,m.slots);for(const id of s.monsters[m.id].equip)s.souls[id]=5;const b=createBattle(s,n,'main',{seed:123});for(let t=.5;t<=b.limit;t+=.5){advanceBattle(b,t);for(const v of b.visuals){if(Math.abs(v.hits.reduce((a,h)=>a+h.actual,0)-v.actual)>1e-5||v.hits.reduce((a,h)=>a+h.blocked,0)!==v.blocked||v.hits.filter(h=>h.killed).length!==v.kills)return false;hits+=v.hits.length}}}return hits>1000})()`))});
test('mounted rune detail opens without changing equipped build',()=>{const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'0'});const before=a.snapshot();a.dispatch('soul-slot',{index:'0'});assert.equal(e.el('soulDetail').hidden,false);assert.ok(e.el('soulDetail').innerHTML.includes('remove-soul'));assert.equal(a.snapshot(),before)});
test('large haul groups actual loot quantities and caps visible tokens',()=>{const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),count=r.loot.length+r.chest.filter(x=>x.kind==='soul').length;assert.ok(count>28);assert.equal(e.el('scatter').dataset.grouped,'1');assert.ok((e.el('scatter').innerHTML.match(/class="loot-token"/g)||[]).length<=33);assert.ok(e.el('classicLootSummary').textContent.startsWith(count+' RUNES'));assert.equal(e.el('classicLootSummary').hidden,false)});

test('equipment preview is read-only and reflects the actual proposed base stats',()=>{const s=makeFresh();s.souls.haste=1;s.money=1000;s.copies.haste=2;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});const before=a.snapshot();a.dispatch('choose-soul',{id:'haste'});assert.equal(a.snapshot(),before);assert.ok(e.el('soulDetail').innerHTML.includes('classic-compare'));assert.ok(e.el('soulDetail').innerHTML.includes('better'));a.dispatch('equip-soul');assert.ok(a.state().monsters.moss.equip.includes('haste'));a.dispatch('characters');const equipped=a.snapshot();a.dispatch('classic-weapon-inspect',{id:'moss'});assert.equal(a.snapshot(),equipped);assert.ok(e.el('classicWeaponDetail').innerHTML.includes('NEXT LEVEL'));assert.ok(e.el('classicWeaponDetail').innerHTML.includes('classic-needs'))});
test('fit geometry includes rotated bounds and every socket for seven weapons at phone sizes',()=>{const a=environment().api;for(const d of run('MONSTERS'))for(const [w,h] of [[136,240],[185,410],[210,450]]){const angle={moss:-69,fang:-76,golem:-73,wyrm:-78,lancet:-77,saw:-74,cross:-20}[d.id],slots=a.classicSocketPositions(d),fit=a.classicFitGeometry(w,h,angle,{x:0,y:0,width:300,height:140},slots,22),rad=angle*Math.PI/180;for(const [x,y] of [[0,0],[300,0],[300,140],[0,140],...slots.map(([x,y])=>[x*3,y*1.4])]){const px=w/2+fit.x+((x-150)*Math.cos(rad)-(y-70)*Math.sin(rad))*fit.scale,py=h/2+fit.y+((x-150)*Math.sin(rad)+(y-70)*Math.cos(rad))*fit.scale;assert.ok(px>=21.99&&px<=w-21.99&&py>=21.99&&py<=h-21.99)}}});
test('earned rune inspection does not change rewards or save until explicit upgrade',()=>{const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),id=r.loot[0].id,before=a.snapshot(),original=JSON.stringify(r),store=JSON.stringify([...e.storage]);a.dispatch('loot-inspect',{id});assert.equal(e.el('infoDialog').open,true);assert.ok(e.el('infoContent').innerHTML.includes('classic-loot-big'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify(r),original);const s=a.state();s.money=10000;s.copies[id]=Math.max(s.copies[id]||0,s.souls[id]+1);const lv=s.souls[id],money=s.money;a.dispatch('loot-upgrade',{id});assert.equal(a.state().souls[id],lv+1);assert.ok(a.state().money<money);assert.equal(JSON.stringify(a.result()),original);assert.equal(JSON.stringify([...e.storage]),store);a.dispatch('loot-gear',{id});assert.equal(a.scene(),'souls');assert.equal(e.el('soulDetail').hidden,false);assert.ok(e.el('soulDetail').innerHTML.includes('data-soul="'+id+'"'));assert.equal(e.el('infoDialog').open,false)});
test('result actions reject runes not in this haul and cannot bypass pending settlement',()=>{const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),absent=run('SOULS.map(x=>x.id)').find(id=>!r.loot.concat(r.chest.filter(x=>x.kind==='soul')).some(x=>x.id===id)),before=a.snapshot();if(absent){a.dispatch('loot-upgrade',{id:absent});assert.equal(a.snapshot(),before)}r.pendingSave=true;const id=r.loot[0].id;a.dispatch('loot-inspect',{id});assert.ok(e.el('infoContent').innerHTML.includes('disabled'));a.dispatch('loot-upgrade',{id});a.dispatch('loot-gear',{id});assert.equal(a.snapshot(),before);assert.equal(a.scene(),'result')});

test('range preview mirrors live target selection across seven weapons and seven areas',()=>{
 const e=environment(),a=e.api;for(const d of run('MONSTERS'))for(const n of [1,10,20,40,60,80,100]){
 const s=run(`(()=>{const s=fresh();s.unlocked=${n};s.selectedStage=${n};grantCharacter(s,'${d.id}');s.active='${d.id}';s.monsters[s.active].equip=['shrink'];s.souls.shrink=3;return s})()`),before=JSON.stringify(s);
 for(const id of run('[null,...Object.keys(TRIGGERS).filter(k=>!TRIGGERS[k].buff)]')){
 const want=run(`(()=>{const s=${JSON.stringify(s)},b=createBattle(s,${n},'main',{seed:123});return ${id===null?'rangeTargets(b,b.stats.range,b.stats.cap)':"soulTargets(b,TRIGGERS['"+id+"'])"}})()`),p=a.classicRangeModel(s,id,'area',null,d.id),art=a.classicRangeDiagram(p);
 assert.equal(JSON.stringify(p.targets),JSON.stringify(want));assert.equal((art.match(/data-hit="1"/g)||[]).length,p.targets.length);assert.ok(!/NaN|Infinity|undefined/.test(art));assert.equal(a.classicRangeModel(s,id,'area',false,d.id).scale,1)
 }assert.equal(JSON.stringify(s),before)
 }
});
test('inspect unowned weapon range and toggle layouts without changing the save',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('characters');a.dispatch('classic-weapon-inspect',{id:'wyrm'});const before=a.snapshot(),stored=JSON.stringify([...e.storage]);
 assert.ok(e.el('classicWeaponDetail').innerHTML.includes('weapon-range'));a.dispatch('weapon-range');assert.ok(e.el('infoDialog').open);assert.ok(e.el('infoContent').innerHTML.includes('未所持・Lv1'));assert.ok(e.el('infoContent').innerHTML.includes('AREA 1'));
 a.dispatch('range-mode',{id:'small'});assert.ok(e.el('infoContent').innerHTML.includes('模擬配置'));a.dispatch('range-shrink');assert.ok(e.el('infoContent').innerHTML.includes('小型化 ON'));a.dispatch('range-shrink');assert.ok(e.el('infoContent').innerHTML.includes('小型化 OFF'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),stored)
});
test('rune range uses selected rune and preserves existing build',()=>{
 const s=makeFresh();s.souls.burst=1;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});a.dispatch('choose-soul',{id:'burst'});const before=a.snapshot();a.dispatch('soul-range');
 assert.ok(e.el('infoContent').innerHTML.includes('着弾半径'));assert.ok(e.el('infoContent').innerHTML.includes('探索距離'));assert.equal(a.snapshot(),before)
});

test('rune simulation agrees with direct engine for all 33 runes and six representative areas',()=>{
 const a=environment().api;
 for(const d of run('MONSTERS'))for(const n of [1,20,40,60,80,100]){
 const s=run(`(()=>{const s=fresh();s.unlocked=${n};s.selectedStage=${n};grantCharacter(s,'${d.id}');s.active='${d.id}';s.monsters[s.active].level=8;s.monsters[s.active].equip=['might','timewarp'];s.souls.might=5;s.souls.timewarp=3;return s})()`),before=JSON.stringify(s);
 for(const {id} of run('SOULS')){
 const r=a.classicRuneTrial(s,id,1),p=a.classicRuneTrialState(s,id,1),want=run(`(()=>{const s=${JSON.stringify(s)},c=${JSON.stringify(p.copy)},b=createBattle(c,${n},'main',trialOptions(s,${n}));advanceBattle(b,b.limit);return {summary:replaySummary(b),source:b.sourceStats['${id}']||{},period:TRIGGERS['${id}']?.period?soulPeriod(b,'${id}'):null}})()`);
 assert.equal(JSON.stringify(r.selected.summary),JSON.stringify(want.summary));assert.equal(r.selected.activations,want.source.activations||0);assert.equal(r.selected.damage,want.source.damage||0);assert.equal(r.selected.period,want.period);assert.equal(r.next.level,r.level+1)
 }assert.equal(JSON.stringify(s),before)
 }
});
test('locked rune trial is read-only, shows replacement and actual shortened period',()=>{
 const s=makeFresh();s.souls.timewarp=3;s.monsters.moss.equip=['might','timewarp'];s.presets[0]={monster:'moss',equip:['might','timewarp']};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'0'});a.dispatch('choose-soul',{id:'burst'});const before=a.snapshot(),store=JSON.stringify([...e.storage]);a.dispatch('rune-trial');assert.ok(e.el('infoDialog').open);const h=e.el('infoContent').innerHTML;assert.ok(h.includes('未所持Lv1'));assert.ok(h.includes('交換: 攻撃力UP'));assert.ok(h.includes('3.70秒'));assert.ok(h.includes('次Lv 2'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store)
});
test('stopped gauges end and do not keep a false live socket',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(30000);const b=a.battle();if(b){for(const id of Object.keys(b.stats.levels)){const g=a.classicGaugeState(b,id);if(g){assert.equal(g.live,false);assert.equal(g.text,'END')}}}
});

test('gauge uses actual activation log instead of delayed impact timestamp',()=>{
 const a=environment().api,b=run("(()=>{const s=fresh();s.souls.assassin=1;s.monsters.moss.equip=['assassin'];return createBattle(s)})()");
 b.events=[{special:true,text:'匿名の刺客 発動',t:1}];b.visuals=[{source:'assassin',t:1.16}];b.elapsed=1.2;b.sourceStats.assassin={activations:1};
 assert.equal(a.classicGaugeState(b,'assassin').activationTime,1)
});

test('classic attack art differentiates every weapon and nine rune effects',()=>{
 const a=environment().api,kinds=run('MONSTERS.map(d=>motionProfile(d.id).kind)');
 assert.equal(new Set(kinds.map(k=>a.classicImpactGlyph(k,false))).size,7);
 const spells=['burst','meteor','starfall','pulse','frost','echo','pillar','fixedbolt','assassin'];assert.equal(new Set(spells.map(id=>a.classicImpactGlyph('flame',true,id))).size,spells.length);
});
test('impact plan uses only visible real hits and separates activation from follow-up',()=>{
 const a=environment().api,v={source:'assassin',special:true,buff:false,t:1,serial:1,hits:[{i:0,actual:4,blocked:0},{i:1,actual:0,blocked:1},{i:2,actual:0,blocked:0}]},events=[{t:1,special:true,text:'匿名の刺客 発動'}];
 const p=a.classicImpactPlan([v],i=>i!==0,events);assert.equal(JSON.stringify(p.draw[0].targets),'[1]');assert.equal(p.activation.v.serial,1);
 const follow={...v,t:1.16,serial:2};assert.equal(a.classicImpactPlan([follow],()=>true,events).activation,null);
 assert.equal(a.classicImpactPlan([v],()=>false,events).draw.length,0);assert.equal(a.classicImpactPlan([{...v,hits:[]}],()=>true,events).draw.length,0);
 const batch=Array.from({length:20},(_,i)=>({...v,serial:i+1})),before=JSON.stringify(batch);assert.equal(a.classicImpactPlan(batch,()=>true,events,4).draw.length,4);assert.equal(JSON.stringify(batch),before);
});

test('0.2.0 preserves legacy replay fingerprint and applies the increased speed ceiling only to new runs',()=>{
 const r=run(`(()=>{const s=fresh();s.unlocked=3040;grantCharacter(s,'lancet');s.active='lancet';s.monsters.lancet.level=20;s.monsters.lancet.equip=['opening','rage','tempoPct','spark'];for(const id of s.monsters.lancet.equip)s.souls[id]=20;const a=createBattle(s,3040,'main',{seed:123}),b=createBattle(s,3040,'main',{seed:123,legacySpeedCap:true});advanceBattle(a,a.limit);advanceBattle(b,b.limit);return {a:replaySummary(a),b:replaySummary(b),legacy:masterFingerprint(LEGACY_SPEED_CAP),replayed:replaySummary(replayBattle(b.replay)),newReplay:replaySummary(replayBattle(a.replay))}})()`);
 assert.equal(r.legacy,'ff4070a');assert.equal(r.b.peakSpeed,40);assert.ok(r.a.peakSpeed>40);assert.ok(r.a.elapsed<r.b.elapsed);assert.deepEqual(r.replayed,r.b);assert.deepEqual(r.newReplay,r.a)
});
test('legacy record and paid arena migration retain assets and rule identity across reloads',()=>{
 const r=run(`(()=>{const s=fresh();s.unlocked=2;s.money=321;s.gems=100;s.firstClears[1]=true;s.records[1]={attempts:3,last:{stage:1,kills:12,count:12,elapsed:8,clear:true,reward:10,monster:'moss',ruleset:101},bestTime:8,motionBestTime:8,priorMotionBestTime:9};s.arena={seed:123,wins:4,maxRune:56};const v=validate(s),first=JSON.parse(JSON.stringify(v)),b=createBattle(v,1);advanceBattle(b,b.limit);applyResult(v,b);return {first,second:v,reload:validate(v),newArena:(()=>{const q=fresh();q.gems=20;arenaEnter(q,123);return q.arena})()}})()`);
 assert.equal(r.first.money,321);assert.equal(r.first.gems,100);assert.equal(r.first.records[1].motionBestTime,null);assert.equal(r.first.records[1].priorMotionBestTime,8);assert.equal(r.first.records[1].bestTime,8);assert.equal(r.first.records[1].last.ruleset,101);assert.equal(r.first.arena.ruleset,101);assert.equal(r.second.records[1].motionRuleset,102);assert.equal(r.second.records[1].priorMotionBestTime,8);assert.equal(r.second.gems,100);assert.equal(r.newArena.ruleset,102);assert.deepEqual(r.second,r.reload)
});
test('high-level speed stacking remains deterministic within event budget',()=>{
 const r=run(`(()=>{const s=fresh();s.unlocked=10000;grantCharacter(s,'cross');s.active='cross';s.monsters.cross.level=100;s.monsters.cross.equip=['opening','rage','tempoPct','spark','assassin','haste'];for(const id of s.monsters.cross.equip)s.souls[id]=100;const a=createBattle(s,10000,'main',{seed:123,variant:'barrier'}),b=createBattle(s,10000,'main',{seed:123,variant:'barrier'});for(let t=.137;t<b.limit&&!b.done;t+=.137)advanceBattle(b,t);advanceBattle(b,b.limit);advanceBattle(a,a.limit);return {same:JSON.stringify(a)===JSON.stringify(b),peak:a.peakSpeed,events:a.processedEvents,stop:!!a.safetyStop}})()`);
 assert.equal(r.same,true);assert.ok(r.peak<=200);assert.ok(r.events<12000);assert.equal(r.stop,false)
});

test('every stage has finite HP and fixed special boss rules through AREA10000',()=>{
 assert.equal(run(`(()=>{for(let n=1;n<=MAX_STAGE;n++){const s=stageData(n);if(s.hp.length!==s.count||s.hp.some(h=>!Number.isFinite(h)||h<=0)||s.limit!==(n%100===80?6:24))return false;if(n%100===20&&(s.count!==310||s.bossKind!=='swarm'))return false;if(n%100===40&&s.bossKind!=='onehit')return false;if(n%100===60&&(s.count!==4||s.bossKind!=='barrier'))return false}return stageData(3040).hp[0]===2500})()`),true)
});
test('random bosses change type after each settled attempt and keep deterministic replay',()=>{
 assert.equal(run(`(()=>{for(let n=100;n<=10000;n+=100)for(const k of BALANCE_MASTER.stage.randomBossKinds)for(let i=1;i<=20;i++){const s=fresh();s.unlocked=n;s.records[n]={attempts:i,last:{bossKind:k}};s.totalKills=n*i;const before=JSON.stringify(s),v=bossVariant(s,n),b=createBattle(s,n,'main',{seed:123});if(v===k||v!==bossVariant(s,n)||v!==b.stage.bossKind||JSON.stringify(s)!==before)return false}const s=fresh();s.unlocked=100;const b=createBattle(s,100,'main',{seed:123});advanceBattle(b,b.limit);applyResult(s,b);return bossVariant(s,100)!==b.stage.bossKind&&JSON.stringify(replaySummary(replayBattle(b.replay)))===JSON.stringify(replaySummary(b))})()`),true)
});
test('stage detail uses actual enemy geometry and remains read-only',()=>{
 const s=makeFresh();s.unlocked=100;s.selectedStage=60;s.souls.shrink=3;s.monsters.moss.equip=['might','shrink'];s.presets[0]={monster:'moss',equip:['might','shrink']};
 const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]);a.dispatch('stage-info');assert.ok(e.el('infoContent').innerHTML.includes('後方3体'));assert.ok(e.el('infoContent').innerHTML.includes('無敵障壁'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
 const model=a.classicStageModel(a.state(),60),b=run(`createBattle(${JSON.stringify(a.state())},60,'main',{seed:123})`);assert.equal(JSON.stringify(model.enemies.map(x=>x.hp)),JSON.stringify(b.hp));assert.equal(JSON.stringify(model.enemies.map(x=>x.width)),JSON.stringify(b.enemyWidths));assert.equal(a.classicBossDefense(b,0),true);b.hp[1]=b.hp[2]=b.hp[3]=0;assert.equal(a.classicBossDefense(b,0),false)
});
test('new one-hit and sprint demos clear while preserving five presets and normal storage',()=>{
 for(const [n,id,limit] of [[40,'golem',24],[80,'fang',6]]){const e=environment({},false,'?demo='+n),a=e.api,store=JSON.stringify([...e.storage]);a.dispatch('enter');assert.equal(a.battle().monster,id);assert.equal(a.battle().limit,limit);assert.equal(a.state().presets.length,5);if(n===40)assert.ok(e.el('enemyTrack').innerHTML.includes('data-boss-role="threshold"'));e.advance(30000);assert.equal(a.result().clear,true);assert.equal(JSON.stringify([...e.storage]),store)}
});
test('random boss results do not compare times or kills across different types',()=>{
 const s=makeFresh();s.unlocked=100;s.selectedStage=100;s.records[100]={attempts:1,last:{stage:100,kills:0,count:1,elapsed:24,clear:false,reward:0,monster:'moss',ruleset:102,bossKind:'standard'},bestTime:null,motionBestTime:null,motionRuleset:102};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('start');e.advance(30000);assert.notEqual(a.result().bossKind,'standard');assert.ok(e.el('resultHead').innerHTML.includes('前回と異なるボス'));assert.ok(!e.el('resultHead').innerHTML.includes('前回比 撃破'))
});

test('classic arena rewards agree with the documented 0 to 60 win progression',()=>{
 const r=run('Array.from({length:61},(_,w)=>arenaRewards(w))');for(let w=0;w<=60;w++){assert.equal(r[w].gold,w*60);assert.equal(r[w].runes,w*7);assert.equal(r[w].weapons,Math.floor(w/10))}
});
test('arena preview matches the actual opponent and withdrawal claims once',()=>{
 const s=makeFresh();s.gems=20;s.arena={seed:123,wins:9,maxRune:5,ruleset:102};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('arena-open');const before=a.snapshot(),m=a.classicArenaModel(a.state()),o=run(`arenaOpponent(${before})`);assert.equal(m.enemy.id,o.id);assert.equal(m.enemy.level,o.level);assert.equal(m.untilWeapon,1);assert.equal(m.reward.runes,63);assert.ok(e.el('arenaContent').innerHTML.includes('次の武器まで 1勝'));assert.equal(a.snapshot(),before);a.dispatch('arena-claim');assert.equal(a.state().arena,null);assert.equal(a.state().money,540);assert.ok(e.el('arenaContent').innerHTML.includes('獲得内訳'));const claimed=a.snapshot();a.dispatch('arena-claim');assert.equal(a.snapshot(),claimed)
});
test('purchase receipt accounts for all items and cannot charge twice without gems',()=>{
 const s=makeFresh();s.gems=100;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('shop-open');a.dispatch('shop-buy',{id:'soul100'});assert.equal(a.state().gems,0);const content=e.el('shopContent').innerHTML;assert.ok(content.includes('購入完了'));assert.equal([...content.matchAll(/data-count="(\d+)"/g)].reduce((n,x)=>n+Number(x[1]),0),100);const before=a.snapshot();a.dispatch('shop-buy',{id:'soul100'});assert.equal(a.snapshot(),before)
});
test('failed arena reward save preserves original pending run and wallet',()=>{
 const s=makeFresh();s.gems=50;s.arena={seed:123,wins:10,maxRune:5,ruleset:102};const e=environment({'soul_rush_classic_v9':s},true),a=e.api;a.dispatch('enter');a.dispatch('arena-open');const before=a.snapshot();a.dispatch('arena-claim');assert.equal(a.snapshot(),before);assert.equal(a.state().arena.wins,10);assert.ok(!e.el('arenaContent').innerHTML.includes('受取完了'))
});

test('all 33 rune symbols are distinct independent of frame and color',()=>{
 const a=environment().api,ids=run('SOULS.map(x=>x.id)'),symbols=ids.map(id=>{const m=a.soulIcon(id).match(/transform="translate\(12 12\) scale\(\.76\)">([\s\S]*?)<\/g>/);assert.ok(m);return m[1]});
 assert.equal(ids.length,33);assert.equal(new Set(symbols).size,33)
});
test('slot context distinguishes replacement, swapping, already mounted and locked',()=>{
 const s=makeFresh();s.souls.haste=1;s.souls.spark=1;s.monsters.moss.equip=['might','haste'];s.presets[0]={monster:'moss',equip:['might','haste']};const a=environment().api;
 for(const [index,id,mode] of [[0,'might','remove'],[0,'haste','swap'],[0,'spark','replace'],[2,'spark','add'],[2,'might','move-blocked'],[1,'burst','locked']])assert.equal(a.classicSlotContext(s,index,id).mode,mode);
 assert.equal(a.classicSlotContext(s,4).slot,2);
 const e=environment({'soul_rush_classic_v9':s}),b=e.api;b.dispatch('enter');b.dispatch('slot',{index:'0'});b.dispatch('choose-soul',{id:'haste'});assert.ok(e.el('soulDetail').innerHTML.includes('枠 2 と入れ替え'));b.dispatch('equip-soul');assert.equal(b.state().monsters.moss.equip[0],'haste');assert.equal(b.state().monsters.moss.equip[1],'might')
});
test('switching build closes stale rune selection and preserves both saved builds',()=>{
 const s=makeFresh();s.souls.haste=1;s.presets[1]={monster:'moss',equip:['haste']};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'0'});a.dispatch('choose-soul',{id:'might'});a.dispatch('classic-preset',{index:'1'});assert.equal(a.state().preset,1);assert.equal(a.state().monsters.moss.equip[0],'haste');assert.equal(e.el('soulDetail').hidden,true);assert.equal(e.el('soulContext').textContent,'SLOT 1/5 · 33/33');a.dispatch('classic-preset',{index:'0'});assert.equal(a.state().monsters.moss.equip[0],'might')
});
test('failed build switch leaves the current saved build intact',()=>{
 const s=makeFresh();s.souls.haste=1;s.presets[1]={monster:'moss',equip:['haste']};const e=environment({'soul_rush_classic_v9':s},true),a=e.api;a.dispatch('enter');const before=a.snapshot();a.dispatch('preset',{index:'1'});assert.equal(a.snapshot(),before)
});
test('combat growth label preserves fractional base values and reports actual multiplier',()=>{
 const a=environment().api;assert.equal(a.classicCombatNumber(2.35,2),'2.35');assert.equal(a.classicGrowthLabel('SPD',2,1),'SPD ×2.0');assert.equal(a.classicGrowthLabel('ATK',1,1),'ATK');
 const e=environment({},false,'?demo=29'),b=e.api;b.dispatch('enter');e.advance(4000);const x=b.battle();assert.ok(e.el('classicSPDLabel').textContent.startsWith('SPD'));assert.ok(Number(e.el('classicSPD').textContent)>0)
});

test('source-backed build comparison matches direct engine without changing state',()=>{
 const a=environment().api;
 for(const n of [1,20,40,60,80,100,3040,10000])for(const mode of ['owned','sample']){
 const s=makeFresh();s.unlocked=n;s.selectedStage=n;s.souls.haste=12;s.souls.tempoPct=10;const before=JSON.stringify(s);
 for(const v of n%100===0?['standard','swarm','onehit','barrier','sprint']:['standard']){
 const q=a.classicSourceComparison(s,mode,v);assert.equal(q.rows.length,8);for(const x of q.rows){
 const c=x.id==='current'?s:a.classicSourceTrialState(s,x,mode).c;
 const expected=run(`(()=>{const b=createBattle(${JSON.stringify(c)},${n},'main',{seed:123,variant:'${v}'});advanceBattle(b,b.limit);return {clear:b.clear,kills:b.kills,count:b.stage.count,elapsed:b.elapsed,peakAtk:b.peakAtk,peakSpeed:b.peakSpeed,maxHit:b.maxHit,damage:b.damageDealt,hits:b.hits,events:b.processedEvents,safetyStop:!!b.safetyStop}})()`);
 assert.equal(JSON.stringify(x.result),JSON.stringify(expected));assert.equal(x.result.safetyStop,false);
 }assert.equal(JSON.stringify(s),before)
 }
 }
});
test('reference compare opens from stage info and is read-only even when selecting hypothetical levels',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('stage-info');a.dispatch('source-compare');assert.ok(e.el('infoContent').innerHTML.includes('原作')||e.el('infoTitle').textContent.includes('原作'));assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,8);a.dispatch('source-mode',{id:'sample'});assert.ok(e.el('infoContent').innerHTML.includes('Lv.50'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);a.dispatch('stage-info');assert.ok(e.el('infoContent').innerHTML.includes('敵HP'))
});
test('source labels cover all 7 weapons and 33 runes without implying numeric fidelity',()=>{
 const a=environment().api;for(const d of run('MONSTERS'))assert.ok(a.classicSourceNote('weapons',d.id).includes('暫定')||a.classicSourceNote('weapons',d.id).includes('現行値'));for(const d of run('SOULS'))assert.ok(a.classicSourceNote('runes',d.id).includes('暫定')||a.classicSourceNote('runes',d.id).includes('未確認'));
 assert.ok(a.classicSourceNote('runes','tempo').includes('0.12'));assert.ok(a.classicSourceNote('runes','flatAtk').includes('個別資料未確認'))
});
test('documented gold rune mechanics match the engine and preserve the battle goal',()=>{
 assert.equal(run(`(()=>{const s=fresh();s.unlocked=3040;s.souls.opening=1;s.souls.timewarp=1;s.souls.shrink=1;s.souls.assassin=1;s.monsters.moss.equip=['opening','timewarp','shrink','assassin','might'];const b=createBattle(s,20,'main',{seed:123}),bare=fresh();bare.unlocked=3040;const c=createBattle(bare,20,'main',{seed:123});return currentSpeed(b,0)>currentSpeed(b,3)&&soulPeriod(b,'burst')<soulPeriod(c,'burst')&&b.enemyWidths[0]<c.enemyWidths[0]&&TRIGGERS.assassin.every===3&&TRIGGERS.assassin.double&&stageData(3040).hp[0]===2500})()`),true)
});

test('farming comparison is bounded, deterministic and excludes first-clear rewards',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=100;s.selectedStage=100;s.souls.opening=10;s.monsters.moss.equip=['might','opening'];s.presets[0]={monster:'moss',equip:['might','opening']};const before=JSON.stringify(s),rows=a.classicFarmComparison(s);assert.ok(rows.length<=24);assert.ok(rows.some(x=>x.n===1));const q=rows.find(x=>x.n===100);assert.equal(q.samples.length,10);assert.equal(q.goldRate,q.samples.reduce((n,x)=>n+x.gold,0)*60/q.samples.reduce((n,x)=>n+x.elapsed,0));assert.equal(q.fast,q.samples.every(x=>x.clear&&x.elapsed<=3+1e-9&&!x.safetyStop));assert.equal(JSON.stringify(rows),JSON.stringify(a.classicFarmComparison(s)));assert.equal(JSON.stringify(s),before)
});
test('farming search and sort do not save until explicit area selection',()=>{
 const s=makeFresh();s.unlocked=20;s.selectedStage=20;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('area-open');a.dispatch('farm-open',{id:'area'});assert.ok(e.el('infoDialog').open);assert.ok(e.el('infoContent').innerHTML.includes('data-farm-area="1"'));a.dispatch('farm-sort',{id:'gold'});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);a.dispatch('farm-select',{id:'21'});assert.equal(a.snapshot(),before);a.dispatch('farm-select',{id:'1'});assert.equal(a.state().selectedStage,1);assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).selectedStage,1);assert.equal(e.el('infoDialog').open,false)
});
test('failed AREA save does not change selection or close dialog',()=>{
 const s=makeFresh();s.unlocked=20;s.selectedStage=20;const e=environment({'soul_rush_classic_v9':s},true),a=e.api;a.dispatch('enter');const before=a.snapshot();a.dispatch('area-open');e.el('areaInput').value='1';a.dispatch('area-go');assert.equal(a.snapshot(),before);assert.ok(e.el('areaDialog').open);assert.ok(e.el('areaError').textContent.includes('保存'));a.dispatch('farm-open',{id:'area'});a.dispatch('farm-select',{id:'1'});assert.equal(a.snapshot(),before);assert.ok(e.el('infoDialog').open)
});

test('growth forecasts agree with sequential engine purchases and never mutate inventory',()=>{
 const a=environment().api;for(const kind of ['character','soul'])for(const d of run(kind==='character'?'MONSTERS':'SOULS'))for(const lv of [1,5,56,100,Number.MAX_SAFE_INTEGER-1,Number.MAX_SAFE_INTEGER]){
 const s=run(`(()=>{const s=fresh(),id='${d.id}';if('${kind}'==='character'){if(!s.monsters[id])grantCharacter(s,id);s.monsters[id].level=${lv};s.monsters[id].duplicates=1000}else{s.souls[id]=${lv};s.copies[id]=1000}s.money=1000000;return s})()`),before=JSON.stringify(s),p=a.classicUpgradePlan(s,kind,d.id),actual=run(`(()=>{const s=${before},id='${d.id}';let n=0;while(n<10&&${kind==='character'?'upgradeCharacter':'purchaseSoul'}(s,id))n++;return {n,money:s.money,copies:${kind==='character'?'s.monsters[id].duplicates':'s.copies[id]||0'}}})()`);
 assert.equal(p.affordable,actual.n);if(actual.n){assert.equal(p.rows[actual.n-1].gold,s.money-actual.money);assert.equal(p.rows[actual.n-1].copies,1000-actual.copies)}assert.equal(JSON.stringify(s),before)
 }
});
test('earned rune ready marker refreshes after upgrade and save failure preserves inventory',()=>{
 const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),id=r.loot[0].id,s=a.state();s.money=100000;s.copies[id]=s.souls[id]+1;a.renderResult(r);assert.ok(a.classicRewardUpgradeReady(s,r).runes.includes(id));assert.ok(e.el('scatter').innerHTML.includes('data-ready="1"'));const before=a.snapshot(),original=JSON.stringify(r);a.dispatch('loot-inspect',{id});assert.ok(e.el('infoContent').innerHTML.includes('classic-growth-plan'));assert.equal(a.snapshot(),before);a.dispatch('loot-upgrade',{id});assert.equal(a.state().souls[id],s.souls[id]+1);assert.ok(!a.classicRewardUpgradeReady(a.state(),r).runes.includes(id));assert.equal(JSON.stringify(a.result()),original)
});
function stage70RewardFixture(){
 const s=run("(()=>{const s=fresh();s.unlocked=70;s.selectedStage=70;s.money=1000000;s.monsters.moss.level=1000;s.souls.might=1000;s.souls.haste=100;s.monsters.moss.equip=['might','haste'];for(const d of MONSTERS.filter(x=>x.id!=='moss'))grantCharacter(s,d.id);capturePreset(s);return s})()"),e=environment({'soul_rush_classic_v9':s}),a=e.api;
 a.dispatch('enter');a.dispatch('start');e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true);const id=a.result().chest.find(x=>x.kind==='character').id;return {e,a,id}
}
test('first clear weapon chest can be inspected and upgraded once without granting duplicate rewards',()=>{
 const {e,a,id}=stage70RewardFixture(),before=a.snapshot(),r=JSON.stringify(a.result()),s=a.state(),lv=s.monsters[id].level,money=s.money;
 assert.ok(e.el('bossChest').innerHTML.includes('data-action="loot-weapon"'));a.dispatch('loot-weapon',{id});assert.equal(a.snapshot(),before);assert.ok(e.el('infoContent').innerHTML.includes('classic-growth-plan'));assert.ok(a.classicRewardUpgradeReady(s,a.result()).weapons.includes(id));
 a.dispatch('loot-weapon-upgrade',{id});assert.equal(a.state().monsters[id].level,lv+1);assert.equal(a.state().money,money-150);assert.equal(a.state().monsters[id].duplicates,0);assert.equal(JSON.stringify(a.result()),r);const upgraded=a.snapshot();a.dispatch('loot-weapon-upgrade',{id});assert.equal(a.snapshot(),upgraded);a.dispatch('loot-weapon-gear',{id});assert.equal(a.scene(),'characters');assert.equal(e.el('classicWeaponDetail').hidden,false);assert.equal(a.state().active,'moss')
});
test('weapon reward actions reject pending, unrelated and failed transactions',()=>{
 const {e,a,id}=stage70RewardFixture(),other=run('MONSTERS.map(x=>x.id)').find(x=>x!==id),before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('loot-weapon-upgrade',{id:other});assert.equal(a.snapshot(),before);a.result().pendingSave=true;a.dispatch('loot-weapon',{id});assert.ok(e.el('infoContent').innerHTML.includes('disabled'));a.dispatch('loot-weapon-upgrade',{id});a.dispatch('loot-weapon-gear',{id});assert.equal(a.snapshot(),before);a.result().pendingSave=false;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('loot-weapon-upgrade',{id});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});

test('screen feedback is clipped to visible bounds and never invents offscreen hits',()=>{
 const a=environment().api,arena={left:100,top:50,width:320,height:200},rect=(left,top,width=40,height=60)=>({left,top,width,height});
 assert.equal(a.classicScreenImpact(arena,rect(10,70)),null);assert.equal(a.classicScreenImpact(arena,rect(420,70)),null);assert.equal(a.classicScreenImpact(arena,rect(200,250)),null);
 const p=a.classicScreenImpact(arena,rect(80,60));assert.equal(p.x,10);assert.equal(p.width,20);
 const visuals=[{special:false,hits:[{i:0,actual:3,blocked:0,killed:false},{i:1,actual:0,blocked:1,killed:false},{i:2,actual:1,blocked:0,killed:true},{i:3,actual:0,blocked:0,killed:false}]}];
 const q=a.classicFeedbackPlan(visuals,i=>i===0?null:a.classicScreenImpact(arena,rect(130+i*40,90)));assert.equal(JSON.stringify(q.map(r=>r.i)),'[1,2]');assert.equal(a.classicDamageLabel(q[0].g),'BLOCK');assert.equal(a.classicDamageLabel(q[1].g),'1');assert.equal(a.classicDamageLabel({actual:.01,blocked:0}),'<0.1');
 assert.equal(a.classicFeedbackPlan(visuals,()=>p,1)[0].i,2);
});
test('parallax follows position and does not advance while paused',()=>{
 const a=environment().api;assert.equal(a.classicBackdropAt(52).road,0);assert.equal(a.classicBackdropAt(1200).near,0);assert.equal(a.classicBackdropAt(3000).far,0);
 const e=environment({},false,'?demo=29'),b=e.api;b.dispatch('enter');e.advance(3500);assert.ok(e.el('arena').style['--city-near-x'].endsWith('px'));assert.ok(['run','attack','goal','end'].includes(e.el('fighter').dataset.pose));b.pauseBattle();const before=e.el('arena').style['--city-near-x'];e.advance(2000);assert.equal(e.el('arena').style['--city-near-x'],before)
});
test('standard and low effects have explicit visibility rules and reduced motion override',()=>{
 assert.ok(html.includes('.arena[data-fx="normal"] .damage-text{display:block!important'));
 assert.ok(html.includes('.arena[data-fx="normal"] .spell-fx{display:block!important'));
 assert.ok(html.includes('.arena[data-fx="low"] .classic-hit-spark{display:none!important'));
});

test('seven weapon grip rigs have distinct geometry and all helmets retain their art',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)');assert.equal(new Set(ids.map(id=>JSON.stringify(a.classicRiderRig(id)))).size,7);
 for(const id of ids){const p=a.classicRiderRig(id),art=a.classicHeldWeapon(id);assert.ok(art.includes('translate(85 63)'));assert.ok(art.includes('translate('+(-p.x)+' '+(-p.y)+')'));assert.ok(a.riderArt(id).includes('class="rider-arm"'))}
 for(const id of run('ORNAMENTS.map(x=>x.id)'))assert.equal(a.riderArt('moss',id).includes('rider-helmet-mark'),id!=='none');
});
test('rider pose only responds to real attacks and is deterministic and bounded',()=>{
 const a=environment().api;const b=run("createBattle(fresh(),1,'main',{seed:123})");b.elapsed=.5;b.visuals=[];const m={moving:false,time:0};assert.equal(a.classicRiderPose(b,m).arm,0);b.visuals=[{source:'spark',special:true,t:.5}];assert.equal(a.classicRiderPose(b,m).arm,0);b.visuals.push({source:'normal',special:false,t:.5});const q=a.classicRiderPose(b,m);assert.equal(q.phase,'attack');assert.ok(q.arm>0);assert.equal(JSON.stringify(q),JSON.stringify(a.classicRiderPose(b,m)));assert.equal(a.classicRiderPose(b,m,false).arm,0);b.elapsed=10;assert.equal(a.classicRiderPose(b,m).arm,0);const r=a.classicRiderPose(b,{moving:true,time:.03125});assert.ok(Math.abs(r.legA)>0);assert.equal(r.legA,-r.legB);b.done=true;assert.equal(a.classicRiderPose(b,m).phase,'end');
});
test('rider motion freezes on pause and remains off with low effects',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(4000);const f=e.el('fighter');assert.ok(f.innerHTML.includes('rider-arm'));assert.ok(f.style['--rig-arm'].endsWith('deg'));a.pauseBattle();const before=JSON.stringify(f.style);e.advance(3000);assert.equal(JSON.stringify(f.style),before);a.dispatch('fx-mode');a.updateBattle();assert.equal(f.style['--rig-arm'],'0.000deg');assert.equal(f.style['--rig-legA'],'0.000deg');
});

test('enemy art roles remain distinct and use actual simulation width',()=>{
 const a=environment().api,rows=[['s',0,null,'normal'],['s',0,'swarm','swarm'],['xxl',0,'standard','heavy'],['xxl',0,'onehit','threshold'],['xxl',0,'sprint','sprint'],['xxl',0,'barrier','shield'],['s',1,'barrier','seal']];
 const art=rows.map(([size,i,kind,role])=>{assert.equal(a.classicEnemyRole(size,i,kind),role);const x=a.roadEnemyArt(size,i,kind);assert.ok(x.includes('data-art-role="'+role+'"'));return x});assert.equal(new Set(art).size,7);
});
test('enemy reactions depend on actual hit records and expire in combat time',()=>{
 const a=environment().api,b=run("createBattle(fresh(),1,'main',{seed:123})");b.elapsed=1;b.visuals=[{t:.9,buff:false,hits:[{i:0,actual:1,blocked:0,killed:false}]},{t:1,buff:false,hits:[{i:1,actual:0,blocked:1,killed:false},{i:2,actual:0,blocked:0,killed:false}]}];
 const r=a.classicEnemyReactions(b);assert.equal(r.size,2);assert.equal(a.classicEnemyPose(b,0,r.get(0)).reaction,'hit');assert.equal(a.classicEnemyPose(b,1,r.get(1)).reaction,'block');
 b.hp[0]=0;b.visuals.push({t:1,buff:false,hits:[{i:0,actual:1,blocked:0,killed:true}]});const death=a.classicEnemyReactions(b).get(0);assert.equal(a.classicEnemyPose(b,0,death).fade,true);assert.equal(a.classicEnemyPose(b,0,death,false).fade,false);b.elapsed=1.3;assert.equal(a.classicEnemyPose(b,0,death).reaction,'dead');assert.equal(a.classicEnemyPose(b,1,r.get(1)).reaction,'idle');
});
test('enemy reaction display remains read-only and respects reduced effects',()=>{
 const a=environment().api,b=run("createBattle(fresh(),1,'main',{seed:123})");b.elapsed=1;const hit={t:.95,actual:1,blocked:0,killed:false},before=JSON.stringify(b);assert.equal(a.classicEnemyPose(b,0,hit,false).scale,1);assert.equal(JSON.stringify(a.classicEnemyPose(b,0,hit)),JSON.stringify(a.classicEnemyPose(b,0,hit)));assert.equal(JSON.stringify(b),before);
});

test('audio cues have seven unique weapons and are derived from real events',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)');assert.equal(new Set(ids.map(id=>JSON.stringify(a.classicCueNotes('hit',id)))).size,7);
 const normal={special:false,buff:false,hits:[{actual:4,blocked:0,killed:true}]},block={special:false,buff:false,hits:[{actual:0,blocked:1,killed:false}]},rune={source:'spark',special:true,buff:false,hits:[{actual:3,blocked:0,killed:false}]};
 assert.equal(JSON.stringify(a.classicAudioPlan([],0,'moss')),'[]');
 assert.equal(JSON.stringify(a.classicAudioPlan([normal],0,'fang').map(x=>x.kind)),'["hit","kill"]');
 assert.equal(JSON.stringify(a.classicAudioPlan([block,rune,normal],1,'fang').map(x=>x.kind)),'["loot","block"]');
 assert.equal(a.classicAudioPlan([rune],0,'fang')[0].detail,'bolt');
 assert.equal(a.classicAudioPlan([{source:'spark',special:true,hits:[]}],0,'fang').length,0)
});
test('synth caps voices, rate limits per channel and cancels scheduled sounds on mute or hide',()=>{
 const e=environment(),a=e.api,created=[],param=()=>({setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}),ctx={state:'running',currentTime:0,destination:{},createGain(){return {gain:param(),connect(){},disconnect(){}}},createOscillator(){const o={frequency:param(),connect(){},disconnect(){},start(){},stop(){this.stopped=true}};created.push(o);return o}};
 a.audioTestContext(ctx);assert.equal(a.playSound('hit','moss'),true);assert.equal(a.playSound('hit','fang'),false);ctx.currentTime=.2;assert.equal(a.playSound('hit','fang'),true);
 for(let i=0;i<20;i++)a.playSound('upgrade');assert.ok(a.voiceCount()<=12);created[0].onended();assert.ok(a.voiceCount()<12);a.dispatch('sound');assert.equal(a.voiceCount(),0);assert.equal(a.playSound('hit','moss'),false);a.dispatch('sound');e.context.document.hidden=true;a.syncMusic();assert.equal(a.voiceCount(),0);assert.equal(a.playSound('loot'),false)
});
test('music follows main, arena and gift combat, independently of visual effects',()=>{
 const a=environment().api;assert.equal(a.classicMusicProfile('terminal',false,false,false,true).track,'guild');assert.equal(a.classicMusicProfile('terminal',true,false,false,true).track,'battle');assert.equal(a.classicMusicProfile('battle',false,false,false,true).volume,.12);assert.equal(a.classicMusicProfile('battle',false,true,false,true).playing,false);assert.equal(a.classicMusicProfile('terminal',false,false,true,true).playing,false);assert.equal(a.classicMusicProfile('terminal',false,false,false,false).playing,false)
});

test('returning from earned rune gear preserves the settled result and does not grant rewards again',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),id=r.loot[0].id,before=a.snapshot(),report=JSON.stringify(r),store=JSON.stringify([...e.storage]);
 a.dispatch('loot-inspect',{id});a.dispatch('loot-gear',{id});assert.equal(a.scene(),'souls');assert.equal(a.classicHasRewardReturn(),true);assert.equal(e.el('backBtn').dataset.action,'gear-back');assert.equal(e.el('app').dataset.rewardReturn,'1');assert.ok(e.el('headerTitle').innerHTML.includes('報酬 › 装備'));
 a.dispatch('characters');assert.equal(a.scene(),'characters');assert.equal(a.classicHasRewardReturn(),true);a.dispatch('gear-back');assert.equal(a.scene(),'result');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify(a.result()),report);assert.equal(JSON.stringify([...e.storage]),store);
 a.dispatch('home');a.dispatch('characters');assert.equal(a.classicHasRewardReturn(),false);assert.equal(e.el('backBtn').dataset.action,'home');a.dispatch('home');assert.equal(a.scene(),'terminal');
});
test('next area only launches after a successful area save, stale result commands are rejected',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true);
 const before=a.snapshot(),report=JSON.stringify(a.result()),store=JSON.stringify([...e.storage]),old=e.context.localStorage.setItem;
 e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('next');assert.equal(a.scene(),'result');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify(a.result()),report);assert.equal(JSON.stringify([...e.storage]),store);
 e.context.localStorage.setItem=old;a.dispatch('next');assert.equal(a.scene(),'battle');assert.equal(a.battle().stage.n,2);assert.equal(a.state().selectedStage,2);assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).selectedStage,2);
 e.advance(30000);a.dispatch('home');const saved=a.snapshot();a.dispatch('retry');a.dispatch('next');assert.equal(a.scene(),'terminal');assert.equal(a.snapshot(),saved);
});
test('failed area dropdown save resets the visible selection to the persisted area',()=>{
 const s=makeFresh();s.unlocked=20;s.selectedStage=20;const e=environment({'soul_rush_classic_v9':s},true),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]);e.el('stageSelect').value='1';e.events.get('stageSelect:change')();assert.equal(e.el('stageSelect').value,'20');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
});
test('scene changes close stale dialogs and pending reward cannot launch another battle',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('shop-open');assert.equal(e.el('shopDialog').open,true);a.dispatch('characters');assert.equal(e.el('shopDialog').open,false);a.dispatch('home');a.dispatch('start');e.advance(30000);const r=a.result(),before=a.snapshot();r.pendingSave=true;assert.equal(a.startBattle(),false);a.dispatch('next');a.dispatch('retry');a.dispatch('home');assert.equal(a.scene(),'result');assert.equal(a.snapshot(),before);assert.equal(a.result(),r);
});

test('battle start and same-AREA retry are blocked when storage is unavailable, demo remains playable',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;
 e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('start');assert.equal(a.scene(),'terminal');assert.equal(a.battle(),null);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);assert.equal(e.el('saveWarning').hidden,false);
 e.context.localStorage.setItem=write;a.dispatch('start');e.advance(30000);assert.equal(a.scene(),'result');const saved=a.snapshot(),r=a.result(),settled=JSON.stringify([...e.storage]);e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('retry');assert.equal(a.scene(),'result');assert.equal(a.result(),r);assert.equal(a.snapshot(),saved);assert.equal(JSON.stringify([...e.storage]),settled);
 e.context.localStorage.setItem=write;a.dispatch('retry');assert.equal(a.scene(),'battle');assert.equal(a.battle().stage.n,r.stage);
 const demo=environment({},true,'?demo=29');demo.api.dispatch('enter');assert.equal(demo.api.scene(),'battle');demo.advance(30000);assert.equal(demo.api.result().clear,true);assert.equal(demo.storage.size,0);
});
test('NEW marker is not lost when acknowledging an acquired rune fails to save',()=>{
 const s=makeFresh();s.souls.haste=1;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});
 const before=a.snapshot(),saved=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('choose-soul',{id:'haste'});assert.equal(e.el('soulDetail').hidden,false);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);assert.equal(e.el('classicGearNew').hidden,false);assert.equal(e.el('saveWarning').hidden,false);
 e.context.localStorage.setItem=write;a.dispatch('choose-soul',{id:'haste'});assert.equal(a.state().newSouls.length,0);assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).newSouls.length,0);assert.equal(e.el('saveWarning').hidden,true);
});
test('settlement retries after write failure grant exactly the same rewards once and survive reload',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');const before=a.snapshot(),store=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};e.advance(30000);
 assert.equal(a.scene(),'result');assert.equal(a.result().pendingSave,true);assert.ok(!a.battle().claimed);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
 const expected=JSON.stringify({...a.result(),pendingSave:false});a.dispatch('retry-settle');assert.equal(a.result().pendingSave,true);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
 e.context.localStorage.setItem=write;a.dispatch('retry-settle');assert.equal(a.result().pendingSave,false);assert.equal(JSON.stringify(a.result()),expected);assert.equal(a.battle().claimed,true);assert.equal(a.state().gems,4);assert.equal(a.state().records[1].attempts,1);const saved=a.snapshot();a.dispatch('retry-settle');assert.equal(a.snapshot(),saved);
 const reload=environment({'soul_rush_classic_v9':e.storage.get('soul_rush_classic_v9')});assert.equal(reload.api.state().money,a.state().money);assert.equal(reload.api.state().gems,4);assert.equal(reload.api.state().records[1].attempts,1);assert.equal(reload.api.state().unlocked,2);
});
test('fixed 320-turn progression audit preserves complete save state and prevents duplicate rewards',()=>{
 const audit="function classicProgressAudit(limit=320){\n let s=fresh(),attempts=0,clears=0,fails=0,upgrades=0,farms=0,stalls=0,gifts=0;const report=[];\n const priorities=['might','haste','opening','rage','tempoPct','spark','burst','assassin','starfall','timewarp','clockatk','tempo','giant','fixedbolt','sniper','shrink'];\n const canonical=v=>v&&typeof v==='object'?(Array.isArray(v)?v.map(canonical):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]))):v;\n for(let turn=0;turn<limit&&s.unlocked<=100;turn++){\n  const n=s.unlocked;if(turn%40===0){if(claimDailyGift(s,20000+Math.floor(turn/40)))gifts++}\n  const area=stalls>=4?Math.max(1,n-2):n;if(area!==n)farms++;\n  const p=[{monster:s.active,equip:s.monsters[s.active].equip},...BALANCE_MASTER.buildTemplates.map(t=>suggestedBuild(s,t.id))];\n  for(const id of priorities)while(purchaseSoul(s,id))upgrades++;\n  const options=trialOptions(s,area),rank=p.map(v=>({v,b:simulateBuild(s,v,area,options)})).filter(x=>x.b).sort((a,b)=>Number(b.b.clear)-Number(a.b.clear)||b.b.kills-a.b.kills||b.b.damageDealt-a.b.damageDealt||b.b.maxHit-a.b.maxHit||a.b.elapsed-b.b.elapsed);\n  const v=rank[0].v;selectCharacter(s,v.monster);s.monsters[v.monster].equip=v.equip.slice();capturePreset(s);\n  const b=createBattle(s,area,'main',options);advanceBattle(b,b.limit);const r=applyResult(s,b);attempts++;\n  if(!r||applyResult(s,b)!==null)throw Error('duplicate settlement '+area);\n  if(r.clear)clears++;else fails++;\n  if(area===n){if(r.clear){stalls=0;if([1,10,20,40,60,70,80,100].includes(n))report.push({n,attempts,money:s.money,gems:s.gems,runes:Object.keys(s.souls).length,weapon:s.active})}else stalls++}else stalls=0;\n  const normalized=parseBackup(JSON.stringify(s));\n  if(JSON.stringify(canonical(s))!==JSON.stringify(canonical(normalized)))throw Error('save mismatch at '+area);\n  s=normalized;\n }return {attempts,clears,fails,upgrades,farms,gifts,unlocked:s.unlocked,report,money:s.money,gems:s.gems};\n}",r=run(audit+'\nclassicProgressAudit()');
 assert.equal(r.attempts,320);assert.equal(r.unlocked,60);assert.equal(r.clears,79);assert.equal(r.fails,241);assert.equal(r.upgrades,111);assert.equal(r.farms,49);assert.equal(r.gifts,8);
 assert.equal(JSON.stringify(r.report.map(x=>x.n)),JSON.stringify([1,10,20,40]));assert.equal(r.money,1048944);assert.equal(r.gems,268);
});
