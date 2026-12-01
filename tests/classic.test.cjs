const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {test}=require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'../classic/index.html'),'utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const run=code=>vm.runInNewContext(engine+'\n'+code,{console});

const ui=html.match(/<script id="ui">([\s\S]*?)<\/script>/)[1];
const makeFresh=()=>run('fresh()');
function environment(seed={},writeFail=false,search='',extra={}){
 const storage=new Map(Object.entries(seed).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)])),nodes=new Map(),frames=new Map(),events=new Map();let now=0,seq=0;
 function ensure(id=''){if(id&&nodes.has(id))return nodes.get(id);const cls=new Set(),el={id,hidden:false,disabled:false,open:false,style:{setProperty(k,v){this[k]=String(v)}},dataset:{},children:[],scrollLeft:0,scrollTop:0,value:'',textContent:'',files:[],classList:{add(k){cls.add(k)},remove(k){cls.delete(k)},contains(k){return cls.has(k)},toggle(k,v){if(v)cls.add(k);else cls.delete(k)}},getBoundingClientRect(){return {left:0,top:0,width:320,height:220}},setAttribute(){},removeAttribute(){},addEventListener(k,fn){events.set(id+':'+k,fn)},querySelectorAll(s){return s==='.character-card'?Array.from({length:7},()=>({scrollIntoView(){}})):[]},appendChild(x){x.remove();this.children.push(x);x.parentNode=this},remove(){if(this.parentNode){const a=this.parentNode.children,i=a.indexOf(this);if(i>=0)a.splice(i,1);this.parentNode=null}},showModal(){this.open=true},close(){this.open=false},select(){},click(){}};let str='';Object.defineProperty(el,'innerHTML',{get(){return str},set(v){str=String(v);for(const m of str.matchAll(/\bid="([^"]+)"/g))ensure(m[1]);if(!str)el.children=[]}});if(id)nodes.set(id,el);return el}
 for(const m of html.slice(0,html.indexOf('<script id="engine">')).matchAll(/\bid="([^"]+)"/g))ensure(m[1]);
 const context={...extra,console,document:{hidden:false,getElementById:id=>nodes.get(id)||null,createElement:()=>ensure(),addEventListener(k,fn){events.set(k,fn)}},localStorage:{getItem:k=>storage.get(k)??null,setItem(k,v){if(writeFail)throw Error('denied');storage.set(k,v)}},location:{protocol:'http:',hostname:'example.test',search},navigator:{},performance:{now:()=>now},requestAnimationFrame(fn){const n=++seq;frames.set(n,fn);return n},cancelAnimationFrame(n){frames.delete(n)},setTimeout:()=>++seq,clearTimeout(){},confirm:()=>true};
 const api=vm.runInNewContext(engine+'\n'+ui+'\n({classicAreaPicker,classicReadyRunes,classicRuneActionAllowed,classicBossWav,classicModeWav,classicClockAudioPlan,classicFreshLoot,classicMusicSource,classicAudioMix,classicAdjustAudio,audioLevels:()=>({...audioMix}),audioTrack:()=>musicTrack,classicUpgradeChange,classicUpgradeTransaction,classicUpgradeReceiptModel,classicUpgradeReceiptHtml,classicSceneTransition,classicRewardReceipt,classicRareRewards,classicBossMilestone,classicOpenedChestArt,classicRegionLayer,classicRegionDetails,classicBossSignal,classicBossOrnament,weaponArt,classicWeaponPortrait,classicWeaponPortraitFit,classicWeaponIdentity,classicWeaponFinish,classicRuneSymbol,classicRuneInk,classicRuneTriggerKind,classicRuneTriggerStamp,classicWeaponMaterial,runeFrame,classicHelmetShell,classicHelmetDetail,classicHelmetCollection,ornamentIcon,classicHomePresentation,classicHomePreview,classicHomePreviewArt,classicInventoryNew,classicResultPresentation,classicResultSources,classicResultReceiptHtml,classicResultCrest,classicLootFilterModel,classicLootLayout,classicTitleArtwork,classicWeaponStroke,classicDefeatGlyph,classicRuneCueDetail,classicSweepEffects,takeEffect,resetEffects,fxPool:()=>({active:fxActive.size,free:fxFree.length,created:fxCreated}),classicPresentationEvents,classicRuneFxLabel,classicRuneFxArt,classicLiveRange,classicActualTrace,classicRuneSpec,classicRuneSpecHtml,classicGiftStatus,classicGiftFrame,classicGiftTrack,classicGiftLiveHtml,classicPaintGiftFrame,giftEnemyArt,classicShopValue,classicSupplyCard,classicArenaTrack,classicArenaTrackHtml,classicGiftTiles,classicGiftBadge,classicArenaStakes,classicArenaStakesHtml,classicArenaFrame,classicArenaMotion,classicArenaLiveHtml,classicPaintArenaFrame,classicArenaOutcome,classicArenaOutcomeHtml,classicSpeedGrowth,classicSpeedGrowthDetail,classicRandomBossComparison,classicPresetComparison,classicPresetOutcome,classicPresetPhase,classicPresetMetric,classicPresetCard,classicSprintReport,classicSprintText,classicBarrierReport,classicBarrierText,classicBarrierSeals,classicBarrierDetail,classicHasRewardReturn,classicResultStage,classicCueNotes,classicAudioPlan,classicMusicProfile,playSound,stopClassicSounds,syncMusic,voiceCount:()=>classicVoices.size,audioTestContext:x=>{audioContext=x;soundEnabled=true;musicUnlocked=true},classicEnemyRole,classicEnemyAmbient,classicEnemyAccent,classicEnemyDetailPose,classicEnemyFragments,classicEnemyPose,classicEnemyReactions,classicBossMoment,classicBossMomentArt,classicEnemyHealthState,classicStageCard,roadEnemyArt,classicRiderRig,classicGaitPose,classicRiderPose,classicRiderMotion,classicRiderJoints,classicMaterialBar,classicGearUpgradeState,classicRuneTiming,classicRuneFilterCounts,classicWeaponTile,classicRuneTile,classicHeldWeapon,riderArt,classicScreenImpact,classicEffectGeometry,classicImpactPosition,classicFeedbackPlan,classicDamageLabel,classicBackdropAt,classicBackdropPose:b=>classicBackdropAt(movementAt(b).position,classicWorldScale()),classicUpgradePlan,classicRewardUpgradeReady,classicFarmCandidates,classicFarmTrial,classicFarmComparison,classicFarmSort,classicSourceTrialState,classicSourceComparison,classicSourceAudit,classicSourceAuditRun,classicSourceNote,classicSlotContext,classicCombatNumber,classicGrowthLabel,soulIcon,classicRewardGroups,classicShopReceiptModel,classicShopReceiptHtml,classicArenaModel,classicStageModel,classicBossRole,classicBossDefense,classicBattleHudModel,classicGoalModel,classicGoalArt,classicBattleCrateArt,classicImpactGlyph,classicImpactPlan,classicWeaponFxPlan,classicWeaponFxArt,classicFieldFxPlan,classicFieldFxArt,classicSummonPlan,classicSummonArt,classicSummonActor,classicTakePriorityEffect,classicRuneTrial,classicRuneTrialState,classicGaugeState,classicRuneSocketState,classicWeaponPulseState,classicRangeModel,classicRangeDiagram,classicFitGeometry,classicSocketPositions,dispatch,showScene,startBattle,pauseBattle,resumeBattle,abortBattle,settleBattle,updateBattle,renderResult,openSoul,selectPreset,seed:x=>{state=x},state:()=>state,battle:()=>battle,result:()=>resultData,scene:()=>scene,paused:()=>paused,running:()=>running,protect:()=>protectSave,snapshot:()=>JSON.stringify(state)})',context);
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


test('classic inventory displays actual level, equipped check, lock and material readiness',()=>{const s=makeFresh();s.souls.haste=1;s.copies.haste=2;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');assert.equal(e.el('classicGearNew').hidden,false);a.dispatch('slot',{index:'1'});const g=e.el('soulGrid').innerHTML;assert.ok(g.includes('LEVEL 1'));assert.ok(g.includes('classic-equipped'));assert.ok(g.includes('classic-lock'));assert.ok(g.includes('data-upgrade="gold"'));assert.ok(g.includes('class="classic-material-marker"'));assert.ok(!g.includes('classic-copies ready'));assert.ok(g.includes('classic-tile-new'));a.dispatch('choose-soul',{id:'haste'});assert.equal(e.el('classicGearNew').hidden,true);a.dispatch('equip-soul');assert.ok(a.state().monsters.moss.equip.includes('haste'));assert.equal((e.el('soulGrid').innerHTML.match(/class="classic-equipped"/g)||[]).length,2)});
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
 const a=environment().api,ids=run('SOULS.map(x=>x.id)'),symbols=ids.map(id=>{const symbol=a.classicRuneSymbol(id),art=a.soulIcon(id);assert.ok(symbol&&art.includes('data-symbol="'+id+'"')&&art.includes(symbol));return symbol});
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
 const q=a.classicSourceComparison(s,mode,v);assert.equal(q.rows.length,15);for(const x of q.rows){
 const c=x.id==='current'?s:a.classicSourceTrialState(s,x,mode).c;
 const expected=run(`(()=>{const b=createBattle(${JSON.stringify(c)},${n},'main',{seed:123,variant:'${v}'});advanceBattle(b,b.limit);return {clear:b.clear,kills:b.kills,count:b.stage.count,elapsed:b.elapsed,peakAtk:b.peakAtk,peakSpeed:b.peakSpeed,maxHit:b.maxHit,damage:b.damageDealt,hits:b.hits,events:b.processedEvents,safetyStop:!!b.safetyStop}})()`);
 assert.equal(JSON.stringify(x.result),JSON.stringify(expected));assert.equal(x.result.safetyStop,false);
 }assert.equal(JSON.stringify(s),before)
 }
 }
});
test('reference compare opens from stage info and is read-only even when selecting hypothetical levels',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('stage-info');a.dispatch('source-compare');assert.ok(e.el('infoContent').innerHTML.includes('原作')||e.el('infoTitle').textContent.includes('原作'));assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,15);a.dispatch('source-mode',{id:'sample'});assert.ok(e.el('infoContent').innerHTML.includes('Lv.50'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);a.dispatch('stage-info');assert.ok(e.el('infoContent').innerHTML.includes('敵HP'))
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

test('barrier remains immune until all three rear targets die for every weapon and barrier variant',()=>{assert.equal(run("(()=>{let cases=0;for(const d of MONSTERS)for(const n of [60,160,100,10000]){const s=fresh();s.unlocked=n;grantCharacter(s,d.id);s.active=d.id;const b=createBattle(s,n,'main',{seed:123,variant:'barrier'}),hp=b.hp[0];for(const i of [1,2,3]){sourceHit(b,'normal',0,hp*100);if(b.hp[0]!==hp||!barrierLocked(b))throw Error('shield');sourceHit(b,'normal',i,b.hp[i]*2)}if(barrierLocked(b)||b.kills!==3)throw Error('unlock');sourceHit(b,'normal',0,hp*2);if(b.hp[0]!==0||b.kills!==4||b.blockedHits!==3)throw Error('clear');cases++}return cases})()"),28)});
test('barrier report distinguishes three seals, remaining hp, goal and clear without changing battle',()=>{
 const a=environment().api,b=run("(()=>{const s=fresh();s.unlocked=60;return createBattle(s,60,'main',{seed:123})})()");const before=JSON.stringify(b),q=a.classicBarrierReport(b);
 assert.equal(q.locked,true);assert.equal(q.remaining,3);assert.equal(q.front.pct,100);assert.equal(JSON.stringify(b),before);assert.ok(a.classicBarrierSeals(q).includes('data-hp-pct="100"'));
 b.hp[1]=0;b.hp[2]=.1;const partial=a.classicBarrierReport(b);assert.equal(partial.remaining,2);assert.equal(partial.seals[1].pct,1);assert.ok(a.classicBarrierText(partial).includes('1/3'));
 b.hp[2]=0;b.hp[3]=0;b.hp[0]=10;assert.equal(a.classicBarrierReport(b).phase,'unlocked');assert.ok(a.classicBarrierDetail(a.classicBarrierReport(b)).includes('障壁HP残り'));b.hp[0]=0;assert.equal(a.classicBarrierReport(b).phase,'goal');b.clear=true;assert.equal(a.classicBarrierReport(b).phase,'clear');
});
test('live barrier seal health and settled result details follow engine and do not save on inspection',()=>{
 const e=environment({},false,'?demo=60'),a=e.api;a.dispatch('enter');assert.ok(e.el('bossSeals').innerHTML.includes('data-seal="3"'));e.advance(30000);assert.equal(a.scene(),'result');const r=a.result();assert.equal(r.barrier.phase,'clear');assert.equal(r.barrier.remaining,0);assert.ok(e.el('resultHead').innerHTML.includes('障壁突破・ゴール到達'));const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('battle-detail');assert.ok(e.el('infoContent').innerHTML.includes('classic-barrier-detail'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});
test('arena weapon collection breaks the progression audit AREA60 barrier without balance changes',()=>{
 const source="function classicProgressAudit(limit=320){\n let s=fresh(),attempts=0,clears=0,fails=0,upgrades=0,farms=0,stalls=0,gifts=0;const report=[];\n const priorities=['might','haste','opening','rage','tempoPct','spark','burst','assassin','starfall','timewarp','clockatk','tempo','giant','fixedbolt','sniper','shrink'];\n const canonical=v=>v&&typeof v==='object'?(Array.isArray(v)?v.map(canonical):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]))):v;\n for(let turn=0;turn<limit&&s.unlocked<=100;turn++){\n  const n=s.unlocked;if(turn%40===0){if(claimDailyGift(s,20000+Math.floor(turn/40)))gifts++}\n  const area=stalls>=4?Math.max(1,n-2):n;if(area!==n)farms++;\n  const p=[{monster:s.active,equip:s.monsters[s.active].equip},...BALANCE_MASTER.buildTemplates.map(t=>suggestedBuild(s,t.id))];\n  for(const id of priorities)while(purchaseSoul(s,id))upgrades++;\n  const options=trialOptions(s,area),rank=p.map(v=>({v,b:simulateBuild(s,v,area,options)})).filter(x=>x.b).sort((a,b)=>Number(b.b.clear)-Number(a.b.clear)||b.b.kills-a.b.kills||b.b.damageDealt-a.b.damageDealt||b.b.maxHit-a.b.maxHit||a.b.elapsed-b.b.elapsed);\n  const v=rank[0].v;selectCharacter(s,v.monster);s.monsters[v.monster].equip=v.equip.slice();capturePreset(s);\n  const b=createBattle(s,area,'main',options);advanceBattle(b,b.limit);const r=applyResult(s,b);attempts++;\n  if(!r||applyResult(s,b)!==null)throw Error('duplicate settlement '+area);\n  if(r.clear)clears++;else fails++;\n  if(area===n){if(r.clear){stalls=0;if([1,10,20,40,60,70,80,100].includes(n))report.push({n,attempts,money:s.money,gems:s.gems,runes:Object.keys(s.souls).length,weapon:s.active})}else stalls++}else stalls=0;\n  const normalized=parseBackup(JSON.stringify(s));\n  if(JSON.stringify(canonical(s))!==JSON.stringify(canonical(normalized)))throw Error('save mismatch at '+area);\n  s=normalized;\n }return {state:s,attempts,clears,fails,upgrades,farms,gifts,unlocked:s.unlocked,report,money:s.money,gems:s.gems};\n}\nfunction classicBarrierAudit(){\n const s=classicProgressAudit().state;s.selectedStage=60;const startGems=s.gems,obtained=[],wins=[],before=optimizeOwnedBuild(s,60).best[0];\n for(let j=0;j<2;j++){\n  if(!arenaEnter(s,(123+Math.imul(j,2654435761))>>>0))throw Error('arena entry');\n  while(s.arena&&s.arena.wins<10){\n   const candidates=[{monster:s.active,equip:s.monsters[s.active].equip},...BALANCE_MASTER.buildTemplates.map(t=>suggestedBuild(s,t.id))];\n   const best=candidates.map(p=>{const c=JSON.parse(JSON.stringify(s));applyOptimizedBuild(c,p);return {p,r:arenaDuel(c)}}).filter(x=>x.r?.win).sort((a,b)=>a.r.elapsed-b.r.elapsed)[0];\n   if(!best)break;applyOptimizedBuild(s,best.p);if(!arenaFight(s).win)throw Error('arena duel mismatch');\n  }\n  const r=arenaClaim(s);if(!r||r.wins!==10)throw Error('ten wins');wins.push(r.wins);obtained.push(...r.items.filter(x=>x.kind==='character').map(x=>x.id));\n  if(arenaClaim(s)!==null)throw Error('duplicate arena claim');\n }\n const p={monster:'wyrm',equip:['timewarp','clockatk','might','sniper','shrink']};if(!applyOptimizedBuild(s,p))throw Error('illegal build');\n const b=createBattle(s,60,'main',trialOptions(s,60));let unlock=null;\n for(let t=.01;t<=b.limit+.01&&!b.done;t+=.01){advanceBattle(b,Math.min(t,b.limit));if(barrierLocked(b)&&b.hp[0]!==b.stage.hp[0])throw Error('shield damage');if(unlock===null&&!barrierLocked(b))unlock=b.elapsed}\n if(!b.clear||b.kills!==4||unlock===null)throw Error('barrier not cleared');\n const r=applyResult(s,b);if(!r.clear||s.unlocked!==61||applyResult(s,b)!==null)throw Error('settlement');\n return {before:{clear:before.clear,kills:before.kills,remaining:before.remaining},wins,obtained,cost:startGems-(s.gems-r.gems),unlocked:s.unlocked,elapsed:b.elapsed,unlock,build:p,levels:p.equip.map(id=>s.souls[id]),weaponLevel:s.monsters[p.monster].level};\n}",r=run(source+'\nclassicBarrierAudit()');
 assert.equal(r.before.clear,false);assert.equal(JSON.stringify(r.wins),'[10,10]');assert.equal(JSON.stringify(r.obtained),'["golem","wyrm"]');assert.equal(r.cost,40);assert.equal(r.unlocked,61);assert.ok(r.elapsed<24&&r.elapsed>r.unlock);assert.equal(r.weaponLevel,1);assert.ok(Math.abs(r.elapsed-21.749375)<1e-6)
});

test('random boss comparison tests all 25 build and boss combinations without changing saved data',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=100;s.selectedStage=100;s.souls.haste=4;s.monsters.moss.equip=['might','haste'];s.presets[0]={monster:'moss',equip:['might','haste']};s.presets[1]={monster:'moss',equip:['might']};
 const before=JSON.stringify(s),q=a.classicRandomBossComparison(s);assert.equal(q.rows.length,5);assert.equal(q.kinds.length,5);assert.equal(q.seed,123);
 for(const row of q.rows)for(const r of row.results){const expected=run("(()=>{const s="+before+";capturePreset(s);selectPreset(s,"+row.index+");const b=createBattle(s,100,'main',{variant:"+JSON.stringify(r.kind)+",seed:123});advanceBattle(b,b.limit);return {clear:b.clear,kills:b.kills,elapsed:b.elapsed,limit:b.limit}})()");assert.equal(r.clear,expected.clear);assert.equal(r.kills,expected.kills);assert.equal(r.elapsed,expected.elapsed);assert.equal(r.limit,expected.limit)}
 assert.equal(JSON.stringify(s),before);assert.equal(a.classicRandomBossComparison(s,80),null);assert.equal(a.classicRandomBossComparison(s,200),null);
 const e=environment({'soul_rush_classic_v9':s}),b=e.api;b.dispatch('enter');const saved=b.snapshot(),stored=JSON.stringify([...e.storage]);b.dispatch('compare-open');assert.ok(e.el('infoContent').innerHTML.includes('classic-random-matrix'));assert.equal(b.snapshot(),saved);assert.equal(JSON.stringify([...e.storage]),stored);b.dispatch('compare-use',{index:'1'});assert.equal(b.state().preset,1);assert.equal(e.el('infoDialog').open,false);
});
test('six-second boss report separates opening damage, remaining hp and goal status',()=>{
 const a=environment().api,q=a.classicSprintReport({bossKind:'sprint',damage3:50,damageDealt:75,totalHP:100,remainingHP:25,elapsed:6,limit:6,kills:0,count:1,clear:false});assert.equal(q.opening,50);assert.equal(q.afterOpening,25);assert.equal(q.phase,'hp');assert.ok(a.classicSprintText(q).includes('敵HP残り 25'));
 const e=environment({},false,'?demo=80'),b=e.api;b.dispatch('enter');e.advance(30000);assert.equal(b.scene(),'result');assert.equal(b.result().limit,6);assert.equal(b.result().clear,true);assert.ok(e.el('resultHead').innerHTML.includes('開幕3秒DMG'));assert.equal(a.classicSprintReport(b.result()).phase,'clear')
});
test('owned upgrades and build search clear AREA61 through AREA100 and random boss settlements stay unique',()=>{
 const source="function classicProgressAudit(limit=320){\n let s=fresh(),attempts=0,clears=0,fails=0,upgrades=0,farms=0,stalls=0,gifts=0;const report=[];\n const priorities=['might','haste','opening','rage','tempoPct','spark','burst','assassin','starfall','timewarp','clockatk','tempo','giant','fixedbolt','sniper','shrink'];\n const canonical=v=>v&&typeof v==='object'?(Array.isArray(v)?v.map(canonical):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]))):v;\n for(let turn=0;turn<limit&&s.unlocked<=100;turn++){\n  const n=s.unlocked;if(turn%40===0){if(claimDailyGift(s,20000+Math.floor(turn/40)))gifts++}\n  const area=stalls>=4?Math.max(1,n-2):n;if(area!==n)farms++;\n  const p=[{monster:s.active,equip:s.monsters[s.active].equip},...BALANCE_MASTER.buildTemplates.map(t=>suggestedBuild(s,t.id))];\n  for(const id of priorities)while(purchaseSoul(s,id))upgrades++;\n  const options=trialOptions(s,area),rank=p.map(v=>({v,b:simulateBuild(s,v,area,options)})).filter(x=>x.b).sort((a,b)=>Number(b.b.clear)-Number(a.b.clear)||b.b.kills-a.b.kills||b.b.damageDealt-a.b.damageDealt||b.b.maxHit-a.b.maxHit||a.b.elapsed-b.b.elapsed);\n  const v=rank[0].v;selectCharacter(s,v.monster);s.monsters[v.monster].equip=v.equip.slice();capturePreset(s);\n  const b=createBattle(s,area,'main',options);advanceBattle(b,b.limit);const r=applyResult(s,b);attempts++;\n  if(!r||applyResult(s,b)!==null)throw Error('duplicate settlement '+area);\n  if(r.clear)clears++;else fails++;\n  if(area===n){if(r.clear){stalls=0;if([1,10,20,40,60,70,80,100].includes(n))report.push({n,attempts,money:s.money,gems:s.gems,runes:Object.keys(s.souls).length,weapon:s.active})}else stalls++}else stalls=0;\n  const normalized=parseBackup(JSON.stringify(s));\n  if(JSON.stringify(canonical(s))!==JSON.stringify(canonical(normalized)))throw Error('save mismatch at '+area);\n  s=normalized;\n }return {state:s,attempts,clears,fails,upgrades,farms,gifts,unlocked:s.unlocked,report,money:s.money,gems:s.gems};\n}\nfunction classicBarrierAudit(){\n const s=classicProgressAudit().state;s.selectedStage=60;const startGems=s.gems,obtained=[],wins=[],before=optimizeOwnedBuild(s,60).best[0];\n for(let j=0;j<2;j++){\n  if(!arenaEnter(s,(123+Math.imul(j,2654435761))>>>0))throw Error('arena entry');\n  while(s.arena&&s.arena.wins<10){\n   const candidates=[{monster:s.active,equip:s.monsters[s.active].equip},...BALANCE_MASTER.buildTemplates.map(t=>suggestedBuild(s,t.id))];\n   const best=candidates.map(p=>{const c=JSON.parse(JSON.stringify(s));applyOptimizedBuild(c,p);return {p,r:arenaDuel(c)}}).filter(x=>x.r?.win).sort((a,b)=>a.r.elapsed-b.r.elapsed)[0];\n   if(!best)break;applyOptimizedBuild(s,best.p);if(!arenaFight(s).win)throw Error('arena duel mismatch');\n  }\n  const r=arenaClaim(s);if(!r||r.wins!==10)throw Error('ten wins');wins.push(r.wins);obtained.push(...r.items.filter(x=>x.kind==='character').map(x=>x.id));\n  if(arenaClaim(s)!==null)throw Error('duplicate arena claim');\n }\n const p={monster:'wyrm',equip:['timewarp','clockatk','might','sniper','shrink']};if(!applyOptimizedBuild(s,p))throw Error('illegal build');\n const b=createBattle(s,60,'main',trialOptions(s,60));let unlock=null;\n for(let t=.01;t<=b.limit+.01&&!b.done;t+=.01){advanceBattle(b,Math.min(t,b.limit));if(barrierLocked(b)&&b.hp[0]!==b.stage.hp[0])throw Error('shield damage');if(unlock===null&&!barrierLocked(b))unlock=b.elapsed}\n if(!b.clear||b.kills!==4||unlock===null)throw Error('barrier not cleared');\n const r=applyResult(s,b);if(!r.clear||s.unlocked!==61||applyResult(s,b)!==null)throw Error('settlement');\n return {state:s,before:{clear:before.clear,kills:before.kills,remaining:before.remaining},wins,obtained,cost:startGems-(s.gems-r.gems),unlocked:s.unlocked,elapsed:b.elapsed,unlock,build:p,levels:p.equip.map(id=>s.souls[id]),weaponLevel:s.monsters[p.monster].level};\n}\nfunction classicLateAudit(){\n let s=classicBarrierAudit().state,checkpoints=[],attempts=0,farms=0,stalls=0,upgrades=0;const priorities=['might','haste','opening','rage','tempoPct','spark','burst','assassin','starfall','timewarp','clockatk','tempo','giant','fixedbolt','sniper','shrink'];\n for(let turn=0;turn<200&&s.unlocked<=100;turn++){\n  const n=s.unlocked,area=stalls>=3?Math.max(1,n-2):n;if(area!==n)farms++;\n  for(const id of priorities)while(purchaseSoul(s,id))upgrades++;\n  for(const d of MONSTERS)while(upgradeCharacter(s,d.id))upgrades++;\n  const best=optimizeOwnedBuild(s,area,90).best[0];if(!applyOptimizedBuild(s,best))throw Error('illegal');\n  const b=createBattle(s,area,'main',trialOptions(s,area));advanceBattle(b,b.limit);const r=applyResult(s,b);attempts++;\n  if(!r||applyResult(s,b)!==null)throw Error('duplicate settlement');\n  if(area===n&&r.clear){stalls=0;if([61,70,79,80,90,99,100].includes(n))checkpoints.push({area:n,attempts,elapsed:r.elapsed,weapon:s.active,equip:s.monsters[s.active].equip.slice(),kind:r.bossKind,levels:s.monsters[s.active].equip.map(id=>s.souls[id])})}else if(area===n)stalls++;else stalls=0;\n }\n const variants=BALANCE_MASTER.stage.randomBossKinds.map(kind=>{\n  const copy=JSON.parse(JSON.stringify(s)),p={monster:copy.active,equip:copy.monsters[copy.active].equip.slice()},b=createBattle(copy,100,'main',{variant:kind,seed:123});advanceBattle(b,b.limit);return {kind,clear:b.clear,kills:b.kills,count:b.stage.count,time:b.elapsed,remaining:b.hp.reduce((a,x)=>a+x,0)};\n });\n // Verify the saved first-clear reward and consecutive random-boss exclusion using actual replay settlements.\n const nextKinds=[];let last=s.records[100].last.bossKind;\n for(let i=0;i<15;i++){\n  const b=createBattle(s,100,'main');if(b.stage.bossKind===last)throw Error('consecutive variant');advanceBattle(b,b.limit);const gems=s.gems,r=applyResult(s,b);if(r.gems||r.chest.length||s.gems!==gems)throw Error('repeated first reward');if(applyResult(s,b)!==null)throw Error('duplicate');nextKinds.push(b.stage.bossKind);last=b.stage.bossKind;\n }\n return {unlocked:s.unlocked,attempts,farms,upgrades,checkpoints,variants,nextKinds};\n}",r=run(source+'\nclassicLateAudit()');assert.equal(r.unlocked,101);assert.equal(r.attempts,40);assert.equal(r.upgrades,26);assert.equal(r.farms,0);assert.equal(r.checkpoints.find(x=>x.area===80).kind,'sprint');assert.ok(r.checkpoints.find(x=>x.area===80).elapsed<6);assert.equal(r.checkpoints.find(x=>x.area===100).kind,'swarm');assert.equal(r.variants.length,5);assert.equal(r.nextKinds.length,15)
});

test('high-level battle and replay stress across all weapons and bosses stays finite and below event budget',()=>{
 const a=run("function highGrowthAudit(){\n let cases=0,stops=0,nonfinite=0,replayMismatch=0,highest=0,maxEvents=0,capped=0;\n for(const d of MONSTERS)for(const lv of [1,56,1000,1000000,Number.MAX_SAFE_INTEGER])for(const n of [100,1000,3040,10000])for(const kind of ['standard','swarm','onehit','barrier','sprint']){\n  const s=fresh();s.unlocked=n;s.selectedStage=n;grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=lv;s.monsters[d.id].equip=['rage','tempoPct','opening','haste','might','timewarp'].filter(k=>d.allowed.includes(k)).slice(0,d.slots);for(const k of s.monsters[d.id].equip)s.souls[k]=lv;capturePreset(s);\n  const b=createBattle(s,n,'main',{variant:kind,seed:123});advanceBattle(b,b.limit);const r=replaySummary(b),rp=replayBattle(b.replay);\n  if(!Object.values(r).filter(x=>typeof x==='number').every(Number.isFinite)||!Number.isFinite(b.peakUncappedSpeed))nonfinite++;\n  if(b.safetyStop)stops++;if(!rp||JSON.stringify(r)!==JSON.stringify(replaySummary(rp))||rp.peakUncappedSpeed!==b.peakUncappedSpeed||rp.speedCapReachedAt!==b.speedCapReachedAt)replayMismatch++;\n  if((b.speedCapReachedAt!==null)!==(b.peakSpeed>=b.speedCap)||b.peakUncappedSpeed<b.peakSpeed||b.speedCapReachedAt!==null&&(b.speedCapReachedAt<0||b.speedCapReachedAt>b.elapsed+1e-9))throw Error('invalid speed telemetry');\n  highest=Math.max(highest,b.peakSpeed);maxEvents=Math.max(maxEvents,b.processedEvents);if(b.peakSpeed>=b.speedCap)capped++;cases++;\n }\n return {cases,stops,nonfinite,replayMismatch,highest,maxEvents,capped};\n}\nhighGrowthAudit()");assert.equal(a.cases,700);assert.equal(a.stops,0);assert.equal(a.nonfinite,0);assert.equal(a.replayMismatch,0);assert.equal(a.highest,200);assert.equal(a.maxEvents,4800);assert.equal(a.capped,540)
});
test('speed cap telemetry records initial and later saturation and preserves legacy cap',()=>{
 const q=run("(()=>{const s=fresh();s.unlocked=100;grantCharacter(s,'fang');s.active='fang';s.monsters.fang.level=56;s.monsters.fang.equip=['rage','tempoPct','opening'];for(const k of s.monsters.fang.equip)s.souls[k]=56;const b=createBattle(s,100,'main',{seed:123,variant:'swarm'});advanceBattle(b,b.limit);const l=createBattle(s,100,'main',{seed:123,variant:'swarm',legacySpeedCap:true});advanceBattle(l,l.limit);return {b,l}})()"),a=environment().api;
 for(const b of [q.b,q.l]){const g=a.classicSpeedGrowth(b);assert.ok(g.raw>=g.peak);assert.equal(g.peak,g.cap);assert.ok(g.first!==null&&g.first>=0&&g.first<=b.elapsed);assert.ok(a.classicSpeedGrowthDetail(g).includes('安全上限到達'))}
 assert.equal(q.b.speedCap,200);assert.equal(q.l.speedCap,40);assert.ok(a.classicCombatNumber(1e29).includes('e+29'));
 const b=run("createBattle(fresh(),1,'main',{seed:123})");assert.equal(a.classicSpeedGrowth(b).first,null)
});
test('result speed detail is read-only and survives retry settlement with same observed data',()=>{
 const e=environment({},false,'?demo=80'),a=e.api;a.dispatch('enter');e.advance(30000);assert.equal(a.scene(),'result');const r=a.result(),before=a.snapshot(),saved=JSON.stringify([...e.storage]);assert.ok(r.speedGrowth.peak<=r.speedGrowth.cap);assert.ok(r.speedGrowth.raw>=r.speedGrowth.peak);a.dispatch('battle-detail');assert.ok(e.el('infoContent').innerHTML.includes('classic-speed-detail'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});

test('arena stakes give exact incremental rewards at all win counts and no mutation',()=>{
 const a=environment().api,s=makeFresh();s.arena={seed:123,wins:0,maxRune:56,ruleset:102};
 for(let n=0;n<=1000;n++){s.arena.wins=n;const before=JSON.stringify(s),q=a.classicArenaStakes(s);assert.equal(q.bank.gold,60*n);assert.equal(q.bank.runes,7*n);assert.equal(q.bank.weapons,Math.floor(n/10));assert.equal(q.cpuLimit,60);if(n===1000)assert.equal(q.delta,null);else{assert.equal(q.delta.gold,60);assert.equal(q.delta.runes,7);assert.equal(q.delta.weapons,(n+1)%10===0?1:0)}assert.equal(JSON.stringify(s),before)}
});
test('long arena audit verifies deterministic fights, real HP frame deltas, forfeits and withdrawal',()=>{
 const q=run("function classicArenaStakes(s){\n if(!s.arena)return null;\n const wins=s.arena.wins,bank=arenaRewards(wins),cap=wins>=ARENA_MAX_WINS,next=cap?null:arenaRewards(wins+1),delta=next?{gold:next.gold-bank.gold,runes:next.runes-bank.runes,weapons:next.weapons-bank.weapons}:null;\n return {wins,bank,delta,cap,entry:s.arena.maxRune,peak:Math.max(1,...Object.values(s.souls)),cpuLimit:s.arena.maxRune+4,gemPerWeapon:bank.weapons?ARENA_FEE/bank.weapons:null};\n}\nfunction classicArenaStakesHtml(q){\n if(!q)return '';\n return '<div class=\"classic-arena-stakes\"><div><small>次の1勝で増える報酬</small><strong>'+(q.delta?'G +'+num(q.delta.gold)+' / ルーン +'+num(q.delta.runes)+' / 武器 +'+num(q.delta.weapons):'連勝上限 · 撤退可能')+'</strong></div><div><small>敗北で失う未受取報酬</small><strong>G '+num(q.bank.gold)+' / ルーン '+num(q.bank.runes)+' / 武器 '+num(q.bank.weapons)+'</strong></div>'+(q.gemPerWeapon!==null?'<p>入場料換算：武器1個あたり '+Number(q.gemPerWeapon.toFixed(2))+'赤宝石（今すぐ撤退した場合）</p>':'')+'<p>入場時の最高ルーンLv.'+num(q.entry)+' / 現在 Lv.'+num(q.peak)+' · CPUルーン上限 Lv.'+num(q.cpuLimit)+'</p>'+(q.peak>q.entry?'<small>入場時の基準は現在の育成状態とは別に保持されています。</small>':'')+'</div>';\n}\nfunction classicArenaFrame(r,t,index=0){\n const timeline=r.timeline,old=timeline[index],time=clamp(t,old.t,r.elapsed);\n let j=index;while(j+1<timeline.length&&timeline[j+1].t<=time+1e-9)j++;\n const v=timeline[j];\n return {index:j,time,player:v.player,enemy:v.enemy,playerDamage:Math.max(0,old.player-v.player),enemyDamage:Math.max(0,old.enemy-v.enemy),playerPct:clamp(v.player/r.playerHP*100,0,100),enemyPct:clamp(v.enemy/r.enemyHP*100,0,100)};\n}\nfunction classicArenaDamage(id,damage){\n const el=$(id);if(!el||damage<=0)return;\n el.textContent='−'+shortNum(damage);el.dataset.hit='1';el.style.animation='none';void el.offsetWidth;el.style.animation='';\n}\nfunction classicArenaLongAudit(){\n const build=(id,lv,wl=lv)=>{const s=fresh();grantCharacter(s,id);s.active=id;s.monsters[id].level=wl;s.monsters[id].equip=['opening','rage','tempoPct','haste','spark','might'].slice(0,mdef(id).slots);for(const d of SOULS)s.souls[d.id]=lv;s.gems=10000;capturePreset(s);return s};\n const check=(v,m)=>{if(!v)throw Error(m)},canon=v=>v&&typeof v==='object'?(Array.isArray(v)?v.map(canon):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])]))):v;\n let cases=0,frames=0;\n for(const d of MONSTERS)for(const lv of [1,5,56,100,1000,9999,Number.MAX_SAFE_INTEGER])for(const wins of [0,9,19,49,59,999])for(const seed of [123,456]){\n const s=build(d.id,lv);arenaEnter(s,seed);s.arena.wins=wins;const before=JSON.stringify(s),r=arenaDuel(s),repeat=arenaDuel(s);\n check(JSON.stringify(r)===JSON.stringify(repeat)&&JSON.stringify(s)===before,'duel determinism');\n check(Number.isFinite(r.elapsed)&&r.elapsed>=0&&r.elapsed<=ARENA_LIMIT,'time');\n let idx=0,lossP=0,lossE=0;\n for(const t of [...r.timeline.map(x=>x.t),r.elapsed]){const p=classicArenaFrame(r,t,idx);idx=p.index;lossP+=p.playerDamage;lossE+=p.enemyDamage;check([p.player,p.enemy,p.playerPct,p.enemyPct,p.playerDamage,p.enemyDamage].every(Number.isFinite)&&p.playerPct>=0&&p.playerPct<=100&&p.enemyPct>=0&&p.enemyPct<=100,'frame');frames++}\n check(Math.abs(lossP-(r.playerHP-r.playerLeft))<=Math.max(1,r.playerHP)*1e-12&&Math.abs(lossE-(r.enemyHP-r.enemyLeft))<=Math.max(1,r.enemyHP)*1e-12,'HP conservation');cases++;\n }\n const runs=[];\n for(const id of ['fang','golem','wyrm','lancet','cross']){\n let s=build(id,56,30);arenaEnter(s,123);let wins=0,failed=false;\n for(let i=0;i<60;i++){const r=arenaFight(s);check(r&&r.previousWins===wins,'wins');if(!r.win){check(!s.arena,'forfeit');failed=true;break}wins++;check(s.arena.wins===wins,'progress');const restored=parseBackup(JSON.stringify(s));check(JSON.stringify(canon(restored))===JSON.stringify(canon(s)),'save round trip');s=restored}\n const before=s.money,claim=arenaClaim(s);if(failed){check(claim===null&&s.money===before,'loss rewards')}else{check(claim.wins===60&&claim.gold===3600&&claim.runes===420&&claim.weapons===6&&claim.items.length===426,'claim');check(s.money===before+3600,'gold');check(arenaClaim(s)===null,'double claim')}\n runs.push({id,wins,failed,weapons:claim?.weapons||0});\n }\n return {cases,frames,runs};\n}\nclassicArenaLongAudit()");assert.equal(q.cases,588);assert.equal(JSON.stringify(q.runs.map(x=>x.wins)),JSON.stringify([29,34,60,53,60]));assert.equal(q.runs[2].weapons,6);assert.equal(q.runs[4].weapons,6)
});
test('arena displayed stakes and damage frame follow settled duel without repeated payout',()=>{
 const s=makeFresh();s.gems=20;s.arena={seed:123,wins:9,maxRune:5,ruleset:102};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('arena-open');assert.ok(e.el('arenaContent').innerHTML.includes('次の1勝で増える報酬'));assert.ok(e.el('arenaContent').innerHTML.includes('武器 +1'));assert.ok(e.el('arenaContent').innerHTML.includes('敗北で失う未受取報酬'));
 const expected=run('arenaDuel('+a.snapshot()+')');a.dispatch('arena-fight');assert.ok(e.el('arenaContent').innerHTML.includes('duelPlayerDamage'));e.advance(100);const p=a.classicArenaFrame(expected,Math.min(.1,expected.elapsed),0);if(expected.elapsed>.1){assert.equal(e.el('duelPlayer').style.width,p.playerPct+'%');assert.equal(e.el('duelEnemy').style.width,p.enemyPct+'%')}e.advance(30000);const saved=a.snapshot();assert.ok(e.el('arenaContent').innerHTML.includes('classic-duel-result'));e.advance(30000);assert.equal(a.snapshot(),saved)
});

test('gift, shop and helmet audit preserves pending area and one-time reward claims',()=>{
 const q=run("function classicGiftStatus(s,day=giftDay()){\n const p=s.daily.pending,valid=validGiftDay(day),daily=valid&&day>s.daily.lastGift,run=valid&&day>s.daily.lastRun&&!p;\n return {day,daily,run,pending:p?{...p,reward:giftRunReward(p.area,p.kills)}:null,ready:!!p||daily||run,clockBehind:!valid||day<Math.max(s.daily.lastGift,s.daily.lastRun),reward:dailyReward(s),maximum:giftRunReward(s.unlocked,GIFT_COUNT)};\n}\nfunction classicGiftReceiptHtml(q){\n if(!q)return '';\n return '<div class=\"arena-summary classic-gift-receipt\"><strong>'+q.label+' · 受取完了</strong><p>'+rewardLabel(q.reward)+'</p>'+classicRewardReceipt(q.reward.items.map(x=>({...x,kind:'soul'})))+'</div>';\n}\nfunction classicGiftNav(){\n const badge=$('classicGiftReady');if(!badge)return;const q=classicGiftStatus(state);badge.hidden=protectSave||!q.ready;badge.textContent=q.pending?'!':'N';badge.title=q.pending?'未受取の挑戦報酬':'無料ギフト・挑戦可能';\n}\nfunction classicShopValue(s,p){\n const quantity=supplyQuantity(s,p);return {quantity,perGem:quantity/p.price,shortfall:Math.max(0,p.price-s.gems),affordable:s.gems>=p.price};\n}\nfunction classicGiftAudit(){\n let cases=0,clears=0,shop=0,helmets=0,frames=0;\n const ck=(v,m)=>{if(!v)throw Error(m)};\n for(const d of MONSTERS)for(const lv of [1,5,56,1000])for(const n of [1,20,100,3040,10000]){\n const s=fresh();s.unlocked=n;grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=lv;s.monsters[d.id].equip=['might','haste','opening','rage','tempoPct','spark'].slice(0,d.slots);for(const k of s.monsters[d.id].equip)s.souls[k]=lv;capturePreset(s);\n const b=startGiftRun(s,20000);cases++;if(b.kills===GIFT_COUNT)clears++;frames+=b.timeline.length;\n ck(b.timeline.every((x,i)=>Number.isFinite(x.hp)&&Number.isFinite(x.t)&&x.hp>=0&&x.hp<=1&&(!i||x.kills>=b.timeline[i-1].kills)),'timeline');\n const re=validate(s);ck(JSON.stringify(re.daily)===JSON.stringify(s.daily),'pending reload');re.unlocked=Math.min(MAX_STAGE,n+1);const before=re.money,g=claimGiftRun(re);ck(g&&g.ether===n*b.kills&&re.money===before+g.ether&&claimGiftRun(re)===null,'claim');ck(startGiftRun(re,20000)===null&&startGiftRun(re,19999)===null,'date repeat');\n }\n for(const n of [1,100,10000])for(const p of SUPPLY_PACKS){const s=fresh();s.unlocked=n;s.gems=p.price;const q=classicShopValue(s,p),r=buySupply(s,p.id,123);ck(r&&s.gems===0&&r.quantity===q.quantity&&(p.kind==='ether'?s.money===q.quantity:r.items.length===q.quantity),'shop');ck(buySupply(s,p.id,123)===null,'unaffordable');shop++}\n const s=fresh();for(const o of ORNAMENTS){if(o.area){s.unlocked=o.area+1;s.firstClears[o.area]=true}else if(o.wins)s.arenaBest=o.wins;else if(o.secret){for(let i=0;i<SECRET_TAPS;i++)ck(tapSupplyMachine(s).unlocked===(i===SECRET_TAPS-1),'secret')}const before=JSON.stringify(getStats(s));ck(equipOrnament(s,o.id)&&JSON.stringify(getStats(s))===before,'cosmetic');ck(validate(s).ornament===o.id,'restore ornament');helmets++}\n return {cases,clears,shop,helmets,frames};\n}\nclassicGiftAudit()");assert.equal(q.cases,140);assert.equal(q.clears,93);assert.equal(q.shop,27);assert.equal(q.helmets,9)
});
test('gift status handles midnight, clock rollback and pending rewards without mutation',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=100;s.daily={lastGift:20000,lastRun:20000,best:12,pending:{day:20000,area:20,kills:12,elapsed:24}};
 const before=JSON.stringify(s),q=a.classicGiftStatus(s,20001);assert.equal(q.daily,true);assert.equal(q.run,false);assert.equal(q.pending.reward.ether,240);assert.equal(q.maximum.ether,2400);assert.equal(a.classicGiftStatus(s,19999).clockBehind,true);assert.equal(JSON.stringify(s),before);assert.equal(run('giftDay(Date.UTC(2026,10,27,14,59,59))+1===giftDay(Date.UTC(2026,10,27,15))'),true)
});
test('gift receipt and badge preserve pending reward on save failure and reject stale actions',()=>{
 const s=makeFresh(),day=run('giftDay()');s.unlocked=100;s.daily={lastGift:day,lastRun:day,best:12,pending:{day,area:20,kills:12,elapsed:24}};
 const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');assert.equal(e.el('classicGiftReady').textContent,'!');assert.equal(e.el('classicGiftReady').hidden,false);const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('gift-claim');assert.equal(a.snapshot(),before);
 a.dispatch('gift-open');assert.ok(e.el('giftContent').innerHTML.includes('挑戦時 AREA 20'));const write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('gift-claim');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);e.context.localStorage.setItem=write;a.dispatch('gift-claim');assert.equal(a.state().daily.pending,null);assert.equal(a.state().money,240);assert.ok(e.el('giftContent').innerHTML.includes('classic-gift-receipt'));assert.equal(e.el('classicGiftReady').hidden,true);const after=a.snapshot();a.dispatch('gift-claim');assert.equal(a.snapshot(),after)
});
test('hidden helmet requires shop context, exact tap threshold and successful save',()=>{
 const s=makeFresh();s.secretTaps=19;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('shop-machine');assert.equal(a.state().secretTaps,19);a.dispatch('shop-open');const write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('shop-machine');assert.equal(a.state().secretTaps,19);e.context.localStorage.setItem=write;a.dispatch('shop-machine');assert.equal(a.state().secretTaps,20);assert.ok(e.el('shopContent').innerHTML.includes('隠しヘルメットを確認'));a.dispatch('shop-helmet');assert.equal(e.el('shopDialog').open,false);assert.equal(e.el('ornamentDialog').open,true);a.dispatch('ornament-equip',{id:'secret'});assert.equal(a.state().ornament,'secret');assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).ornament,'secret');a.dispatch('ornament-close');a.dispatch('ornament-equip',{id:'none'});assert.equal(a.state().ornament,'secret')
});

test('rune specification matches actual battle timing, targets and acquisition weights',()=>{
 const q=run("function classicRuneTrialState(s,id,i){\n if(!sdef(id))return null;const copy=JSON.parse(JSON.stringify(s)),m=copy.monsters[copy.active],d=mdef(copy.active);\n if(!d.allowed.includes(id))return null;copy.souls[id]=copy.souls[id]||1;\n const index=m.equip.indexOf(id),slot=clamp(Number.isInteger(i)?i:0,0,Math.min(d.slots-1,m.equip.length)),removed=index<0?m.equip[slot]||null:null;\n if(index<0&&!equipSlot(copy,slot,id))return null;\n return {copy,removed,level:copy.souls[id],owned:!!s.souls[id],equipped:index>=0};\n}\nfunction classicRuneSpec(s,id,slot=0){\n const p=classicRuneTrialState(s,id,slot);if(!p)return null;\n const tr=TRIGGERS[id],passive=BALANCE_MASTER.passive[id],buff=BALANCE_MASTER.buffs[id],lv=p.level,stats=getStats(p.copy),drop=soulDropInfo(id),next=lv<Number.MAX_SAFE_INTEGER?lv+1:null;\n let target=null;\n if(tr&&!tr.buff){\n  const single=tr.shape==='single'||(!tr.range&&tr.targets===1&&!['blast','circle'].includes(tr.shape));\n  const cap=tr.shape==='chain'?Math.max(1,Math.min(BALANCE_MASTER.combat.maxChain||32,tr.cap??tr.targets??3)):single?1:tr.cap??(tr.range==null&&!['circle','blast'].includes(tr.shape)?tr.targets||1:null);\n  const hits=tr.double?2:Math.min(32,tr.hits||1);\n  target={shape:tr.shape,search:tr.search??tr.range??SINGLE_SOUL_REACH,range:tr.range??null,radius:tr.radius??null,cap,fixed:!!tr.fixed,hits,arenaHits:tr.double?2:1,delay:hits>1?Math.max(.01,tr.hitDelay??BALANCE_MASTER.combat.hitDelay):null};\n }\n const capped=passive&&['timewarp','shrink','pierce'].includes(id),raw=capped?passiveValue(id,lv):null;\n return {id,level:lv,next,owned:p.owned,equipped:p.equipped,removed:p.removed,rarity:SOUL_META[id][0],trigger:tr?.every?'count':tr?.period?'time':'passive',every:tr?.every??null,basePeriod:tr?.period??null,period:tr?.period?soulPeriod({stats},id):null,warp:stats.levels.timewarp||0,chance:tr?.chance??1,target,stackCap:buff?.maxStacks??null,cap:capped?passive.cap:null,value:capped?Math.min(passive.cap,raw):null,raw,drop:{normal:drop.normal,forced:drop.conditional,uniform:1/SOULS.length}};\n}\nfunction classicRuneSpecHtml(q){\n if(!q)return '';\n const n=v=>Number.isInteger(v)?shortNum(v):Number(v.toFixed(4)).toString(),pct=v=>(v*100).toFixed(3)+'%',r=(k,v)=>'<div class=\"classic-spec-row\"><span>'+k+'</span><b>'+v+'</b></div>';\n let rows=r('レア度',q.rarity)+r('現在の効果',soulDescription(q.id,q.level))+r('次Lv',q.next===null?'レベル上限':soulDescription(q.id,q.next));\n if(q.trigger==='time')rows+=r('基本 / 実効間隔',n(q.basePeriod)+'秒 / '+n(q.period)+'秒（時間短縮Lv.'+num(q.warp)+'）');\n if(q.trigger==='count')rows+=r('発動条件','通常攻撃 '+q.every+'回ごと');\n if(q.trigger!=='passive')rows+=r('発動率',pct(q.chance));\n if(q.target){const t=q.target,names={single:'単体',forward:'前方範囲',blast:'着弾中心の円',circle:'着弾中心の円',chain:'連鎖',line:'直線',cone:'扇形'};\n rows+=r('威力方式',t.fixed?'固定ダメージ':'発動時ATK依存')+r('判定形状',names[t.shape]||t.shape)+r('探索距離',n(t.search)+(t.range!==null?' / 範囲 '+n(t.range):'')+(t.radius!==null?' / 半径 '+n(t.radius):''))+r('対象上限',t.cap===null?'範囲内全体':n(t.cap)+'体')+r('予定攻撃回数','通常 '+t.hits+' / ARENA '+t.arenaHits)+(t.delay!==null?r('追撃間隔',n(t.delay)+'秒'):'');\n }else if(q.stackCap!==null)rows+=r('累積上限',num(q.stackCap)+'回');else if(q.cap!==null)rows+=r('効果上限',n(q.value)+' / '+n(q.cap)+(q.raw>=q.cap?' · 到達済み':''));\n return '<div class=\"classic-rune-spec\"><p>Lv.'+num(q.level)+' · '+(q.equipped?'装着中':q.owned?'仮装着':'未所持Lv1を仮装着')+(q.removed?' / 交換 '+sdef(q.removed).name:'')+'</p>'+rows+'<p>予定攻撃回数は生存・射程・残り時間で減少します。射程は現行版の内部座標です。</p><h3>入手経路（現行版の設定）</h3>'+r('通常敵1体の撃破',pct(q.drop.normal))+r('ボス最後の敵の保証抽選',pct(q.drop.forced))+r('物資・ARENA・GIFT・初回ボス宝箱',pct(q.drop.uniform)+' / 1抽選')+'<p>原作の抽選率・射程・成長値は未確認。色分類と暫定レア度は別の設定です。</p>'+classicSourceNote('runes',q.id)+'</div>';\n}\nfunction openClassicRuneSpec(){\n if(scene!=='souls'||!classicDetailOpen||!sdef(selectedSoul))return;\n const q=classicRuneSpec(state,selectedSoul,slotIndex);if(!q)return;\n $('infoTitle').textContent=sdef(q.id).name+' · 性能と入手';$('infoContent').innerHTML=classicRuneSpecHtml(q);openDialog('infoDialog');\n}\nfunction runeSpecAudit(){\n let cases=0,periods=0,hitCases=0;\n const ck=(v,m)=>{if(!v)throw Error(m)};\n for(const d of MONSTERS)for(const lv of [1,20,56])for(const x of SOULS)for(const warp of [false,true]){\n const s=fresh();grantCharacter(s,d.id);s.active=d.id;s.unlocked=20;s.selectedStage=20;s.souls[x.id]=lv;if(warp&&x.id!=='timewarp')s.souls.timewarp=3;\n s.monsters[d.id].equip=warp&&x.id!=='timewarp'?['timewarp',x.id]:[x.id];capturePreset(s);\n const before=JSON.stringify(s),q=classicRuneSpec(s,x.id),b=createBattle(s,20,'main',{seed:123}),tr=TRIGGERS[x.id];ck(q.level===lv&&q.next===lv+1&&JSON.stringify(s)===before,'level/save');\n if(q.period!==null){ck(q.period===soulPeriod(b,x.id),'period');periods++}\n if(q.target){for(const arena of [false,true]){\n const sim=createBattle(s,20,'main',{seed:123});sim.arena=arena;sim.motionX=sim.positions[0]-1;sim.motionGoal=sim.motionX;\n const targets=soulTargets(sim,tr,positionAt(sim));activateSoul(sim,x.id,0);\n ck(q.target.cap===null||targets.length<=q.target.cap,'target cap');ck(sim.pending.length===(targets.length?(arena?q.target.arenaHits:q.target.hits)-1:0),'hits '+x.id);hitCases++;\n }}\n cases++;\n }\n let total=0,normal=0;for(const x of SOULS){const d=soulDropInfo(x.id);total+=d.conditional;normal+=d.normal}ck(Math.abs(total-1)<1e-9&&Math.abs(normal-.42)<1e-9,'weights');\n const b={arena:false,stage:{boss:false,count:1},kills:0,rngState:123,loot:[],elapsed:0};for(let i=0;i<100000;i++)randomDrop(b,i);\n ck(Math.abs(b.loot.length/100000-.42)<.01,'drop sample');return {cases,periods,hitCases,drops:b.loot.length};\n}\nruneSpecAudit()");assert.equal(q.cases,1386);assert.equal(q.periods,546);assert.equal(q.hitCases,1260);assert.equal(q.drops,41926)
});
test('rune spec distinguishes radius, arena followup and equipped timewarp without changing state',()=>{
 const a=environment().api,s=makeFresh();s.souls.timewarp=3;s.monsters.moss.equip=['might','timewarp'];s.presets[0]={monster:'moss',equip:['might','timewarp']};const before=JSON.stringify(s);
 const b=a.classicRuneSpec(s,'burst',0);assert.ok(Math.abs(b.period-3.7)<1e-9);assert.equal(b.target.cap,null);assert.equal(a.classicRuneSpec(s,'burst',1).period,5);assert.equal(a.classicRuneSpec(s,'plane',0).target.arenaHits,1);assert.equal(a.classicRuneSpec(s,'plane',0).target.hits,3);assert.equal(a.classicRuneSpec(s,'assassin',0).target.arenaHits,2);assert.equal(a.classicRuneSpec(s,'fixedbolt',0).target.fixed,true);assert.equal(JSON.stringify(s),before);assert.ok(a.classicRuneSpecHtml(b).includes('範囲内全体'))
});
test('rune specification can inspect unowned runes and preserve the save',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('slot',{index:'1'});a.dispatch('choose-soul',{id:'assassin'});const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('rune-spec');assert.equal(e.el('infoDialog').open,true);assert.ok(e.el('infoContent').innerHTML.includes('未所持Lv1'));assert.ok(e.el('infoContent').innerHTML.includes('通常攻撃 3回ごと'));assert.ok(e.el('infoContent').innerHTML.includes('0.041%'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});

test('timed range preview follows live position, surviving enemies and target selection without saving',()=>{
 const a=environment().api;let cases=0,ended=0;
 for(const d of run('MONSTERS'))for(const n of [1,20,40,60,80,100])for(const lv of [1,20]){
  const s=run(`(()=>{const s=fresh();s.unlocked=${n};s.selectedStage=${n};grantCharacter(s,'${d.id}');s.active='${d.id}';s.monsters[s.active].level=${lv};s.monsters[s.active].equip=['might','haste','burst'].slice(0,${d.slots});for(const k of s.monsters[s.active].equip)s.souls[k]=${lv};capturePreset(s);return s})()`),before=JSON.stringify(s);
  for(const at of [0,3,6,12,24])for(const id of [null,'assassin','burst','sniper']){
   const want=run(`(()=>{const b=createBattle(${before},${n},'main',{seed:123});if(${at}>0)advanceBattle(b,Math.min(${at},b.limit));return {origin:positionAt(b),elapsed:b.elapsed,alive:b.hp.map(x=>x>0),done:b.done,targets:b.done?[]:${id===null?'rangeTargets(b,b.stats.range,b.stats.cap)':"soulTargets(b,TRIGGERS['"+id+"'])"}}})()`),p=a.classicRangeModel(s,id,'area',null,d.id,at);
   assert.equal(p.origin,want.origin);assert.equal(p.elapsed,want.elapsed);assert.equal(JSON.stringify(p.alive),JSON.stringify(want.alive));assert.equal(JSON.stringify(p.targets),JSON.stringify(want.targets));assert.equal(p.ended,want.done);assert.ok(!/NaN|Infinity|undefined/.test(a.classicRangeDiagram(p)));if(p.ended)ended++;cases++
  }assert.equal(JSON.stringify(s),before)
 }assert.equal(cases,1680);assert.ok(ended>0);
});
test('shrink preview replaces a slot at full capacity and never changes the original build',()=>{
 const a=environment().api,s=makeFresh();s.souls.haste=1;s.souls.burst=1;s.souls.spark=1;s.souls.pulse=1;s.monsters.moss.equip=['might','haste','burst','spark','pulse'];s.presets[0]={monster:'moss',equip:s.monsters.moss.equip.slice()};
 const before=JSON.stringify(s),p=a.classicRangeModel(s,null,'area',true,'moss',3);assert.equal(p.replaced,'pulse');assert.equal(p.stats.levels.shrink,1);assert.equal(Object.keys(p.stats.levels).length,5);assert.equal(p.stats.levels.pulse,undefined);assert.equal(JSON.stringify(s),before);
 const e=environment({'soul_rush_classic_v9':s}),b=e.api;b.dispatch('enter');const saved=b.snapshot(),store=JSON.stringify([...e.storage]);b.dispatch('range-open');b.dispatch('range-at',{id:'3'});assert.ok(e.el('infoContent').innerHTML.includes('秒時点'));b.dispatch('range-shrink');assert.ok(e.el('infoContent').innerHTML.includes('交換'));assert.equal(b.snapshot(),saved);assert.equal(JSON.stringify([...e.storage]),store)
});
test('live range projection and actual hit marks share world scale and distinguish blocked damage',()=>{
 const a=environment().api;let cases=0,events=0;
 for(const w of run('MONSTERS'))for(const n of [1,20,40,60,80,100]){
  const b=run(`(()=>{const s=fresh();s.unlocked=${n};grantCharacter(s,'${w.id}');s.active='${w.id}';s.monsters[s.active].level=15;s.monsters[s.active].equip=['might','haste','assassin','burst','plane'].slice(0,${w.slots});for(const k of s.monsters[s.active].equip)s.souls[k]=5;const b=createBattle(s,${n},'main',{seed:123});advanceBattle(b,Math.min(4,b.limit));return b})()`);
  const before=JSON.stringify(b);
  for(const scale of [1.05,1.3,1.72]){const q=a.classicLiveRange(b,scale);assert.equal(q.reach,b.stats.range*scale);assert.equal(q.engage,Math.min(b.stats.engage,b.stats.range)*scale);assert.ok(q.transform.startsWith('scale('+scale+')'));cases++}
  for(const v of b.visuals.filter(x=>!x.buff)){const q=a.classicActualTrace(b,v),ids=[...new Set(v.hits.filter(x=>x.actual>0||x.blocked>0).map(x=>x.i))];assert.equal(JSON.stringify(q.hits.map(x=>x.i)),JSON.stringify(ids));assert.equal(q.count,ids.length);assert.equal(q.applied+q.blocked,q.count);if(q.count){assert.ok(q.hits.every(x=>x.left>=q.start&&x.right<=q.end));events++}}
  assert.equal(JSON.stringify(b),before)
 }assert.equal(cases,126);assert.ok(events>100);
});
test('pause range toggle is read-only, uses scaled guides and remains off by default',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');assert.equal(e.el('arena').dataset.rangeView,'0');a.dispatch('battle-range-toggle');assert.equal(e.el('arena').dataset.rangeView,'0');a.dispatch('pause');assert.equal(a.paused(),true);const before=a.snapshot(),store=JSON.stringify([...e.storage]),sim=JSON.stringify(a.battle());
 a.dispatch('battle-range-toggle');assert.equal(e.el('arena').dataset.rangeView,'1');assert.equal(e.el('battleRangeToggle').textContent,'ON');assert.ok(e.el('classicRangeLive').textContent.includes('対象候補'));assert.equal(e.el('reachGuide').style.width,a.battle().stats.range*(320/245)+'px');assert.equal(JSON.stringify(a.battle()),sim);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);a.dispatch('battle-range-toggle');assert.equal(e.el('arena').dataset.rangeView,'0');a.dispatch('resume');e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true)
});

