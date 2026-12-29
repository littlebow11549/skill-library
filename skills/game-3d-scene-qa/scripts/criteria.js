const groups=[
 ['A','核定圖還原',25,[
 ['地標位置','同鏡位對齊核定圖。各地標中心偏移 ≤ 畫面短邊 3%。',5],
 ['主體比例','比較主體外接框寬、高。兩者相對核定圖誤差均 ≤ 10%。',3],
 ['景深分層','按核定分鏡逐格比對前、中、遠景，指定輪廓與遮擋順序均吻合。',3],
 ['視角完整','逐一檢查取景表。畫面邊緣、背面及轉角無穿幫、破洞或未完區。',3]
 ]],
 ['B','材質與近景',20,[
 ['貼圖密度','最接近鏡位量測，清晰材質有效來源像素 ÷ 投影像素 ≥ 1。風格化另登記目標。',5],
 ['材質辨識','對照核定樣片，材質的紋理尺度、光澤範圍與磨耗位置均相符。',5],
 ['接縫與重複','每區截取一張原尺寸近景。無接縫、拉伸或同一醒目污漬重複三次。',5],
 ['輪廓與切換','沿近遠路徑來回。輪廓相對高模差 ≤ 短邊 0.5%，無整件跳現或細線閃爍。',3]
 ]],
 ['C','光影與空間',15,[
 ['接地','檢查接觸點。懸空或下陷 ≤ 物件高度 1%，接觸陰影符合風格板。',5],
 ['光向一致','同一光區下，比對陰影方向與核定光線，角差 ≤ 15°。無投影風格改測明暗面分區。',3],
 ['明暗可讀','遊戲中最亮、最暗及逆光位置，指定目標外輪廓與關鍵紋理都看得清。',3],
 ['移動穩定','連續轉視角，無漏光、影子跳動、反射黏鏡或曝光突變。',3]
 ]],
 ['D','環境動態',20,[
 ['風與柔性物件','固定鏡頭拍 10 秒。固定端位移 ≤ 長度 1%，自由端峰峰值符合風力表，微風起點 3–15%。',5,true],
 ['水流與方向','追蹤泡沫或漂流物至少 1 秒。方向與局部流向夾角 ≤ 30°，流速在設定值 ±20%。',5,true],
 ['環境節奏','各取 10 秒。相鄰同類物件有相位差，連動效果符合因果，停動區符合設定。',3,true],
 ['循環與暫停','跨循環及暫停恢復各測。無跳格、瞬移、粒子暴增或非預期凍結。',3,true]
 ]],
 ['E','遊玩與鏡頭',20,[
 ['目標辨識','首次看畫面的測試者在 1 秒內正確指出目標或路線。記錄每次結果。',5],
 ['可達與碰撞','沿可行走區、邊界及障礙測試。無卡死、掉出、穿牆或錯誤阻擋。',6,true],
 ['動作與構圖','進行核心操作和視角切換。角色、前景、特效及介面沒有遮斷關鍵資訊。',5],
 ['壓力畫面','以設計上限同時觸發角色、特效與環境，目標、警示與互動點維持可讀。',3]
 ]]
];
function evaluate(rows,route=''){
 let score=0,coverage=0,missing=0,na=0;
 const sections=groups.map(([id,title,w,list])=>{
 let sum=0,n=0,verified=0;
 const items=list.map(([name,desc,min,opt],i)=>{
  const key=id+(i+1),r=rows[key]||{},evidence=typeof r.ref==='string'&&!!r.ref.trim();
  const skip=r.na===true&&opt&&evidence;
  if(skip){na++;return {key,state:'排除'}}
  n++;
  if(key==='A4'&&/^free(?:$|-)/i.test(route))min=24;
  const valid=!r.na&&Number.isInteger(r.n)&&r.n>=min&&Number.isInteger(r.ok)&&r.ok>=0&&r.ok<=r.n&&evidence;
  if(valid){sum+=r.ok/r.n;verified++}else missing++;
  return {key,state:valid?(r.ok===r.n?'全數符合':'部分失分'):'待補'};
 });
 score+=n?w*sum/n:0;coverage+=n?w*verified/n:0;
 return {id,title,w,verified,n,items,pct:n?sum/n*100:0};
 });
 return {score,coverage,na,missing,sections,complete:sections.every(s=>s.n&&s.n===s.verified),quality:score>=90-1e-8&&sections.every(s=>s.pct>=80-1e-8)};
}
if(typeof module!=='undefined')module.exports={groups,evaluate};

function decide(data,perf){
 const m=data.meta,e=evaluate(data.rows,m.route),flags=[];
 const fpsOK=Number.isInteger(+m.fps)&&+m.fps>=1&&+m.fps<=240;
 const core=['project','stage','build','ref','route','device','fps','owner'];
 if(core.some(k=>typeof m[k]!=='string'||!m[k].trim())||!fpsOK)flags.push('基本資料待填');
 if(!e.complete)flags.push('美術待補');
 else if(!e.quality)flags.push('美術未達標');
 if(m.block==='yes')flags.push('重大缺陷');
 else if(m.block!=='no'||!m.notes?.trim())flags.push('重大缺陷待查');
 if(perf.verdict!=='達標'||!fpsOK)flags.push('實機'+(fpsOK?perf.verdict:'待測'));
 if(m.thermal!=='yes'||!m.thermalRef?.trim())flags.push(m.thermal==='no'?'長測異常':'長測待驗');
 const verdict=flags.length?(flags.some(f=>['重大缺陷','美術未達標','實機需改善','長測異常'].includes(f))?'需退修':'尚未送審'):'可送人工核定';
 return {flags,verdict};
}
if(typeof module!=='undefined')module.exports.decide=decide;

