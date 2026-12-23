{
const QD=window.QDATA;const CH=window.CHAT;
const isX=(q,i)=>q.none.includes(i)||q.unsure.includes(i); // exclusive options
const V=[
 {k:"cus",cols:["週一", "長期支持你們的客戶來訪", "希望聊聊", "未來持續合作的可能性。"],bye:"謝謝你今天的分享！我們希望能繼續支持你們，也期待看到你們更多的永續作為，成為我們持續選擇你們的理由。",d:"一",short:"客戶",name:"客戶",who:["客戶"],f:"03",qs:[4,13,5,17],
  nar:"週一長期支持你們的客戶來訪希望聊聊未來持續合作的可能性。",
  lines:["一直以來都很肯定你們的產品與服務。","現在除了價格和品質，永續表現也逐漸成為我們選擇合作對象的考量，想跟你們多了解一下。"]},
 {k:"emp",cols:["週二", "一位求職者前來面試", "面談尾聲，想了解", "公司的文化與發展機會。"],bye:"謝謝你今天的分享，讓我對公司的文化和發展機會有更多了解。這些都是我選擇下一份工作時很重視的事情，我會好好考慮，期待有機會加入你們！",d:"二",short:"求職者",name:"求職者",who:["求職者"],f:"02",qs:[22,3,9,23,11],
  nar:"週二一位求職者前來面試面談尾聲，想了解公司的文化與發展機會。",
  lines:["謝謝今天的面談！我對這份工作滿有興趣的。","除了工作內容，我也很重視公司的文化及未來發展機會，想再請教幾個問題。"]},
 {k:"gov",cols:["週三", "政府機關窗口前來拜訪", "希望了解企業的永續作為", "及可能需要的支持。"],bye:"謝謝你們今天的分享！未來有合適的輔導資源或企業交流機會，也歡迎你們多加利用。期待看到你們更多的成果！",d:"三",short:"主管機關",name:"政府與主管機關",who:["政府與","主管機關"],f:"05",qs:[6,7,15,16],
  nar:"週三政府機關窗口前來拜訪希望了解企業的永續作為及可能需要的支持。",
  lines:["這幾年政府投入不少資源，協助企業推動永續轉型，也希望發掘值得其他企業參考的做法。","想了解一下你們目前的進展。"]},
 {k:"sup",cols:["週四下午", "合作中的供應商前來拜訪", "希望了解", "你們未來的採購需求。"],bye:"謝謝你今天的分享，讓我們更了解你們的採購考量。有些事情可以慢慢調整，未來有機會，我們也可以一起想辦法。",d:"四",short:"供應商",name:"供應商與夥伴",who:["供應商","與夥伴"],f:"04",qs:[24,14,18],
  nar:"週四下午合作中的供應商前來拜訪希望了解你們未來的採購需求。",
  lines:["希望未來還有更多合作機會！","想多了解一下你們平時的採購方式，以及選擇合作夥伴時的考量。"]},
 {k:"inv",cols:["週五上午", "投資人來到辦公室", "想聊聊公司近況與未來方向", "以及重要決策背後的考量。"],bye:"謝謝你今天的分享，讓我們更了解公司的經營理念與未來方向。我們相信，企業創造的價值越長遠，投資也越有意義。期待持續見證公司的成長，我們保持聯繫！",d:"五",short:"投資人",name:"股東/投資人",who:["股東","投資人"],f:"01",qs:[1,2,10,20,21],
  nar:"週五上午投資人來到辦公室想聊聊公司近況與未來方向以及重要決策背後的考量。",
  lines:["我們希望投資的是能夠長期、穩健發展的企業。","除了財務表現，我們也很關心公司的經營理念、決策方式，以及未來的發展方向。","今天想跟你聊聊這幾個部分。"]}
];
const TYPES={
 "111":{c:"信",n:"值得託付的領航者",d:"經營有方向、對人有照顧、對環境有行動，三個面向都有具體做法，有機會成為利害關係人放心託付的企業。"},
 "110":{c:"穩",n:"說到做到的實在夥伴",d:"決策清楚、重視承諾，也用心照顧員工與夥伴；把節能減碳、減廢等環境行動補上，有機會更全面。"},
 "101":{c:"綠",n:"綠色經營的推動者",d:"經營有章法，節能減廢等環境行動也走在前面；再多照顧員工與供應鏈夥伴，有機會發揮更大的影響力。"},
 "011":{c:"暖",n:"有溫度的共好實踐家",d:"重視員工與夥伴，也投入環境行動；把好的做法寫成制度、對外說清楚，有機會贏得更多信任。"},
 "100":{c:"守",n:"重承諾的守信者",d:"經營原則清楚、重視承諾，有機會成為可靠的合作對象；接下來可以把這份承諾延伸到員工照顧與環境行動。"},
 "010":{c:"聚",n:"凝聚人心的連結者",d:"用心照顧員工與合作夥伴，有助凝聚向心力；再建立清楚的經營制度與環境目標，有機會走得更穩。"},
 "001":{c:"耕",n:"默默耕耘的環境實踐家",d:"在節能、減廢與資源循環上默默投入；讓經營制度與員工照顧跟上，成果有機會更容易被看見。"},
 "000":{c:"啟",n:"蓄勢待發的起步者",d:"永續之路剛起步，從經營、員工到環境都還有發揮空間；先從一件最容易的事開始，就有機會看見改變。"}
};
const DIMTAG={G:"#說到做到",S:"#照顧夥伴",E:"#綠色行動"};
const DIMNAME={G:"治理與經營",S:"社會與人才",E:"環境與氣候"};
const THRESH=0.6;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nx=$("next"),bk=$("back"),dlg=$("dlg");
// sequence: stage + questions for each visitor
const SEQ=[];V.forEach((v,vi)=>{SEQ.push({t:"stage",vi});v.qs.forEach((n,qi)=>SEQ.push({t:"q",vi,n,qi}))});
let pos=-1,run=0,skip=null,waiter=null,view="open";
let ans={};for(const n in QD)ans[n]=QD[n].type==="single"?null:[];
let lead=null;
const sleep=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
const alive=r=>r===run;
function show(id){if($("more"))$("more").hidden=true;if(id!=="s-q")bk.textContent="上一步";for(const s of document.querySelectorAll(".scr"))s.classList.remove("on");$(id).classList.add("on");$("cal").hidden=!(id==="s-stage"||id==="s-q");window.scrollTo(0,0)}
function cal(vi,qi){ // qi: index of current question within this visitor (undefined on the stage)
  $("days").innerHTML=V.map((v,i)=>`<div class="day ${i<vi?"done":i===vi?"now":""}"><i>週${v.d}</i>${v.short}</div>`).join("");
  const TOT=V.reduce((t,v)=>t+v.qs.length,0),qn=(qi??0)+1+V.slice(0,vi).reduce((t,v)=>t+v.qs.length,0);
  const done=qn-1;
  $("calnote").textContent=`${Math.min(qn,TOT)}/${TOT}`;$("calnote").setAttribute("aria-label",`第 ${Math.min(qn,TOT)} 題，共 ${TOT} 題`);
  $("prog").setAttribute("aria-valuemax",TOT);$("prog").setAttribute("aria-valuenow",done);
  $("progbar").style.width=(done/TOT*100).toFixed(1)+"%";
}
const LOGO='<img class="logo" src="img/qia-logo-en.png" alt="B Lab Taiwan">';
function cardHTML(o,cls){
  return `<div class="dc ${cls}" data-k="${o.key}"><div class="calbox"><img class="calimg" src="img/calendar.webp" alt=""><div class="page">${LOGO}<div class="circ"><span>${o.c1}</span><span>${o.c2}</span></div><p class="yi">【${o.yi}】</p><hr><p class="who">${o.who.map(w=>`<span>${w}</span>`).join("")}</p><div class="bar2"></div></div></div>${o.fig}</div>`}
function visitorCard(vi){const v=V[vi];return {key:v.k,c1:"週",c2:v.d,yi:"來訪的是",who:v.who,fig:`<img class="fig" src="geo/${v.f}.webp" alt="${v.who.join("")}">`}}
function weekendCard(){return {key:"wk",c1:"週",c2:"末",yi:"宜回顧",who:["這一週","的收穫"],fig:`<div class="fig crowd">${V.map(v=>`<img src="geo/${v.f}.webp" alt="">`).join("")}</div>`}}
function peel(dc,r){
  const p=dc.querySelector(".page");const W=p.offsetWidth,H=p.offsetHeight;
  const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");
  svg.setAttribute("class","flap");svg.setAttribute("width",W);svg.setAttribute("height",H);svg.style.left=p.offsetLeft+"px";svg.style.top=p.offsetTop+"px";
  p.parentElement.appendChild(svg);const fig=dc.querySelector(".fig");
  return tearOff(p,svg,{W,H,L:0,R:W,T0:0,B:H},()=>alive(r),x=>{if(fig)fig.style.opacity=Math.max(0,1-x*5)});
}
async function dayCard(prev,next,r){
  show("s-day");
  if(prev){$("dwrap").innerHTML=cardHTML(next,"under pre wait")+cardHTML(prev,"still")}
  else{$("dwrap").innerHTML=cardHTML(next,"under drop")}
  try{await Promise.all([...$("dwrap").querySelectorAll("img")].map(i=>i.decode().catch(()=>{})))}catch(e){}
  await sleep(prev?350:150);if(!alive(r))return false;
  const und=$("dwrap").querySelector(`[data-k="${next.key}"]`);
  if(prev){
    const top=$("dwrap").querySelector(`[data-k="${prev.key}"]`);top.classList.add("torn");und.classList.remove("wait");
    if(!RM){await peel(top,r);if(!alive(r))return false}
    top.remove();
  }
  und.classList.add(prev?"figonly":"show");
  await sleep(prev?1500:2300);return alive(r);
}
function type(el,text,speed){return new Promise(res=>{
  const sp=document.createElement("span");el.appendChild(sp);
  if(RM){sp.textContent=text;res();return}
  let i=0;const t=setInterval(()=>{i++;sp.textContent=text.slice(0,i);if(i>=text.length){clearInterval(t);skip=null;res()}},speed);
  skip=()=>{clearInterval(t);sp.textContent=text;skip=null;res()}})}
function tap(){if(skip){skip();return}if(waiter){const w=waiter;waiter=null;w()}}
function btn(label,fn,dis){nx.hidden=false;nx.disabled=!!dis;nx.textContent=label;waiter=fn}
const RTRIM={"01":.007,"02":.002,"03":.065,"04":.132,"05":.011};
function placeFig(){const sc=$("sfig"),im=$("sfigimg"),v=V[curVi];if(!sc||!im||!im.naturalWidth||v==null)return;
  const W=sc.clientWidth,h=im.getBoundingClientRect().height||im.offsetHeight,w=h*im.naturalWidth/im.naturalHeight;
  const nar=$("nar"),tmp=nar.cloneNode(false);tmp.removeAttribute("id");tmp.innerHTML=v.cols.map(c=>`<span>${esc(c)}</span>`).join("");tmp.style.visibility="hidden";tmp.style.position="absolute";nar.parentElement.appendChild(tmp);const r0=tmp.getBoundingClientRect(),sr=sc.getBoundingClientRect();const narW=sr.right-r0.left;tmp.remove();
  const maxRight=W-narW-10,trim=(RTRIM[v.f]||0)*w;
  const left=Math.min((W-w)/2,maxRight-w+trim);im.style.left=Math.round(left)+"px";im.style.right="auto";const b=$("sbubs");if(b){b.style.left=im.offsetLeft+"px";b.style.top=im.offsetTop+"px";b.style.width=im.offsetWidth+"px";b.style.height=im.offsetHeight+"px"}}
let curVi=null;addEventListener("resize",placeFig);
function stageSet(vi){curVi=vi;const v=V[vi];$("sfig").style.setProperty("--cols",v.cols.length);$("sfig").className="scene2";const im=$("sfigimg");im.style.animation="none";void im.offsetWidth;im.style.animation="";$("sfigimg").src=`geo/${v.f}.webp`;$("sfigimg").onload=placeFig;requestAnimationFrame(placeFig);$("sfigimg").alt=v.short;$("dlgname").textContent=v.short;$("nar").textContent="";$("dlgtxt").textContent="";dlg.classList.remove("show","wait")}
function stageStatic(vi){
  run++;view="stage";const v=V[vi];stageSet(vi);show("s-stage");cal(vi);
  $("nar").innerHTML=v.cols.map(c=>`<span>${esc(c)}</span>`).join("");$("dlgtxt").innerHTML=v.lines.map(l=>`<span>${esc(l)}</span>`).join("");
  dlg.classList.add("show","wait");bk.hidden=false;btn("開始聊聊",()=>go(pos+1,true));
}
async function stageAnim(vi,prevCard){
  const r=++run;view="stage";const v=V[vi];bk.hidden=false;
  btn("略過動畫",()=>stageStatic(vi));
  cal(vi);
  if(!await dayCard(prevCard,visitorCard(vi),r))return;
  stageSet(vi);show("s-stage");
  await sleep(150);if(!alive(r))return;
  for(const c of v.cols){await type($("nar"),c,40);if(!alive(r))return}
  dlg.classList.add("show");await sleep(250);
  for(let i=0;i<v.lines.length;i++){if(!alive(r))return;await type($("dlgtxt"),v.lines[i],24);if(!alive(r))return;if(i<v.lines.length-1)await sleep(400)}
  if(!alive(r))return;
  dlg.classList.add("wait");btn("開始聊聊",()=>go(pos+1,true));
}
async function chatBye(vi){
  const r=++run;view="bye";const v=V[vi];bk.hidden=true;$("reply").classList.add("wait");
  const next=()=>{run++;if(vi<V.length-1){pos++;stageAnim(vi+1,visitorCard(vi))}else{weekendAnim(++run,visitorCard(vi))}};
  btn("繼續",next);
  const cur=$("cur");
  cur.insertAdjacentHTML("beforeend",`<div class="msg in" id="byeTyping"><img class="av" src="ava/${v.f}.webp" alt=""><div class="col"><span class="mname">${v.short}</span><div class="bub typing"><i></i><i></i><i></i></div></div></div>`);
  const t=$("byeTyping");t.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});
  await sleep(800);if(!alive(r))return;
  t.outerHTML=`<div class="msg in pop bye"><img class="av" src="ava/${v.f}.webp" alt="${v.short}"><div class="col"><span class="mname">${v.short}</span><div class="bub">${esc(v.bye)}</div></div></div>`;
  $("reply").style.display="none";
  document.querySelector(".msg.bye").scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});
}
const qB=(v,j,n,past,pop)=>`<div class="msg in ${past?"past":""} ${pop?"pop":""}"><img class="av" src="ava/${v.f}.webp" alt="${v.short}"><div class="col"><span class="mname">${v.short}關心的事・第 ${j+1} 件</span><div class="bub">${esc(CH[n].q)}</div></div></div>`;
function aText(n){const q=QD[n],a=ans[n],c=CH[n].o;if(q.type==="single")return a==null?[]:[c[a]];return a.map(i=>c[i])}
const aB=(n,pop)=>{const t=aText(n);return t.length?`<div class="msg out ${pop?"pop":""}"><div class="bub">${t.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`:""};
function renderOpts(){setTimeout(moreHint,60);setTimeout(moreHint,500);
  const s=SEQ[pos],q=QD[s.n],a=ans[s.n],v=V[s.vi];
  $("qh").hidden=q.type!=="multi";
  const box=$("opts");box.className="opts "+q.type;
  box.innerHTML=CH[s.n].o.map((o,i)=>{const sel=q.type==="single"?a===i:a.includes(i);return `<button type="button" class="opt ${sel?"sel":""} ${isX(q,i)?"none":""}" data-i="${i}" aria-pressed="${sel}"><span class="mk"></span><span>${esc(o)}</span></button>`}).join("");
  const last=s.qi===v.qs.length-1;
  if(q.type==="single"){if(a==null){nx.hidden=true;waiter=null}else btn("繼續",()=>sendAgain())}
  else btn("繼續",()=>sendMulti(),a.length===0);
}
function moreHint(){const m=$("more");if(view!=="q"){m.hidden=true;return}
  const barTop=document.querySelector(".bar").getBoundingClientRect().top;
  const hidden=[...document.querySelectorAll("#opts .opt")].filter(o=>o.getBoundingClientRect().top>barTop-24).length;
  if(hidden>0&&!$("reply").classList.contains("wait")){m.textContent=`往下還有 ${hidden} 個選項 ↓`;m.hidden=false}else m.hidden=true}