test('rune activation ids and delayed phases are deterministic across weapons and boss types',()=>{
 const q=run("function classicPhaseAudit(){\n let cases=0,events=0,followups=0,overlaps=0,stages=0;const ck=(v,m)=>{if(!v)throw Error(m)};\n for(const d of MONSTERS)for(const n of [20,40,60,80,100])for(const lv of [1,20,56]){\n const s=fresh();s.unlocked=n;s.selectedStage=n;grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=lv;s.monsters[d.id].equip=['assassin','plane','timewarp','opening','haste','tempo'].slice(0,d.slots);for(const k of s.monsters[d.id].equip)s.souls[k]=lv;capturePreset(s);\n const b=createBattle(s,n,'main',{seed:123}),seen=new Set(),procs=new Map();let serial=0;\n for(let i=0;!b.done;i++){\n advanceBattle(b,Math.min(b.limit,i*.025));\n for(const v of b.visuals.filter(v=>v.serial>serial)){\n  ck(v.t<=b.elapsed+1e-9,'future');if(v.special){\n   const key=v.source+':'+v.activationId;\n   ck(Number.isInteger(v.activationId)&&v.activationId>0&&v.activationId<=b.sourceStats[v.source].activations,'id');\n   if(v.phase==='activate'||v.phase==='buff'){ck(v.step===1&&!procs.has(key),'first');procs.set(key,v);stages++}\n   else{ck(v.phase==='followup'&&v.step>1&&v.step<=v.steps,'step');const first=procs.get(key);ck(first&&first.steps===v.steps&&Math.abs(v.t-first.t-(v.step-1)*Math.max(.01,TRIGGERS[v.source].hitDelay??BALANCE_MASTER.combat.hitDelay))<1e-7,'delay');if(b.runeActivationTimes[v.source]>first.t+1e-9)overlaps++;followups++}\n   ck(!seen.has(key+':'+v.step),'duplicate');seen.add(key+':'+v.step);\n  }else ck(v.phase==='normal'&&v.activationId===null,'normal');\n  events++;\n }serial=b.visualSerial;\n }\n const replay=replayBattle(b.replay);ck(JSON.stringify(replaySummary(b))===JSON.stringify(replaySummary(replay))&&JSON.stringify(b.runeActivationTimes)===JSON.stringify(replay.runeActivationTimes),'replay');cases++;\n }return {cases,events,followups,overlaps,stages};\n}\nclassicPhaseAudit()");assert.equal(q.cases,105);assert.equal(q.events,9640);assert.equal(q.followups,1521);assert.ok(q.overlaps>0);
});
test('same timestamp follow-up does not become a new activation and gauge survives log rollover',()=>{
 const a=environment().api,b=run("(()=>{const s=fresh();s.unlocked=20;s.monsters.moss.equip=['assassin','plane'];s.souls.assassin=1;s.souls.plane=1;const b=createBattle(s,20,'main',{seed:123});b.hp=b.hp.map(()=>1e9);activateSoul(b,'assassin',0);b.hits=2;b.nextAttack=.16;advanceBattle(b,.16);return b})()");
 const hits=b.visuals.filter(v=>v.source==='assassin'&&Math.abs(v.t-.16)<1e-8),first=hits.find(v=>v.phase==='activate'),follow=hits.find(v=>v.phase==='followup');assert.ok(first&&follow);assert.equal(first.activationId,2);assert.equal(follow.activationId,1);assert.equal(follow.step,2);assert.equal(follow.steps,2);
 const plan=a.classicImpactPlan([follow],()=>true,b.events);assert.equal(plan.activation,null);assert.equal(plan.draw[0].proc,false);b.events=[];assert.equal(a.classicImpactPlan([first],()=>true,[]).activation.v.activationId,2);assert.equal(a.classicGaugeState(b,'assassin').activationTime,.16);
 assert.ok(a.classicRuneFxArt('summon',follow).includes('2/2'));assert.ok(a.classicRuneFxArt('summon',first)!==a.classicRuneFxArt('summon',follow))
});
test('multi-hit presentation honors arena reduction and omits cancelled strikes',()=>{
 const a=environment().api,q=run("(()=>{const s=fresh();s.unlocked=20;s.monsters.moss.equip=['assassin','plane'];s.souls.assassin=1;s.souls.plane=1;const p=createBattle(s,20,'main',{seed:123});p.hp=p.hp.map(()=>1e9);activateSoul(p,'plane',0);p.next.plane=Infinity;p.nextAttack=Infinity;advanceBattle(p,.32);const ar=arenaFighter(s,1e9);activateSoul(ar,'plane',0);activateSoul(ar,'assassin',0);const dead=arenaFighter(s,1);activateSoul(dead,'plane',0);advanceBattle(dead,1);return {p,ar,dead}})()");
 assert.equal(JSON.stringify(q.p.visuals.filter(v=>v.source==='plane').map(v=>[v.phase,v.step,v.steps])),JSON.stringify([['activate',1,3],['followup',2,3],['followup',3,3]]));
 assert.equal(q.ar.visuals.find(v=>v.source==='plane').steps,1);assert.equal(q.ar.visuals.find(v=>v.source==='assassin').steps,2);assert.equal(q.ar.pending.filter(p=>p.source==='plane').length,0);assert.ok(q.dead.visuals.every(v=>v.phase!=='followup'));assert.ok(a.classicRuneFxArt('flyby',q.p.visuals[0])!==a.classicRuneFxArt('flyby',q.p.visuals.at(-1)));
});
test('presentation drops old and future events, never repeats serials and all 15 damage rune glyphs are distinct',()=>{
 const a=environment().api,b={elapsed:1,visuals:[{serial:1,t:.9},{serial:2,t:.1},{serial:3,t:.8},{serial:4,t:1.1},{serial:5,t:.99}]},before=JSON.stringify(b);assert.equal(JSON.stringify(a.classicPresentationEvents(b,2).map(v=>v.serial)),'[3,5]');assert.equal(JSON.stringify(a.classicPresentationEvents(b,5)),'[]');assert.equal(JSON.stringify(b),before);
 const ids=run('Object.keys(TRIGGERS).filter(k=>!TRIGGERS[k].buff)');assert.equal(ids.length,15);assert.equal(new Set(ids.map(id=>a.classicImpactGlyph('bolt',true,id))).size,15)
});

