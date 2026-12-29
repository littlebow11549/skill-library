// Synthetic unit fixtures only. No device claims.
const assert=require('node:assert/strict'),{evaluate,groups,decide}=require('./criteria'),meter=require('./scene-meter');
const rows={};
for(const [id,,,rules] of groups)rules.forEach(([,,min],i)=>rows[id+(i+1)]={ok:min,n:min,ref:'test'});
const meta={project:'test',stage:'a',build:'b',ref:'ref',route:'free-01',device:'fixture',fps:'60',owner:'test',notes:'test',thermalRef:'test',thermal:'yes',block:'no'};
assert.equal(evaluate(rows,meta.route).complete,false);
rows.A4.n=rows.A4.ok=24;
assert.equal(evaluate(rows,meta.route).score,100);
const logs=['1','2','3'].map(runId=>({...meta,runId,buffer:[400,800],physical:true,interrupted:false,rows:Array.from({length:3700},()=>({ms:1000/60}))}));
const check=()=>decide({meta,rows},meter.group(logs,{...meta,fps:60})).verdict;
assert.equal(check(),'可送人工核定');
rows.A1.ref='';assert.equal(check(),'尚未送審');rows.A1.ref='test';
rows.A1.ok=0;assert.equal(check(),'需退修');rows.A1.ok=5;
meta.block='yes';assert.equal(check(),'需退修');meta.block='no';
rows.D2.na=true;rows.D1.ok=4;
assert.equal(evaluate(rows).score.toFixed(2),'98.67');
rows.D2.ref='';assert.equal(check(),'尚未送審');rows.D2.ref='test';
for(const k of ['D1','D3','D4'])rows[k].na=true;
assert.equal(check(),'尚未送審');for(const k of ['D1','D3','D4'])rows[k].na=false;
logs[0].interrupted=true;assert.equal(check(),'尚未送審');logs[0].interrupted=false;
logs[0].runId='2';assert.equal(check(),'尚未送審');logs[0].runId='1';
logs[1].rows[0].ms=115;assert.equal(check(),'需退修');
for(const stage of ['gym','street','forest']){
 const d=require('../examples/'+stage+'-meter.json'),s=meter.judge(d,30);
 assert.equal(s.verdict,'參考');assert.equal(s.p95,d.p95);assert.equal(s.tris,d.maxTriangles);
 assert.equal(s.calls,d.maxCalls);assert.equal(+s.fps.toFixed(2),d.fps);
}
console.log('OK · scoring, exclusions, critical failures, device gates, 3 historical datasets');