addEventListener("scroll",moreHint,{passive:true});addEventListener("resize",moreHint);
document.addEventListener("click",e=>{if(e.target.id==="more"){const o=[...document.querySelectorAll("#opts .opt")].pop();o&&o.scrollIntoView({behavior:RM?"auto":"smooth",block:"end"})}});
function question(anim){
  run++;view="q";const r=run,s=SEQ[pos],v=V[s.vi];
  show("s-q");cal(s.vi,s.qi);bk.hidden=(pos===1);bk.textContent="修改上一則回覆";nx.hidden=true;waiter=null;$("reply").style.display="";
  let h="";for(let j=0;j<s.qi;j++){const n=v.qs[j];h+=qB(v,j,n,true)+aB(n)}
  $("chat").innerHTML=h+'<div id="cur"></div>';
  renderOpts();
  const cur=$("cur");
  const place=()=>{const m=cur.querySelector(".msg");if(m)m.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"})};
  if(anim&&!RM){
    $("reply").classList.add("wait");nx.hidden=true;
    cur.innerHTML=`<div class="msg in"><img class="av" src="ava/${v.f}.webp" alt=""><div class="col"><span class="mname">${v.short}</span><div class="bub typing" aria-label="輸入中"><i></i><i></i><i></i></div></div></div>`;
    place();
    setTimeout(()=>{if(!alive(r))return;cur.innerHTML=qB(v,s.qi,s.n,false,true);$("reply").classList.remove("wait");renderOpts();place()},800);
  }else{$("reply").classList.remove("wait");cur.innerHTML=qB(v,s.qi,s.n,false,false);requestAnimationFrame(place)}
}
function sendAgain(){const s=SEQ[pos];$("cur").insertAdjacentHTML("beforeend",aB(s.n,true));nx.hidden=true;waiter=null;$("reply").classList.add("wait");const r=run;setTimeout(()=>{if(alive(r))forward()},550)}
function sendMulti(){const s=SEQ[pos];$("cur").insertAdjacentHTML("beforeend",aB(s.n,true));nx.hidden=true;waiter=null;$("reply").classList.add("wait");const r=run;setTimeout(()=>{if(alive(r))forward()},550)}
function forward(){const s=SEQ[pos];if(s.qi===V[s.vi].qs.length-1)chatBye(s.vi);else go(pos+1,true)}
function save(){try{localStorage.setItem("qia-progress",JSON.stringify({pos,ans}))}catch(e){}}
function clearSave(){try{localStorage.removeItem("qia-progress")}catch(e){}}
function go(p,anim){pos=p;save();const s=SEQ[pos];if(s.t==="stage")stageStatic(s.vi);else question(anim)}
$("opts").addEventListener("click",e=>{
  const b=e.target.closest(".opt");if(!b||view!=="q")return;
  const s=SEQ[pos],q=QD[s.n],i=+b.dataset.i;
  if(q.type==="single"){
    if($("reply").classList.contains("wait"))return;
    ans[s.n]=i;save();renderOpts();nx.hidden=true;waiter=null;$("cur").insertAdjacentHTML("beforeend",aB(s.n,true));$("reply").classList.add("wait");
    const r=run;setTimeout(()=>{if(alive(r))forward()},650);return}
  let a=ans[s.n];
  if(isX(q,i))a=a.includes(i)?[]:[i];else{a=a.filter(x=>!isX(q,x));a=a.includes(i)?a.filter(x=>x!==i):[...a,i]}
  ans[s.n]=a;save();renderOpts();
});
async function weekendAnim(r,prev){
  btn("略過動畫",weekendStatic);
  if(!await dayCard(prev,weekendCard(),r))return;
  weekendStatic();
}
function weekendStatic(){
  run++;view="wk";show("s-wk");bk.hidden=false;
  btn("看結果",()=>formShow());
}
// ---------- form ----------
function formShow(){document.querySelector(".bar").hidden=false;run++;view="form";show("s-form");bk.hidden=false;nx.hidden=false;nx.disabled=false;nx.textContent="看我的結果";waiter=()=>submit()}
function submit(){
  const f=$("lead");let ok=true;
  for(const el of f.querySelectorAll("input,select")){
    const err=el.closest(".fld")?.querySelector(".err");
    let msg="";
    if(el.type==="checkbox"){if(!el.checked)msg="請勾選同意後再送出。"}
    else if(el.dataset.optional&&!el.value.trim())msg="";
    else if(!el.value.trim())msg=el.tagName==="SELECT"?"請選擇一項。":"這一欄要填。";
    else if(el.name==="taxid"&&!/^\d{8}$/.test(el.value.trim()))msg="統一編號是 8 位數字。";
    else if(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))msg="Email 格式看起來不太對。";
    if(err)err.textContent=msg;el.closest(".fld")?.classList.toggle("bad",!!msg);if(msg){ok=false}
  }
  if(!ok){waiter=()=>submit();const e=f.querySelector(".err:not(:empty)");e?.closest(".fld")?.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"});return}
  lead=Object.fromEntries(new FormData(f));
  clearSave();result();
}
// ---------- scoring ----------
function sc(n){const q=QD[n],a=ans[n];if(q.noscore)return null;
  if(q.type==="single"){if(a==null)return 0;if(q.unsure.includes(a))return null;return a/3}
  if(a.some(x=>q.unsure.includes(x)))return null;
  return Math.min(a.reduce((t,x)=>t+q.w[x],0),3)/3}
function compute(){
  const dims={G:[],S:[],E:[]},stk={};V.forEach(v=>stk[v.k]=[]);
  const per={};
  for(const n in QD){const s=sc(n);per[n]=s;if(s===null)continue;dims[QD[n].dim].push(s);for(const k of QD[n].v)stk[k].push(s)}
  const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
  const D={G:avg(dims.G),S:avg(dims.S),E:avg(dims.E)};
  const key=["G","S","E"].map(k=>D[k]>=THRESH?"1":"0").join("");
  const T={};for(const k in stk)T[k]={v:avg(stk[k]),n:stk[k].length};
  return {per,D,key,T};
}
const level=v=>v>=0.67?"很信任":v>=0.34?"願意合作":"還在觀望";
function heart(p){const id="h"+Math.random().toString(36).slice(2,7);const y=(21-16.5*Math.max(.04,Math.min(1,p))).toFixed(1);
  const H="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 4.3 2.4.7-1.2 2.1-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z";
  const dur="2.8";
  return `<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${id}"><path d="${H}"/></clipPath></defs><path d="${H}" fill="#EDEDED"/><g clip-path="url(#${id})"><g><animateTransform attributeName="transform" type="translate" values="0 24;0 ${y};0 ${y};0 24" keyTimes="0;.55;.85;1" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines=".3 .1 .3 1;0 0 1 1;.6 0 .8 .4"/><path fill="#D92D31" d="M-24 0 q3 -1.6 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 V30 H-24Z"><animateTransform attributeName="transform" type="translate" values="0 0;12 0" dur="1.2s" repeatCount="indefinite"/></path></g></g><path d="${H}" fill="none" stroke="#000" stroke-width="1.6"/></svg>`}

// tear-off (after the reference clip): the bottom-right corner curls up, the page rolls toward the upper-left past the top bar, then tears free and flies off.
// el = the page element (clipped as it turns); svg = overlay of the same box drawing the turned paper; [L,R,T0,B] = paper edges inside that box.
function tearOff(el,svg,box,isAlive,onTick){return new Promise(res=>{
  const {W,H,L,R,T0,B}=box,PW=R-L;
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
  const id="t"+Math.random().toString(36).slice(2,7);
  svg.innerHTML=`<defs><linearGradient id="${id}p" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9e9e9e"/><stop offset=".07" stop-color="#cfcfcf"/><stop offset=".22" stop-color="#f6f6f6"/><stop offset=".55" stop-color="#e2e2e2"/><stop offset="1" stop-color="#cdcdcd"/></linearGradient><linearGradient id="${id}s" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="${id}f" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient><filter id="${id}d" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="6" dy="8" stdDeviation="8" flood-opacity=".22"/></filter></defs><polygon class="us" fill="url(#${id}s)"/><polygon class="fr" fill="url(#${id}f)"/><path class="fl" fill="url(#${id}p)" filter="url(#${id}d)"/>`;
  const us=svg.querySelector(".us"),fr=svg.querySelector(".fr"),fl=svg.querySelector(".fl"),g1=svg.querySelector(`#${id}p`),g2=svg.querySelector(`#${id}s`),g3=svg.querySelector(`#${id}f`);
  const rect=[[L,T0],[R,T0],[R,B],[L,B]],C=[R,B];
  const clip=(poly,f)=>{const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=f(a),fb=f(b);if(fa>=0)out.push(a);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out};
  const P=pts=>pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
  const T1=1500,T2=700,t0=performance.now()+(box.delay||0);
  const ease=u=>u<.35?.192*Math.pow(u/.35,2.2):.192+(1-.192)*(1-Math.pow(1-(u-.35)/.65,2.2));
  function frame(now){
    if(isAlive&&!isAlive()){res();return}
    const t=Math.max(0,now-t0),u=Math.min(1,t/T1),e=ease(u);if(onTick)onTick(t/(T1+T2));
    const ang=(45-22*e)*Math.PI/180,nx=Math.cos(ang),ny=Math.sin(ang);
    const Dfull=Math.max(...rect.map(p=>(C[0]-p[0])*nx+(C[1]-p[1])*ny)),d=Dfull*.9*e;
    const f=p=>(C[0]-p[0])*nx+(C[1]-p[1])*ny-d;
    const front=clip(rect,f),cut=clip(rect,p=>-f(p));
    el.style.clipPath=front.length>2?`polygon(${front.map(p=>p[0].toFixed(1)+"px "+p[1].toFixed(1)+"px").join(",")})`:"polygon(0 0,0 0,0 0)";
    if(cut.length>2&&d>0.5){
      const flap=cut.map(p=>{const k=2*f(p);return [p[0]+k*nx,p[1]+k*ny]});
      const bow=Math.min(d*.18,PW*.08);
      let dp=`M${flap[0][0].toFixed(1)},${flap[0][1].toFixed(1)}`;
      for(let i=1;i<=flap.length;i++){const a=flap[i-1],b=flap[i%flap.length];const onFold=Math.abs(f(cut[i-1]))<1&&Math.abs(f(cut[i%cut.length]))<1;
        if(onFold)dp+=` L${b[0].toFixed(1)},${b[1].toFixed(1)}`;else{const mx=(a[0]+b[0])/2-nx*bow,my=(a[1]+b[1])/2-ny*bow;dp+=` Q${mx.toFixed(1)},${my.toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`}}
      fl.setAttribute("d",dp+" Z");
      const m=[C[0]-nx*d,C[1]-ny*d],far=Math.max(...flap.map(q=>(m[0]-q[0])*nx+(m[1]-q[1])*ny))||1;
      g1.setAttribute("x1",m[0]);g1.setAttribute("y1",m[1]);g1.setAttribute("x2",m[0]-nx*far);g1.setAttribute("y2",m[1]-ny*far);
      const w=PW*.16;us.setAttribute("points",P(clip(cut,p=>f(p)+w)));
      g2.setAttribute("x1",m[0]);g2.setAttribute("y1",m[1]);g2.setAttribute("x2",m[0]+nx*w);g2.setAttribute("y2",m[1]+ny*w);us.style.opacity=t<T1?Math.min(1,u*3):0;
      const w2=PW*.12;fr.setAttribute("points",P(clip(front,p=>w2-f(p))));
      g3.setAttribute("x1",m[0]-nx*w2);g3.setAttribute("y1",m[1]-ny*w2);g3.setAttribute("x2",m[0]);g3.setAttribute("y2",m[1]);fr.style.opacity=t<T1?1:0;
    }
    if(t>=T1){
      const v=Math.min(1,(t-T1)/T2),q=v*v;
      const tf=`translate(${(-q*W*1.25).toFixed(1)}px,${(-q*H*.85).toFixed(1)}px) rotate(${(-q*24).toFixed(2)}deg)`;
      el.style.transformOrigin="30% 10%";svg.style.transformOrigin="30% 10%";el.style.transform=tf;svg.style.transform=tf;
      const op=1-Math.max(0,(v-.5)/.5);el.style.opacity=op;svg.style.opacity=op;
      if(v>=1){el.style.opacity="0";svg.innerHTML="";res();return}
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})}
function sideFlip(){
  const sh=document.querySelector(".rcard .flipsheet"),svg=document.querySelector(".rcard .flipflap");if(!sh||!svg)return Promise.resolve();
  sh.style.clipPath="";sh.style.transform="";sh.style.opacity="1";svg.innerHTML="";svg.style.transform="";svg.style.opacity="1";
  if(RM){sh.style.opacity="0";return Promise.resolve()}
  const W=sh.offsetWidth,H=sh.offsetHeight;
  return tearOff(sh,svg,{W,H,L:W*.012,R:W*.995,T0:0,B:H*.9995,delay:250});
}
function result(){
  run++;view="result";show("s-result");bk.hidden=true;nx.hidden=true;waiter=null;
  const R=compute(),t=TYPES[R.key];
  const strong=["G","S","E"].filter(k=>R.D[k]>=THRESH);
  const ranked=Object.keys(R.per).filter(n=>R.per[n]!==null).sort((a,b)=>R.per[b]-R.per[a]);
  const best=ranked.slice(0,2).filter(n=>R.per[n]>0);
  const weak=ranked.slice().reverse().slice(0,2);
  const tags=(strong.length?strong.map(k=>DIMTAG[k]):["#準備出發"]).concat(best.slice(0,1).map(n=>"#"+QD[n].issue.split("與")[0]));
  const topV=V.slice().sort((a,b)=>R.T[b.k].v-R.T[a.k].v)[0];
  const lowV=V.slice().sort((a,b)=>R.T[a.k].v-R.T[b.k].v)[0];
  {const bc=$("rc-char");bc.innerHTML=`<span>${esc(t.c)}</span>`;bc.setAttribute("aria-label","代表字："+t.c)}
  recs(R.key);
  {const rc=document.querySelector(".rcard");rc.classList.remove("reveal");void rc.offsetWidth;rc.classList.add("reveal");sideFlip()}
  $("rc-name").textContent=t.n;$("rc-desc").textContent=t.d;
  document.querySelectorAll(".js-char").forEach(e=>e.textContent=t.c);document.querySelectorAll(".js-name,#rc-name").forEach(e=>{e.textContent=t.n;e.style.setProperty("--n",[...t.n].length)});document.querySelectorAll(".js-tags").forEach(e=>e.innerHTML=tags.slice(0,2).map(x=>`<span>${esc(x)}</span>`).join(""));
  $("r-desc").textContent=t.d;
  $("r-trust").innerHTML=V.map(v=>{const x=R.T[v.k];return `<li class="${x.v>=0.6?"hi":""}"><img class="tav" src="ava/${v.f}.webp" alt=""><b>${v.short}</b>${heart(x.v)}<span class="lv">${level(x.v)}</span><span class="pct">${Math.round(x.v*100)}%</span></li>`}).join("");
  $("r-mailnote").innerHTML=`<br>完整報告已寄到 ${esc(lead.email)}，裡面有每位訪客在意的事和下一步建議。<a href="#report" id="toReport">直接看報告 ↓</a>`;
  const nextStep=n=>{const q=QD[n],x=ans[n];if(q.type==="single"){const i=Math.min((x??-1)+1,3);return q.opts[i]}const left=q.opts.map((o,i)=>i).filter(i=>!isX(q,i)&&q.w[i]>0&&!x.includes(i));return q.opts[left[0]??0]};
  // option B: quick wins first — issues already started and closest to the next level; then fill with ones not started
  const started=Object.keys(R.per).filter(n=>R.per[n]!==null&&R.per[n]>0&&R.per[n]<1).sort((a,b)=>R.per[b]-R.per[a]);
  const notyet=Object.keys(R.per).filter(n=>R.per[n]===0);
  const todo=started.concat(notyet).slice(0,3);
  $("r-yi").innerHTML=todo.map(n=>`<li><b>${esc(QD[n].issue)}</b><span class="step">下一步可以做到：${esc(nextStep(n))}</span><small>可以帶來：${esc(QD[n].ben)}</small></li>`).join("")||"<li>每一件事都已經有完整做法，下週可以把經驗分享給同業。</li>";
  $("r-good").innerHTML=(best.length?best:[]).map(n=>`<li>${esc(QD[n].issue)}</li>`).join("")||"<li>這一週是起點，先從「宜」裡挑一件開始。</li>";
  // email preview
  $("r-mail").innerHTML=`<p>${esc(lead.name)} 您好，</p><p>以下是 ${esc(lead.company)} 在「ESG 會客室」的完整結果。</p><p><b>公司代表字：${t.c}｜${t.n}</b></p>`+
   V.map(v=>{const good=v.qs.filter(n=>R.per[n]!==null&&R.per[n]>=0.67),grow=v.qs.filter(n=>R.per[n]!==null&&R.per[n]<0.67);
     return `<div class="mblock"><h4>${esc(v.name)}（${level(R.T[v.k].v)}）</h4>`+
       `<p class="mg">做得很好，值得肯定</p>`+(good.length?`<ol>${good.map(n=>`<li>${esc(QD[n].issue)}</li>`).join("")}</ol>`:`<p class="mnone">這一塊還在累積，下面的事情可以先開始。</p>`)+
       `<p class="mg">開始做會很好</p>`+(grow.length?`<ol>${grow.map(n=>`<li><b>${esc(QD[n].issue)}</b>${R.per[n]>=0.34?"（起步中）":""}<br><small>為什麼重要：${esc(QD[n].ben)}</small></li>`).join("")}</ol>`:`<p class="mnone">這位訪客關心的事，你們都已經做得很完整。</p>`)+`</div>`}).join("")+(recList.length?`<div class="mblock"><h4>依照你的結果推薦（文章＆行動資源）</h4><ul class="mrec">${recList.map(o=>`<li><small>${esc(o.k)}</small><br><a href="${o.u}" target="_blank" rel="noopener">${esc(o.t)}</a>${o.d?`<br><small>${esc(o.d)}</small>`:""}</li>`).join("")}</ul></div>`:"");
  $("r-dbg").innerHTML=`<tr><td>治理與經營（G）平均</td><td>${R.D.G.toFixed(2)}</td></tr><tr><td>社會與人才（S）平均</td><td>${R.D.S.toFixed(2)}</td></tr><tr><td>環境與氣候（E）平均</td><td>${R.D.E.toFixed(2)}</td></tr><tr><td>門檻（暫定）</td><td>${THRESH}</td></tr><tr><td>類型代碼 GSE</td><td>${R.key}</td></tr>`+
   Object.keys(R.per).sort((a,b)=>a-b).map(n=>`<tr><td>議題 ${n} ${esc(QD[n].issue)}</td><td>${QD[n].noscore?"不計分（意願調查）":R.per[n]===null?"不清楚（不計分）":R.per[n].toFixed(2)}</td></tr>`).join("");
  {const tr=$("toReport");if(tr)tr.addEventListener("click",e=>{e.preventDefault();const d=$("report");d.open=true;d.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"})})}
  shareBlob=null;makeShare(t).then(b=>{shareBlob=b;if(b)$("shimg").src=URL.createObjectURL(b)}).catch(()=>{});
  $("share-txt").value=`我們是「${t.n}」\n${t.d}\n一起來測測企業的永續準備度，看看哪個代表字最能凸顯公司的永續價值。`;
  {const url=shareUrl(R.key),txt=$("share-txt").value,E=encodeURIComponent;
   const L={line:`https://social-plugins.line.me/lineit/share?url=${E(url)}`,fb:`https://www.facebook.com/sharer/sharer.php?u=${E(url)}`,threads:`https://www.threads.net/intent/post?text=${E(txt+"\n"+url)}`,li:`https://www.linkedin.com/sharing/share-offsite/?url=${E(url)}`,x:`https://twitter.com/intent/tweet?text=${E(txt)}&url=${E(url)}`};
   for(const k in L){const el=document.querySelector(`.soc [data-s="${k}"]`);if(el)el.href=L[k]}}
}
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("share-txt").value);$("copy").textContent="已複製"}catch(e){$("share-txt").select();$("copy").textContent="請手動複製"}setTimeout(()=>$("copy").textContent="複製分享文字",1800)});
function resetAll(){for(const n in QD)ans[n]=QD[n].type==="single"?null:[];lead=null;$("lead").reset();clearSave();toOpen()}
let cfmYes=null,cfmNo=null;
function confirmBox(t,d,yes,no,onYes,onNo){$("cfm-t").textContent=t;$("cfm-d").textContent=d;$("cfm-yes").textContent=yes;$("cfm-no").textContent=no;cfmYes=onYes;cfmNo=onNo;const c=$("cfm");try{c.showModal()}catch(e){c.setAttribute("open","")}}
$("cfm-yes").addEventListener("click",()=>{$("cfm").close();cfmYes&&cfmYes()});
$("cfm-no").addEventListener("click",()=>{$("cfm").close();cfmNo&&cfmNo()});
$("again").addEventListener("click",()=>confirmBox("確定要重新開始嗎？","目前的結果會清除，無法復原。","重新開始","取消",resetAll,null));

// demo fill (prototype only)
$("demo").addEventListener("click",()=>{for(const n in QD){const q=QD[n];if(q.type==="single")ans[n]=Math.floor(Math.random()*4);else{const k=Math.floor(Math.random()*4);ans[n]=k?[...Array(k).keys()].map(i=>i+(q.none[0]===0?1:0)):[q.none[0]]}}
  const f=$("lead");f.name.value="王小明";f.company.value="範例股份有限公司";f.taxid.value="12345678";f.industry.value="製造業";f.title.value="總經理";f.email.value="demo@example.com";f.agree.checked=true;formShow()});
$("ptoggle").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();const p=$("privacy"),o=p.hidden;p.hidden=!o;$("ptoggle").setAttribute("aria-expanded",String(o))});
// two stories from B Lab Taiwan's media page, picked by the weakest dimension (titles and links as listed on bcorporation.tw/media)
const CASES={
 G:[["接班難題這樣解！讓地球與員工當股東，小企業也能營收成長15倍？","https://bcorporation.tw/2025/07/30/employeestock-purposetrust/","2025-07-30"],["以「健康毛孩生活」企業使命驅動的寵物品牌，贏得員工認同與消費者信任！","https://bcorporation.tw/2025/07/10/purpose-employees-lilyskitchen/","2025-07-10"]],
 S:[["小企業也可以做的導師學徒計劃，打造雇主品牌、培育人才、一舉多得！","https://bcorporation.tw/2025/08/27/sme-apprenticeship/","2025-08-27"],["常態缺工、食材漲，食品服務業如何吸引人才，連年成長10%！","https://bcorporation.tw/2025/05/15/cooktrading/","2025-05-15"]],
 E:[["鳳梨廢料變身永續綠金！40年紡織老將「優織隆」二代轉型，用B型企業敲開國際訂單大門","https://bcorporation.tw/2026/10/15/ukl/","2026-10-15"],["從格外品地瓜釀出國際品牌，到苦茶油帶動地方共創！日本COEDO、臺灣茶籽堂如何把循環變商機？","https://bcorporation.tw/2026/11/19/blabtaiwan_10thanni_circulareconomy/","2026-11-19"]]};