test('seven weapon-specific stroke curves have distinct bounded recovery and deterministic combat poses',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)'),signatures=[];let samples=0;
 for(const id of ids){const curve=[];for(let i=0;i<=100;i++){const q=a.classicWeaponStroke(id,i/100);assert.ok(Object.values(q).every(Number.isFinite));assert.ok(q.arm>=-.2&&q.arm<=1&&q.reach>=0&&q.reach<=1&&Math.abs(q.weight)<=1.8);curve.push(q);samples++}
 assert.ok(Object.values(curve.at(-1)).every(x=>Math.abs(x)<1e-9));signatures.push(JSON.stringify(curve))}
 assert.equal(new Set(signatures).size,7);assert.equal(samples,707);
 let frames=0;
 for(const id of ids)for(const n of [1,20,40,60,80,100])for(const lv of [1,20,56]){
 const b=run("(()=>{const s=fresh();s.unlocked="+n+";grantCharacter(s,'"+id+"');s.active='"+id+"';s.monsters[s.active].level="+lv+";s.monsters[s.active].equip=['might','haste','opening'];for(const k of s.monsters[s.active].equip)s.souls[k]="+lv+";const b=createBattle(s,"+n+",'main',{seed:123});advanceBattle(b,Math.min(2,b.limit));return b})()");
 const before=JSON.stringify(b);for(const offset of [0,.025,.05,.1,.25]){const c={...b,elapsed:b.elapsed+offset},q=a.classicRiderPose(c,{moving:false,time:0});assert.ok(Object.values(q).slice(1).every(Number.isFinite));assert.ok(Math.abs(q.arm)<=58&&q.reach>=0&&q.reach<=14&&Math.abs(q.bob)<=6);assert.equal(JSON.stringify(q),JSON.stringify(a.classicRiderPose(c,{moving:false,time:0})));frames++}assert.equal(JSON.stringify(b),before)}
 assert.equal(frames,630)
});
test('simultaneous hit and block aggregation preserves real damage and death, heavy defeat art differs',()=>{
 const a=environment().api,b=run("createBattle(fresh(),1,'main',{seed:123})");b.elapsed=1;b.visuals=[{t:1,hits:[{i:0,actual:4,blocked:0,killed:true}]},{t:1,hits:[{i:0,actual:0,blocked:1,killed:false}]},{t:1,hits:[{i:0,actual:3,blocked:0,killed:false}]}];b.hp[0]=0;
 const before=JSON.stringify(b),r=a.classicEnemyReactions(b).get(0);assert.equal(r.actual,7);assert.equal(r.blocked,1);assert.equal(r.killed,true);assert.equal(a.classicEnemyPose(b,0,r).reaction,'defeat');assert.equal(JSON.stringify(b),before);
 assert.ok(a.classicDefeatGlyph('heavy')!==a.classicDefeatGlyph('normal'));assert.equal(a.classicDefeatGlyph('swarm'),a.classicDefeatGlyph('normal'))
});
test('effect lifetime follows battle time and bounded pool reuse across pause and scene change',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');a.pauseBattle();const b=a.battle();a.resetEffects();const initial=a.takeEffect('spell-fx',400);assert.ok(initial);assert.equal(a.fxPool().active,1);e.advance(10000);assert.equal(a.battle().elapsed,b.elapsed);a.classicSweepEffects(b);assert.equal(a.fxPool().active,1);
 a.classicSweepEffects({...b,elapsed:b.elapsed+.399});assert.equal(a.fxPool().active,1);a.classicSweepEffects({...b,elapsed:b.elapsed+.4});assert.equal(a.fxPool().active,0);assert.equal(a.fxPool().free,1);assert.equal(e.el('effects').children.length,0);assert.equal(a.takeEffect('damage-text',500),initial);
 for(let i=0;i<100;i++)a.takeEffect('damage-text',500);assert.equal(a.fxPool().active,36);assert.equal(a.fxPool().created,36);a.classicSweepEffects({...b,elapsed:b.elapsed+1});assert.equal(a.fxPool().free,36);assert.equal(a.fxPool().active,0);a.takeEffect('spell-fx',400);a.showScene('terminal');assert.equal(a.fxPool().active,0);assert.equal(a.fxPool().created,0);assert.equal(e.el('effects').children.length,0)
});
test('damage rune sound profiles are distinct, follow-up sounds require actual damage',()=>{
 const a=environment().api,ids=run('Object.keys(TRIGGERS).filter(k=>!TRIGGERS[k].buff)'),keys=ids.map(source=>a.classicRuneCueDetail({source,phase:'activate'}));
 assert.equal(new Set(keys).size,15);assert.equal(new Set(keys.map(k=>JSON.stringify(a.classicCueNotes('rune',k)))).size,15);
 for(const source of ['assassin','plane']){const v={special:true,source,phase:'followup',hits:[{actual:1,blocked:0,killed:false}]},k=a.classicAudioPlan([v],0,'moss')[0].detail;assert.equal(k,source+'-followup');assert.ok(JSON.stringify(a.classicCueNotes('rune',k))!==JSON.stringify(a.classicCueNotes('rune',a.classicRuneCueDetail({...v,phase:'activate'}))));assert.equal(a.classicAudioPlan([{...v,hits:[]}],0,'moss').length,0)}
});

test('home presentation reflects saved stage status and never previews a random boss variant',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=10000;let cases=0;
 for(const n of Array.from({length:100},(_,i)=>i+1).concat([1000,3040,10000])){
  s.selectedStage=n;s.firstClears[n]=true;s.records[n]={attempts:2,bestTime:8,motionBestTime:9,last:{bossKind:'swarm'}};const before=JSON.stringify(s),q=a.classicHomePresentation(s);
  assert.equal(q.n,n);assert.equal(q.region,run('regionForStage('+n+').id'));assert.equal(q.cleared,true);assert.equal(q.random,n%100===0);assert.equal(q.record,n%100===0?'CLEAR':'BEST 9.00s');assert.equal(JSON.stringify(s),before);cases++
 }assert.equal(cases,103);assert.ok(a.classicTitleArtwork().includes('rider-weapon'));assert.ok(a.classicTitleArtwork().includes('classic-title-rider'))
});
test('home scenery and upgrade flag are derived from actual stage and inventory',()=>{
 const s=makeFresh();s.unlocked=80;s.selectedStage=80;s.firstClears[80]=true;s.copies.might=10;s.money=100000;s.monsters.moss.duplicates=10;
 const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');assert.equal(e.el('classicHomeView').dataset.region,'abyss');assert.equal(e.el('classicHomeView').dataset.boss,'1');assert.equal(e.el('classicHomeView').dataset.cleared,'1');assert.ok(e.el('soulCount').textContent.includes('UP'));assert.equal(e.el('quickUpgrade').dataset.ready,'1');const before=a.snapshot();a.dispatch('stage-info');assert.equal(a.snapshot(),before)
});
test('reward presentation conserves all new items and duplicates and separates pending results',()=>{
 const a=environment().api;let cases=0,items=0;
 for(const n of [1,20,30,40,60,80,100])for(const seed of [123,456]){
 const r=run("(()=>{const s=fresh();s.unlocked="+n+";s.monsters.moss.level=100;s.monsters.moss.equip=['might','haste','assassin','burst','opening'];for(const k of s.monsters.moss.equip)s.souls[k]=56;const b=createBattle(s,"+n+",'main',{seed:"+seed+"});advanceBattle(b,b.limit);return applyResult(s,b)})()");
 const before=JSON.stringify(r),q=a.classicResultPresentation(r),all=r.loot.concat(r.chest);assert.equal(q.newRunes+q.runeCopies,all.filter(x=>x.kind==='soul').length);assert.equal(q.newWeapons+q.weaponCopies,all.filter(x=>x.kind==='character').length);assert.equal(q.newRunes+q.newWeapons,all.filter(x=>x.new).length);assert.equal(q.ratio,r.kills/r.count);assert.equal(q.status,r.clear?'clear':'timeout');assert.equal(a.classicResultPresentation({...r,pendingSave:true}).status,'pending');assert.equal(JSON.stringify(r),before);cases++;items+=all.length
 }assert.equal(cases,14);assert.ok(items>100)
});
test('new result presentation remains read-only through loot inspection and return',()=>{
 const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),q=a.classicResultPresentation(r),before=a.snapshot(),saved=JSON.stringify([...e.storage]);assert.equal(e.el('resultScene').dataset.outcome,'clear');assert.equal(e.el('scatter').dataset.filled,'1');assert.equal(e.el('scatter').dataset.grouped,'1');assert.ok(e.el('resultHead').innerHTML.includes('aria-valuenow="100"'));assert.ok(e.el('classicLootSummary').textContent.includes('素材 '+q.runeCopies));a.dispatch('loot-inspect',{id:r.loot[0].id});a.dispatch('close-info');a.renderResult(r);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});

