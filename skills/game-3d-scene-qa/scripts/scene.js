#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {groups,evaluate,decide}=require('./criteria.js'),meter=require('./scene-meter.js');
const [action,file,...args]=process.argv.slice(2);
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const json=x=>JSON.stringify(x,null,2)+'\n';
const write=(name,text)=>fs.writeFileSync(path.join(file,name),text,{flag:'wx'});
if(action==='init'&&file){
 const [stage=path.basename(file),mode='free']=args;
 if(!['free','fixed','scroll'].includes(mode))throw Error('free | fixed | scroll');
 fs.mkdirSync(file,{recursive:true});
 const meta={project:'',stage,build:'',ref:'',route:mode+'-01',device:'',fps:'30',owner:'',block:'',notes:'',thermal:'',thermalRef:''};
 const rows={},list=['ID,名稱,最低筆數,可排除,抽測規則'];
 for(const [id,,w,items] of groups)items.forEach(([name,rule,min,opt],i)=>{
 const k=id+(i+1);
 rows[k]={ok:null,n:null,ref:'',na:false};
 list.push([k,name,k==='A4'&&mode==='free'?24:min,opt?'是':'否',rule].join(','));
 });
 const shots=['鏡位,位置,相對朝向,XYZ,俯仰角,垂直FOV,繪圖尺寸,光照時間,核定圖,實機圖,失敗項'];
 for(const zone of mode==='scroll'?['起點','中段','終點']:mode==='fixed'?['常態','邊界','壓力']:['出生點','交戰區','最遠邊界']){
 for(const yaw of mode==='free'?[0,45,90,135,180,225,270,315]:['鎖定']){
 shots.push(['K'+String(shots.length).padStart(2,'0'),zone,yaw,...Array(8).fill('')].join(','));
 }}
 write('review.json',json({schema:'SceneQA-1',meta,rows,logs:[]}));
 write('shots.csv','\uFEFF'+shots.join('\n')+'\n');
 write('rules.csv','\uFEFF'+list.join('\n')+'\n');
 write('brief.md',fs.readFileSync(path.join(__dirname,'../references/brief.md'),'utf8'));
 console.log('已建立 '+file+'　'+(shots.length-1)+' 個基本鏡位');
}else if(action==='check'&&file){
 const d=read(file);
 if(d.schema!=='SceneQA-1'||!d.meta||!d.rows||!Array.isArray(d.logs))throw Error('請使用 init 或 HTML 匯出的 review.json');
 const m=d.meta,logs=d.logs.concat(args.map(read)),perf=meter.group(logs,{...m,fps:+m.fps>0?+m.fps:30}),e=evaluate(d.rows,m.route);
 const {flags,verdict}=decide(d,perf);
 const output=['# '+m.project+' / '+m.stage+'　'+m.build,verdict+'　'+flags.join('、'),
 '畫面品質　'+(e.complete?e.score.toFixed(2)+'/100':'待補')+'　證據覆蓋 '+e.coverage.toFixed(1)+'%',
 '參考　'+m.ref+'　路線　'+m.route+'　裝置　'+m.device+'　驗收　'+m.owner,''];
 for(const g of e.sections){
 output.push('## '+g.title+'　'+g.verified+'/'+g.n+'　'+(g.n&&g.verified===g.n?g.pct.toFixed(1)+'%':'待補'));
 for(const item of g.items){
 const r=d.rows[item.key]||{},rule=groups.find(x=>x[0]===g.id)[3][+item.key[1]-1];
 output.push('- '+item.key+' '+rule[0]+'　'+item.state+'　'+(r.na?'':(r.ok??'—')+'/'+(r.n??'—'))+'　'+(r.ref||'缺證據'));
 }}
 output.push('','## 實機　'+perf.verdict+'　'+perf.problems.join('、'));
 perf.entries.forEach((s,i)=>output.push('- '+(logs[i].runId||i+1)+'　'+s.verdict+'　'+s.seconds.toFixed(2)+'s　'+s.fps.toFixed(2)+' FPS　P95 '+s.p95.toFixed(2)+'ms　最長 '+s.worst.toFixed(2)+'ms　慢幀 '+(s.slow*100).toFixed(2)+'%　'+(s.issues.length?s.issues:s.fail).join('、')));
 output.push('重大缺陷查核　'+m.notes,'長測　'+m.thermalRef);
 console.log(output.join('\n'));
 if(flags.length)process.exitCode=2;
}else{
 console.error('node scene.js init <new-folder> [stage] [free|fixed|scroll]\nnode scene.js check <review.json> [log1.json log2.json ...]');
 process.exitCode=1;
}
