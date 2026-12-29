/* Scene QA 1.0 | Browser classic script or Node.js CommonJS. */
(function(root){
'use strict';
function stats(log){
 if (!Array.isArray(log?.rows)||!log.rows.length) throw Error("缺少 rows 幀間隔");
 const frames=log.rows.map(r=>r?.ms);
 if(frames.some(ms=>!Number.isFinite(ms)||ms<=0))throw Error("每幀 ms 必須大於 0");
 const n=frames.length,total=frames.reduce((x,y)=>x+y,0);
 const peak=k=>log.rows.every(r=>Number.isInteger(r[k])&&r[k]>=0)?log.rows.reduce((p,r)=>Math.max(p,r[k]),0):null;
 const sorted=frames.slice().sort((x,y)=>x-y);
 return {n,seconds:total/1000,fps:n*1000/total,p95:sorted[Math.ceil(.95*n)-1],worst:sorted[n-1],calls:peak('calls'),tris:peak('tris')};
}
function judge(log,fps){
 if(!(Number.isFinite(fps)&&fps>0)) throw Error('目標 FPS 無效');
 const s=stats(log),ms=1000/fps;
 const slow=log.rows.filter(r=>r.ms>1.5*ms).length/s.n;
 const issues=[];
 if(log.physical!==true||!String(log.device||'').trim()||/swiftshader|llvmpipe|emulator|software|simulator/i.test(log.device+' '+log.renderer))issues.push('缺實機');
 if(!['runId','device','stage','build','route'].every(k=>typeof log[k]==='string'&&log[k].trim())||!Array.isArray(log.buffer)||log.buffer.length!==2||!log.buffer.every(x=>Number.isInteger(x)&&x>0))issues.push('缺測試條件');
 if(log.interrupted!==false)issues.push('前景狀態未確認');
 if(s.seconds<60)issues.push('不足 60 秒');
 const fail=[];
 if(s.fps<fps*.97)fail.push('平均 FPS');
 if(s.p95>ms*1.1)fail.push('P95');
 if(slow>.01)fail.push('慢幀率');
 if(s.worst>100)fail.push('最慢幀');
 return {...s,slow,issues,fail,verdict:issues.length?'參考':fail.length?'需改善':'達標'};
}
function group(logs,profile){
 const entries=logs.map(l=>judge(l,profile.fps));
 const same=l=>['device','stage','build','route'].every(k=>l[k]===profile[k]);
 const eligible=logs.filter((l,i)=>same(l)&&!entries[i].issues.length);
 const unique=new Set(eligible.map(l=>l.runId));
 const count=unique.size;
 const problems=[];
 if(logs.some(l=>!same(l)))problems.push('測試條件不符');
 if(entries.some(e=>e.issues.length))problems.push('含參考紀錄');
 if(count<3)problems.push('有效輪次不足');
 if(count!==eligible.length)problems.push('輪次重複');
 if(new Set(eligible.map(l=>l.buffer.join('x'))).size>1)problems.push('解析度不一');
 const verdict=entries.some((e,i)=>same(logs[i])&&e.verdict==='需改善')?'需改善':problems.length?'待測':'達標';
 return {entries,count,problems,verdict};
}
function start(meta){
 if(!Array.isArray(meta.buffer))throw Error('請填實際繪圖緩衝區尺寸');
 const rows=[];let last=null,closed=false,interrupted=!!document.hidden;
 const hidden=()=>{if(document.hidden)interrupted=true};
 document.addEventListener('visibilitychange',hidden);
 const data={...meta,runId:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),rows};

 data.buffer=meta.buffer.slice();
 return {
 frame(calls,tris){
  if(closed)throw Error('採樣已結束');
  const now=performance.now();
  if(last!==null)rows.push({ms:now-last,calls,tris});
  last=now;
 },
 invalidate(){interrupted=true},
 stop(){closed=true;document.removeEventListener('visibilitychange',hidden);return {...data,interrupted}}
 };
}
const api={start,stats,judge,group};
if(typeof module!=='undefined'&&module.exports){
 module.exports=api;
 if(require.main===module){
  const [fps,...paths]=process.argv.slice(2);
  if(!paths.length)throw Error('node scene-meter.js 30 file1.json [file2.json ...]');
  for(const path of paths)console.log(path,judge(JSON.parse(require('node:fs').readFileSync(path,'utf8')),Number(fps)));
 }
}else root.SceneMeter=api;
})(globalThis);