test('all 7 weapon assets retain grip geometry and unique vector finish',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)');assert.equal(new Set(ids.map(a.weaponArt)).size,7);
 for(const id of ids){const x=a.weaponArt(id);assert.ok(x.includes('viewBox="0 0 300 140"'));assert.ok(x.includes('data-finish="'+id+'"'));assert.ok(a.classicHeldWeapon(id).includes(a.classicWeaponFinish(id)));assert.ok(!/\b(?:NaN|Infinity|undefined)\b|\bid=|url\(#|<image\b|<script\b/.test(x))}
 assert.equal(a.weaponArt('invalid'),a.weaponArt('moss'))
});
test('all 33 rune symbols are unique and four family frame silhouettes differ',()=>{
 const a=environment().api,ids=run('SOULS.map(x=>x.id)'),families=run('Object.fromEntries(SOULS.map(x=>[x.id,soulFamily(x.id)]))');assert.equal(new Set(ids.map(a.classicRuneSymbol)).size,33);
 assert.equal(new Set(['passive','count','time','gold'].map(f=>a.runeFrame(f).match(/<path d="([^"]+)"/)[1])).size,4);
 for(const id of ids){const x=a.soulIcon(id);assert.ok(x.includes('data-symbol="'+id+'"'));assert.ok(x.includes('data-frame="'+families[id]+'"'));assert.ok(x.includes(a.classicRuneSymbol(id)));assert.ok(!/\b(?:NaN|Infinity|undefined)\b|\bid=|url\(#|<image\b|<script\b/.test(x))}
});
test('all 63 rider and helmet combinations reuse the same shell art',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)'),helmets=run('ORNAMENTS.map(x=>x.id)'),before=a.snapshot();assert.equal(new Set(helmets.map(a.ornamentIcon)).size,9);let combinations=0;
 for(const id of helmets){const shell=a.classicHelmetShell(id);assert.ok(a.ornamentIcon(id).includes(shell));for(const weapon of ids){const rider=a.riderArt(weapon,id);assert.ok(rider.includes(shell));assert.ok(rider.includes('data-held="'+weapon+'"'));assert.ok(!/\b(?:NaN|Infinity|undefined)\b|\bid=|url\(#|<image\b|<script\b/.test(rider));combinations++}}
 assert.equal(combinations,63);assert.equal(a.snapshot(),before);assert.equal(a.ornamentIcon('invalid'),a.ornamentIcon('none'))
});
test('refined assets appear in gear, helmet and battle views without save changes',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot();assert.ok(e.el('heroSelect').innerHTML.includes('data-finish="moss"'));a.dispatch('characters');assert.equal((e.el('characters').innerHTML.match(/class="classic-weapon-finish"/g)||[]).length,7);a.dispatch('slot',{index:'0'});assert.equal((e.el('soulGrid').innerHTML.match(/class="classic-rune-symbol"/g)||[]).length,33);a.dispatch('home');a.dispatch('classic-helmet');assert.equal((e.el('ornamentContent').innerHTML.match(/class="classic-helmet-icon"/g)||[]).length,9);a.dispatch('ornament-close');assert.equal(a.snapshot(),before);a.dispatch('start');assert.ok(e.el('fighter').innerHTML.includes('classic-helmet-shell'));e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true)
});

test('all eight regional layers have distinct repeatable silhouettes and finite movement offsets',()=>{
 const a=environment().api,regions=run('REGIONS.map(x=>x.id)'),scenes=regions.map(a.classicRegionLayer);assert.equal(regions.length,8);assert.equal(new Set(scenes.map(q=>q.farMask)).size,8);assert.equal(new Set(scenes.map(q=>q.nearMask)).size,8);
 for(const q of scenes){for(const k of ['farMask','nearMask']){const svg=decodeURIComponent(q[k]);assert.ok(svg.includes('viewBox="0 0 360 130"'));assert.ok(/M0 130V/.test(svg));assert.ok(/360[^"]*V130Z/.test(svg));assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(svg))}
 for(const p of [0,52,360,1200,3000,1e7])for(const scale of [1.05,1.3,1.72]){const x=a.classicBackdropAt(p,scale);assert.ok(x.far<=0&&x.far>-360&&x.near<=0&&x.near>-360&&x.road<=0&&x.road>-52)}
 }assert.equal(JSON.stringify(a.classicRegionLayer('unknown')),JSON.stringify(a.classicRegionLayer('forest')))
});
test('boss visual signal accurately tracks barrier, threshold, sprint, swarm and goal states',()=>{
 const a=environment().api,make=n=>run("(()=>{const s=fresh();s.unlocked="+n+";return createBattle(s,"+n+",'main',{seed:123})})()");
 const barrier=make(60),before=JSON.stringify(barrier);assert.equal(a.classicBossSignal(barrier).phase,'locked');assert.equal(JSON.stringify(barrier),before);
 barrier.hp[1]=0;assert.equal(a.classicBossSignal(barrier).phase,'locked');barrier.hp[2]=0;barrier.hp[3]=0;assert.equal(a.classicBossSignal(barrier).phase,'open');barrier.hp[0]=0;barrier.kills=4;assert.equal(a.classicBossSignal(barrier).phase,'goal');barrier.done=true;assert.equal(a.classicBossSignal(barrier).phase,'failed');barrier.clear=true;assert.equal(a.classicBossSignal(barrier).phase,'clear');
 const sprint=make(80);assert.equal(a.classicBossSignal(sprint).phase,'sprint');sprint.elapsed=3;assert.equal(a.classicBossSignal(sprint).phase,'urgent');assert.equal(a.classicBossSignal(make(40)).phase,'threshold');assert.equal(a.classicBossSignal(make(20)).phase,'swarm');assert.equal(a.classicBossSignal(make(1)),null);
 const roles=['heavy','shield','threshold','sprint','seal','swarm'];assert.equal(new Set(roles.map(a.classicBossOrnament)).size,6);for(const role of roles)assert.ok(a.classicBossOrnament(role).includes('classic-boss-mark'));assert.ok(a.roadEnemyArt('xxl',0,'barrier').includes('classic-boss-guard'));assert.ok(!a.roadEnemyArt('s',0,null).includes('classic-boss-mark'))
});
test('regional artwork and live boss signal follow demo state without writing saves',()=>{
 for(const [n,region,signal] of [[20,'ruins','swarm'],[40,'frost','threshold'],[60,'sky','locked'],[80,'abyss','sprint']]){
  const e=environment({},false,'?demo='+n),a=e.api;a.dispatch('enter');const saved=JSON.stringify([...e.storage]);assert.equal(e.el('arena').dataset.region,region);assert.equal(e.el('arena').dataset.bossSignal,signal);assert.equal(e.el('bossHud').dataset.signal,signal);assert.ok(e.el('arena').style['--classic-region-farMask'].startsWith('url('));assert.ok(e.el('enemyTrack').innerHTML.includes('classic-boss-mark'));e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().clear,true);assert.equal(JSON.stringify([...e.storage]),saved)
 }
});

test('upgrade receipts exactly match engine costs and failures for all weapons and runes',()=>{
 const q=run("function classicUpgradeChange(s,kind,id){\n if(!['soul','character'].includes(kind)||!(kind==='soul'?sdef(id):mdef(id)))return null;\n const level=()=>kind==='soul'?(s.souls[id]||0):(s.monsters[id]?.level||0),copies=()=>kind==='soul'?(s.copies[id]||0):(s.monsters[id]?.duplicates||0);\n const from=level(),beforeCopies=copies(),beforeMoney=s.money;\n if(!(kind==='soul'?purchaseSoul(s,id):upgradeCharacter(s,id)))return null;\n return {kind,id,from,to:level(),copies:beforeCopies-copies(),gold:beforeMoney-s.money};\n}\nfunction classicUpgradeReceiptAudit(){\n let cases=0,success=0,rejected=0;const ck=(v,m)=>{if(!v)throw Error(m)};\n for(const [kind,defs] of [['soul',SOULS],['character',MONSTERS]])for(const d of defs)for(const lv of [1,5,56,Number.MAX_SAFE_INTEGER])for(const mode of ['exact','goldShort','copyShort']){\n const s=fresh(),id=d.id;if(kind==='soul'){s.souls[id]=lv;s.copies[id]=soulRequired(lv)}else{grantCharacter(s,id);s.monsters[id].level=lv;s.monsters[id].duplicates=monsterRequired(lv)}\n const need=kind==='soul'?soulRequired(lv):monsterRequired(lv),cost=kind==='soul'?soulCost(id,lv):characterRankCost(s.monsters[id]);s.money=cost;\n if(mode==='goldShort')s.money=Math.max(0,cost-1);if(mode==='copyShort'){if(kind==='soul')s.copies[id]=Math.max(0,need-1);else s.monsters[id].duplicates=Math.max(0,need-1)}\n const before=JSON.stringify(s),original=JSON.parse(before),ok=kind==='soul'?purchaseSoul(original,id):upgradeCharacter(original,id),q=classicUpgradeChange(s,kind,id);\n ck(!!q===ok&&JSON.stringify(s)===JSON.stringify(original),'compatibility '+kind+' '+id+' '+lv+' '+mode);\n if(q){ck(q.from===lv&&q.to===lv+1&&q.copies===need&&q.gold===cost,'receipt');success++}else{ck(JSON.stringify(s)===before,'failed mutation');rejected++}cases++;\n }return {cases,success,rejected}\n}\nclassicUpgradeReceiptAudit()");assert.equal(q.cases,480);assert.equal(q.success,120);assert.equal(q.rejected,360);
});
test('saved boss chest opens once, rare rewards are counted from actual drops, re-render is read-only',()=>{
 const {e,a,id}=stage70RewardFixture(),r=a.result(),before=a.snapshot(),saved=JSON.stringify([...e.storage]),rare=a.classicRareRewards(r),want=run("(()=>{const a="+JSON.stringify(r.loot.concat(r.chest))+";return a.filter(x=>x.kind==='soul'&&['SR','UR'].includes(SOUL_META[x.id][0])).length})()");
 assert.equal(rare.count,want);assert.equal(e.el('resultScene').dataset.celebrate,'1');assert.equal(e.el('bossChest').dataset.opened,'1');assert.ok(e.el('bossChest').innerHTML.includes('classic-open-chest'));assert.ok(e.el('scatter').innerHTML.includes('data-rarity='));
 a.renderResult(r);assert.equal(e.el('resultScene').dataset.celebrate,'0');assert.equal(e.el('bossChest').dataset.opened,'1');a.dispatch('loot-weapon',{id});a.dispatch('close-info');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);assert.equal(a.settleBattle(),false);
 a.dispatch('loot-weapon',{id});const lv=a.state().monsters[id].level;a.dispatch('loot-weapon-upgrade',{id});assert.equal(a.state().monsters[id].level,lv+1);assert.ok(e.el('infoContent').innerHTML.includes('classic-upgrade-confirmation'));assert.ok(e.el('infoContent').innerHTML.includes('素材 -1 / 150 G'));assert.equal(e.el('resultScene').dataset.celebrate,'0')
});
test('failed boss settlement keeps closed chest and no celebration until successful retry',()=>{
 const s=run("(()=>{const s=fresh();s.unlocked=70;s.selectedStage=70;s.monsters.moss.level=1000;s.souls.might=1000;s.souls.haste=100;s.monsters.moss.equip=['might','haste'];capturePreset(s);return s})()"),e=environment({'soul_rush_classic_v9':s}),a=e.api;
 a.dispatch('enter');a.dispatch('start');const before=a.snapshot(),saved=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};e.advance(30000);assert.equal(a.result().pendingSave,true);assert.equal(e.el('resultScene').dataset.celebrate,'0');assert.equal(e.el('bossChest').dataset.opened,'0');assert.ok(!e.el('bossChest').innerHTML.includes('classic-open-chest'));assert.ok(!e.el('scatter').innerHTML.includes('data-ready="1"'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 a.dispatch('retry-settle');assert.equal(e.el('resultScene').dataset.celebrate,'0');e.context.localStorage.setItem=write;a.dispatch('retry-settle');assert.equal(a.result().pendingSave,false);assert.equal(e.el('resultScene').dataset.celebrate,'1');assert.equal(e.el('bossChest').dataset.opened,'1');const after=a.snapshot();a.dispatch('retry-settle');assert.equal(a.snapshot(),after);assert.equal(a.state().records[70].attempts,1)
});
test('explicit upgrade notices are issued only after save and low effects do not replay rewards',()=>{
 const s=makeFresh();s.money=1000;s.copies.might=10;s.monsters.moss.duplicates=10;s.options.fx='low';const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const start=a.snapshot();a.dispatch('upgrade-soul');a.dispatch('rank-up',{id:'moss'});assert.equal(a.snapshot(),start);a.dispatch('slot',{index:'0'});a.dispatch('choose-soul',{id:'might'});const before=a.snapshot(),store=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('upgrade-soul');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);assert.ok(!e.el('toast').textContent.includes('Lv.'));
 e.context.localStorage.setItem=write;a.dispatch('upgrade-soul');assert.equal(a.state().souls.might,2);assert.ok(e.el('toast').textContent.includes('Lv.1 → 2'));a.dispatch('home');a.dispatch('quick-upgrade');assert.equal(a.state().monsters.moss.level,2);assert.ok(e.el('toast').textContent.includes('素材 -1'));a.dispatch('start');e.advance(30000);assert.equal(a.scene(),'result');assert.equal(a.result().pendingSave,false);assert.equal(e.el('resultScene').dataset.celebrate,'0');assert.equal(e.el('resultScene').dataset.resultFx,'low')
});
test('boss announcements are one-shot state transitions and do not alter combat',()=>{
 const a=environment().api,b=run("(()=>{const s=fresh();s.unlocked=60;return createBattle(s,60,'main',{seed:123})})()"),read=x=>run('bossReadout('+JSON.stringify(x)+')');
 const before=JSON.stringify(b),intro=a.classicBossMilestone(b,read(b),'');assert.equal(intro.event,'intro');assert.equal(a.classicBossMilestone(b,read(b),intro.mark).event,null);assert.equal(JSON.stringify(b),before);
 b.hp[1]=0;assert.equal(a.classicBossMilestone(b,read(b),intro.mark).event,null);b.hp[2]=0;b.hp[3]=0;b.kills=3;const open=a.classicBossMilestone(b,read(b),intro.mark);assert.equal(open.event,'unlock');assert.equal(a.classicBossMilestone(b,read(b),open.mark).event,null);b.hp[0]=0;b.kills=4;const goal=a.classicBossMilestone(b,read(b),open.mark);assert.equal(goal.event,'break');assert.equal(a.classicBossMilestone(b,read(b),goal.mark).event,null);b.done=true;assert.equal(a.classicBossMilestone(b,read(b),open.mark).event,null);
 for(const n of [20,40,60,80]){const e=environment({},false,'?demo='+n),c=e.api;c.dispatch('enter');assert.equal(e.el('combatCallout').dataset.milestone,'intro');e.advance(30000);assert.equal(c.result().clear,true);assert.equal(e.el('resultScene').dataset.celebrate,'1');assert.equal(e.storage.size,0)}
});

test('original boss music is a deterministic bounded WAV loop and 576 mix combinations follow scene state',()=>{
 const a=environment().api,w=a.classicBossWav(),v=new DataView(w.buffer),ascii=(at,n)=>Array.from(w.slice(at,at+n),x=>String.fromCharCode(x)).join('');
 assert.equal(ascii(0,4),'RIFF');assert.equal(ascii(8,4),'WAVE');assert.equal(ascii(36,4),'data');assert.equal(v.getUint32(4,true),w.length-8);assert.equal(v.getUint32(40,true),w.length-44);assert.equal(v.getUint16(20,true),1);assert.equal(v.getUint16(22,true),1);assert.equal(v.getUint32(24,true),16000);assert.equal(v.getUint16(34,true),16);
 const n=(w.length-44)/2;assert.equal(n,204800);let peak=0,energy=0;for(let i=0;i<n;i++){const x=v.getInt16(44+i*2,true);peak=Math.max(peak,Math.abs(x));energy+=x*x}assert.ok(peak>5000&&peak<28000);assert.ok(energy>0);assert.equal(v.getInt16(44,true),0);assert.equal(v.getInt16(w.length-2,true),0);const other=a.classicBossWav();assert.ok(w.every((x,i)=>x===other[i]));
 let cases=0;for(const name of ['title','terminal','battle','result','characters','souls'])for(const busy of [false,true])for(const pause of [false,true])for(const hidden of [false,true])for(const on of [false,true])for(const boss of [false,true])for(const level of [0,20,100]){
 const q=a.classicMusicProfile(name,busy,pause,hidden,on,boss,level),track=name==='battle'&&!busy&&boss?'boss':name==='battle'||busy?'battle':'guild';assert.equal(q.track,track);assert.equal(q.playing,on&&!pause&&!hidden&&level>0);assert.ok(Math.abs(q.volume-({boss:.17,battle:.12,guild:.16})[track]*level/100)<1e-12);cases++
 }assert.equal(cases,576)
});
test('audio volume persists separately and is guarded by settings and demo isolation',()=>{
 const key='soul_rush_classic_audio_mix_v1',s=makeFresh(),e=environment({'soul_rush_classic_v9':s,[key]:{sound:60,music:80}}),a=e.api;a.dispatch('enter');const before=a.snapshot(),save=e.storage.get('soul_rush_classic_v9');assert.equal(a.audioLevels().sound,60);assert.equal(a.audioLevels().music,80);
 a.dispatch('audio-volume',{id:'sound-down'});assert.equal(a.audioLevels().sound,60);a.dispatch('settings');a.dispatch('audio-volume',{id:'sound-down'});assert.equal(a.audioLevels().sound,40);assert.equal(a.audioLevels().music,80);a.dispatch('audio-volume',{id:'music-up'});assert.equal(a.audioLevels().music,100);assert.equal(e.el('musicVolumeUp').disabled,true);assert.equal(e.el('soundVolumeText').textContent,'40%');assert.equal(JSON.parse(e.storage.get(key)).sound,40);assert.equal(a.snapshot(),before);assert.equal(e.storage.get('soul_rush_classic_v9'),save);
 for(let i=0;i<5;i++)a.dispatch('audio-volume',{id:'sound-down'});assert.equal(a.audioLevels().sound,0);assert.equal(e.el('soundVolumeDown').disabled,true);assert.equal(a.playSound('menu'),false);
 const reload=environment({[key]:e.storage.get(key)});assert.equal(reload.api.audioLevels().sound,0);assert.equal(reload.api.audioLevels().music,100);assert.equal(a.classicAudioMix('bad').sound,100);assert.equal(a.classicAudioMix('{"sound":-1,"music":"0"}').music,100);
 const d=environment({[key]:{sound:0,music:0}},false,'?demo=29'),b=d.api,store=JSON.stringify([...d.storage]);b.dispatch('settings');b.dispatch('audio-volume',{id:'music-down'});assert.equal(b.audioLevels().music,80);assert.equal(JSON.stringify([...d.storage]),store);
 e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('audio-volume',{id:'sound-up'});assert.equal(a.audioLevels().sound,20);assert.equal(JSON.parse(e.storage.get(key)).sound,0);assert.equal(a.snapshot(),before)
});
test('boss track caches one URL and pause resume scene switches preserve correct playback',()=>{
 const players=[],urls=[],extra={Audio:class{constructor(){this.paused=true;this.plays=0;this.sources=[];players.push(this)}set src(v){this.sources.push(v)}get src(){return this.sources.at(-1)}play(){this.paused=false;this.plays++;return Promise.resolve()}pause(){this.paused=true}},Blob:class{constructor(parts,options){this.parts=parts;this.type=options.type}},URL:{createObjectURL(b){urls.push(b);return 'blob:boss-loop'}}};
 const e=environment({},false,'',extra),a=e.api;
 a.dispatch('enter');assert.equal(players.length,1);const p=players[0];assert.equal(p.src,'../assets/audio/guild.ogg');assert.equal(p.paused,false);
 a.dispatch('start');assert.equal(p.src,'../assets/audio/battle.ogg');a.pauseBattle();assert.equal(p.paused,true);const count=p.sources.length;a.resumeBattle();assert.equal(p.paused,false);assert.equal(p.sources.length,count);e.advance(30000);assert.equal(p.src,'../assets/audio/guild.ogg');a.dispatch('home');
 const s=a.state();s.unlocked=20;s.selectedStage=20;s.monsters.moss.level=100;s.souls.might=100;a.startBattle(20);assert.equal(p.src,'blob:boss-loop');assert.equal(urls.length,1);assert.equal(urls[0].type,'audio/wav');assert.equal(a.classicMusicSource('boss'),'blob:boss-loop');assert.equal(urls.length,1);
 a.pauseBattle();a.dispatch('pause-settings');for(let i=0;i<5;i++)a.dispatch('audio-volume',{id:'music-down'});assert.equal(p.paused,true);assert.equal(a.audioLevels().music,0);a.dispatch('close-settings');a.resumeBattle();assert.equal(p.paused,true);e.context.document.hidden=true;a.syncMusic();assert.equal(p.paused,true);e.context.document.hidden=false;
 a.pauseBattle();a.dispatch('pause-settings');a.dispatch('audio-volume',{id:'music-up'});a.dispatch('close-settings');a.resumeBattle();assert.equal(p.paused,false);assert.ok(Math.abs(p.volume-.034)<1e-12);assert.equal(urls.length,1);assert.equal(a.state().selectedStage,20)
});
test('sound levels scale oscillator gains and four milestone cues respect voice limits',()=>{
 const e=environment({'soul_rush_classic_audio_mix_v1':{sound:40,music:100}}),a=e.api,peaks=[],param=()=>({setValueAtTime(){},linearRampToValueAtTime(v){peaks.push(v)},exponentialRampToValueAtTime(){}}),ctx={state:'running',currentTime:0,destination:{},createGain(){return {gain:param(),connect(){},disconnect(){}}},createOscillator(){return {frequency:param(),connect(){},disconnect(){},start(){},stop(){}}}};
 a.audioTestContext(ctx);assert.equal(a.playSound('hit','moss'),true);assert.ok(Math.abs(peaks[0]-.028*.4)<1e-12);a.stopClassicSounds();
 const ids=['unlock','boss-break','boss-clear','treasure'];assert.equal(new Set(ids.map(id=>JSON.stringify(a.classicCueNotes(id)))).size,4);
 for(const k of ids){assert.ok(a.playSound(k));a.stopClassicSounds()}for(let i=0;i<8;i++)a.playSound('treasure');assert.ok(a.voiceCount()<=12);a.dispatch('settings');a.dispatch('audio-volume',{id:'sound-down'});a.dispatch('audio-volume',{id:'sound-down'});assert.equal(a.audioLevels().sound,0);assert.equal(a.voiceCount(),0);assert.equal(a.playSound('treasure'),false)
});

test('AREA picker covers all 10000 stages without locked entries or changes to saved progress',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=10000;s.selectedStage=1;s.firstClears[10]=true;const before=JSON.stringify(s);let total=0;
 for(let n=1;n<=10000;n++){const q=a.classicAreaPicker(s,n);assert.equal(q.valid,true);assert.equal(q.selected,n);assert.equal(q.first,Math.floor((n-1)/10)*10+1);assert.equal(q.last,Math.min(q.first+9,10000));assert.equal(q.rows.filter(x=>x.selected).length,1);assert.equal(q.rows.find(x=>x.selected).n,n);assert.ok(q.rows.every(x=>x.n>=1&&x.n<=s.unlocked&&x.boss===(x.n%10===0)&&x.cleared===!!s.firstClears[x.n]));for(const k of ['prev','next','prevBoss','nextBoss'])assert.ok(q[k]===null||q[k]>=1&&q[k]<=s.unlocked);if(q.prevBoss!==null)assert.ok(q.prevBoss<n&&q.prevBoss%10===0);if(q.nextBoss!==null)assert.ok(q.nextBoss>n&&q.nextBoss%10===0);total+=q.rows.length}
 assert.equal(total,100000);assert.equal(JSON.stringify(s),before);
 for(const unlocked of [1,9,10,11,19,20,21,99,100,101,9999]){s.unlocked=unlocked;s.selectedStage=unlocked;const q=a.classicAreaPicker(s,unlocked);assert.equal(q.last,unlocked);assert.equal(q.next,null);assert.ok(q.rows.every(x=>x.n<=unlocked));assert.equal(a.classicAreaPicker(s,unlocked+1).valid,false)}
});
test('AREA drafts, boss shortcuts and invalid input remain read-only until confirm',()=>{
 const s=makeFresh();s.unlocked=105;s.selectedStage=51;s.firstClears[50]=true;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]);
 a.dispatch('area-draft',{id:'first'});a.dispatch('area-go');assert.equal(a.snapshot(),before);a.dispatch('area-open');
 assert.ok(e.el('classicAreaPicker').innerHTML.includes('AREA 51–60'));a.dispatch('area-draft',{id:'prevBoss'});assert.equal(e.el('areaInput').value,'50');assert.ok(e.el('classicAreaPicker').innerHTML.includes('data-index="50" data-boss="1" data-clear="1"'));
 a.dispatch('area-draft',{id:'next'});assert.equal(e.el('areaInput').value,'60');a.dispatch('area-draft',{id:'pick',index:'99'});assert.equal(e.el('areaInput').value,'60');a.dispatch('area-draft',{id:'last'});assert.equal(e.el('areaInput').value,'105');assert.equal((e.el('classicAreaPicker').innerHTML.match(/class="classic-area-tile"/g)||[]).length,5);
 e.el('areaInput').value='106';e.events.get('areaInput:input')();assert.equal(e.el('classicAreaGo').disabled,true);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
 a.dispatch('area-draft',{id:'first'});assert.equal(e.el('areaInput').value,'1');assert.equal(e.el('classicAreaGo').disabled,false);a.dispatch('area-close');assert.equal(a.snapshot(),before);
 a.dispatch('area-open');a.dispatch('area-draft',{id:'prevBoss'});const write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('area-go');assert.equal(a.snapshot(),before);assert.equal(e.el('areaDialog').open,true);assert.equal(e.el('areaInput').value,'50');assert.ok(e.el('areaError').textContent.includes('保存'));e.context.localStorage.setItem=write;a.dispatch('area-go');assert.equal(a.state().selectedStage,50);assert.equal(e.el('areaDialog').open,false);assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).selectedStage,50)
});
test('home upgrade shortcut and quick filters use actual inventory without modifying it',()=>{
 const s=makeFresh();s.money=5000;s.copies.might=run('soulRequired(1)');s.souls.haste=1;s.copies.haste=3;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]);assert.equal(e.el('soulCount').dataset.ready,'1');assert.equal(e.el('soulCount').disabled,false);assert.equal(a.classicReadyRunes(a.state()).length,1);
 a.dispatch('runes-ready');assert.equal(a.scene(),'souls');assert.equal(e.el('soulFilter').value,'upgrade');assert.equal(e.el('soulDetail').hidden,false);assert.ok(e.el('soulDetail').innerHTML.includes('data-action="upgrade-soul"'));assert.equal(a.snapshot(),before);
 a.dispatch('classic-rune-close');a.dispatch('classic-filter');a.dispatch('rune-filter',{id:'equipped'});assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,1);a.dispatch('rune-filter',{id:'new'});assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,1);assert.ok(e.el('soulGrid').innerHTML.includes('data-id="haste"'));a.dispatch('rune-filter',{id:'all'});assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,33);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);
 a.dispatch('home');a.dispatch('runes-ready');a.dispatch('upgrade-soul');assert.equal(a.state().souls.might,2);a.dispatch('home');assert.equal(e.el('soulCount').disabled,true);a.dispatch('runes-ready');assert.equal(a.scene(),'terminal')
});
test('stale rune commands cannot change a build outside a visible detail sheet',()=>{
 const s=makeFresh();s.souls.haste=1;s.money=5000;s.copies.haste=5;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),store=JSON.stringify([...e.storage]);
 a.dispatch('slot',{index:'1'});a.dispatch('equip-soul');a.dispatch('remove-soul');a.dispatch('choose-soul',{id:'haste'});a.dispatch('classic-rune-close');assert.equal(a.classicRuneActionAllowed(),false);a.dispatch('equip-soul');a.dispatch('upgrade-soul');a.dispatch('remove-soul');a.dispatch('home');a.dispatch('soul-slot',{index:'0'});a.dispatch('equip-soul');a.dispatch('remove-soul');a.dispatch('rune-filter',{id:'upgrade'});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);assert.equal(a.scene(),'terminal');
 a.dispatch('slot',{index:'1'});a.dispatch('choose-soul',{id:'haste'});assert.equal(a.classicRuneActionAllowed(),true);a.dispatch('equip-soul');assert.ok(a.state().monsters.moss.equip.includes('haste'));assert.equal(e.el('soulDetail').hidden,true)
});


test('source builds filter by family and actual ownership without changing progress',()=>{
 const s=makeFresh(),e=environment({'soul_rush_classic_v9':s}),a=e.api;const before=a.snapshot(),store=JSON.stringify([...e.storage]);a.dispatch('enter');a.dispatch('stage-info');a.dispatch('source-compare');
 const expected={all:15,early:2,time:8,speed:7,owned:1};
 for(const [id,count] of Object.entries(expected)){const q=a.classicSourceComparison(s,'owned','standard',id);assert.equal(q.rows.length,count,id);assert.equal(q.rows[0].id,'current');a.dispatch('source-filter',{id});assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,count,id)}
 a.dispatch('source-filter',{id:'early'});assert.ok(e.el('infoContent').innerHTML.includes('匿名の刺客'));assert.ok(e.el('infoContent').innerHTML.includes('未所持（試算のみ）'));a.dispatch('source-mode',{id:'sample'});assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,2);assert.ok(e.el('infoContent').innerHTML.includes('Lv.50'));a.dispatch('source-compare');assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,15);
 assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);const own=makeFresh();for(const id of ['might','haste','assassin'])own.souls[id]=1;const q=a.classicSourceComparison(own,'owned','standard','owned');assert.ok(q.rows.some(r=>r.id==='early-assassin'));assert.ok(q.rows.every(r=>r.owned&&!r.missing.length));
});

test('source synergy audit matches engine and never changes state',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=100;s.selectedStage=100;const before=JSON.stringify(s);
 for(const id of ['current','guitar-area','guitar-shrink','early-assassin','speed-dagger','speed-lancet-meteor'])for(const mode of ['owned','sample'])for(const v of ['standard','swarm','onehit','barrier','sprint']){
  const q=a.classicSourceAudit(s,id,mode,v);assert.ok(q);const row=a.classicSourceComparison(s,mode,v).rows.find(x=>x.id===id);
  assert.equal(q.base.clear,row.result.clear);assert.equal(q.base.kills,row.result.kills);assert.ok(Math.abs(q.base.elapsed-row.result.elapsed)<1e-7);assert.ok(Math.abs(q.base.damage-row.result.damage)<1e-5);assert.equal(q.removed.length,row.equip.length);assert.equal(q.base.samples[0].t,0);assert.ok(q.base.samples.every(x=>x.t<=q.base.elapsed&&x.t<=q.base.limit));
  const c=id==='current'?JSON.parse(JSON.stringify(s)):a.classicSourceTrialState(s,row,mode).c;
  for(const x of q.removed){const z=JSON.parse(JSON.stringify(c));z.monsters[z.active].equip=z.monsters[z.active].equip.filter(k=>k!==x.id);const r=run(`(()=>{const b=createBattle(${JSON.stringify(z)},100,'main',{seed:123,variant:'${v}'});advanceBattle(b,b.limit);return {clear:b.clear,kills:b.kills,elapsed:b.elapsed,damage:b.damageDealt,hits:b.hits,remaining:b.hp.reduce((a,x)=>a+x,0)}})()`);
   assert.equal(x.result.clear,r.clear);assert.equal(x.result.kills,r.kills);assert.ok(Math.abs(x.result.elapsed-r.elapsed)<1e-7);assert.ok(Math.abs(x.result.damage-r.damage)<1e-5);assert.equal(x.result.normalAttacks,r.hits);assert.ok(Math.abs(x.result.remainingHP-r.remaining)<1e-5);assert.ok(!x.result.runes.some(k=>k.id===x.id))
  }
  if(id==='guitar-area'){const without=q.removed.find(x=>x.id==='timewarp').result;assert.ok(q.base.runes.find(x=>x.id==='plane').period<without.runes.find(x=>x.id==='plane').period)}
  if(id==='guitar-shrink')assert.ok(q.base.enemyScale<q.removed.find(x=>x.id==='shrink').result.enemyScale);
 }
 assert.equal(JSON.stringify(s),before);assert.equal(a.classicSourceAudit(s,'invalid'),null);assert.equal(a.classicSourceAudit(s,'current','invalid'),null);
});
test('source audit UI preserves filters, mode and data; unowned and hypothetical apply are refused',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('stage-info');a.dispatch('source-compare');a.dispatch('source-filter',{id:'time'});a.dispatch('source-audit',{id:'early-assassin'});assert.ok(e.el('infoContent').innerHTML.includes('classic-source-comparison'));a.dispatch('source-audit',{id:'guitar-area'});assert.equal((e.el('infoContent').innerHTML.match(/data-audit-rune=/g)||[]).length,4);assert.ok(e.el('infoContent').innerHTML.includes('敵幅'));assert.ok(!e.el('infoContent').innerHTML.includes('data-action="source-apply"'));a.dispatch('source-apply',{id:'guitar-area'});a.dispatch('source-audit-back');assert.equal((e.el('infoContent').innerHTML.match(/data-source-build=/g)||[]).length,8);a.dispatch('source-mode',{id:'sample'});a.dispatch('source-audit',{id:'guitar-area'});assert.ok(e.el('infoContent').innerHTML.includes('参考Lv7/50'));assert.ok(!e.el('infoContent').innerHTML.includes('data-action="source-apply"'));a.dispatch('close-info');a.dispatch('source-apply',{id:'guitar-area'});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved)
});
test('owned source build only applies after confirmation and successful save',()=>{
 const s=makeFresh();s.souls.haste=2;s.souls.assassin=3;s.money=123;s.gems=45;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);
 a.dispatch('stage-info');a.dispatch('source-compare');a.dispatch('source-filter',{id:'owned'});a.dispatch('source-audit',{id:'early-assassin'});assert.ok(e.el('infoContent').innerHTML.includes('data-action="source-apply"'));a.dispatch('source-apply',{id:'guitar-area'});e.context.confirm=()=>false;a.dispatch('source-apply',{id:'early-assassin'});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 e.context.confirm=()=>true;const write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('source-apply',{id:'early-assassin'});assert.equal(a.snapshot(),before);assert.ok(e.el('infoDialog').open);e.context.localStorage.setItem=write;
 a.dispatch('source-apply',{id:'early-assassin'});const x=a.state();assert.equal(JSON.stringify(x.monsters.moss.equip),JSON.stringify(['might','haste','assassin']));assert.equal(JSON.stringify(x.presets[0].equip),JSON.stringify(x.monsters.moss.equip));assert.equal(JSON.stringify(x.presets.slice(1)),JSON.stringify(s.presets.slice(1)));assert.equal(x.money,123);assert.equal(x.gems,45);assert.equal(JSON.stringify(x.souls),JSON.stringify(s.souls));assert.equal(e.el('infoDialog').open,false);assert.equal(JSON.parse(e.storage.get('soul_rush_classic_v9')).monsters.moss.equip.length,3)
});

test('weapon socket rings follow actual trigger clocks for every legal weapon-rune pairing',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,SOULS,TRIGGERS,createBattle,advanceBattle,front,soulPeriod,BALANCE_MASTER})');let checked=0;
 for(const d of eng.MONSTERS)for(const rune of eng.SOULS){const id=rune.id;if(!d.allowed.includes(id))continue;
  for(const n of [20,80]){
   const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=12;s.monsters[d.id].equip=[id];s.souls[id]=15;const b=eng.createBattle(s,n,'main',{seed:123}),tr=eng.TRIGGERS[id],kind=id==='opening'?'opening':tr?.every?'count':tr?.period?'time':'passive';
   for(const at of [0,.5,2,3,6,12,24].filter(v=>v<=b.limit)){
    eng.advanceBattle(b,at);const before=JSON.stringify(b),g=a.classicRuneSocketState(b,id),stopped=b.done||eng.front(b)<0,ended=stopped||kind==='opening'&&b.elapsed>=eng.BALANCE_MASTER.combat.openingSeconds;
    assert.equal(g.kind,kind);assert.ok(g.ratio>=0&&g.ratio<=1);assert.equal(g.count,b.sourceStats[id]?.activations||0);
    if(ended){assert.equal(g.phase,'end');assert.equal(g.ratio,0);assert.equal(g.live,false)}
    else if(kind==='passive'){assert.equal(g.phase,'passive');assert.equal(g.ratio,1);assert.equal(g.live,false)}
    else if(kind==='opening'){assert.equal(g.live,true);assert.ok(Math.abs(g.ratio-(1-b.elapsed/eng.BALANCE_MASTER.combat.openingSeconds))<1e-8)}
    else{const expected=kind==='count'?b.hits%tr.every/tr.every:Math.min(1,Math.max(0,1-((b.next[id]??b.elapsed)-b.elapsed)/eng.soulPeriod(b,id)));assert.ok(Math.abs(g.ratio-expected)<1e-8);const age=b.elapsed-(b.runeActivationTimes?.[id]??-Infinity);assert.equal(g.live,g.count>0&&age>=-1e-9&&age<eng.BALANCE_MASTER.effects.presentation.flashSeconds)}
    const pulse=a.classicWeaponPulseState(b,true),off=a.classicWeaponPulseState(b,false);assert.ok(pulse.glow>=0&&pulse.glow<=1);assert.equal(off.glow,0);if(pulse.glow>0)assert.ok(!stopped&&b.visuals.some(v=>v.source==='normal'&&v.t<=b.elapsed+1e-9));assert.equal(JSON.stringify(b),before);checked++;
   }
  }
 }
 assert.ok(checked>=2000,checked);
});
test('weapon socket state ignores follow-ups, stale activations and empty equipment',()=>{
 const a=environment().api,b=run("(()=>{const s=fresh();s.unlocked=20;s.selectedStage=20;s.souls.assassin=1;s.souls.opening=1;s.monsters.moss.equip=['might','assassin','opening'];return createBattle(s,20,'main',{seed:123})})()");
 assert.equal(a.classicRuneSocketState(b,'plane'),null);assert.equal(a.classicRuneSocketState(b,'assassin').live,false);assert.equal(a.classicRuneSocketState(b,'might').phase,'passive');assert.equal(a.classicRuneSocketState(b,'opening').phase,'opening');
 b.elapsed=4;b.sourceStats.assassin={activations:3};b.runeActivationTimes={assassin:1};b.visuals=[{source:'assassin',phase:'followup',t:4,special:true}];let g=a.classicRuneSocketState(b,'assassin');assert.equal(g.count,3);assert.equal(g.live,false);assert.equal(a.classicWeaponPulseState(b).glow,0);
 b.runeActivationTimes.assassin=4;g=a.classicRuneSocketState(b,'assassin');assert.equal(g.live,true);assert.equal(a.classicRuneSocketState(b,'opening').phase,'end');b.visuals.push({source:'normal',t:4,special:false});assert.equal(a.classicWeaponPulseState(b).glow,1);b.done=true;assert.equal(a.classicRuneSocketState(b,'assassin').phase,'end');assert.equal(a.classicRuneSocketState(b,'assassin').live,false);assert.equal(a.classicWeaponPulseState(b).glow,0)
});
test('socket progress and weapon pulse freeze on pause and reset on a fresh battle',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');const b=a.battle(),ids=Object.keys(b.stats.levels);assert.ok(ids.length>=3);e.advance(1500);
 for(const id of ids){const g=a.classicRuneSocketState(b,id),x=e.el('classic-battle-rune-'+id);assert.equal(x.dataset.triggerKind,g.kind);assert.equal(x.dataset.progress,Math.round(g.ratio*100)+'%');assert.equal(x.dataset.activations,String(g.count));assert.equal(x.dataset.live,g.live?'1':'0');assert.equal(x.style['--rune-progress'],x.dataset.progress)}
 a.pauseBattle();const before=JSON.stringify(b),sockets=JSON.stringify(ids.map(id=>e.el('classic-battle-rune-'+id).dataset)),pulse=e.el('classicBattleWeapon').dataset.attackGlow;e.advance(5000);assert.equal(JSON.stringify(b),before);assert.equal(JSON.stringify(ids.map(id=>e.el('classic-battle-rune-'+id).dataset)),sockets);assert.equal(e.el('classicBattleWeapon').dataset.attackGlow,pulse);
 a.resumeBattle();e.advance(1000);assert.ok(b.elapsed>1.5);a.pauseBattle();a.abortBattle();a.dispatch('retry');const fresh=a.battle();assert.equal(fresh.elapsed,0);assert.equal(e.el('classicBattleWeapon').dataset.attackGlow,'0');for(const id of Object.keys(fresh.stats.levels)){assert.equal(e.el('classic-battle-rune-'+id).dataset.activations,'0');const g=a.classicRuneSocketState(fresh,id);assert.equal(e.el('classic-battle-rune-'+id).dataset.progress,Math.round(g.ratio*100)+'%')}
});

