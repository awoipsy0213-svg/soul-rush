const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),cfg=JSON.parse(read('classic/reference.json'));
const master=read('classic/index.html').match(/const BALANCE_MASTER=([^\n]+);/)[1],m=JSON.parse(master);
for(const [k,v] of Object.entries(cfg.combat))assert.deepEqual(m.combat[k],v,k);
for(const [k,v] of Object.entries(cfg.stage))assert.deepEqual(m.stage[k],v,k);
for(const [id,row] of Object.entries(cfg.weapons))for(const [k,v] of Object.entries(row))assert.deepEqual(m.monsters[id][k],v,id+'.'+k);
for(const [id,name] of Object.entries(cfg.runeNames))assert.equal(m.souls[id].name,name,id);
console.log('Classic reference override data synchronized.');

const html=read('classic/index.html');
for(const row of cfg.evidence.numeric){let v=m;for(const k of row.path.split('.'))v=v[k];assert.deepEqual(v,row.value,row.id);assert.ok(cfg.evidence.sources[row.source],row.id)}
for(const row of cfg.evidence.rules)assert.ok(cfg.evidence.sources[row.source],row.id);
for(const kind of ['runeClaims','weaponClaims']){const ids=Object.keys(kind==='runeClaims'?m.souls:m.monsters);assert.deepEqual(Object.keys(cfg.evidence[kind]).sort(),ids.sort(),kind);for(const row of Object.values(cfg.evidence[kind])){assert.ok(['numeric-example','partial','provisional'].includes(row.status));if(row.source)assert.ok(cfg.evidence.sources[row.source]);else assert.equal(row.status,'provisional')}}
const builds=JSON.parse(html.match(/const CLASSIC_SOURCE_BUILDS=([^\n]+);/)[1]);
assert.deepEqual(builds,cfg.sourceBuilds);
const claims=JSON.parse(html.match(/const CLASSIC_SOURCE_CLAIMS=([^\n]+);/)[1]);
assert.deepEqual(claims,{runes:cfg.evidence.runeClaims,weapons:cfg.evidence.weaponClaims});
assert.equal(Object.keys(m.monsters).length,7);assert.ok(m.monsters.fang.speed===Math.max(...Object.values(m.monsters).map(d=>d.speed)));assert.ok(m.monsters.golem.atk===Math.max(...Object.values(m.monsters).map(d=>d.atk)));assert.ok(m.monsters.cross.slots===Math.max(...Object.values(m.monsters).map(d=>d.slots)));assert.ok(m.monsters.lancet.atk>m.monsters.moss.atk&&m.monsters.lancet.speed>m.monsters.moss.speed&&m.monsters.lancet.slots===m.monsters.moss.slots-1);
assert.ok(m.stage.swarmCount>300);const pack=m.shop.find(p=>p.id==='monster10');assert.equal(pack.price,1700);assert.equal(pack.count,10);
for(const b of builds){assert.ok(cfg.evidence.sources[b.source]);assert.ok(b.equip.length<=m.monsters[b.weapon].slots&&new Set(b.equip).size===b.equip.length&&b.equip.every(id=>m.monsters[b.weapon].allowed.includes(id)),b.id)}
for(const k of ['fee','goldPerWin','soulsPerWin','monsterEvery'])assert.equal(m.arena[k],cfg.arena[k],k);
assert.ok(html.includes('VERSION CLASSIC '+cfg.version));assert.ok(html.includes('vCLASSIC '+cfg.version));assert.ok(read('classic/README.md').startsWith('# SOUL RUSH CLASSIC '+cfg.version));assert.ok(read('classic/sw.js').includes("'"+cfg.version+"'"));
console.log('Classic original-source evidence, build examples and version synchronized.');