let recList=[];
function recs(key){
  const r=(window.RECS||{})[key],RS=window.RES||{};recList=[];if(!r){$("r-arts").innerHTML="";$("r-acts").innerHTML="";return}
  $("r-arts").innerHTML=r.a.map(([t,u])=>`<a class="art" href="${u}" target="_blank" rel="noopener"><div class="tx"><small>推薦文章</small><b>${esc(t)}</b></div><span>閱讀全文</span></a>`).join("");
  const card=(o,title)=>`<a class="art res" href="${o.url}" target="_blank" rel="noopener"><div class="tx"><small>${esc(o.label||"行動資源")}</small><b>${esc(title||o.title)}</b><div class="ds">${esc(o.desc)}</div></div><span>了解更多</span></a>`;
  let list=[[RS.bfg,r.free],[RS[r.paid]]];
  const q=QD[21],a=ans[21]||[];if(q&&Array.isArray(a)&&(a.includes(4)||a.includes(5)))list.unshift([RS.brief]);
  list=list.filter(x=>x[0]);$("r-acts").innerHTML=list.map(([o,t])=>card(o,t)).join("");
  recList=r.a.map(([t,u])=>({k:"推薦文章",t,u})).concat(list.map(([o,t])=>({k:o.label||"行動資源",t:t||o.title,u:o.url,d:o.desc})));
}
function cases(dim){$("r-cases").innerHTML=CASES[dim].map(c=>`<a class="case" href="${c[1]}" target="_blank" rel="noopener"><small>B Lab Taiwan・B 媒體・${c[2]}</small><b>${esc(c[0])}</b><span>閱讀全文 →</span></a>`).join("")}