test('field lightning and explosions only use visible actual targets and have bounded geometry',()=>{
 const a=environment().api,rect={width:320,height:220},p=i=>i===9?null:{x:12+i*23,y:50+i*6,width:24,height:50},hits=[{i:0,actual:0,blocked:0},{i:1,actual:3,blocked:0},{i:2,actual:0,blocked:1},{i:2,actual:2,blocked:0},{i:9,actual:1,blocked:0},...Array.from({length:8},(_,j)=>({i:j+3,actual:1,blocked:0}))];
 const ids=['spark','fixedbolt','burst','pillar','meteor','starfall','plane'];for(const source of ids){const v={source,special:true,buff:false,phase:source==='plane'?'followup':'activate',step:2,steps:3,serial:11,hits},before=JSON.stringify(v),q=a.classicFieldFxPlan(v,p,rect);assert.ok(q);assert.equal(q.mode,source==='spark'||source==='fixedbolt'?'lightning':'ground');assert.equal(q.targets.length,8);assert.ok(!q.targets.some(x=>x.i===0||x.i===9));assert.equal(new Set(q.targets.map(x=>x.i)).size,q.targets.length);assert.ok(q.targets.every(x=>x.x>=0&&x.x<=rect.width&&x.ground>=0&&x.ground<=rect.height&&x.size>=20&&x.size<=72));const art=a.classicFieldFxArt(q,v);assert.ok(art.includes('classic-field-svg'));assert.equal((art.match(/data-field-target=/g)||[]).length,q.targets.length);assert.ok(!/NaN|Infinity/.test(art));assert.ok(art.includes('2/3'));assert.equal(JSON.stringify(v),before);
 assert.equal(a.classicFieldFxPlan({...v,hits:[]},p,rect),null);assert.equal(a.classicFieldFxPlan({...v,buff:true},p,rect),null);assert.equal(a.classicFieldFxPlan(v,()=>null,rect),null);assert.equal(a.classicFieldFxPlan(v,p,{width:0,height:0}),null);
 }
 assert.equal(a.classicFieldFxPlan({special:false,source:'normal',hits},p,rect),null);assert.equal(a.classicFieldFxPlan({special:true,source:'plane',phase:'activate',hits},p,rect),null);
});
test('real combat field effects preserve actual hits and never change battle state',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle,advanceBattle,positionAt})'),ids=['spark','fixedbolt','burst','pillar','meteor','starfall','plane'];let cases=0,observed=new Set(),checked=0;
 for(const d of eng.MONSTERS)for(const n of [20,29,30,60,80,100]){
 const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=8;const equip=ids.slice(0,d.slots);if(n%3===0)equip.splice(0,Math.min(2,equip.length),'plane','starfall');s.monsters[d.id].equip=[...new Set(equip)];for(const id of s.monsters[d.id].equip)s.souls[id]=8;
 const b=eng.createBattle(s,n,'main',{seed:123,variant:'swarm'});let seen=0;for(let at=.25;at<=b.limit+.001&&!b.done;at+=.25){eng.advanceBattle(b,at);const before=JSON.stringify(b);
 for(const v of b.visuals.filter(x=>x.serial>seen)){const project=i=>{const x=b.positions[i]-eng.positionAt(b)+50;return x>=0&&x<=320?{x,y:130,width:Math.min(75,b.enemyWidths[i]),height:40}:null},q=a.classicFieldFxPlan(v,project,{width:320,height:220});if(!q)continue;observed.add(q.source);assert.ok(q.targets.every(p=>v.hits.some(x=>x.i===p.i&&(x.actual>0||x.blocked>0))&&project(p.i)));assert.ok(!/NaN|Infinity/.test(a.classicFieldFxArt(q,v)));checked++}
 seen=b.visualSerial;assert.equal(JSON.stringify(b),before)
 }cases++}
 assert.equal(cases,42);assert.ok(checked>10,checked);assert.ok(observed.has('spark')&&observed.has('burst'),JSON.stringify([...observed]));
});
test('effect budget retains fresh important impacts and reuses bounded nodes',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');a.pauseBattle();const b=a.battle();a.resetEffects();const nodes=[];
 for(let i=0;i<36;i++)nodes.push(a.classicTakePriorityEffect('spell-fx',1000,1,b));assert.ok(nodes.every(Boolean));assert.equal(a.fxPool().active,36);
 const critical=a.classicTakePriorityEffect('defeat-sparks',420,4,b);assert.ok(critical);assert.equal(critical.dataset.priority,'4');assert.equal(a.fxPool().active,36);assert.equal(a.fxPool().created,36);
 for(let i=0;i<35;i++)assert.ok(a.classicTakePriorityEffect('damage-text',500,4,b));assert.equal(a.classicTakePriorityEffect('spell-fx',300,1,b),null);assert.equal(a.classicTakePriorityEffect('defeat-sparks',420,4,b),null);
 const replacement=a.classicTakePriorityEffect('defeat-sparks',420,4,{...b,elapsed:b.elapsed+.19});assert.ok(replacement);assert.equal(replacement.dataset.born,String(b.elapsed+.19));assert.equal(a.fxPool().created,36);assert.equal(a.fxPool().active,36);assert.equal(e.el('effects').children.length,36);
 a.classicSweepEffects({...b,done:true});assert.equal(a.fxPool().active,0);assert.equal(a.fxPool().free,36)
});

test('enemy art differentiates all six sizes and preserves each boss role',()=>{
 const a=environment().api,ids=run('ENEMY_SIZES.map(x=>x.id)'),art=ids.map(id=>a.roadEnemyArt(id,0,null));assert.equal(new Set(art).size,6);
 for(let i=0;i<ids.length;i++){assert.ok(art[i].includes('data-art-size="'+ids[i]+'"'));assert.ok(art[i].includes('classic-enemy-wear'));assert.ok(art[i].includes('classic-enemy-critical'));assert.ok(art[i].includes('classic-enemy-face'));assert.ok(art[i].includes('classic-enemy-defeated'));assert.ok(!/NaN|undefined|Infinity/.test(art[i]));}
 const faces=Array.from({length:5},(_,i)=>a.roadEnemyArt('m',i,null));assert.equal(new Set(faces).size,5);
 const roles=[['standard','heavy'],['onehit','threshold'],['sprint','sprint'],['barrier','shield'],['swarm','swarm']];for(const [kind,role] of roles){const x=a.roadEnemyArt(kind==='swarm'?'xs':'xxl',0,kind);assert.ok(x.includes('data-art-role="'+role+'"'));assert.ok(x.includes('classic-boss-mark'));}
 assert.ok(a.roadEnemyArt('s',1,'barrier').includes('data-art-role="seal"'));
});
test('enemy health presentation follows actual HP boundaries, including barrier and shrink',()=>{
 const a=environment().api,eng=run('({fresh,createBattle,advanceBattle})');let count=0;
 for(const n of [1,10,20,30,40,60,80,100,3040,10000])for(const variant of (n%100===0?['standard','swarm','onehit','barrier','sprint']:['standard']))for(const shrink of [0,1,50]){
 const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(shrink){s.souls.shrink=shrink;s.monsters.moss.equip.push('shrink')}const b=eng.createBattle(s,n,'main',{seed:123,variant});
 for(const i of [0,Math.min(1,b.hp.length-1),b.hp.length-1])for(const [p,expected] of [[1,'full'],[.650001,'full'],[.65,'wounded'],[.5,'wounded'],[.250001,'wounded'],[.25,'critical'],[.01,'critical'],[0,'defeated']]){b.hp[i]=b.stage.hp[i]*p;const before=JSON.stringify(b);assert.equal(a.classicEnemyHealthState(b,i),expected);assert.equal(JSON.stringify(b),before);count++}
 }assert.equal(count,1296);
 const e=environment({},false,'?demo=60'),ui=e.api;ui.dispatch('enter');const b=ui.battle();ui.pauseBattle();const before=JSON.stringify(b);ui.updateBattle();assert.equal(e.el('enemy-0').dataset.hpState,'full');assert.equal(e.el('enemy-0').dataset.shield,'1');assert.equal(JSON.stringify(b),before);
 b.hp[1]=b.hp[2]=b.hp[3]=0;b.hp[0]=b.stage.hp[0]*.5;ui.updateBattle();assert.equal(e.el('enemy-0').dataset.hpState,'wounded');assert.equal(e.el('enemy-0').dataset.shield,'0');b.hp[0]=b.stage.hp[0]*.25;ui.updateBattle();assert.equal(e.el('enemy-0').dataset.hpState,'critical');b.hp[0]=0;ui.updateBattle();assert.equal(e.el('enemy-0').dataset.hpState,'defeated');assert.equal(e.el('enemy-0').dataset.dead,'1');
});
test('enemy info uses matching boss portraits for fixed and random candidates without saving',()=>{
 const s=makeFresh();s.unlocked=100;s.selectedStage=40;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('stage-info');assert.ok(e.el('infoContent').innerHTML.includes('data-art-role="threshold"'));assert.ok(!e.el('infoContent').innerHTML.includes('data-art-role="heavy"'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 for(const [n,role] of [[10,'heavy'],[20,'swarm'],[40,'threshold'],[60,'shield'],[80,'sprint']]){const q=a.classicStageModel(s,n);assert.ok(a.classicStageCard(q).includes('data-art-role="'+role+'"'))}
 const r=makeFresh();r.unlocked=100;r.selectedStage=100;const z=environment({'soul_rush_classic_v9':r}),u=z.api;u.dispatch('enter');const original=u.snapshot(),store=JSON.stringify([...z.storage]);u.dispatch('stage-info');const x=z.el('infoContent').innerHTML;for(const role of ['heavy','swarm','threshold','shield','sprint'])assert.ok(x.includes('data-art-role="'+role+'"'));assert.equal((x.match(/classic-stage-compact-art/g)||[]).length,5);assert.ok(x.includes('順番は予告しません'));assert.equal(u.snapshot(),original);assert.equal(JSON.stringify([...z.storage]),store);
});

test('reference gear layout retains slots, material indicators and read-only browsing',()=>{
 const s=makeFresh();s.souls.haste=1;s.copies.haste=2;s.money=0;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('slot',{index:'0'});
 assert.equal(e.el('classicRuneHeader').dataset.build,'1');assert.equal(e.el('classicRuneHeader').dataset.weapon,'moss');const g=e.el('soulGrid').innerHTML;assert.ok(g.includes('data-equipped="1"'));assert.ok(g.includes('data-material="ready"'));assert.ok(g.includes('data-upgrade="gold"'));assert.ok(g.includes('class="classic-material-marker"'));assert.equal((g.match(/class="classic-material-arrow"/g)||[]).length,0);assert.equal((g.match(/class="classic-level"/g)||[]).length,33);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 assert.ok(a.classicMaterialBar(10,5,true,true).includes('width:100.0%'));assert.ok(!a.classicMaterialBar(0,5,false,false).includes('classic-material-arrow'));assert.ok(a.classicMaterialBar(2,5,true,false).includes('width:40.0%'));
 a.dispatch('characters');assert.equal(e.el('classicWeaponHeader').dataset.weapon,'moss');assert.equal((e.el('characters').innerHTML.match(/class="classic-level"/g)||[]).length,7);
});
test('seven weapon windups track the next real attack clock and do not alter combat',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle,normalEventAt,currentSpeed,advanceBattle,front,movementAt})'),motion={moving:false,time:0};let checked=0;
 for(const d of eng.MONSTERS)for(const n of [1,20,40,60,80,100]){
 const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].equip=[];const b=eng.createBattle(s,n,'main',{seed:123,variant:'standard'});const next=eng.normalEventAt(b);assert.ok(Number.isFinite(next));b.elapsed=Math.max(0,next-.02);const old=JSON.stringify(b),q=a.classicRiderMotion(b,motion);
 assert.equal(JSON.stringify(b),old);assert.equal(q.phase,'windup');assert.ok(q.windup>0&&q.windup<=1);assert.ok(q.arm<0&&q.arm>=-132);assert.equal(a.classicRiderMotion(b,{moving:true,time:0}).windup,0);assert.equal(a.classicRiderMotion(b,motion,false).arm,0);
 b.elapsed=Math.max(0,next-.5);assert.equal(a.classicRiderMotion(b,motion).windup,0);b.elapsed=next;eng.advanceBattle(b,next);const after=JSON.stringify(b);const p=a.classicRiderMotion(b,motion);assert.equal(p.windup,0);assert.ok(p.arm>=0);assert.equal(JSON.stringify(b),after);b.hp.fill(0);assert.equal(a.classicRiderMotion(b,motion).windup,0);b.done=true;assert.equal(a.classicRiderMotion(b,motion).phase,'end');checked++;
 }assert.equal(checked,42);
});
test('windup state is presentation only and freezes during pause',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(1200);a.pauseBattle();const f=e.el('fighter'),b=a.battle(),old=JSON.stringify(b),style=JSON.stringify(f.style);e.advance(5000);assert.equal(JSON.stringify(b),old);assert.equal(JSON.stringify(f.style),style);assert.ok(Number(f.dataset.windup)>=0&&Number(f.dataset.windup)<=1);a.dispatch('fx-mode');a.updateBattle();assert.equal(f.dataset.windup,'0.000');assert.equal(f.style['--rig-arm'],'0.000deg');
});

test('production edition detects old save without importing or mutating it',()=>{for(let i=1;i<=9;i++){const s=makeFresh();delete s.edition;s.money=1234;const key='soul_rush_prototype_v'+i,e=environment({[key]:s}),a=e.api;assert.ok(e.el('classicLegacyLink').textContent.includes('保存あり'));assert.equal(a.state().money,0);assert.equal(e.storage.get(key),JSON.stringify(s));assert.equal(e.storage.has('soul_rush_classic_v9'),false);}const e=environment();assert.equal(e.el('classicLegacyLink').textContent,'旧版30秒')});

test('reward tray filters preserve quantities and group every acquired rune exactly once',()=>{
 const a=environment().api,meta=run('SOUL_META'),ids=Object.keys(meta),r={loot:[],chest:[],pendingSave:false},s=makeFresh();s.money=1000000;
 for(let i=0;i<ids.length;i++){const id=ids[i];s.souls[id]=1;s.copies[id]=i%3===0?20:0;for(let n=0;n<i%5+1;n++)r.loot.push({kind:'soul',id,new:n===0&&i%2===0})}
 r.chest.push({kind:'character',id:'moss',new:false},{kind:'soul',id:ids[0],new:false});const before=JSON.stringify([s,r]);
 for(const mode of ['all','new','rare','ready']){
 const q=a.classicLootFilterModel(s,r,mode),ready=a.classicRewardUpgradeReady(s,r).runes,allowed=mode==='all'?ids:mode==='new'?ids.filter((_,i)=>i%2===0):mode==='rare'?ids.filter(id=>['SR','UR'].includes(meta[id][0])):ready;
 const rows=a.classicLootLayout(q.visible,q.grouped);assert.equal(q.counts[mode],allowed.length);assert.equal(rows.length,allowed.length);assert.equal(rows.reduce((sum,x)=>sum+x.count,0),q.visible.length);assert.ok(rows.every(x=>allowed.includes(x.id)&&x.count===q.all.filter(y=>y.id===x.id).length));assert.equal(JSON.stringify([s,r]),before)
 }
 assert.equal(a.classicLootFilterModel(s,{...r,pendingSave:true},'ready').visible.length,0);assert.equal(a.classicLootFilterModel(s,r,'ready',true).visible.length,0);assert.equal(a.classicLootFilterModel(s,r,'invalid').filter,'all');
});
test('reward tray UI stays read-only through filters and gear return and resets on next battle',()=>{
 const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),s=a.state(),before=a.snapshot(),saved=JSON.stringify([...e.storage]),report=JSON.stringify(r);
 assert.equal(e.el('scatter').dataset.filter,'all');assert.equal(e.el('classicLootFilters').hidden,false);assert.equal(e.el('scatter').dataset.grouped,'1');assert.ok(e.el('scatter').innerHTML.includes('classic-loot-name'));
 for(const id of ['new','rare','ready','all']){const q=a.classicLootFilterModel(s,r,id);if(!q.counts[id])continue;a.dispatch('loot-filter',{id});assert.equal(e.el('scatter').dataset.filter,id);assert.equal(Number(e.el('scatter').dataset.quantity),q.visible.length);assert.equal([...e.el('scatter').innerHTML.matchAll(/data-quantity="(\d+)"/g)].reduce((sum,x)=>sum+Number(x[1]),0),q.visible.length);assert.equal(e.el('lootCount').textContent,q.all.length+'個');assert.equal(e.el('resultScene').dataset.celebrate,'0')}
 const q=a.classicLootFilterModel(s,r,'rare');if(q.counts.rare){a.dispatch('loot-filter',{id:'rare'});a.dispatch('loot-inspect',{id:q.visible[0].id});a.dispatch('loot-gear',{id:q.visible[0].id});assert.equal(a.scene(),'souls');a.dispatch('loot-filter',{id:'all'});a.dispatch('gear-back');assert.equal(a.scene(),'result');assert.equal(e.el('scatter').dataset.filter,'rare')}
 assert.equal(a.snapshot(),before);assert.equal(JSON.stringify(a.result()),report);assert.equal(JSON.stringify([...e.storage]),saved);a.dispatch('retry');e.advance(30000);assert.equal(e.el('scatter').dataset.filter,'all')
});
test('reward ready filter refreshes when upgrade consumes materials and never re-grants loot',()=>{
 const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),id=r.loot[0].id,s=a.state();s.money=1000000;for(const k of Object.keys(s.copies))s.copies[k]=0;s.copies[id]=s.souls[id]+1;a.renderResult(r);const before=JSON.stringify(r);a.dispatch('loot-filter',{id:'ready'});assert.equal(e.el('scatter').dataset.filter,'ready');assert.equal((e.el('scatter').innerHTML.match(/class="loot-token"/g)||[]).length,1);
 a.dispatch('loot-inspect',{id});a.dispatch('loot-upgrade',{id});assert.equal(a.state().souls[id],s.souls[id]+1);assert.equal(e.el('scatter').dataset.quantity,'0');assert.ok(e.el('scatter').innerHTML.includes('該当するルーンなし'));assert.equal(JSON.stringify(r),before);a.dispatch('close-info');a.dispatch('loot-filter',{id:'all'});assert.equal(e.el('scatter').dataset.quantity,String(r.loot.length+r.chest.filter(x=>x.kind==='soul').length));
});

test('summon actors distinguish five runes, actual visible targets and followups',()=>{
 const a=environment().api,ids=['assassin','plane','dragon','ufo','sniper'],rect={width:320,height:220},project=i=>i===9?null:{x:20+i*21,y:90+i*4,width:32,height:40};
 assert.equal(new Set(ids.map(a.classicSummonActor)).size,5);
 for(const source of ids){
 const v={source,special:true,buff:false,phase:'activate',serial:11,step:1,steps:2,hits:[{i:0,actual:0,blocked:0},{i:1,actual:4,blocked:0},{i:2,actual:0,blocked:1},{i:2,actual:0,blocked:1},{i:9,actual:9,blocked:0},...Array.from({length:10},(_,i)=>({i:i+3,actual:1,blocked:0}))]},before=JSON.stringify(v),q=a.classicSummonPlan(v,project,rect);
 assert.equal(q.kind,source);assert.equal(q.targets.length,8);assert.ok(q.targets.every(p=>p.i!==0&&p.i!==9));assert.equal(new Set(q.targets.map(p=>p.i)).size,8);assert.equal(q.targets.find(p=>p.i===2).blocked,true);assert.equal(q.targets.find(p=>p.i===1).blocked,false);assert.ok(q.actor.x>=0&&q.actor.x<=rect.width&&q.actor.y>=0&&q.actor.y<=rect.height);
 const svg=a.classicSummonArt(q,v);assert.ok(svg.includes('data-summon-actor="'+source+'"'));assert.equal((svg.match(/data-summon-target=/g)||[]).length,8);assert.ok(svg.includes('1/2'));assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(svg));assert.equal(JSON.stringify(v),before);
 assert.equal(a.classicSummonPlan({...v,hits:[]},project,rect),null);assert.equal(a.classicSummonPlan({...v,buff:true},project,rect),null);assert.equal(a.classicSummonPlan(v,()=>null,rect),null);assert.equal(a.classicSummonPlan(v,project,{width:0,height:220}),null);
 if(source==='plane'){assert.equal(a.classicSummonPlan({...v,phase:'followup'},project,rect),null);assert.ok(a.classicFieldFxPlan({...v,phase:'followup'},project,rect))}
 if(source==='assassin'){const p=a.classicSummonPlan({...v,phase:'followup',step:2},project,rect);assert.equal(p.actor.flip,-1);assert.ok(a.classicSummonArt(p,{...v,step:2}).includes('2/2'))}
 }
 assert.equal(a.classicSummonPlan({source:'normal',special:false,hits:[{i:1,actual:1}]},project,rect),null);
});
test('summon plans follow recorded engine events across real weapon and area combinations',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle,advanceBattle,positionAt})'),ids=['assassin','plane','dragon','ufo','sniper'];let checked=0,cases=0,observed=new Set();
 for(const d of eng.MONSTERS)for(const n of [20,29,40,60,80,100]){
 const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=4;s.monsters[d.id].equip=ids.filter(id=>d.allowed.includes(id)).slice(0,d.slots);for(const id of s.monsters[d.id].equip)s.souls[id]=3;
 const b=eng.createBattle(s,n,'main',{seed:123,variant:'swarm'});let seen=0;
 for(let at=.25;at<=b.limit+.001&&!b.done;at+=.25){eng.advanceBattle(b,at);const before=JSON.stringify(b);
 for(const v of b.visuals.filter(x=>x.serial>seen)){const project=i=>{const x=b.positions[i]-eng.positionAt(b)+50;return x>=0&&x<=320?{x,y:130,width:Math.min(75,b.enemyWidths[i]),height:40}:null},q=a.classicSummonPlan(v,project,{width:320,height:220});if(!q)continue;
 observed.add(q.kind);assert.ok(q.targets.every(p=>v.hits.some(x=>x.i===p.i&&(x.actual>0||x.blocked>0))&&project(p.i)));assert.equal(q.targets.every(p=>p.blocked===!v.hits.some(x=>x.i===p.i&&x.actual>0)),true);assert.ok(!/NaN|Infinity/.test(a.classicSummonArt(q,v)));checked++}
 seen=b.visualSerial;assert.equal(JSON.stringify(b),before)
 }cases++}
 assert.equal(cases,42);assert.ok(checked>10,checked);assert.equal(observed.size,5,JSON.stringify([...observed]));
});
test('summon animation uses combat-time pool, pause and reduced motion rules',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');a.pauseBattle();const b=a.battle();a.resetEffects();
 const v={source:'ufo',special:true,phase:'activate',hits:[{i:0,actual:1,blocked:0}]},q=a.classicSummonPlan(v,()=>({x:110,y:80,width:30,height:40}),{width:320,height:220}),node=a.classicTakePriorityEffect('spell-fx',420,3,b);node.dataset.layout='summon';node.innerHTML=a.classicSummonArt(q,v);const before=JSON.stringify(b);e.advance(3000);a.classicSweepEffects(b);assert.equal(a.fxPool().active,1);assert.equal(JSON.stringify(b),before);a.classicSweepEffects({...b,elapsed:b.elapsed+.42});assert.equal(a.fxPool().active,0);const next=a.takeEffect('damage-text',500);assert.equal(next,node);assert.equal(next.dataset.layout,'');assert.equal(next.innerHTML,'');
 assert.ok(html.includes('.arena[data-paused="1"] .classic-summon-motion{animation-play-state:paused!important}'));assert.ok(html.includes('.spell-fx[data-layout="summon"]{display:none!important}'));
});

test('title lineup uses three distinct actual weapon and helmet illustrations without changing saves',()=>{
 const e=environment(),a=e.api,before=a.snapshot(),saved=JSON.stringify([...e.storage]),art=a.classicTitleArtwork();
 for(const [role,id,ornament] of [['left','golem','flame'],['right','lancet','frost'],['lead','moss','none']]){
 assert.ok(art.includes('data-title-role="'+role+'" data-title-weapon="'+id+'" data-title-ornament="'+ornament+'"'));assert.ok(art.includes('data-held="'+id+'"'));assert.ok(art.includes('data-helmet-art="'+ornament+'"'))}
 assert.equal((art.match(/data-title-role=/g)||[]).length,3);assert.equal((art.match(/class="classic-rider-art"/g)||[]).length,3);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 assert.equal(e.el('app').dataset.uiFx,'normal');a.dispatch('fx-mode');assert.equal(e.el('app').dataset.uiFx,'low');assert.ok(html.includes('animation:none!important'));assert.ok(html.includes('data-ui-fx="low"'));
});
test('home preview shares all region layers and actual first enemy roles without revealing random boss',()=>{
 const a=environment().api,s=makeFresh();s.unlocked=10000;let cases=0,regions=new Set();
 for(const n of Array.from({length:100},(_,i)=>i+1).concat([1000,3040,10000])){
 s.selectedStage=n;const before=JSON.stringify(s),q=a.classicHomePreview(s),art=a.classicHomePreviewArt(q),r=a.classicRegionLayer(run('regionForStage('+n+').id'));regions.add(q.region.id);assert.equal(JSON.stringify(q.region),JSON.stringify(r));
 if(n%100===0){assert.equal(q.kind,'random');assert.equal(q.count,null);assert.equal(q.enemies.length,0);assert.ok(art.includes('classic-preview-mystery'));assert.ok(!art.includes('data-art-role='))}
 else{const expected=run('(()=>{const st=stageData('+n+',"standard");return {kind:st.bossKind||"normal",count:st.count,sizes:Array.from({length:Math.min(4,st.count)},(_,i)=>enemySize(i,st).id)}})()');assert.equal(q.count,expected.count);assert.equal(q.kind,expected.kind);assert.equal(JSON.stringify(q.enemies.map(x=>x.size)),JSON.stringify(expected.sizes));assert.equal((art.match(/data-preview-index=/g)||[]).length,q.enemies.length);assert.ok(q.enemies.every(x=>x.px>=14&&x.px<=64&&Number.isFinite(x.px)));assert.ok(!/NaN|Infinity|undefined/.test(art))}
 assert.equal(JSON.stringify(s),before);cases++;
 }assert.equal(cases,103);assert.equal(regions.size,8);
});
test('home NEW shortcut and equipment tabs reflect actual new owned items without consuming or equipping',()=>{
 const s=makeFresh();s.unlocked=100;s.selectedStage=60;s.souls.haste=1;s.souls.burst=2;s.newSouls=['haste','burst'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);
 assert.equal(e.el('classicHomeView').dataset.previewKind,'barrier');assert.equal(e.el('classicHomeView').dataset.previewCount,'4');assert.ok(e.el('classicHomeEnemyPreview').innerHTML.includes('data-preview-role="shield"'));assert.ok(e.el('classicHomeEnemyPreview').innerHTML.includes('data-preview-role="seal"'));assert.ok(e.el('classicHomeView').style['--classic-region-farMask']);
 assert.equal(e.el('classicHomeNew').hidden,false);assert.equal(e.el('classicHomeNew').textContent,'N 2');assert.equal(e.el('classicNewRuneTab0').textContent,'N2');assert.equal(e.el('classicNewWeaponTab0').hidden,true);
 a.dispatch('home-new');assert.equal(a.scene(),'souls');assert.equal(e.el('soulFilter').value,'new');assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,2);assert.equal(e.el('classicNewRuneTab1').hidden,false);a.dispatch('home-new');assert.equal(a.scene(),'souls');a.dispatch('gear-back');assert.equal(a.scene(),'terminal');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 const empty=environment(),u=empty.api;u.dispatch('enter');assert.equal(empty.el('classicHomeNew').hidden,true);u.dispatch('home-new');assert.equal(u.scene(),'terminal');
 const w=makeFresh();run('0');w.monsters.fang={level:1,xp:0,equip:[],rank:0,duplicates:0};w.newMonsters=['fang'];const z=environment({'soul_rush_classic_v9':w}),v=z.api;v.dispatch('enter');const prev=v.snapshot();assert.equal(z.el('classicNewWeaponTab0').hidden,false);assert.equal(z.el('classicNewRuneTab0').hidden,true);v.dispatch('home-new');assert.equal(v.scene(),'characters');assert.equal(v.snapshot(),prev);
});

test('rune inks distinguish effect from frame and actual trigger for all 33 icons',()=>{
 const a=environment().api,defs=run('SOULS.map(x=>({id:x.id,family:soulFamily(x.id),kind:x.id==="opening"?"opening":TRIGGERS[x.id]?.every?"count":TRIGGERS[x.id]?.period?"time":"passive"}))');
 assert.equal(defs.length,33);assert.ok(new Set(defs.map(x=>a.classicRuneInk(x.id))).size>=12);
 for(const d of defs){const art=a.soulIcon(d.id);assert.ok(art.includes('data-frame="'+d.family+'"'));assert.ok(art.includes('data-trigger-kind="'+d.kind+'"'));assert.ok(art.includes('fill="'+a.classicRuneInk(d.id)+'"'));assert.ok(art.includes('class="classic-rune-core"'));assert.equal(a.classicRuneTriggerKind(d.id),d.kind);assert.equal(art.includes('class="classic-rune-trigger-stamp"'),d.family==='gold');assert.equal(art.includes('class="classic-windup-key"'),d.family==='time');assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(art))}
 assert.equal(a.classicRuneInk('might'),a.classicRuneInk('clockatk'));assert.equal(a.classicRuneInk('haste'),a.classicRuneInk('clockSpeed'));assert.equal(a.classicRuneTriggerKind('assassin'),'count');assert.equal(a.classicRuneTriggerKind('timewarp'),'passive');
});
test('seven weapon material layers are shared without shifting socket or rider rig coordinates',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)'),helmets=run('ORNAMENTS.map(x=>x.id)');assert.equal(new Set(ids.map(a.classicWeaponMaterial)).size,7);
 for(const id of ids){const material=a.classicWeaponMaterial(id);assert.ok(material.includes('data-material-art="'+id+'"'));assert.ok(a.weaponArt(id).includes(material));assert.ok(a.classicHeldWeapon(id).includes(material));for(const helmet of helmets)assert.ok(a.riderArt(id,helmet).includes(material));const d=run('mdef("'+id+'")');assert.equal(a.classicSocketPositions(d).length,d.slots)}
 const e=environment(),u=e.api;u.dispatch('enter');const saved=u.snapshot();assert.ok(e.el('heroSelect').innerHTML.includes('data-material-art="moss"'));u.dispatch('characters');assert.equal((e.el('characters').innerHTML.match(/class="classic-weapon-material"/g)||[]).length,7);u.dispatch('slot',{index:'0'});assert.equal((e.el('soulGrid').innerHTML.match(/class="classic-rune-core"/g)||[]).length,33);u.dispatch('home');assert.equal(u.snapshot(),saved);u.dispatch('start');assert.ok(e.el('fighter').innerHTML.includes('data-material-art="moss"'));
});

test('battle HUD clock and crate reflect actual time, loot and stage limits without mutation',()=>{
 const a=environment().api,eng=run('({fresh,createBattle})');
 let checked=0;
 for(const n of [1,10,20,40,60,80,100])for(const variant of (n===100?['standard','swarm','onehit','barrier','sprint']:['standard'])){
  const s=eng.fresh();s.unlocked=n;s.selectedStage=n;const b=eng.createBattle(s,n,'main',{seed:123,variant});
  for(const left of [b.limit,5.01,5,3.01,3,.01,0]){
   b.elapsed=b.limit-left;b.loot=[];const old=JSON.stringify(b),q=a.classicBattleHudModel(b);
   assert.equal(q.clock,Math.floor(Math.round(left*100)/100).toString().padStart(2,'0')+':'+(Math.round(left*100)%100).toString().padStart(2,'0'));assert.ok(Math.abs(q.ratio-left/b.limit)<1e-9);assert.equal(q.phase,left<=(b.stage.bossKind==='sprint'?3:5)?'urgent':'normal');assert.equal(q.loot,0);assert.equal(q.last,null);assert.equal(q.pulse,0);assert.equal(JSON.stringify(b),old);checked++
  }
  b.elapsed=2;b.loot=[{id:'might',t:1,i:0},{id:'spark',t:2,i:1}];let q=a.classicBattleHudModel(b);assert.equal(q.last,'spark');assert.equal(q.loot,2);assert.equal(q.pulse,1);
  b.elapsed=2.22;q=a.classicBattleHudModel(b);assert.ok(Math.abs(q.pulse-.5)<1e-9);assert.equal(q.last,'spark');
  assert.equal(a.classicBattleHudModel(b,false).last,null);b.elapsed=2.45;assert.equal(a.classicBattleHudModel(b).last,null);b.done=true;assert.equal(a.classicBattleHudModel(b).phase,'end');assert.equal(a.classicBattleHudModel(b).loot,2);
 }assert.equal(checked,77);
 assert.ok(a.classicBattleCrateArt().includes('class="classic-crate-lid"'));assert.ok(a.classicBattleCrateArt().includes('class="classic-battle-crate-art"'));
});
test('battle HUD loot feedback freezes during pause and resets on retry',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');a.pauseBattle();const b=a.battle(),s=a.snapshot(),saved=JSON.stringify([...e.storage]);
 b.loot.push({id:'spark',t:b.elapsed,i:0});const before=JSON.stringify(b);a.updateBattle();
 assert.equal(e.el('classicCrate').dataset.lootState,'catch');assert.equal(e.el('classicCrate').dataset.pop,'1.00');assert.equal(e.el('classicCrateDrop').hidden,false);assert.ok(e.el('classicCrateDrop').innerHTML.includes('data-soul="spark"'));assert.equal(e.el('classicLootCount').textContent,String(b.loot.length));assert.equal(JSON.stringify(b),before);
 const clock=e.el('timer').innerHTML;e.advance(5000);assert.equal(e.el('timer').innerHTML,clock);assert.equal(e.el('classicCrate').dataset.pop,'1.00');assert.equal(a.snapshot(),s);assert.equal(JSON.stringify([...e.storage]),saved);
 a.resumeBattle();e.advance(600);assert.ok(b.elapsed>=.44);assert.ok(Number(e.el('classicCrate').dataset.pop)<=1);a.pauseBattle();a.abortBattle();a.dispatch('retry');assert.equal(a.battle().elapsed,0);assert.equal(e.el('classicCrate').dataset.lootState,'empty');assert.equal(e.el('classicCrate').dataset.pop,'0.00');assert.equal(e.el('classicCrateDrop').hidden,true);assert.equal(e.el('classicLootCount').textContent,'0');
});

test('regional detail art is unique, deterministic and aligned with repeat tiles',()=>{
 const a=environment().api,regions=run('REGIONS.map(x=>x.id)'),layers=regions.map(a.classicRegionDetails);
 for(const key of ['skyArt','farArt','nearArt','roadArt'])assert.equal(new Set(layers.map(x=>x[key])).size,8);
 for(const id of regions){
  const x=a.classicRegionDetails(id),y=a.classicRegionLayer(id);assert.equal(JSON.stringify(x),JSON.stringify(a.classicRegionDetails(id)));
  for(const key of ['skyArt','farArt','nearArt','roadArt']){assert.equal(x[key],y[key]);const xml=decodeURIComponent(x[key]);assert.ok(xml.includes('viewBox="'+(key==='roadArt'?'0 0 104 40':'0 0 360 130')+'"'));assert.ok(xml.includes('<path'));assert.ok(!/NaN|Infinity|undefined|<image|<script|href=|foreignObject/.test(xml));if(key==='skyArt')assert.ok(xml.includes('opacity='))}
 }
 assert.equal(JSON.stringify(a.classicRegionDetails('unknown')),JSON.stringify(a.classicRegionDetails('forest')));
 let count=0;
 for(const scale of [1,1.05,1.3,1.72])for(const d of [0,1,51.99,52,103.99,104,359.99,360,1200,3000,1e7]){
  const p=d/scale,x=a.classicBackdropAt(p,scale);for(const [k,w] of [['far',360],['near',360],['road',52],['roadDetail',104]])assert.ok(x[k]<=0&&x[k]>-w);
  const near=a.classicBackdropAt((d+1200)/scale,scale),far=a.classicBackdropAt((d+3000)/scale,scale),road=a.classicBackdropAt((d+104)/scale,scale);
  const periodic=(p,q,w)=>Math.min(Math.abs(p-q),Math.abs(Math.abs(p-q)-w))<1e-6;
  assert.ok(periodic(x.near,near.near,360));assert.ok(periodic(x.far,far.far,360));assert.ok(periodic(x.road,road.road,52));assert.ok(periodic(x.roadDetail,road.roadDetail,104));count++;
 }assert.equal(count,44);assert.equal(a.classicBackdropAt(0,NaN).roadDetail,0);assert.equal(a.classicBackdropAt(-10).roadDetail,0);
});
test('regional detail art is shared by home and battle and scroll freezes on pause',()=>{
 for(const n of [1,20,30,40,50,60,80,90]){
  const s=makeFresh();s.unlocked=n;s.selectedStage=n;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');
  const region=a.classicHomePreview(a.state()).region;for(const k of ['skyArt','farArt','nearArt','roadArt'])assert.equal(e.el('classicHomeView').style['--classic-region-'+k],region[k]);
  a.dispatch('start');const b=a.battle(),arena=e.el('arena');for(const k of ['skyArt','farArt','nearArt','roadArt'])assert.equal(arena.style['--classic-region-'+k],region[k]);
  e.advance(350);if(a.scene()!=='battle')continue;a.pauseBattle();if(!a.paused())continue;
  const before=JSON.stringify(b),snapshot=a.snapshot(),saved=JSON.stringify([...e.storage]),style=JSON.stringify(arena.style);
  e.advance(1000);assert.equal(JSON.stringify(arena.style),style);a.updateBattle();assert.equal(JSON.stringify(b),before);assert.equal(a.snapshot(),snapshot);assert.equal(JSON.stringify([...e.storage]),saved);
  const q=a.classicBackdropPose(b);for(const [k,v] of [['--city-far-x',q.far],['--city-near-x',q.near],['--road-shift',q.road],['--road-detail-x',q.roadDetail]])assert.equal(arena.style[k],v.toFixed(2)+'px');assert.equal(JSON.stringify(arena.style),style);
  a.abortBattle();
 }
});

test('economy cards use exact quantities prices and affordability for all nine supply packs',()=>{
 const a=environment().api,packs=run('SUPPLY_PACKS');let cases=0;
 for(const n of [1,20,100,3040,10000])for(const p of packs)for(const gems of [0,p.price-1,p.price,p.price+1]){
  const s=makeFresh();s.unlocked=n;s.gems=gems;const before=JSON.stringify(s),q=a.classicShopValue(s,p),art=a.classicSupplyCard(s,p);
  assert.equal(q.quantity,p.kind==='ether'?n*p.multiplier:p.count);assert.ok(art.includes('data-pack="'+p.id+'"'));assert.ok(art.includes('data-quantity="'+q.quantity+'"'));assert.ok(art.includes('data-affordable="'+(gems>=p.price?'1':'0')+'"'));assert.equal(art.includes(' disabled'),gems<p.price);assert.ok(a.classicSupplyCard(s,p,true).includes(' disabled'));assert.equal(JSON.stringify(s),before);cases++;
 }assert.equal(cases,180)
});
test('arena track reflects next weapon and cap across all permitted streaks',()=>{
 const a=environment().api,max=run('ARENA_MAX_WINS'),interval=run('BALANCE_MASTER.arena.monsterEvery');
 for(let wins=0;wins<=max;wins++){const q=a.classicArenaTrack(wins),art=a.classicArenaTrackHtml(wins),cap=wins===max;assert.equal(q.filled,cap?interval:wins%interval);assert.equal(q.remaining,cap?0:interval-wins%interval);assert.equal(q.next,cap?null:wins+q.remaining);assert.equal((art.match(/data-win-step=/g)||[]).length,interval);assert.equal((art.match(/data-complete="1"/g)||[]).length,q.filled);assert.ok(art.includes('aria-valuenow="'+q.filled+'"'))}
});
test('shop receipt animates only successful first display and never grants on redraw',()=>{
 const s=makeFresh();s.gems=200;s.unlocked=20;s.secretTaps=run('SECRET_TAPS')-1;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot();a.dispatch('shop-buy',{id:'ether20'});assert.equal(a.snapshot(),before);a.dispatch('shop-open');assert.equal((e.el('shopContent').innerHTML.match(/data-pack=/g)||[]).length,9);
 const save=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('shop-buy',{id:'ether20'});assert.equal(a.snapshot(),before);assert.ok(!e.el('shopContent').innerHTML.includes('classic-shop-receipt'),'no receipt after failed save');e.context.localStorage.setItem=save;a.dispatch('shop-buy',{id:'ether20'});assert.equal(a.state().gems,100);assert.equal(a.state().money,s.money+400);assert.ok(e.el('shopContent').innerHTML.includes('data-receipt-motion="1"'),'first receipt');const after=a.state().money;a.dispatch('shop-machine');assert.equal(a.state().money,after);assert.ok(e.el('shopContent').innerHTML.includes('data-receipt-motion="0"'),'receipt not replayed on unlock redraw');a.dispatch('shop-close');a.dispatch('shop-open');assert.ok(!e.el('shopContent').innerHTML.includes('classic-shop-receipt'),'receipt cleared on reopen');
});
test('gift tiles show actual pending area reward and persist only on claim',()=>{
 const day=run('giftDay()'),s=makeFresh();s.unlocked=100;s.daily={lastGift:day,lastRun:day,best:12,pending:{day,area:20,kills:12,elapsed:24}};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);a.dispatch('gift-open');const q=a.classicGiftStatus(a.state()),art=e.el('giftContent').innerHTML;assert.ok(art.includes('data-gift-state="pending"'));assert.ok(art.includes('挑戦時 AREA 20'));for(const [kind,key] of [['gold','ether'],['gem','gems'],['rune','souls']])assert.ok(a.classicGiftTiles(q.pending.reward).includes('data-reward-kind="'+kind+'" data-value="'+q.pending.reward[key]+'"'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);a.dispatch('gift-claim');assert.equal(a.state().money,240);assert.ok(e.el('giftContent').innerHTML.includes('data-receipt-motion="1"'));assert.ok(!e.el('giftContent').innerHTML.includes('data-gift-state="pending"'));const after=a.snapshot();a.dispatch('gift-claim');assert.equal(a.snapshot(),after);
});

test('weapon impact marks distinguish seven weapons, actual hits, blocks and bounded target sets',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle})'),rect={width:320,height:220},arts=new Set();
 for(const d of eng.MONSTERS){
 const s=eng.fresh();if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;
 const b=eng.createBattle(s,1,'main',{seed:123}),v={source:'normal',special:false,buff:false,hits:[{i:0,actual:0,blocked:0},{i:1,actual:2,blocked:0},{i:2,actual:0,blocked:1},{i:3,actual:3,blocked:0,killed:true},{i:2,actual:0,blocked:1},{i:9,actual:4,blocked:0},...Array.from({length:8},(_,i)=>({i:i+4,actual:1,blocked:0}))]},before=JSON.stringify([b,v]),project=i=>i===9?null:{x:12+i*22,y:90,width:24,height:32};
 const q=a.classicWeaponFxPlan(b,v,project,rect);assert.equal(q.weapon,d.id);assert.equal(q.targets.length,6);assert.equal(q.targets[0].i,3);assert.equal(q.targets[1].i,2);assert.ok(q.targets[1].blocked);assert.ok(q.targets.every(p=>p.i!==0&&p.i!==9));assert.equal(new Set(q.targets.map(p=>p.i)).size,6);assert.ok(q.ms>=100&&q.ms<=420);
 const art=a.classicWeaponFxArt(q);arts.add(art);assert.ok(art.includes('data-weapon-fx="'+d.id+'"'));assert.equal((art.match(/data-weapon-target=/g)||[]).length,6);assert.ok(art.includes('data-blocked="1"'));assert.ok(art.includes('data-stroke="'+q.kind+'"'));assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(art));assert.equal(JSON.stringify([b,v]),before);
 assert.equal(a.classicWeaponFxPlan(b,{...v,special:true},project,rect),null);assert.equal(a.classicWeaponFxPlan(b,{...v,hits:[]},project,rect),null);assert.equal(a.classicWeaponFxPlan(b,v,()=>null,rect),null);assert.equal(a.classicWeaponFxPlan(b,v,project,{width:0,height:220}),null);
 }assert.equal(arts.size,7)
});
test('weapon impact plans follow real combat logs for seven weapons and multiple boss types',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle,advanceBattle,positionAt})');let cases=0,checked=0,ids=new Set();
 for(const d of eng.MONSTERS)for(const n of [1,20,40,60,80,100]){
 const s=eng.fresh();s.unlocked=n;s.selectedStage=n;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=8;s.monsters[d.id].equip=['might','haste'].filter(id=>d.allowed.includes(id));for(const id of s.monsters[d.id].equip)s.souls[id]=8;
 const b=eng.createBattle(s,n,'main',{seed:123,variant:'swarm'});let seen=0;
 for(let at=.2;at<=b.limit+.001&&!b.done;at+=.2){eng.advanceBattle(b,at);const before=JSON.stringify(b);
 for(const v of b.visuals.filter(x=>x.serial>seen)){
 const project=i=>{const x=b.positions[i]-eng.positionAt(b)+50;return x>=0&&x<=320?{x,y:130,width:Math.min(75,b.enemyWidths[i]),height:40}:null};
 const q=a.classicWeaponFxPlan(b,v,project,{width:320,height:220});if(!q)continue;
 ids.add(q.weapon);assert.ok(q.targets.length<=6);assert.ok(q.targets.every(p=>v.hits.some(x=>x.i===p.i&&(x.actual>0||x.blocked>0))&&project(p.i)));assert.ok(q.targets.every(p=>p.blocked===!v.hits.some(x=>x.i===p.i&&x.actual>0)));assert.ok(!/NaN|Infinity|undefined/.test(a.classicWeaponFxArt(q)));checked++;
 }seen=b.visualSerial;assert.equal(JSON.stringify(b),before)
 }cases++}assert.equal(cases,42);assert.equal(ids.size,7);assert.ok(checked>20,checked)
});
test('weapon impact animation uses existing pool lifetime and pause rules',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');a.pauseBattle();const b=a.battle();a.resetEffects();
 const v={source:'normal',special:false,hits:[{i:0,actual:1,blocked:0}]},q=a.classicWeaponFxPlan(b,v,()=>({x:110,y:80,width:30,height:40}),{width:320,height:220}),node=a.classicTakePriorityEffect('spell-fx',q.ms,1,b);node.dataset.layout='weapon';node.innerHTML=a.classicWeaponFxArt(q);const before=JSON.stringify(b);e.advance(3000);a.classicSweepEffects(b);assert.equal(a.fxPool().active,1);assert.equal(JSON.stringify(b),before);a.classicSweepEffects({...b,elapsed:b.elapsed+q.ms/1000});assert.equal(a.fxPool().active,0);const next=a.takeEffect('damage-text',500);assert.equal(next,node);assert.equal(next.dataset.layout,'');assert.equal(next.innerHTML,'');
 assert.ok(html.includes('.arena[data-paused="1"] .classic-weapon-impact-motion{animation-play-state:paused!important}'));assert.ok(html.includes('.spell-fx[data-layout="weapon"]{display:none!important}'));
});

test('helmet detail artwork is unique for all nine variants and collection uses actual ownership',()=>{
 const e=environment(),a=e.api,ids=run('ORNAMENTS.map(x=>x.id)'),s=makeFresh();assert.equal(new Set(ids.map(a.classicHelmetDetail)).size,9);
 for(const id of ids){const q=a.classicHelmetDetail(id);assert.ok(q.includes('data-helmet-detail="'+id+'"'));assert.ok(a.classicHelmetShell(id).includes(q));assert.ok(a.ornamentIcon(id).includes(q));assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(q))}
 const before=JSON.stringify(s);assert.equal(a.classicHelmetCollection(s).filter(x=>x.owned).length,1);assert.equal(JSON.stringify(s),before);
 s.firstClears[10]=true;s.firstClears[20]=true;s.arenaBest=10;s.secretTaps=run('SECRET_TAPS');s.ornament='flame';
 const b=JSON.stringify(s),rows=a.classicHelmetCollection(s);assert.equal(rows.filter(x=>x.owned).length,5);assert.equal(rows.filter(x=>x.equipped).length,1);assert.equal(rows.find(x=>x.equipped).id,'flame');assert.equal(JSON.stringify(s),b);
 a.dispatch('enter');const snapshot=a.snapshot();a.dispatch('classic-helmet');assert.equal((e.el('ornamentContent').innerHTML.match(/data-owned="1"/g)||[]).length,1);assert.ok(e.el('ornamentContent').innerHTML.includes('aria-valuenow="1"'));a.dispatch('ornament-equip',{id:'frost'});assert.equal(a.snapshot(),snapshot);
});
test('articulated rider gait is bounded periodic and idle does not introduce an attack',()=>{
 const a=environment().api,b=run("createBattle(fresh(),1,'main',{seed:123})");let count=0;
 for(let n=0;n<=240;n++){const t=n/100,m={moving:true,time:t},q=a.classicGaitPose(t,m,true);
 assert.ok(Object.values(q).every(Number.isFinite));assert.equal(q.legA,-q.legB);assert.ok(Math.abs(q.legA)<=23&&q.kneeA>=0&&q.kneeA<=22&&q.kneeB>=0&&q.kneeB<=22);assert.ok(q.kneeA*q.kneeB===0);assert.ok(q.bob>=-2.1&&q.bob<=0&&q.shadow>=.92&&q.shadow<=1);
 const period=a.classicGaitPose(t+1/3.6,{moving:true,time:t+1/3.6},true);for(const key of Object.keys(q))assert.ok(Math.abs(q[key]-period[key])<1e-9,key);
 b.elapsed=t;b.visuals=[];const before=JSON.stringify(b),idle=a.classicRiderPose(b,{moving:false,time:0});assert.equal(idle.phase,'idle');assert.equal(idle.arm,0);assert.equal(idle.kneeA,0);assert.ok(idle.bob>=-.8&&idle.bob<=0);const low=a.classicRiderPose(b,m,false);assert.equal(low.kneeA,0);assert.equal(low.kneeB,0);assert.equal(low.shadow,1);assert.equal(JSON.stringify(b),before);count++;
 }assert.equal(count,241)
});
test('articulated gait freezes in pause and all new transforms reset in low effects',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(250);a.pauseBattle();const f=e.el('fighter'),b=a.battle(),before=JSON.stringify(f.style),snapshot=JSON.stringify(b);
 assert.ok(f.innerHTML.includes('class="classic-rider-shadow"'));assert.equal((f.innerHTML.match(/class="classic-rider-shin"/g)||[]).length,2);assert.ok(f.style['--rig-kneeA'].endsWith('deg'));e.advance(2000);assert.equal(JSON.stringify(f.style),before);assert.equal(JSON.stringify(b),snapshot);a.dispatch('fx-mode');a.updateBattle();assert.equal(f.style['--rig-kneeA'],'0.000deg');assert.equal(f.style['--rig-kneeB'],'0.000deg');assert.equal(f.style['--rig-shadow'],'1.000');
});

test('upgrade receipt art uses exact committed values for all weapon and rune variants',()=>{
 const a=environment().api,defs=run("({soul:SOULS.map(d=>d.id),character:MONSTERS.map(d=>d.id)})");let count=0;
 for(const [kind,ids] of Object.entries(defs))for(const id of ids)for(const lv of [1,5,56]){
  const s=run("(()=>{const s=fresh(),id="+JSON.stringify(id)+",lv="+lv+",kind="+JSON.stringify(kind)+";s.money=1000000000;if(kind==='soul'){s.souls[id]=lv;s.copies[id]=1000}else{grantCharacter(s,id);s.monsters[id].level=lv;s.monsters[id].duplicates=1000}return s})()"),money=s.money,q=a.classicUpgradeChange(s,kind,id);assert.ok(q);
  const before=JSON.stringify(s),m=a.classicUpgradeReceiptModel(s,q),art=a.classicUpgradeReceiptHtml(m);
  assert.equal(m.money,money-q.gold);assert.equal(m.remaining,1000-q.copies);assert.equal(m.from,lv);assert.equal(m.to,lv+1);
  assert.equal(m.need,run((kind==='soul'?'soulRequired':'monsterRequired')+'('+(lv+1)+')'));assert.ok(art.includes('data-upgrade-id="'+id+'"'));assert.ok(art.includes('data-to="'+(lv+1)+'"'));assert.ok(art.includes(kind==='soul'?'data-soul="'+id+'"':'data-finish="'+id+'"'));assert.ok(!/NaN|Infinity|undefined/.test(art));assert.equal(JSON.stringify(s),before);
  assert.equal(a.classicUpgradeReceiptModel(s,{...q,to:lv+2}),null);count++;
 }assert.equal(count,120);
});
test('upgrade toast is emitted only after a successful transaction and cleared on scene change',()=>{
 const s=makeFresh();s.money=100000;s.monsters.moss.duplicates=5;s.copies.might=6;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');
 const toast=e.el('toast'),before=a.snapshot(),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('quick-upgrade');assert.equal(a.snapshot(),before);assert.equal(toast.dataset.upgrade,'0');assert.ok(!toast.innerHTML.includes('LEVEL UP!'));
 e.context.localStorage.setItem=write;a.dispatch('quick-upgrade');assert.equal(a.state().monsters.moss.level,2);assert.equal(toast.dataset.upgrade,'1');assert.ok(toast.innerHTML.includes('data-upgrade-id="moss"'));assert.ok(toast.innerHTML.includes('素材 -1 / 150 G'));assert.equal(toast.hidden,false);
 a.dispatch('characters');assert.equal(toast.hidden,true);assert.equal(toast.dataset.upgrade,'0');a.dispatch('classic-weapon-inspect',{id:'moss'});a.dispatch('rank-up',{id:'moss'});assert.equal(a.state().monsters.moss.level,3);assert.ok(toast.innerHTML.includes('data-to="3"'));
 a.dispatch('home');a.dispatch('slot',{index:'0'});a.dispatch('choose-soul',{id:'might'});a.dispatch('upgrade-soul');assert.equal(a.state().souls.might,2);assert.ok(toast.innerHTML.includes('data-upgrade-kind="soul"'));a.dispatch('fx-mode');assert.equal(toast.hidden,true);assert.equal(toast.dataset.upgrade,'0');
});
test('scene entry transitions are bounded to changed home and gear scenes and obey low effects',()=>{
 const e=environment(),a=e.api,scenes=['title','terminal','characters','souls','battle','result'];let cases=0;
 for(const x of scenes)for(const y of scenes)for(const enabled of [true,false]){assert.equal(a.classicSceneTransition(x,y,enabled),enabled&&x!==y?(y==='terminal'?'home':['characters','souls'].includes(y)?'gear':''):'');cases++}assert.equal(cases,72);
 a.dispatch('enter');assert.equal(e.el('terminalScene').dataset.classicEntry,'home');a.dispatch('characters');assert.equal(e.el('charactersScene').dataset.classicEntry,'gear');assert.equal(e.el('terminalScene').dataset.classicEntry,'');const before=a.snapshot();a.showScene('characters');assert.equal(e.el('charactersScene').dataset.classicEntry,'');assert.equal(a.snapshot(),before);
 a.dispatch('fx-mode');a.dispatch('home');a.dispatch('slot',{index:'0'});assert.equal(e.el('soulsScene').dataset.classicEntry,'');a.dispatch('fx-mode');assert.equal(e.el('soulsScene').dataset.classicEntry,'');a.dispatch('home');a.dispatch('start');assert.equal(e.el('battleScene').dataset.classicEntry,'');
});
test('reward receipt preserves grouped new and duplicate counts without changing input',()=>{
 const a=environment().api,items=[{kind:'soul',id:'might',new:true},{kind:'soul',id:'might',new:false},{kind:'character',id:'moss',new:false}],before=JSON.stringify(items),art=a.classicRewardReceipt(items);
 assert.ok(art.includes('data-receipt-id="might" data-count="2" data-new-count="1" data-duplicate-count="1"'));assert.ok(art.includes('data-receipt-id="moss" data-count="1" data-new-count="0" data-duplicate-count="1"'));assert.ok(art.includes('class="classic-receipt-new">NEW 1'));assert.equal(JSON.stringify(items),before)
});