// ---------- share image (square, drawn on canvas so it carries this result's char, name and tags) ----------
let shareBlob=null;
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
const NOSTART="，。、；：！？」』）%";
function wrapLines(ctx,text,maxW){const out=[];let line="";for(const ch of [...text]){const t=line+ch;if(ctx.measureText(t).width>maxW&&line){if(NOSTART.includes(ch)){const last=[...line].pop();line=[...line].slice(0,-1).join("");out.push(line);line=last+ch}else{out.push(line);line=ch}}else line=t}if(line)out.push(line);return out}
function wrapText(ctx,text,x,y,maxW,lh){let yy=y;for(const l of wrapLines(ctx,text,maxW)){ctx.fillText(l,x,yy);yy+=lh}return yy}
// each type has its own page (s/<GSE>.html) whose preview image is that type's card, so social links show the card by themselves
function shareUrl(key){const base=window.SITE_URL||new URL(".",location.href).href;return base.replace(/\/?$/,"/")+"s/"+key+".html"}
async function makeShare(t){
  try{await Promise.all([document.fonts.load('900 100px "GenRyuMinHeavy"',t.c),document.fonts.load('900 40px "Noto Sans TC"',"我們是「」"+t.n+"【公司代表字】"),document.fonts.load('700 28px "Noto Sans TC"',t.d+"一起來測測企業的永續準備度，看看哪個代表字最能凸顯公司的永續價值。")])}catch(e){}
  const S=1080,c=document.createElement("canvas");c.width=S;c.height=S;const x=c.getContext("2d");
  x.fillStyle="#F6F1EA";x.fillRect(0,0,S,S);
  const [cal,logo,title,mark]=await Promise.all([loadImg("img/rep-calendar3.webp"),loadImg("img/qia-logo-h.png"),loadImg("img/home-title.webp"),loadImg("img/qia-logo-h.png")]);
  const ch=960,cw=Math.round(ch*900/1678),cx=60,cy=60,X=f=>cx+cw*f,Y=f=>cy+ch*f;
  x.save();x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=24;x.shadowOffsetY=8;x.drawImage(cal,cx,cy,cw,ch);x.restore();
  // title
  x.textAlign="center";x.textBaseline="middle";x.fillStyle="#8C1D20";x.font=`900 ${Math.round(cw*.074)}px "Noto Sans TC",sans-serif`;
  try{x.letterSpacing=Math.round(cw*.074*.18)+"px"}catch(e){}x.fillText("【公司代表字】",X(.5)+cw*.0067,Y(.2788));try{x.letterSpacing="0px"}catch(e){}
  // big character: centre the ink itself inside the grid box
  const bx=X(.1623),bw=cw*.6827,by=Y(.3379),bh=ch*.3662;
  x.fillStyle="#A3200F";x.font=`900 ${Math.round(bw*.78)}px "GenRyuMinHeavy","Noto Serif TC",serif`;x.textAlign="left";x.textBaseline="alphabetic";
  const m=x.measureText(t.c),iw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,ih=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
  x.fillText(t.c,bx+(bw-iw)/2+m.actualBoundingBoxLeft,by+(bh-ih)/2+m.actualBoundingBoxAscent);
  // name in the box under the grid
  const n=[...t.n].length,nf=Math.min(cw*.068,cw*.6/n);x.fillStyle="#000";x.font=`900 ${nf}px "Noto Sans TC",sans-serif`;x.textAlign="center";x.textBaseline="middle";
  x.fillText(t.n,X(.5035),Y(.7398+.0701/2));
  // description + logo
  x.fillStyle="#333";x.font=`700 ${Math.round(cw*.039)}px "Noto Sans TC",sans-serif`;
  {let yy=Y(.8388);const lh=cw*.039*1.6;for(const l of wrapLines(x,t.d,cw*.6827)){x.fillText(l,X(.5037),yy);yy+=lh}}
  {const lh2=ch*.069,lw2=lh2*mark.width/mark.height;x.drawImage(mark,X(.095),Y(.1798),lw2,lh2)}
  // right column: title, CTA, logo — centred as a group beside the calendar
  const rx=cx+cw+48,rw=S-rx-52;x.textAlign="left";
  const th=rw*title.height/title.width;
  x.font='700 27px "Noto Sans TC",sans-serif';x.textBaseline="middle";
  const ls=wrapLines(x,"一起來測測企業的永續準備度，看看哪個代表字最能凸顯公司的永續價值。",rw-36),lh=46,ph=ls.length*lh+28;
  const lgH=96,lgW=lgH*logo.width/logo.height,gap1=44,gap2=90,tot=th+gap1+ph+gap2+lgH;
  let yy=cy+(ch-tot)/2;
  x.drawImage(title,rx,yy,rw,th);yy+=th+gap1;
  x.fillStyle="#FFC72C";x.beginPath();x.roundRect(rx,yy,rw,ph,14);x.fill();x.fillStyle="#000";ls.forEach((l,i)=>{const cy2=yy+14+lh*i+lh/2,ch2=[...l];if(i===ls.length-1||ch2.length<2){x.fillText(l,rx+18,cy2);return}const ws=ch2.map(c=>x.measureText(c).width),sp=(rw-36-ws.reduce((a,b)=>a+b,0))/(ch2.length-1);let px=rx+18;ch2.forEach((c,k)=>{x.fillText(c,px,cy2);px+=ws[k]+sp})});yy+=ph+gap2;
  x.drawImage(logo,rx+(rw-lgW)/2,yy,lgW,lgH);
  return await new Promise(r=>c.toBlob(r,"image/png"));
}
function toast(msg){const d=document.createElement("div");d.className="toast";d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3600)}
function downloadShare(){if(!shareBlob)return;const u=URL.createObjectURL(shareBlob),l=document.createElement("a");l.href=u;l.download="ESG會客室_代表字.png";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
$("dlimg").addEventListener("click",downloadShare);
// ---------- navigation ----------
function homeReset(){const h=document.querySelector(".home"),t=$("hometop"),f=$("homeflap");h.classList.remove("torn");t.style.clipPath="";t.style.transform="";t.style.opacity="";f.innerHTML="";f.style.transform="";f.style.opacity="";introPage(1)}
// intro: dialog-style pages typed out like a typewriter
const INTRO=[[["p", "新的一週開始了，本週有五位訪客登門：客戶、員工、主管機關、供應商與投資人，他們關心公司的角度各不相同，但都有一個共同的問題：「這是一家值得信任的公司嗎？」"]], [["p", "接下來，你將從公司經營決策的角度，與五位訪客對話，檢視公司在治理與經營、社會與人才、環境與氣候三大面向上的實際做法。"], ["p", "這份測驗以國際 ESG 標準「B 型企業認證」評估內容為基礎，將標準要求轉化為貼近企業日常營運的情境遊戲。"], ["p", "完成測驗後，你將看見五位利害關係人對公司的信任程度、目前的經營亮點與改善方向，並獲得一個公司經營特質的代表字。"]], [["li", "測驗約需 15 分鐘，建議由熟悉公司營運及管理制度的經營者、主管或相關負責人填答。"], ["li", "沒有標準答案，請依照公司目前已落實的做法如實回答。若有不確定的項目，可選擇「目前不清楚」。"], ["li", "過程中可以修改答案，部分題目可複選。"], ["p.go", "準備好了嗎？第一位訪客已經到囉。"]]];
let istep=0,itok=0,ifinish=null;
function introType(step){
  const box=step<2?$("itxt1"):$("itxt2"),dl=step<2?$("idlg1"):$("idlg2"),tok=++itok;
  box.innerHTML="";dl.classList.remove("wait");let ul=null;const els=[];
  for(const [tag,txt] of INTRO[step]){let el;if(tag==="li"){if(!ul){ul=document.createElement("ul");box.appendChild(ul)}el=document.createElement("li");el.style.visibility="hidden";ul.appendChild(el)}else{el=document.createElement("p");if(tag==="p.go")el.className="go";box.appendChild(el)}els.push([el,txt])}
  const done=()=>{for(const [el,txt] of els){el.textContent=txt;el.style.visibility="";el.classList.remove("caret")}dl.classList.add("wait");ifinish=null};
  if(RM){done();return}
  ifinish=()=>{itok++;done()};
  (async()=>{for(const [el,txt] of els){el.style.visibility="";el.classList.add("caret");for(let i=1;i<=txt.length;i++){if(tok!==itok)return;el.textContent=txt.slice(0,i);await sleep(/[，。；：、！？」]/.test(txt[i-1])?140:28)}el.classList.remove("caret");await sleep(160)}if(tok===itok)done()})();
}
function introPage(p){const a=$("ip1"),b=$("ip2");a.hidden=p!==1;b.hidden=p!==2;const cur=p===1?a:b;cur.classList.remove("show");void cur.offsetWidth;cur.classList.add("show");
  istep=p===1?0:2;if(view==="intro")introType(istep);else{itok++;$("itxt1").innerHTML="";$("itxt2").innerHTML=""}}
function introAdvance(){if(ifinish){ifinish();return}if(istep===0){istep=1;introType(1)}else if(istep===1){introPage(2)}}

function showIntro(p){run++;view="intro";show("s-open");bk.hidden=true;nx.hidden=true;document.querySelector(".bar").hidden=true;document.querySelector(".home").classList.add("torn");introPage(p)}
function toOpen(){run++;skip=null;waiter=null;view="open";pos=-1;show("s-open");bk.hidden=true;nx.hidden=true;document.querySelector(".bar").hidden=true;homeReset()}
let tearing=false;
$("start").addEventListener("click",async()=>{if(tearing)return;run++;const r=run;view="tear";introPage(1);
  const t=$("hometop"),f=$("homeflap"),h=document.querySelector(".home");
  if(RM){h.classList.add("torn");view="intro";introType(0);return}
  tearing=true;const W=t.offsetWidth,H=t.offsetHeight;f.setAttribute("width",W);f.setAttribute("height",H);
  await tearOff(t,f,{W,H,L:W*.0156,R:W*.991,T0:0,B:H*.999},()=>alive(r));tearing=false;if(alive(r)){h.classList.add("torn");view="intro";introType(0)}});
$("inext").addEventListener("click",introAdvance);
$("idlg1").addEventListener("click",()=>{if(ifinish)ifinish()});$("idlg2").addEventListener("click",()=>{if(ifinish)ifinish()});
$("iprev").addEventListener("click",()=>introPage(1));
$("greet").addEventListener("click",()=>{document.querySelector(".bar").hidden=false;pos=0;stageAnim(0,null)});
nx.addEventListener("click",tap);
dlg.addEventListener("click",tap);
dlg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tap()}});
bk.addEventListener("click",()=>{
  if(view==="form"){weekendStatic();return}
  if(view==="wk"){pos=SEQ.length-1;question(false);return}
  if(view==="q"&&SEQ[pos-1]&&SEQ[pos-1].t==="stage"){if(pos-2>=0){go(pos-2,false);return}}
  if(pos<=0){showIntro(2);return}
  go(pos-1,false);
});
toOpen();
try{const sv=JSON.parse(localStorage.getItem("qia-progress")||"null");
  if(sv&&sv.pos>0&&sv.ans){confirmBox("要接著上次的進度嗎？",`上次作答到第 ${Math.max(1,SEQ.slice(0,sv.pos+1).filter(x=>x.t==="q").length)}／${SEQ.filter(x=>x.t==="q").length} 題。`,"接著作答","重新開始",
    ()=>{for(const n in sv.ans)if(n in ans)ans[n]=sv.ans[n];document.querySelector(".bar").hidden=false;go(Math.min(sv.pos,SEQ.length-1),false)},()=>clearSave())}}catch(e){}
}

document.getElementById("lead").addEventListener("input",e=>{const f=e.target.closest(".fld");if(!f)return;const el=e.target;let ok=el.type==="checkbox"?el.checked:(!!el.value.trim()||!!el.dataset.optional);if(ok&&el.name==="taxid")ok=/^\d{8}$/.test(el.value.trim());if(ok&&el.type==="email")ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());if(ok){const er=f.querySelector(".err");if(er)er.textContent="";f.classList.remove("bad")}});
document.getElementById("lead").addEventListener("change",e=>{const f=e.target.closest(".fld");if(f&&e.target.type==="checkbox"&&e.target.checked){const er=f.querySelector(".err");if(er)er.textContent="";f.classList.remove("bad")}});