test('enemy ambient motion is bounded, individual and neutral in low effects for six sizes and seven roles',()=>{
 const a=environment().api,roles=['normal','swarm','heavy','shield','seal','threshold','sprint'],sizes=['xs','s','m','l','xl','xxl'];let count=0;
 assert.equal(new Set(roles.map(a.classicEnemyAccent)).size,7);
 for(const role of roles)for(const size of sizes)for(const t of [0,.01,.1,.4,1,6,24]){
 const q=a.classicEnemyAmbient(role,size,2,t,true),low=a.classicEnemyAmbient(role,size,2,t,true,false);
 assert.ok(q.y>=-4&&q.y<=0&&q.scale>=.94&&q.scale<=1&&q.accent>=0&&q.accent<=1);assert.ok(Object.values(q).filter(x=>typeof x==='number').every(Number.isFinite));assert.equal(JSON.stringify(q),JSON.stringify(a.classicEnemyAmbient(role,size,2,t,true)));assert.equal(low.y,0);assert.equal(low.scale,1);assert.equal(low.accent,0);assert.equal(low.motion,'still');count++;
 }assert.equal(count,294);assert.equal(a.classicEnemyAmbient('shield','xxl',1,1,false).accent,0);assert.ok(a.classicEnemyAmbient('swarm','s',0,0).y!==a.classicEnemyAmbient('swarm','s',1,0).y);
});
test('enemy pose preserves real health and hit priority across six battle cases',()=>{
 const a=environment().api,eng=run('({fresh,createBattle,enemySize})');let count=0;
 for(const n of [1,10,20,40,60,80]){const s=eng.fresh();s.unlocked=n;const b=eng.createBattle(s,n,'main',{seed:123});b.elapsed=1;
 for(let i=0;i<Math.min(b.hp.length,12);i++){const before=JSON.stringify(b),idle=a.classicEnemyPose(b,i,null),hit=a.classicEnemyPose(b,i,{t:1,actual:1,blocked:0}),block=a.classicEnemyPose(b,i,{t:1,actual:0,blocked:1}),low=a.classicEnemyPose(b,i,null,false);
 assert.ok(['guard','idle'].includes(idle.reaction));assert.equal(hit.reaction,'hit');assert.equal(block.reaction,'block');assert.equal(low.scale,1);assert.equal(low.accent,0);assert.equal(JSON.stringify(b),before);const role=a.classicEnemyRole(eng.enemySize(i,b.stage).id,i,b.stage.bossKind);assert.ok(a.roadEnemyArt(eng.enemySize(i,b.stage).id,i,b.stage.bossKind).includes('data-accent-role="'+role+'"'));
 b.hp[i]=0;const q=a.classicEnemyPose(b,i,{t:.9,killed:true,actual:1,blocked:0});assert.equal(q.reaction,'defeat');assert.equal(q.motion,'break');assert.ok(q.opacity>0&&q.opacity<1);assert.equal(a.classicEnemyPose(b,i,null).reaction,'dead');b.hp[i]=b.stage.hp[i];count++;
 }}assert.ok(count>=20);
});
test('boss moment art and progress are deterministic and freeze in pause',()=>{
 const a=environment().api,ids=['standard','swarm','onehit','barrier','sprint'];assert.equal(new Set(ids.map(id=>a.classicBossMomentArt(id,'intro'))).size,5);assert.ok(a.classicBossMomentArt('barrier','unlock')!==a.classicBossMomentArt('barrier','break'));
 let count=0;
 for(const event of ['intro','unlock','break',''])for(const t of [0,.01,.21,.42,.84,.85,.9])for(const enabled of [true,false]){const q=a.classicBossMoment({elapsed:t,done:false},event,.85,enabled);assert.equal(q.active,enabled&&!!event&&t<.85);assert.ok(q.ratio>=0&&q.ratio<=1&&q.pulse>=0&&q.pulse<=1);assert.equal(a.classicBossMoment({elapsed:t,done:true},event,.85,enabled).active,false);count++}assert.equal(count,56);
 const e=environment({},false,'?demo=60'),u=e.api;u.dispatch('enter');u.pauseBattle();const c=e.el('combatCallout'),b=u.battle(),before=JSON.stringify(b),store=JSON.stringify([...e.storage]),style=JSON.stringify(c.style);
 assert.equal(c.dataset.milestone,'intro');assert.equal(c.dataset.momentActive,'1');assert.ok(c.style['--moment-icon'].includes('data:image/svg+xml'));e.advance(3000);u.updateBattle();assert.equal(JSON.stringify(c.style),style);assert.equal(JSON.stringify(b),before);assert.equal(JSON.stringify([...e.storage]),store);
 u.dispatch('fx-mode');u.updateBattle();assert.equal(c.dataset.momentActive,'0');assert.equal(c.style['--moment-progress'],'0.0%');u.abortBattle();u.dispatch('retry');assert.equal(e.el('combatCallout').dataset.momentActive,'0');assert.equal(e.el('combatCallout').dataset.milestone,'intro');
});

test('field and local rune artwork distinguishes eleven phases and only real applied or blocked targets',()=>{
 const a=environment().api,ids=['spark','fixedbolt','burst','pillar','meteor','starfall','plane','focus','pulse','frost','echo'],arts=new Set(),rect={width:320,height:220};
 const project=i=>i===11?null:{x:25+i*20,y:120,width:30,height:40};
 for(const source of ids)for(const step of [1,2,3]){
  const v={source,special:true,buff:false,phase:source==='plane'?'followup':'activate',serial:step,step,steps:3,hits:[{i:0,actual:0,blocked:0},{i:1,actual:0,blocked:2},{i:2,actual:0,blocked:1},{i:2,actual:3,blocked:0},{i:3,actual:1,blocked:0,killed:true},{i:-1,actual:1},{i:1.5,actual:1},{i:11,actual:1},...Array.from({length:7},(_,i)=>({i:i+4,actual:1,blocked:0}))]},before=JSON.stringify(v),q=a.classicFieldFxPlan(v,project,rect);
  assert.ok(q);assert.equal(q.targets.length,8);assert.equal(q.targets[0].i,3);assert.equal(q.targets[1].i,1);assert.equal(q.targets[1].blocked,true);assert.equal(q.targets.find(x=>x.i===2).blocked,false);assert.equal(new Set(q.targets.map(x=>x.i)).size,8);assert.ok(q.targets.every(x=>x.i>0&&x.i!==11&&Number.isInteger(x.i)));const art=a.classicFieldFxArt(q,v);
  assert.ok(art.includes('data-field-source="'+source+'"'));assert.ok(art.includes('data-mark="'+source+'"'));assert.ok(art.includes('data-field-target="1" data-blocked="1"'));assert.ok(art.includes('data-mark="block"'));assert.ok(art.includes('data-mark="finish"'));assert.ok(art.includes(step+'/3'));assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(art));assert.equal(JSON.stringify(v),before);
  const block=a.classicFieldFxPlan({...v,hits:[{i:1,actual:0,blocked:1}]},project,rect);const blockArt=a.classicFieldFxArt(block,v);assert.ok(blockArt.includes('data-mark="block"'));assert.ok(!blockArt.includes('data-mark="'+source+'"'));assert.ok(!blockArt.includes('data-bolt='));
  if(step===1)arts.add(art);
 }assert.equal(arts.size,11);
});
test('every damaging rune uses a coordinate based field or summon plan, with followups and no miss',()=>{
 const a=environment().api,ids=run('Object.keys(TRIGGERS).filter(id=>!TRIGGERS[id].buff)'),project=i=>({x:60+i*20,y:100,width:24,height:36}),rect={width:320,height:220};assert.equal(ids.length,15);
 for(const id of ids)for(const phase of ['activate','followup']){
  const v={source:id,special:true,buff:false,phase,serial:1,hits:[{i:0,actual:4,blocked:0},{i:1,actual:0,blocked:1}]};
  const f=a.classicFieldFxPlan(v,project,rect),s=a.classicSummonPlan(v,project,rect);assert.equal(Number(!!f)+Number(!!s),1,id+' '+phase);
  const q=f||s;assert.equal(q.targets.length,2);assert.ok(q.targets.find(x=>x.i===1).blocked);assert.ok(q.targets.every(x=>v.hits.some(h=>h.i===x.i)));
  const art=f?a.classicFieldFxArt(f,v):a.classicSummonArt(s,v);assert.ok(!/NaN|Infinity|undefined/.test(art));
  const miss={...v,hits:[]};assert.equal(a.classicFieldFxPlan(miss,project,rect),null);assert.equal(a.classicSummonPlan(miss,project,rect),null);
 }assert.ok(html.includes('.arena[data-paused="1"] :is(.classic-field-mark,.classic-field-bolt){animation-play-state:paused!important}'));
});

test('mode music loops have distinct deterministic PCM and bounded seamless endpoints',()=>{
 const a=environment().api,signatures=[];
 for(const [track,duration] of [['boss',12.8],['arena',6],['gift',8]]){
  const w=a.classicModeWav(track),v=new DataView(w.buffer),n=(w.length-44)/2,again=a.classicModeWav(track);assert.equal(n,16000*duration);assert.equal(v.getUint32(4,true),w.length-8);assert.equal(v.getUint32(40,true),n*2);assert.equal(v.getUint32(24,true),16000);assert.equal(v.getUint16(22,true),1);assert.equal(v.getUint16(34,true),16);assert.equal(v.getInt16(44,true),0);assert.equal(v.getInt16(w.length-2,true),0);assert.ok(w.every((x,i)=>x===again[i]));
  let peak=0,energy=0,hash=0;for(let i=0;i<n;i++){const x=v.getInt16(44+2*i,true);peak=Math.max(peak,Math.abs(x));energy+=x*x;hash=(Math.imul(hash,31)+x)|0}assert.ok(peak>5000&&peak<28000);assert.ok(energy>0);signatures.push(hash);
 }assert.equal(new Set(signatures).size,3);const b=a.classicModeWav('boss');assert.ok(a.classicBossWav().every((x,i)=>x===b[i]));
});
test('mode music profile chooses only active combat track and obeys mute pause and visibility',()=>{
 const a=environment().api;let n=0;
 for(const scene of ['title','terminal','battle','result','characters','souls'])for(const busy of [true,false])for(const mode of ['arena','gift',''])for(const boss of [true,false])for(const paused of [true,false])for(const hidden of [true,false])for(const on of [true,false])for(const volume of [0,20,100]){
  const q=a.classicMusicProfile(scene,busy,paused,hidden,on,boss,volume,mode),track=busy&&mode?mode:scene==='battle'&&!busy&&boss?'boss':scene==='battle'||busy?'battle':'guild';assert.equal(q.track,track);assert.equal(q.playing,on&&!paused&&!hidden&&volume>0);assert.ok(Math.abs(q.volume-({boss:.17,battle:.12,guild:.16,arena:.14,gift:.13})[track]*volume/100)<1e-12);n++;
 }assert.equal(n,1728);
});
test('clock warning only crosses actual thresholds once and does not replay stale events',()=>{
 const a=environment().api;let cases=0;
 for(const limit of [6,24])for(const remain of [limit===6?3:5,2,1]){
  const at=limit-remain,expected=remain===1?'clock-last':'clock-warning';
  for(const delay of [0,.001,.1,.22,.221,.4]){const q=a.classicClockAudioPlan(at-.01,at+delay,limit);assert.equal(q?.kind||null,delay<=.22?expected:null);assert.equal(a.classicClockAudioPlan(at,at+delay,limit),null);assert.equal(a.classicClockAudioPlan(at-.01,at+delay,limit,true),null);cases++}
  assert.equal(a.classicClockAudioPlan(at-.01,at-.001,limit),null);
 }assert.equal(cases,36);assert.equal(a.classicClockAudioPlan(0,24,24),null);assert.equal(a.classicClockAudioPlan(1,1,6),null);assert.equal(a.classicClockAudioPlan(1,NaN,6),null);assert.equal(a.classicClockAudioPlan(0,23.1,24)?.remaining,1);
 const b={elapsed:2,loot:[{id:'might',t:.1},{id:'spark',t:1.9},{id:'haste',t:2},{id:'frost',t:2.1}]},before=JSON.stringify(b);assert.equal(a.classicFreshLoot(b,0),2);assert.equal(a.classicFreshLoot(b,2),1);assert.equal(a.classicFreshLoot(b,4),0);assert.equal(JSON.stringify(b),before);
});
test('music player switches arena and gift loops and retains pause and volume preferences',()=>{
 const players=[];class FakeAudio{constructor(){this.paused=true;this.plays=0;this.stops=0;players.push(this)}play(){this.paused=false;this.plays++;return Promise.resolve()}pause(){this.paused=true;this.stops++}}
 let eSerial=0;const s=makeFresh();s.gems=200;const e=environment({'soul_rush_classic_v9':s},false,'',{Audio:FakeAudio,Blob:class {},URL:{createObjectURL:()=> 'blob:track-'+(++eSerial)}}),a=e.api;
 a.audioTestContext({state:'running'});a.syncMusic();assert.equal(a.audioTrack(),'guild');
 a.dispatch('enter');a.dispatch('arena-open');a.dispatch('arena-enter');a.dispatch('arena-fight');assert.equal(a.audioTrack(),'arena');e.advance(30000);assert.equal(a.audioTrack(),'guild');a.dispatch('arena-close');a.dispatch('gift-open');a.dispatch('gift-start');assert.equal(a.audioTrack(),'gift');e.context.document.hidden=true;a.syncMusic();assert.equal(players[0].paused,true);e.context.document.hidden=false;a.syncMusic();assert.equal(a.audioTrack(),'gift');assert.equal(players[0].paused,false);e.advance(30000);assert.equal(a.audioTrack(),'guild');assert.equal(players.length,1)
});

test('saved build comparison matches actual deterministic combat in 55 stage and variant conditions',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,selectPreset,capturePreset,createBattle,advanceBattle})'),s=eng.fresh();s.unlocked=100;s.souls.haste=4;
 for(const id of ['fang','lancet','golem','cross'])eng.grantCharacter(s,id);
 s.presets=['moss','fang','lancet','golem','cross'].map(monster=>({monster,equip:['might','haste']}));s.monsters.moss.equip=['might','haste'];
 let count=0;for(const n of [1,10,20,40,60,80,100]){
  s.selectedStage=n;const before=JSON.stringify(s),q=a.classicPresetComparison(s);assert.equal(q.rows.length,5);assert.equal(q.trials,n===100?25:5);
  for(const row of q.rows)for(const r of row.results){
   const copy=JSON.parse(before);eng.capturePreset(copy);eng.selectPreset(copy,row.index);const b=eng.createBattle(copy,n,'main',{seed:123,variant:r.kind||'standard'});eng.advanceBattle(b,b.limit);
   assert.equal(r.clear,b.clear);assert.equal(r.kills,b.kills);assert.equal(r.elapsed,b.elapsed);assert.equal(r.remaining,b.hp.reduce((a,x)=>a+Math.max(0,x),0));assert.equal(r.maxHit,b.maxHit);assert.ok(r.progress>=0&&r.progress<=1);assert.ok(a.classicPresetCard(row,s.preset).includes('data-compare-build="'+row.index+'"'));count++;
  }assert.equal(JSON.stringify(s),before);
 }assert.equal(count,55);const fresh=eng.fresh();assert.equal(a.classicPresetComparison(fresh).trials,1);assert.equal(a.classicPresetComparison(fresh,100),null);
});
test('saved build result distinguishes threshold goal sealed and safety from clear',()=>{
 const a=environment().api,b={stage:{bossKind:'onehit',hp:[500],count:1},hp:[500],maxHit:250,clear:false,kills:0,elapsed:24,limit:24,damageDealt:0,peakSpeed:4,damage3:0};
 let r=a.classicPresetOutcome(b);assert.equal(r.phase,'threshold');assert.equal(r.progress,.5);assert.ok(a.classicPresetMetric(r).includes('250 / 500'));
 r=a.classicPresetOutcome({...b,hp:[0],kills:1});assert.equal(r.phase,'goal');assert.equal(r.progress,1);assert.ok(a.classicPresetMetric(r).includes('移動時間不足'));
 r=a.classicPresetOutcome({...b,hp:[0],kills:1,clear:true,elapsed:20});assert.equal(r.phase,'clear');assert.ok(a.classicPresetMetric(r).includes('4.00'));
 r=a.classicPresetOutcome({...b,safetyStop:true});assert.equal(r.phase,'safety');assert.ok(a.classicPresetMetric(r).includes('比較不能'));
 const x={...b,stage:{bossKind:'barrier',hp:[100,1,1,1],count:4},hp:[100,0,1,1],kills:1};r=a.classicPresetOutcome(x);assert.equal(r.phase,'sealed');assert.ok(a.classicPresetMetric(r).includes('1 / 3'));
});
test('saved build comparison only permits current comparison selection and successful save',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');const before=a.snapshot(),stored=JSON.stringify([...e.storage]);a.dispatch('stage-info');assert.ok(e.el('infoContent').innerHTML.includes('data-action="compare-open"'));a.dispatch('compare-use',{index:'1'});assert.equal(a.snapshot(),before);a.dispatch('compare-open');assert.equal((e.el('infoContent').innerHTML.match(/data-compare-build=/g)||[]).length,5);assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),stored);
 a.dispatch('stage-info');a.dispatch('compare-use',{index:'1'});assert.equal(a.snapshot(),before);a.dispatch('compare-open');const save=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('compare-use',{index:'1'});assert.equal(a.snapshot(),before);e.context.localStorage.setItem=save;
 a.state().presets[1].equip=[];const changed=a.snapshot();a.dispatch('compare-use',{index:'1'});assert.equal(a.snapshot(),changed);a.dispatch('compare-open');a.dispatch('compare-use',{index:'1'});assert.equal(a.state().preset,1);assert.equal(e.el('infoDialog').open,false);
});

test('reference equipment navigation is bottom left with current inventory notification and unchanged actions',()=>{
 const nav=html.match(/<nav class="classic-nav" id="classicNav"[\s\S]*?<\/nav>/)[0],order=[...nav.matchAll(/<button[^>]*data-action="([^"]+)"/g)].map(x=>x[1]);
 assert.deepEqual(order,['characters','gift-open','start','classic-helmet','shop-open']);assert.ok(nav.indexOf('classicGearNew')<nav.indexOf('navGift'));assert.ok(nav.includes('id="navGearButton"'));
 const s=makeFresh();s.souls.haste=1;s.newSouls=['haste'];const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');const before=a.snapshot(),saved=JSON.stringify([...e.storage]);
 assert.equal(e.el('classicGearNew').dataset.count,'1');assert.equal(e.el('classicGearNew').hidden,false);a.dispatch('characters');assert.equal(a.scene(),'characters');a.dispatch('gear-back');assert.equal(a.scene(),'terminal');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 const f=environment();f.api.dispatch('enter');assert.equal(f.el('classicGearNew').dataset.count,'0');assert.equal(f.el('classicGearNew').hidden,true);
});
test('all scene and dialog safe areas use shared nonpersistent CSS variables',()=>{
 for(const side of ['top','right','bottom','left'])assert.ok(html.includes('--classic-safe-'+side+':env(safe-area-inset-'+side+',0px)'));
 assert.ok(html.includes('#app:not([data-scene="title"]){padding:var(--classic-safe-top) var(--classic-safe-right) var(--classic-safe-bottom) var(--classic-safe-left)}'));
 assert.ok(html.includes('#app[data-scene="title"]{padding:max(7px,var(--classic-safe-top))'));
 assert.ok(html.includes('#app dialog{position:fixed;inset:var(--classic-safe-top) var(--classic-safe-right) var(--classic-safe-bottom) var(--classic-safe-left)'));
 assert.ok(html.includes('100dvh - var(--classic-safe-top) - var(--classic-safe-bottom) - 36px'));
});

test('gear upgrade display matches actual affordability for all forty items and protected save',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,SOULS,MONSTERS,soulRequired,monsterRequired,soulCost,characterRankCost,canUpgradeSoul,canUpgradeMonster})');let cases=0;
 for(const [kind,defs] of [['soul',eng.SOULS],['character',eng.MONSTERS]])for(const d of defs)for(const lv of [1,5,56]){
  const s=eng.fresh(),weapon=kind==='character';
  if(weapon){if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.monsters[d.id].level=lv}else s.souls[d.id]=lv;
  const need=weapon?eng.monsterRequired(lv):eng.soulRequired(lv),cost=weapon?eng.characterRankCost(s.monsters[d.id]):eng.soulCost(d.id,lv);
  for(const copies of [need-1,need])for(const money of [cost-1,cost])for(const blocked of [false,true]){
   if(weapon)s.monsters[d.id].duplicates=copies;else s.copies[d.id]=copies;s.money=money;
   const before=JSON.stringify(s),q=a.classicGearUpgradeState(s,kind,d.id,blocked),real=weapon?eng.canUpgradeMonster(s,d.id):eng.canUpgradeSoul(s,d.id);
   assert.equal(q.ready,real&&!blocked);assert.equal(q.materialReady,copies>=need);assert.equal(q.phase,real?(blocked?'protected':'ready'):copies<need?'copies':'gold');assert.equal(q.missingCopies,need-copies);assert.equal(q.missingGold,cost-money);
   const art=weapon?a.classicWeaponTile(s,d,blocked):a.classicRuneTile(s,d,false,false,blocked);assert.ok(art.includes('data-upgrade="'+q.phase+'"'));assert.equal(art.includes('class="classic-material-arrow"'),q.ready);assert.equal(art.includes('class="classic-material-marker"'),['gold','protected'].includes(q.phase));assert.equal(JSON.stringify(s),before);cases++;
  }
 }assert.equal(cases,960);
 const s=eng.fresh();assert.equal(a.classicGearUpgradeState(s,'soul','haste').phase,'locked');assert.equal(a.classicGearUpgradeState(s,'character','fang').phase,'locked');s.souls.might=Number.MAX_SAFE_INTEGER;s.money=Number.MAX_SAFE_INTEGER;s.copies.might=Number.MAX_SAFE_INTEGER;assert.equal(a.classicGearUpgradeState(s,'soul','might').phase,'capped');s.monsters.moss.level=Number.MAX_SAFE_INTEGER;s.monsters.moss.duplicates=Number.MAX_SAFE_INTEGER;assert.equal(a.classicGearUpgradeState(s,'character','moss').phase,'capped');
});
test('all rune timing labels and filter counts are derived from actual definitions and owned state',()=>{
 const a=environment().api,eng=run('({fresh,SOULS,TRIGGERS,BALANCE_MASTER,soulList,canUpgradeSoul})');
 for(const d of eng.SOULS){const q=a.classicRuneTiming(d.id),tr=eng.TRIGGERS[d.id],kind=d.id==='opening'?'opening':tr?.every?'count':tr?.period?'time':'passive';assert.equal(q.kind,kind);assert.ok(q.label.length>0);if(kind==='count')assert.equal(q.short,tr.every+'回');if(kind==='time')assert.equal(q.short,tr.period+'秒');}
 const s=eng.fresh();s.money=10000;s.souls.haste=1;s.copies.haste=2;s.newSouls=['haste'];const before=JSON.stringify(s),q=a.classicRuneFilterCounts(s);for(const id of ['all','equipped','upgrade','new'])assert.equal(q[id],eng.soulList(s,id).length);assert.equal(q.all,33);assert.equal(q.new,1);assert.equal(q.equipped,1);assert.equal(JSON.stringify(s),before);
 const e=environment({'soul_rush_classic_v9':s}),u=e.api;u.dispatch('enter');u.dispatch('slot',{index:'0'});const saved=u.snapshot();assert.ok(e.el('soulGrid').innerHTML.includes('data-timing="opening"'));assert.ok(e.el('classicFilterQuick').innerHTML.includes('data-filter-count="33"'));u.dispatch('rune-filter',{id:'upgrade'});assert.equal((e.el('soulGrid').innerHTML.match(/data-action="choose-soul"/g)||[]).length,q.upgrade);assert.equal(u.snapshot(),saved);
});

test('effect geometry shares all unique target reads and invalid results for each presentation pass',()=>{
 const a=environment().api,arena={left:100,top:50,width:320,height:220},rider={left:110,top:110,width:60,height:90};let arenaReads=0,riderReads=0;const reads=new Map();
 const boxes=[{left:85,top:55,width:40,height:60},{left:170,top:80,width:30,height:40},null,{left:500,top:80,width:25,height:25},{left:270,top:90,width:50,height:70}];
 const make=()=>a.classicEffectGeometry(()=>{arenaReads++;return arena},i=>{reads.set(i,(reads.get(i)||0)+1);return boxes[i]},()=>{riderReads++;return rider});
 const q=make();assert.equal(arenaReads,0);assert.equal(riderReads,0);assert.equal(reads.size,0);
 const expected=boxes.map(r=>a.classicScreenImpact(arena,r));let samples=0;
 for(let n=0;n<100;n++)for(let i=0;i<boxes.length;i++){assert.equal(JSON.stringify(q.project(i)),JSON.stringify(expected[i]));assert.equal(q.visible(i),!!expected[i]);samples++}
 assert.equal(samples,500);assert.equal(arenaReads,1);assert.equal(reads.size,5);assert.ok([...reads.values()].every(n=>n===1));assert.equal(q.project(-1),null);assert.equal(q.project(1.5),null);assert.equal(reads.size,5);
 assert.equal(q.position(2).x,40);assert.equal(q.position(3).y,96);assert.equal(riderReads,1);assert.equal(q.rider(),q.rider());
 boxes[1]={...boxes[1],left:210};arena.width=300;const next=make();assert.equal(q.project(1).x,85);assert.equal(next.project(1).x,125);assert.equal(next.rect().width,300);assert.equal(arenaReads,2);assert.equal(reads.get(1),2);
});
test('shared geometry preserves actual rune and weapon art plus priority and drop target selection',()=>{
 const a=environment().api,arena={left:0,top:0,width:320,height:220},ids=run('Object.keys(TRIGGERS).filter(id=>!TRIGGERS[id].buff)'),boxes=Array.from({length:10},(_,i)=>({left:25*i,top:80,width:30,height:40}));boxes[9]=null;let n=0;
 const direct=i=>a.classicScreenImpact(arena,boxes[i]),rect=()=>arena;
 for(const source of ids.concat('normal')){
  let reads=0,ar=0;
  const g=a.classicEffectGeometry(()=>{ar++;return arena},i=>{reads++;return boxes[i]},()=>({left:5,top:80,width:30,height:40}));
  const b=run("createBattle(fresh(),1,'main',{seed:123})"),v={source,special:source!=='normal',phase:source==='normal'?'normal':'activate',serial:1,t:.1,hits:[{i:1,actual:2,blocked:0},{i:1,actual:1,blocked:0},{i:2,actual:0,blocked:1},{i:3,actual:5,blocked:0,killed:true},{i:9,actual:1,blocked:0}]};
  const ref=a.classicImpactPlan([v],i=>!!direct(i),[],4),plan=a.classicImpactPlan([v],g.visible,[],4);assert.equal(JSON.stringify(plan),JSON.stringify(ref));assert.equal(JSON.stringify(a.classicFeedbackPlan([v],g.project)),JSON.stringify(a.classicFeedbackPlan([v],direct)));
  for(const fn of [p=>a.classicFieldFxPlan(v,p,rect()),p=>a.classicSummonPlan(v,p,rect()),p=>a.classicWeaponFxPlan(b,v,p,rect())])assert.equal(JSON.stringify(fn(g.project)),JSON.stringify(fn(direct)));
  assert.equal(JSON.stringify(a.classicImpactPosition(plan.draw[0].targets,g.position)),JSON.stringify(a.classicImpactPosition(ref.draw[0].targets,direct)));
  assert.equal([{i:9},{i:3},{i:2}].find(x=>g.visible(x.i)).i,3);assert.equal(ar,1);assert.equal(reads,4);n++;
 }assert.equal(n,16);
});

test('all seven weapon portraits fit art without changing shared shape rig or socket coordinates',()=>{
 const a=environment().api,defs=run('MONSTERS'),helms=run('ORNAMENTS.map(x=>x.id)'),angles=new Set();let rigs=0;
 for(const d of defs){
  const f=a.classicWeaponPortraitFit(d.id),p=a.classicWeaponPortrait(d.id),identity=a.classicWeaponIdentity(d.id),body=a.weaponArt(d.id).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
  assert.ok(p.includes('viewBox="0 0 120 120"'));assert.ok(p.includes('data-portrait="'+d.id+'"'));assert.ok(p.includes(body));assert.ok(body.includes(identity));assert.ok(identity.includes('data-identity="'+d.id+'"'));assert.ok(a.classicHeldWeapon(d.id).includes(body));assert.equal(a.classicSocketPositions(d).length,d.slots);assert.ok(!/NaN|Infinity|undefined|<image|<script/.test(p));
  const rad=f.angle*Math.PI/180,{x,y,width,height}=f.bounds;
  for(const [xx,yy] of [[x,y],[x+width,y],[x+width,y+height],[x,y+height]]){
   const px=60+f.x+((xx-150)*Math.cos(rad)-(yy-70)*Math.sin(rad))*f.scale,py=60+f.y+((xx-150)*Math.sin(rad)+(yy-70)*Math.cos(rad))*f.scale;
   assert.ok(px>=7.99&&px<=112.01&&py>=7.99&&py<=112.01,d.id);
  }
  for(const id of helms){assert.ok(a.riderArt(d.id,id).includes(identity));rigs++}
  angles.add(f.angle);
 }assert.equal(rigs,63);assert.ok(angles.size>=4);assert.equal(a.classicWeaponPortrait('unknown'),a.classicWeaponPortrait('moss'));
 const e=environment(),u=e.api;u.dispatch('enter');const before=u.snapshot();u.dispatch('characters');assert.equal((e.el('characters').innerHTML.match(/data-portrait=/g)||[]).length,7);assert.equal((e.el('characters').innerHTML.match(/data-identity=/g)||[]).length,7);u.dispatch('classic-weapon-inspect',{id:'moss'});assert.ok(e.el('classicWeaponDetail').innerHTML.includes('data-identity="moss"'));assert.ok(!e.el('classicWeaponDetail').innerHTML.includes('data-portrait="moss"'));u.dispatch('home');assert.equal(u.snapshot(),before);assert.ok(!e.el('heroSelect').innerHTML.includes('data-portrait='));
});
test('every rune has an explicit distinct compact symbol and shared frame bevel',()=>{
 const a=environment().api,ids=run('SOULS.map(x=>x.id)'),set=new Set();assert.equal(ids.length,33);
 for(const id of ids){const symbol=a.classicRuneSymbol(id),art=a.soulIcon(id);assert.ok(symbol.length>40);assert.ok(art.includes(symbol));assert.ok(art.includes('class="classic-rune-core-bevel"'));assert.ok(!/NaN|Infinity|undefined|<script|<image|<use/.test(art));set.add(symbol)}assert.equal(set.size,33);
 const e=environment(),u=e.api;u.dispatch('enter');const before=u.snapshot();u.dispatch('slot',{index:'0'});assert.equal((e.el('soulGrid').innerHTML.match(/class="classic-rune-core-bevel"/g)||[]).length,33);u.dispatch('home');assert.equal(u.snapshot(),before);
});

test('result source receipt conserves each drop chest new duplicate and currency over fourteen battles',()=>{
 const a=environment().api;let n=0;
 for(const area of [1,10,20,40,60,70,80])for(const seed of [123,456]){
  const r=run("(()=>{const s=fresh();s.unlocked="+area+";s.monsters.moss.level=1000;s.monsters.moss.equip=['might','haste'];s.souls.might=1000;s.souls.haste=100;const b=createBattle(s,"+area+",'main',{seed:"+seed+"});advanceBattle(b,b.limit);return applyResult(s,b)})()"),before=JSON.stringify(r),q=a.classicResultSources(r);
  assert.equal(q.drop,r.loot.length);assert.equal(q.chest,r.chest.length);assert.equal(q.gold.total,r.reward.partial+r.reward.bonus);assert.equal(q.gems,r.gems);
  for(const g of q.rows){const drops=r.loot.filter(x=>x.kind===g.kind&&x.id===g.id),chest=r.chest.filter(x=>x.kind===g.kind&&x.id===g.id);assert.equal(g.drop,drops.length);assert.equal(g.chest,chest.length);assert.equal(g.count,g.drop+g.chest);assert.equal(g.newCount,drops.concat(chest).filter(x=>x.new).length);assert.equal(g.count,g.newCount+g.duplicates)}
  const art=a.classicResultReceiptHtml(r,{runes:q.rows.filter(x=>x.kind==='soul').map(x=>x.id),weapons:[]});assert.equal((art.match(/class="loot-entry classic-result-receipt-row"/g)||[]).length,q.rows.length);assert.equal([...art.matchAll(/data-count="(\d+)"/g)].reduce((s,m)=>s+Number(m[1]),0),r.loot.length+r.chest.length);assert.ok(art.includes('data-receipt-status="saved"'));assert.ok(!/NaN|Infinity|undefined/.test(art));assert.equal(JSON.stringify(r),before);n++;
 }assert.equal(n,14);
});
test('result receipt handles empty rewards and pending settlement without false upgrade or replay',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');const before=a.snapshot(),saved=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};e.advance(30000);
 const r=a.result();assert.equal(r.pendingSave,true);assert.equal(e.el('resultScene').dataset.celebrate,'0');assert.ok(e.el('resultHead').innerHTML.includes('data-crest="pending"'));a.dispatch('loot-detail');const content=e.el('infoContent').innerHTML;assert.ok(content.includes('data-receipt-status="pending"'));assert.ok(!content.includes('強化可能'));assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),saved);
 a.dispatch('close-info');e.context.localStorage.setItem=write;a.dispatch('retry-settle');assert.equal(a.result().pendingSave,false);assert.equal(e.el('resultScene').dataset.celebrate,'1');assert.ok(e.el('resultHead').innerHTML.includes('data-crest="clear"'));const after=a.snapshot(),store=JSON.stringify([...e.storage]);a.dispatch('loot-detail');assert.ok(e.el('infoContent').innerHTML.includes('data-receipt-status="saved"'));a.dispatch('close-info');a.renderResult(a.result());assert.equal(e.el('resultScene').dataset.celebrate,'0');assert.equal(a.snapshot(),after);assert.equal(JSON.stringify([...e.storage]),store);
 const empty={loot:[],chest:[],reward:{partial:0,bonus:0,total:0},gems:0};assert.ok(a.classicResultReceiptHtml(empty,{runes:[],weapons:[]},true).includes('武器・ルーンの獲得なし'));assert.equal(new Set(['clear','timeout','stopped','pending'].map(a.classicResultCrest)).size,4);
});
test('result source receipt and individual rune inspection keep recorded acquisition counts',()=>{
 const e=environment({},false,'?demo=20'),a=e.api;a.dispatch('enter');e.advance(30000);const r=a.result(),q=a.classicResultSources(r),before=a.snapshot(),store=JSON.stringify([...e.storage]),id=r.loot[0].id,g=q.rows.find(x=>x.kind==='soul'&&x.id===id);
 a.dispatch('loot-detail');assert.ok(e.el('infoContent').innerHTML.includes('data-receipt-status="demo"'));assert.ok(e.el('infoContent').innerHTML.includes('data-id="'+id+'" data-count="'+g.count+'" data-drop="'+g.drop+'" data-chest="'+g.chest+'"'));a.dispatch('loot-inspect',{id});assert.ok(e.el('infoContent').innerHTML.includes('data-source="drop">DROP '+g.drop));assert.ok(e.el('infoContent').innerHTML.includes('data-source="duplicate">素材 '+g.duplicates));a.dispatch('close-info');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);assert.equal(e.el('classicLootSummary').dataset.drop,String(q.drop));assert.equal(e.el('classicLootSummary').dataset.chest,String(q.chest));
});

test('goal display agrees with real movement and never treats all enemies down as clear',()=>{
 const a=environment().api,eng=run('({fresh,createBattle,advanceBattle,goalPosition,positionAt,goalEventAt,fieldProgress})');let cases=0,open=0;
 for(const area of [1,10,20,40,60,80,100])for(const seed of [123,456]){
  const s=eng.fresh();s.unlocked=area;s.monsters.moss.level=1000;s.monsters.moss.equip=['might','haste'];s.souls.might=1000;s.souls.haste=100;
  const b=eng.createBattle(s,area,'main',{seed,variant:'standard'});let observed=false;
  for(let n=0;n<=Math.ceil(b.limit*20)&&!b.done;n++){
   eng.advanceBattle(b,n/20);if(n>0&&!b.done&&b.kills!==b.stage.count&&n%20!==0)continue;
   const before=JSON.stringify(b);
   for(const width of [320,390,768]){
    const scale=Math.min(1.72,Math.max(1.05,width/245)),q=a.classicGoalModel(b,width,scale),f=eng.fieldProgress(b);
    assert.equal(q.ratio,f.ratio);assert.ok(Math.abs(q.distance-Math.max(0,eng.goalPosition(b)-eng.positionAt(b)))<1e-8);assert.ok(Math.abs(q.x-(width*.34+q.distance*scale))<1e-8);assert.equal(q.phase,b.done?(b.clear?'reached':'failed'):f.allDown?'open':'sealed');assert.equal(q.visible,q.x>=-26&&q.x<=width+26);
    if(q.phase==='open'){observed=true;assert.equal(q.eta,Math.max(0,eng.goalEventAt(b)-b.elapsed));assert.equal(q.urgent,q.eta>q.left+1e-9);assert.ok(q.showCue);assert.equal(q.edge,q.x>width-26);assert.ok(q.pulse>=0&&q.pulse<=1)}else assert.equal(q.eta,null);
    assert.equal(a.classicGoalModel(b,width,scale,false).pulse,0);cases++;
   }assert.equal(JSON.stringify(b),before);
  }
  if(observed)open++;
  const q=a.classicGoalModel(b,320,1.3);assert.equal(q.phase,b.clear?'reached':'failed');if(b.clear){assert.equal(q.ratio,1);assert.ok(q.distance<1e-6)}
 }assert.ok(cases>=42);assert.ok(open>0);assert.equal(new Set(['sealed','open','reached','failed'].map(a.classicGoalArt)).size,4);
});
test('goal UI freezes during pause resets on retry and distinguishes missed arrival',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('start');const b=a.battle(),node=e.el('goalMarker'),cue=e.el('classicGoalCue');
 assert.equal(node.dataset.goalPhase,'sealed');assert.equal(cue.hidden,true);assert.ok(node.innerHTML.includes('data-goal-art="sealed"'));
 // Prepare a deterministic display-only fixture with the final enemy defeated but travel unfinished.
 b.hp.fill(0);b.kills=b.stage.count;b.elapsed=b.limit-.05;b.motionAt=b.elapsed;b.motionX=0;const goal=run("(()=>{const b=createBattle(fresh(),1,'main',{seed:123});return goalPosition(b)})()");b.motionGoal=goal;
 a.updateBattle();assert.equal(node.dataset.goalPhase,'open');assert.equal(cue.hidden,false);assert.equal(cue.dataset.urgent,'1');assert.ok(e.el('classicGoalCueTime').textContent.includes('残時間不足'));assert.ok(node.innerHTML.includes('data-goal-art="open"'));const before=JSON.stringify(b),saved=a.snapshot(),store=JSON.stringify([...e.storage]);a.pauseBattle();const style=JSON.stringify(node.style),label=e.el('classicGoalCueTime').textContent;e.advance(1000);a.updateBattle();assert.equal(JSON.stringify(node.style),style);assert.equal(e.el('classicGoalCueTime').textContent,label);assert.equal(JSON.stringify(b),before);assert.equal(a.snapshot(),saved);assert.equal(JSON.stringify([...e.storage]),store);
 b.done=true;b.clear=false;a.updateBattle();assert.equal(node.dataset.goalPhase,'failed');assert.equal(e.el('classicGoalCueLabel').textContent,'GOAL 未到達');
});
test('goal art on a completed real battle cannot replay or modify settlement',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(30000);assert.equal(a.result().clear,true);assert.equal(e.el('goalMarker').dataset.goalPhase,'reached');const before=a.snapshot(),store=JSON.stringify([...e.storage]);a.updateBattle();assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);assert.equal(a.settleBattle(),false);a.dispatch('retry');assert.equal(e.el('goalMarker').dataset.goalPhase,'sealed');assert.equal(e.el('classicGoalCue').hidden,true);
});

test('arena motion follows exact HP changes and expires without replay for every weapon pair',()=>{
 const a=environment().api,ids=run('MONSTERS.map(x=>x.id)');let n=0;
 for(const player of ids)for(const enemy of ids){
 const r={player,opp:{id:enemy},elapsed:2,playerHP:100,enemyHP:120,playerLeft:70,enemyLeft:85,win:true,timeline:[{t:0,player:100,enemy:120},{t:.5,player:100,enemy:100},{t:.6,player:90,enemy:100},{t:1,player:70,enemy:85},{t:2,player:70,enemy:85}]},before=JSON.stringify(r);
 for(const time of [0,.5,.6,.8,1,1.1,1.4,2]){
  const p=a.classicArenaFrame(r,time),q=a.classicArenaMotion(r,p),low=a.classicArenaMotion(r,p,false);
  assert.equal(low.player.damage,0);assert.equal(low.enemy.damage,0);assert.equal(low.player.shift,0);assert.equal(low.enemy.arm,0);assert.equal(JSON.stringify(r),before);
  for(const v of [q.player,q.enemy])assert.ok(Object.values(v).filter(x=>typeof x==='number').every(Number.isFinite));
  if(time===0||time===2||time===1.4){assert.equal(q.player.phase,'idle');assert.equal(q.enemy.phase,'idle');assert.equal(q.player.damage+q.enemy.damage,0)}
  if(time===.5){assert.equal(q.player.phase,'attack');assert.equal(q.enemy.phase,'hit');assert.equal(q.enemy.damage,20);assert.equal(q.player.damage,0)}
  if(time===1){assert.equal(q.player.phase,'clash');assert.equal(q.enemy.phase,'clash');assert.equal(q.player.damage,20);assert.equal(q.enemy.damage,15)}
  n++;
 }
 }assert.equal(n,392);
});
test('arena outcome and motion match forty-two real seeded duels without mutating saves',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,arenaDuel,COMBAT_RULESET})');let n=0;
 for(const d of eng.MONSTERS)for(const wins of [0,9,30])for(const seed of [123,456]){
  const s=eng.fresh();if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=20;s.arena={seed,wins,maxRune:20,ruleset:eng.COMBAT_RULESET};
  const before=JSON.stringify(s),r=eng.arenaDuel(s),rb=JSON.stringify(r),q=a.classicArenaOutcome(r),end=a.classicArenaFrame(r,r.elapsed),motion=a.classicArenaMotion(r,end);
  assert.equal(q.win,r.win);assert.equal(q.playerPct,end.playerPct);assert.equal(q.enemyPct,end.enemyPct);assert.equal(end.player,r.playerLeft);assert.equal(end.enemy,r.enemyLeft);assert.equal(motion.player.phase==='down',r.playerLeft<=0);assert.equal(motion.enemy.phase==='down',r.enemyLeft<=0);
  const art=a.classicArenaOutcomeHtml(r);assert.ok(art.includes('data-reason="'+q.reason+'"'));assert.ok(!/NaN|Infinity|undefined/.test(art));assert.equal(JSON.stringify(s),before);assert.equal(JSON.stringify(r),rb);n++;
 }assert.equal(n,42);
});
test('arena live UI uses committed duel HP and retains one-time settlement',()=>{
 const s=makeFresh();s.gems=20;s.arena={seed:123,wins:9,maxRune:5,ruleset:102};const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('arena-open');
 const r=run('arenaDuel('+a.snapshot()+')');a.dispatch('arena-fight');assert.ok(e.el('arenaContent').innerHTML.includes('id="duelPlayerActor"'));assert.ok(e.el('arenaContent').innerHTML.includes('id="classicArenaLive"'));assert.equal(e.el('duelClock').textContent,'24.00秒');assert.equal(e.el('duelPlayer').style.width,'100%');
 const committed=a.snapshot(),store=JSON.stringify([...e.storage]);const event=r.timeline.find(v=>v.t>0&&v.t<r.elapsed);if(event){e.advance(event.t*1000);const p=a.classicArenaFrame(r,event.t),q=a.classicArenaMotion(r,p);assert.equal(e.el('duelPlayerActor').dataset.phase,q.player.phase);assert.equal(e.el('duelEnemyActor').dataset.phase,q.enemy.phase);assert.equal(e.el('duelPlayer').style.width,p.playerPct+'%');assert.equal(e.el('duelEnemy').style.width,p.enemyPct+'%')}
 e.advance(30000);assert.ok(e.el('arenaContent').innerHTML.includes('classic-duel-final'));assert.ok(e.el('arenaContent').innerHTML.includes('data-win="'+Number(r.win)+'"'));assert.equal(a.snapshot(),committed);assert.equal(JSON.stringify([...e.storage]),store);e.advance(30000);assert.equal(a.snapshot(),committed);
});

test('gift frame matches recorded HP and reward for twenty-eight real runs',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,startGiftRun,giftRunReward})');let count=0,samples=0;
 for(const d of eng.MONSTERS)for(const area of [1,20,60,100]){
  const s=eng.fresh();s.unlocked=area;if(!s.monsters[d.id])eng.grantCharacter(s,d.id);s.active=d.id;s.monsters[d.id].level=area===100?1000:10;
  const r=eng.startGiftRun(s,20000),before=JSON.stringify(r),saved=JSON.stringify(s);let index=0;
  for(const v of r.timeline){const q=a.classicGiftFrame(r,v.t,index),low=a.classicGiftFrame(r,v.t,index,false);index=q.index;
   assert.equal(q.kills,v.kills);assert.ok(Math.abs(q.hp-v.hp)<1e-9);assert.equal(JSON.stringify(q.reward),JSON.stringify(eng.giftRunReward(area,v.kills)));assert.equal(low.intensity,0);assert.equal(low.arm,0);assert.equal(low.shift,0);assert.equal(q.freshKill,low.freshKill);assert.ok(q.variant>=0&&q.variant<4);samples++;
  }
  const end=a.classicGiftFrame(r,r.elapsed);assert.equal(end.kills,r.kills);assert.equal(end.done,true);assert.equal(JSON.stringify(end.reward),JSON.stringify(r.reward));assert.equal(JSON.stringify(r),before);assert.equal(JSON.stringify(s),saved);count++;
 }assert.equal(count,28);assert.ok(samples>=28);assert.equal(new Set([0,1,2,3].map(a.giftEnemyArt)).size,4);
});
test('gift motion expires and progress markers reflect all possible counts without extra hits',()=>{
 const a=environment().api,r={area:20,monster:'moss',elapsed:2,timeline:[{t:0,kills:0,hp:1},{t:.25,kills:0,hp:.5},{t:.5,kills:3,hp:1},{t:1,kills:3,hp:1},{t:2,kills:3,hp:.7}]};
 assert.equal(a.classicGiftFrame(r,0).phase,'idle');assert.equal(a.classicGiftFrame(r,.25).phase,'hit');assert.equal(a.classicGiftFrame(r,.5,1).phase,'burst');assert.equal(a.classicGiftFrame(r,.5,1).recentKills,3);assert.equal(a.classicGiftFrame(r,.8,2).freshKill,false);assert.equal(a.classicGiftFrame(r,1).phase,'idle');assert.equal(a.classicGiftFrame(r,1).recentKills,0);
 for(let k=0;k<=24;k++){const art=a.classicGiftTrack(k);assert.equal((art.match(/data-complete="1"/g)||[]).length,k);assert.equal((art.match(/data-step="gem"/g)||[]).length,4);assert.equal((art.match(/data-step="rune"/g)||[]).length,4)}
});
test('gift live UI preserves pending save and grants exactly once after playback',()=>{
 const e=environment(),a=e.api;a.dispatch('enter');a.dispatch('gift-open');const before=a.snapshot(),store=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('gift-start');assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),store);e.context.localStorage.setItem=write;a.dispatch('gift-start');const committed=a.snapshot(),saved=JSON.stringify([...e.storage]),p=a.state().daily.pending;assert.ok(p);assert.ok(e.el('giftContent').innerHTML.includes('id="classicGiftLive"'));assert.equal(e.el('giftClock').textContent,'24.00秒');assert.equal(e.el('giftMark-0').dataset.complete,'0');a.dispatch('gift-claim');assert.equal(a.snapshot(),committed);e.advance(1000);assert.ok(Number(e.el('classicGiftLive').dataset.kills)>=0);e.advance(30000);assert.equal(a.snapshot(),committed);assert.equal(JSON.stringify([...e.storage]),saved);assert.ok(e.el('giftContent').innerHTML.includes('data-gift-state="pending"'));assert.equal((e.el('giftContent').innerHTML.match(/data-complete="1"/g)||[]).length,p.kills);a.dispatch('gift-claim');assert.equal(a.state().daily.pending,null);const after=a.snapshot();a.dispatch('gift-claim');assert.equal(a.snapshot(),after);
});

test('shop opening receipt conserves actual purchases and rarity counts over all nine packs',()=>{
 const a=environment().api,eng=run('({fresh,SUPPLY_PACKS,buySupply,SOUL_META})');let cases=0;
 for(const p of eng.SUPPLY_PACKS)for(const area of [1,20,100])for(const seed of [123,456]){
  const s=eng.fresh();s.unlocked=area;s.gems=p.price+50;const gold=s.money,before=s.gems,r=eng.buySupply(s,p.id,seed);const r0={...r,gemsBefore:before,gemsAfter:s.gems,goldAdded:s.money-gold},snap=JSON.stringify(r0),save=JSON.stringify(s),q=a.classicShopReceiptModel(r0),html=a.classicShopReceiptHtml(r0);
  assert.equal(q.gemsBefore-q.gemsAfter,p.price);assert.equal(q.gemsAfter,50);assert.equal(q.quantity,r.quantity);assert.equal(q.newCount+q.duplicates,r.items.length);assert.equal(q.goldAdded,s.money-gold);
  for(const k of ['N','R','SR','UR'])assert.equal(q.rarities[k],r.items.filter(x=>x.kind==='soul'&&eng.SOUL_META[x.id][0]===k).length);
  assert.equal(q.highest,['UR','SR','R','N'].find(k=>q.rarities[k]>0)||'none');assert.ok(html.includes('data-highest="'+q.highest+'"'));assert.ok(html.includes('data-purchase-id="'+p.id+'"'));
  assert.equal([...html.matchAll(/data-count="(\d+)"/g)].reduce((n,m)=>n+Number(m[1]),0),r.items.length);assert.ok(!/NaN|Infinity|undefined/.test(html));assert.equal(JSON.stringify(r0),snap);assert.equal(JSON.stringify(s),save);cases++;
 }assert.equal(cases,54);
});
test('shop opening is limited to saved purchase and replay never charges or rolls',()=>{
 const s=makeFresh();s.gems=200;s.secretTaps=run('SECRET_TAPS')-1;const e=environment({'soul_rush_classic_v9':s}),a=e.api;a.dispatch('enter');a.dispatch('shop-open');const before=a.snapshot(),storage=JSON.stringify([...e.storage]),write=e.context.localStorage.setItem;
 e.context.localStorage.setItem=()=>{throw Error('denied')};a.dispatch('shop-buy',{id:'soul100'});assert.equal(a.snapshot(),before);assert.equal(JSON.stringify([...e.storage]),storage);assert.ok(!e.el('shopContent').innerHTML.includes('classic-shop-open-header'));e.context.localStorage.setItem=write;
 a.dispatch('shop-buy',{id:'soul100'});let h=e.el('shopContent').innerHTML;assert.equal(a.state().gems,100);assert.ok(h.includes('data-receipt-motion="1"'));assert.ok(h.includes('classic-shop-open-header'));assert.equal([...h.matchAll(/data-rarity-count="(\d+)"/g)].reduce((n,m)=>n+Number(m[1]),0),100);
 const saved=a.snapshot();a.dispatch('shop-machine');h=e.el('shopContent').innerHTML;assert.ok(h.includes('data-receipt-motion="0"'));assert.equal(a.state().gems,100);assert.equal(JSON.stringify(a.state().souls),JSON.stringify(JSON.parse(saved).souls));a.dispatch('shop-close');a.dispatch('shop-open');assert.ok(!e.el('shopContent').innerHTML.includes('classic-shop-open-header'));
});

test('rider articulated arms retain all weapon grips and helmet shells in shared artwork',()=>{
 const a=environment().api,eng=run('({MONSTERS,ORNAMENTS})');let n=0;
 for(const w of eng.MONSTERS)for(const helmet of eng.ORNAMENTS){const art=a.riderArt(w.id,helmet.id);for(const k of ['classic-rider-back-arm','classic-rider-head','classic-rider-forearm','classic-rider-grip'])assert.equal((art.match(new RegExp('class="'+k+'"','g'))||[]).length,1);assert.ok(art.includes('<g class="classic-rider-grip">'+a.classicHeldWeapon(w.id)));assert.ok(art.includes('<g class="classic-rider-head">'+a.classicHelmetShell(helmet.id)));n++}
 assert.equal(n,63);assert.ok(html.includes('transform-origin:74px 69px;transform:rotate(var(--rig-elbow,0deg))'));assert.ok(html.includes('transform-origin:85px 63px;transform:rotate(var(--rig-wrist,0deg))'));assert.ok(html.includes('transform-origin:60px 58px;transform:rotate(var(--rig-arm,0deg))'));
});
test('rider joints are bounded and deterministic over seven weapons and combat clock samples',()=>{
 const a=environment().api,eng=run('({fresh,grantCharacter,MONSTERS,createBattle,advanceBattle,movementAt})');let count=0,attacks=0,windups=0;
 for(const w of eng.MONSTERS){const s=eng.fresh();if(!s.monsters[w.id])eng.grantCharacter(s,w.id);s.active=w.id;const b=eng.createBattle(s,1,'main',{seed:123});
  for(let k=0;k<=480;k++){eng.advanceBattle(b,k/20);const before=JSON.stringify(b),m=eng.movementAt(b),q=a.classicRiderMotion(b,m),p=a.classicRiderJoints(w.id,q),low=a.classicRiderJoints(w.id,q,false);
   assert.equal(JSON.stringify(p),JSON.stringify(a.classicRiderJoints(w.id,q)));assert.ok(p.elbow>=-35&&p.elbow<=32&&Math.abs(p.wrist)<=30&&Math.abs(p.head)<=12&&Math.abs(p.backArm)<=26);assert.ok(Object.values(p).every(Number.isFinite));assert.deepEqual({...low},{elbow:0,wrist:0,head:0,backArm:0});
   if(q.phase==='attack')attacks++;if(q.phase==='windup')windups++;if(b.done)assert.deepEqual({...p},{...low});assert.equal(JSON.stringify(b),before);count++;
  }
 }assert.equal(count,3367);assert.ok(attacks>0);assert.ok(windups>0);
});
test('rider articulated joint transforms pause and reset without changes to gameplay state',()=>{
 const e=environment({},false,'?demo=29'),a=e.api;a.dispatch('enter');e.advance(1200);const f=e.el('fighter'),keys=['elbow','wrist','head','backArm'];for(const k of keys)assert.ok(f.style['--rig-'+k].endsWith('deg'));a.pauseBattle();const before=JSON.stringify(f.style),b=JSON.stringify(a.battle()),save=a.snapshot();e.advance(2000);assert.equal(JSON.stringify(f.style),before);assert.equal(JSON.stringify(a.battle()),b);assert.equal(a.snapshot(),save);a.dispatch('fx-mode');a.updateBattle();for(const k of keys)assert.equal(f.style['--rig-'+k],'0.000deg');assert.equal(JSON.stringify(a.battle()),b);
});

test('enemy seven role art shares expression layers and unique fragments including seals',()=>{
 const a=environment().api,rows=[['m',0,null,'normal'],['xs',0,'swarm','swarm'],['xxl',0,'standard','heavy'],['xxl',0,'barrier','shield'],['s',1,'barrier','seal'],['xxl',0,'onehit','threshold'],['xxl',0,'sprint','sprint']];
 const fragments=rows.map(([size,i,kind,role])=>{const art=a.roadEnemyArt(size,i,kind),f=a.classicEnemyFragments(role);for(const cls of ['classic-enemy-face','classic-enemy-eyes','classic-enemy-hurt','classic-enemy-defeated','classic-enemy-fragments'])assert.equal((art.match(new RegExp('class="'+cls+'"','g'))||[]).length,1);assert.ok(art.includes(f));assert.ok(f.includes('data-fragment-role="'+role+'"'));assert.ok(!/NaN|Infinity|undefined/.test(art));return f});
 assert.equal(new Set(fragments).size,7);
});
test('enemy detail pose is bounded read-only and expires by actual combat age',()=>{
 const a=environment().api,roles=['normal','swarm','heavy','shield','seal','threshold','sprint'];let count=0;
 for(const role of roles)for(const i of [0,1,7])for(const reaction of ['idle','guard','hit','block','defeat','dead'])for(const age of [0,.04,.09,.17,.18,.21,.27,.28,1]){
  const t=1+age,q=a.classicEnemyDetailPose(role,i,t,reaction,age),low=a.classicEnemyDetailPose(role,i,t,reaction,age,false);
  assert.ok(Object.values(q).every(Number.isFinite));assert.ok(q.blink>=.13-1e-9&&q.blink<=1&&Math.abs(q.tilt)<=6&&q.breakApart>=0&&q.breakApart<=1&&q.spread>=0&&q.spread<=12);
  if(reaction!=='defeat'){assert.equal(q.breakApart,0);assert.equal(q.spread,0)}if(reaction==='hit'&&age>=.18)assert.equal(q.tilt,0);
  assert.deepEqual({...low},{blink:1,tilt:0,breakApart:0,spread:0});assert.equal(JSON.stringify(q),JSON.stringify(a.classicEnemyDetailPose(role,i,t,reaction,age)));count++;
 }assert.equal(count,1134);assert.ok(a.classicEnemyDetailPose('normal',0,2.735,'idle',Infinity).blink<.2);
});
test('enemy new layers use real hit records and freeze on pause without save mutation',()=>{
 const e=environment({},false,'?demo=60'),a=e.api;a.dispatch('enter');a.pauseBattle();const b=a.battle(),node=e.el('enemy-1');b.elapsed=1;b.hp[1]=b.stage.hp[1]*.2;b.visuals=[{t:.94,buff:false,hits:[{i:1,actual:1,blocked:0,killed:false}]}];
 a.updateBattle();assert.equal(node.dataset.reaction,'hit');assert.equal(node.dataset.hpState,'critical');assert.ok(parseFloat(node.style['--enemy-tilt'])>0);assert.equal(node.style['--enemy-break'],'0.000');
 b.hp[1]=0;b.visuals.push({t:.92,buff:false,hits:[{i:1,actual:1,blocked:0,killed:true}]});b.visuals[0].t=.91;a.updateBattle();assert.equal(node.dataset.reaction,'defeat');assert.equal(node.dataset.fade,'1');assert.ok(parseFloat(node.style['--enemy-break'])>0);const frozen=JSON.stringify(node.style),before=JSON.stringify(b),save=a.snapshot(),store=JSON.stringify([...e.storage]);e.advance(2000);assert.equal(JSON.stringify(node.style),frozen);assert.equal(JSON.stringify(b),before);assert.equal(a.snapshot(),save);assert.equal(JSON.stringify([...e.storage]),store);
 a.dispatch('fx-mode');a.updateBattle();assert.equal(node.style['--enemy-blink'],'1.000');assert.equal(node.style['--enemy-break'],'0.000');assert.equal(node.dataset.fade,'0');assert.equal(JSON.stringify(b),before);
});
