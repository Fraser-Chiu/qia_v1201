{
const QD=window.QDATA;const CH=window.CHAT;
const NONE="目前還沒有以上做法";
const V=[
 {k:"inv",cols:["週一上午，", "長期關注你們的投資人來訪，", "想多了解公司接下來的方向。"],bye:"時間差不多了，今天先聊到這裡，下次見 👋",d:"一",short:"投資人",name:"股東/投資人",who:["股東","投資人"],f:"01",qs:[1,2],
  nar:"週一上午，長期關注你們的投資人來訪，想多了解公司接下來的方向。",
  lines:["我們這幾年投資，除了看財務，也越來越看重一家公司長期想做成什麼事。","也想知道，你們做決定的時候，會把哪些人放在心上。","想聽聽你們目前的做法。"]},
 {k:"emp",cols:["週二午休後，", "幾位同仁和人資主管約了時間，", "想聊聊：", "「在這裡工作，", "接下來幾年會是什麼樣子？」"],bye:"午休快結束了，我們先回去忙囉，有機會再聊！",d:"二",short:"同仁",name:"同仁",who:["同仁"],f:"02",qs:[3,7,8,9,10,11,12],
  nar:"週二午休後，幾位同仁和人資主管約了時間，想聊聊：「在這裡工作，接下來幾年會是什麼樣子？」",
  lines:["我們喜歡在這裡工作，也希望能待得長久。","想多了解公司在薪酬、成長、工作安排，還有遇到問題時的處理方式上，目前是怎麼規劃的。","人資這邊也在想，招募要怎麼調整，才找得到合適的人。"]},
 {k:"cus",cols:["週三，", "合作多年的客戶", "來公司開例行會議。"],bye:"今天先討論到這邊，這些我們帶回去跟團隊分享，下次見！",d:"三",short:"客戶",name:"客戶",who:["客戶"],f:"03",qs:[4,5,13,17,19],
  nar:"週三，合作多年的客戶來公司開例行會議。",
  lines:["我們的客戶最近越來越常問起產品背後的事。","像是環保說法的依據、資料怎麼保護、不同族群用起來方不方便，還有用完之後怎麼處理、對自然有沒有影響。","希望和你們一起，把這些答案準備好。"]},
 {k:"sup",cols:["週四，", "長期合作的供應商", "來談明年的合作計畫。"],bye:"明年的合作就先聊到這裡，有新想法再聯繫 🤝",d:"四",short:"供應商",name:"供應商與夥伴",who:["供應商","與夥伴"],f:"04",qs:[14,18],
  nar:"週四，長期合作的供應商來談明年的合作計畫。",
  lines:["我們自己也在調整做法，例如改用比較環保的材料、改善現場同仁的工作條件。","想了解你們在選擇合作夥伴時，除了價格，還會看重哪些事。"]},
 {k:"gov",cols:["週五下午，", "主管機關的承辦人來訪，", "了解在地企業的現況。"],bye:"今天的訪談就到這裡，辛苦了，祝週末愉快 🙂",d:"五",short:"主管機關",name:"政府與主管機關",who:["政府與","主管機關"],f:"05",qs:[6,15,16],
  nar:"週五下午，主管機關的承辦人來訪，了解在地企業的現況。",
  lines:["我們在規劃明年的產業輔導資源，像是節能減碳、廢棄物處理，還有同業之間的合作。","想先了解企業目前做到哪裡、哪些地方需要協助。"]}
];
const TYPES={
 "111":{c:"信",n:"值得託付的領航者",d:"制度、人和環境都有基礎，五位訪客都願意把事情交給你們。"},
 "110":{c:"穩",n:"說到做到的實在夥伴",d:"治理清楚、照顧同仁，是讓人放心的合作對象；環境行動是下一步可以加速的地方。"},
 "101":{c:"綠",n:"供應鏈的綠色推手",d:"制度扎實、環境行動走在前面；把同仁和夥伴一起帶上，會走得更遠。"},
 "011":{c:"暖",n:"有溫度的共好實踐家",d:"重視人也在乎環境，行動很真誠；把做法寫成制度，能讓更多人看見。"},
 "100":{c:"守",n:"重承諾的守信者",d:"說到做到、規則清楚；接下來可以把這份可靠，延伸到人與環境。"},
 "010":{c:"聚",n:"凝聚人心的連結者",d:"同仁和夥伴願意和你們站在一起；把好的做法制度化，信任會更穩固。"},
 "001":{c:"耕",n:"默默耕耘的環境實踐家",d:"在環境上下了真功夫；讓治理和人才跟上，成果會更容易被看見。"},
 "000":{c:"啟",n:"蓄勢待發的起步者",d:"這一週是很好的起點。每位訪客都帶著期待來，選一件事開始，就會看見改變。"}
};
const DIMTAG={G:"#說到做到",S:"#照顧夥伴",E:"#綠色行動"};
const DIMNAME={G:"治理與經營",S:"社會與人才",E:"環境與氣候"};
const THRESH=0.5;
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
function show(id){if(id!=="s-q")bk.textContent="上一步";for(const s of document.querySelectorAll(".scr"))s.classList.remove("on");$(id).classList.add("on");$("cal").hidden=!(id==="s-stage"||id==="s-q");window.scrollTo(0,0)}
function cal(vi,phase){ // phase: "now" for current
  $("days").innerHTML=V.map((v,i)=>`<div class="day ${i<vi?"done":i===vi?"now":""}"><i>週${v.d}</i>${v.short}</div>`).join("");
  $("calnote").textContent=vi<V.length?`今天：週${V[vi].d}`:"週末";
}
const LOGO='<img class="logo" src="img/blab-logo.png" alt="B Lab">';
function cardHTML(o,cls){
  return `<div class="dc ${cls}" data-k="${o.key}"><div class="calbox"><img class="calimg" src="img/calendar.webp" alt=""><div class="page">${LOGO}<div class="circ"><span>${o.c1}</span><span>${o.c2}</span></div><p class="yi">【${o.yi}】</p><hr><p class="who">${o.who.map(w=>`<span>${w}</span>`).join("")}</p><div class="bar2"></div></div></div>${o.fig}</div>`}
function visitorCard(vi){const v=V[vi];return {key:v.k,c1:"週",c2:v.d,yi:"來訪的是",who:v.who,fig:`<img class="fig" src="geo/${v.f}.webp" alt="${v.who.join("")}">`}}
function weekendCard(){return {key:"wk",c1:"週",c2:"末",yi:"宜回顧",who:["這一週","的收穫"],fig:`<div class="fig crowd">${V.map(v=>`<img src="geo/${v.f}.webp" alt="">`).join("")}</div>`}}
function peel(dc,r){return new Promise(res=>{
  const p=dc.querySelector(".page");const W=p.offsetWidth,H=p.offsetHeight,ox=p.offsetLeft,oy=p.offsetTop;
  const NS="http://www.w3.org/2000/svg";const svg=document.createElementNS(NS,"svg");
  svg.setAttribute("class","flap");svg.setAttribute("width",W);svg.setAttribute("height",H);svg.style.left=ox+"px";svg.style.top=oy+"px";
  svg.innerHTML='<defs><linearGradient id="fg" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#cfcfcf"/><stop offset=".35" stop-color="#ececec"/><stop offset="1" stop-color="#fafafa"/></linearGradient></defs><polygon fill="url(#fg)"/><line stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>';
  p.parentElement.appendChild(svg);const poly=svg.querySelector("polygon"),ln=svg.querySelector("line"),g=svg.querySelector("linearGradient");
  const fig=dc.querySelector(".fig");
  const T=2300,TUG=.5,t0=performance.now();
  const smooth=x=>x*x*(3-2*x);
  function frame(now){
    if(!alive(r)){res();return}
    const x=Math.min(1,(now-t0)/T);
    // 0–TUG: slow start with small hesitations; then a smooth, accelerating roll up and away
    let peelAmt,fx=0,fy=0,rot=0,op=1;
    if(x<TUG){const u=x/TUG;peelAmt=0.16*smooth(u)+0.012*Math.sin(u*Math.PI*3)*(1-u)}
    else{const u=(x-TUG)/(1-TUG),e=u*u;peelAmt=0.16+0.84*Math.min(1,u*1.35);fx=e*W*1.35+Math.sin(u*Math.PI*2)*W*0.04;fy=-e*H*1.15;rot=e*30+Math.sin(u*Math.PI*3)*3;op=1-Math.max(0,(u-.75)/.25)}
    const d=Math.max(1,peelAmt*W),k=Math.min(H*0.98,d*1.9);
    const Ax=d,Ay=H,Bx=0,By=H-k,ux=Bx-Ax,uy=By-Ay,L=Math.hypot(ux,uy),nx_=ux/L,ny_=uy/L;
    const vx=-Ax,vy=0,dot=vx*nx_+vy*ny_;const Px=Ax+2*dot*nx_-vx,Py=Ay+2*dot*ny_-vy;
    p.style.clipPath=`polygon(0 0,${W}px 0,${W}px ${H}px,${Ax}px ${Ay}px,${Bx}px ${By}px)`;
    const tf=`translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px) rotate(${(rot+peelAmt*2).toFixed(2)}deg) skewY(${(-Math.sin(x*Math.PI)*1.4).toFixed(2)}deg)`;
    p.style.transform=tf;svg.style.transform=tf;p.style.opacity=op;svg.style.opacity=op;
    const back=x<TUG?0:Math.min(1,(x-TUG)/(1-TUG)*2.2);p.style.setProperty("--back",back.toFixed(3));
    if(fig)fig.style.opacity=Math.max(0,1-x*5);
    poly.setAttribute("points",`${Ax},${Ay} ${Bx},${By} ${Px},${Py}`);
    ln.setAttribute("x1",Ax);ln.setAttribute("y1",Ay);ln.setAttribute("x2",Bx);ln.setAttribute("y2",By);
    g.setAttribute("x1",(Ax+Bx)/2);g.setAttribute("y1",(Ay+By)/2);g.setAttribute("x2",Px);g.setAttribute("y2",Py);
    if(x<1)requestAnimationFrame(frame);else res();
  }
  requestAnimationFrame(frame);
})}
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
function stageSet(vi){const v=V[vi];$("sfig").style.setProperty("--cols",v.cols.length);$("sfig").className="scene2";const im=$("sfigimg");im.style.animation="none";void im.offsetWidth;im.style.animation="";$("sfigimg").src=`geo/${v.f}.webp`;$("sfigimg").alt=v.short;$("dlgname").textContent=v.short;$("nar").textContent="";$("dlgtxt").textContent="";dlg.classList.remove("show","wait")}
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
  await sleep(Math.max(2800,v.bye.length*120));if(!alive(r))return;
  next();
}
const qB=(v,j,n,past,pop)=>`<div class="msg in ${past?"past":""} ${pop?"pop":""}"><img class="av" src="ava/${v.f}.webp" alt="${v.short}"><div class="col"><span class="mname">${v.short}關心的事・第 ${j+1} 件</span><div class="bub">${esc(CH[n].q)}</div></div></div>`;
function aText(n){const q=QD[n],a=ans[n],c=CH[n].o;if(q.type==="single")return a==null?[]:[c[a]];return a.map(i=>c[i])}
const aB=(n,pop)=>{const t=aText(n);return t.length?`<div class="msg out ${pop?"pop":""}"><div class="bub">${t.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`:""};
function renderOpts(){
  const s=SEQ[pos],q=QD[s.n],a=ans[s.n],v=V[s.vi];
  $("qh").hidden=q.type!=="multi";
  const box=$("opts");box.className="opts "+q.type;
  box.innerHTML=CH[s.n].o.map((o,i)=>{const sel=q.type==="single"?a===i:a.includes(i);return `<button type="button" class="opt ${sel?"sel":""} ${o===NONE?"none":""}" data-i="${i}" aria-pressed="${sel}"><span class="mk"></span><span>${esc(o)}</span></button>`}).join("");
  const last=s.qi===v.qs.length-1;
  if(q.type==="single"){nx.hidden=true;waiter=null}
  else btn("繼續",()=>sendMulti(),a.length===0);
}
function question(anim){
  run++;view="q";const r=run,s=SEQ[pos],v=V[s.vi];
  show("s-q");cal(s.vi);bk.hidden=false;bk.textContent="修改上一則回覆";nx.hidden=true;waiter=null;$("reply").style.display="";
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
function sendMulti(){const s=SEQ[pos];$("cur").insertAdjacentHTML("beforeend",aB(s.n,true));nx.hidden=true;waiter=null;$("reply").classList.add("wait");const r=run;setTimeout(()=>{if(alive(r))forward()},550)}
function forward(){const s=SEQ[pos];if(s.qi===V[s.vi].qs.length-1)chatBye(s.vi);else go(pos+1,true)}
function go(p,anim){pos=p;const s=SEQ[pos];if(s.t==="stage")stageStatic(s.vi);else question(anim)}
$("opts").addEventListener("click",e=>{
  const b=e.target.closest(".opt");if(!b||view!=="q")return;
  const s=SEQ[pos],q=QD[s.n],i=+b.dataset.i;
  if(q.type==="single"){
    if($("reply").classList.contains("wait"))return;
    ans[s.n]=i;renderOpts();$("cur").insertAdjacentHTML("beforeend",aB(s.n,true));$("reply").classList.add("wait");
    const r=run;setTimeout(()=>{if(alive(r))forward()},650);return}
  const none=q.opts.indexOf(NONE);let a=ans[s.n];
  if(i===none)a=a.includes(i)?[]:[i];else{a=a.filter(x=>x!==none);a=a.includes(i)?a.filter(x=>x!==i):[...a,i]}
  ans[s.n]=a;renderOpts();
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
    else if(!el.value.trim())msg="這一欄要填。";
    else if(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))msg="Email 格式看起來不太對。";
    if(err)err.textContent=msg;if(msg){ok=false}
  }
  if(!ok){waiter=()=>submit();const e=f.querySelector(".err:not(:empty)");e?.closest(".fld")?.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"});return}
  lead=Object.fromEntries(new FormData(f));
  result();
}
// ---------- scoring ----------
function sc(n){const q=QD[n],a=ans[n];if(q.type==="single")return a==null?0:a/3;return Math.min(a.filter(x=>q.opts[x]!==NONE).length,3)/3}
function compute(){
  const dims={G:[],S:[],E:[]},stk={};V.forEach(v=>stk[v.k]=[]);
  const per={};
  for(const n in QD){const s=sc(n);per[n]=s;dims[QD[n].dim].push(s);for(const k of QD[n].v)stk[k].push(s)}
  const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
  const D={G:avg(dims.G),S:avg(dims.S),E:avg(dims.E)};
  const key=["G","S","E"].map(k=>D[k]>=THRESH?"1":"0").join("");
  const T={};for(const k in stk)T[k]={v:avg(stk[k]),n:stk[k].length};
  return {per,D,key,T};
}
const level=v=>v>=0.67?"很信任":v>=0.34?"願意合作":"還在觀望";
function heart(p){const id="h"+Math.random().toString(36).slice(2,7);const y=(24-24*Math.max(.04,p)).toFixed(1);
  const H="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 4.3 2.4.7-1.2 2.1-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z";
  const dur="2.8";
  return `<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${id}"><path d="${H}"/></clipPath></defs><path d="${H}" fill="#EDEDED"/><g clip-path="url(#${id})"><g><animateTransform attributeName="transform" type="translate" values="0 24;0 ${y};0 ${y};0 24" keyTimes="0;.55;.85;1" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines=".3 .1 .3 1;0 0 1 1;.6 0 .8 .4"/><path fill="#D92D31" d="M-24 0 q3 -1.6 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 V30 H-24Z"><animateTransform attributeName="transform" type="translate" values="0 0;12 0" dur="1.2s" repeatCount="indefinite"/></path></g></g><path d="${H}" fill="none" stroke="#000" stroke-width="1.6"/></svg>`}
function result(){
  run++;view="result";show("s-result");bk.hidden=true;nx.hidden=true;waiter=null;
  const R=compute(),t=TYPES[R.key];
  const strong=["G","S","E"].filter(k=>R.D[k]>=THRESH);
  const ranked=Object.keys(R.per).sort((a,b)=>R.per[b]-R.per[a]);
  const best=ranked.slice(0,2).filter(n=>R.per[n]>0);
  const weak=ranked.slice().reverse().slice(0,2);
  const tags=(strong.length?strong.map(k=>DIMTAG[k]):["#準備出發"]).concat(best.slice(0,1).map(n=>"#"+QD[n].issue.split("與")[0]));
  const topV=V.slice().sort((a,b)=>R.T[b.k].v-R.T[a.k].v)[0];
  const lowV=V.slice().sort((a,b)=>R.T[a.k].v-R.T[b.k].v)[0];
  {const bc=$("rc-char");bc.innerHTML=`<span>${esc(t.c)}</span>`;bc.setAttribute("aria-label","代表字："+t.c)}
  cases(["G","S","E"].sort((x,y)=>R.D[x]-R.D[y])[0]);
  {const rc=document.querySelector(".rcard");rc.classList.remove("reveal");void rc.offsetWidth;rc.classList.add("reveal");
   const wk=["G","S","E"].sort((x,y)=>R.D[x]-R.D[y])[0];$("c-title").textContent=`從「${DIMNAME[wk]}」開始的下一步`}
  $("rc-name").textContent=t.n;$("rc-tags").innerHTML=tags.slice(0,2).map(x=>`<span>${esc(x)}</span>`).join("");
  document.querySelectorAll(".js-char").forEach(e=>e.textContent=t.c);document.querySelectorAll(".js-name,#rc-name").forEach(e=>{e.textContent=t.n;e.style.setProperty("--n",[...t.n].length)});document.querySelectorAll(".js-tags").forEach(e=>e.innerHTML=tags.slice(0,2).map(x=>`<span>${esc(x)}</span>`).join(""));
  $("r-desc").textContent=t.d;
  $("r-trust").innerHTML=V.map(v=>{const x=R.T[v.k];return `<li><img class="tav" src="ava/${v.f}.webp" alt=""><b>${v.short}</b>${heart(x.v)}<span class="lv">${level(x.v)}</span><span class="pct">${Math.round(x.v*100)}%</span></li>`}).join("");
  $("r-sum").innerHTML=`<li><b>最信任你們的是${esc(topV.short)}</b>：在${esc(topV.short)}關心的事情上，你們已經有不少做法。</li><li><b>${esc(lowV.short)}還在觀察</b>：可以先從${esc(lowV.short)}在意的事情開始補強。</li><li><b>完整報告</b>在本頁下方，裡面有每位訪客在意的事，以及為什麼值得開始。</li>`;
  const nextStep=n=>{const q=QD[n],x=ans[n];if(q.type==="single"){const i=Math.min((x??-1)+1,3);return q.opts[i]}const left=q.opts.filter((o,i)=>o!==NONE&&!x.includes(i));return left[0]||q.opts[0]};
  // option B: quick wins first — issues already started and closest to the next level; then fill with ones not started
  const started=Object.keys(R.per).filter(n=>R.per[n]>0&&R.per[n]<1).sort((a,b)=>R.per[b]-R.per[a]);
  const notyet=Object.keys(R.per).filter(n=>R.per[n]===0);
  const todo=started.concat(notyet).slice(0,3);
  $("r-yi").innerHTML=todo.map(n=>`<li><b>${esc(QD[n].issue)}</b><span class="step">下一步可以做到：${esc(nextStep(n))}</span><small>可以帶來：${esc(QD[n].ben)}</small></li>`).join("")||"<li>每一件事都已經有完整做法，下週可以把經驗分享給同業。</li>";
  $("r-good").innerHTML=(best.length?best:[]).map(n=>`<li>${esc(QD[n].issue)}</li>`).join("")||"<li>這一週是起點，先從「宜」裡挑一件開始。</li>";
  // email preview
  $("r-mail").innerHTML=`<p>${esc(lead.name)} 您好，</p><p>以下是 ${esc(lead.company)} 在「這週有人來敲門」的完整結果。</p><p><b>公司代表字：${t.c}｜${t.n}</b></p>`+
   V.map(v=>{const good=v.qs.filter(n=>R.per[n]>=0.67),grow=v.qs.filter(n=>R.per[n]<0.67);
     return `<div class="mblock"><h4>${esc(v.name)}（${level(R.T[v.k].v)}）</h4>`+
       `<p class="mg">做得很好，值得肯定</p>`+(good.length?`<ol>${good.map(n=>`<li>${esc(QD[n].issue)}</li>`).join("")}</ol>`:`<p class="mnone">這一塊還在累積，下面的事情可以先開始。</p>`)+
       `<p class="mg">開始做會很好</p>`+(grow.length?`<ol>${grow.map(n=>`<li><b>${esc(QD[n].issue)}</b>${R.per[n]>=0.34?"（起步中）":""}<br><small>為什麼重要：${esc(QD[n].ben)}</small></li>`).join("")}</ol>`:`<p class="mnone">這位訪客關心的事，你們都已經做得很完整。</p>`)+`</div>`}).join("")+`<p>不知道如何開始？<a href="https://businessforgood.asia/activity/" target="_blank" rel="noopener">BFG 課程</a>可以幫上你的忙。</p>`;
  $("r-dbg").innerHTML=`<tr><td>治理與經營（G）平均</td><td>${R.D.G.toFixed(2)}</td></tr><tr><td>社會與人才（S）平均</td><td>${R.D.S.toFixed(2)}</td></tr><tr><td>環境與氣候（E）平均</td><td>${R.D.E.toFixed(2)}</td></tr><tr><td>門檻（暫定）</td><td>${THRESH}</td></tr><tr><td>類型代碼 GSE</td><td>${R.key}</td></tr>`+
   Object.keys(R.per).sort((a,b)=>a-b).map(n=>`<tr><td>議題 ${n} ${esc(QD[n].issue)}</td><td>${R.per[n].toFixed(2)}</td></tr>`).join("");
  $("share-txt").value=`我們公司的代表字是「${t.c}」：${t.n}！${tags.slice(0,2).join(" ")}\n你的公司是哪一型？來玩「這週有人來敲門」。`;
  {const url=location.origin+location.pathname,txt=$("share-txt").value,E=encodeURIComponent;
   const L={line:`https://social-plugins.line.me/lineit/share?url=${E(url)}`,fb:`https://www.facebook.com/sharer/sharer.php?u=${E(url)}`,threads:`https://www.threads.net/intent/post?text=${E(txt+"\n"+url)}`,li:`https://www.linkedin.com/sharing/share-offsite/?url=${E(url)}`,x:`https://twitter.com/intent/tweet?text=${E(txt)}&url=${E(url)}`};
   for(const k in L){const el=document.querySelector(`.soc [data-s="${k}"]`);if(el)el.href=L[k]}}
}
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("share-txt").value);$("copy").textContent="已複製"}catch(e){$("share-txt").select();$("copy").textContent="請手動複製"}setTimeout(()=>$("copy").textContent="複製分享文字",1800)});
$("again").addEventListener("click",()=>{for(const n in QD)ans[n]=QD[n].type==="single"?null:[];lead=null;$("lead").reset();toOpen()});
$("ptoggle").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();const p=$("privacy"),o=p.hidden;p.hidden=!o;$("ptoggle").setAttribute("aria-expanded",String(o))});
// two stories from B Lab Taiwan's media page, picked by the weakest dimension (titles and links as listed on bcorporation.tw/media)
const CASES={
 G:[["接班難題這樣解！讓地球與員工當股東，小企業也能營收成長15倍？","https://bcorporation.tw/2025/07/30/employeestock-purposetrust/","2025-07-30"],["以「健康毛孩生活」企業使命驅動的寵物品牌，贏得員工認同與消費者信任！","https://bcorporation.tw/2025/07/10/purpose-employees-lilyskitchen/","2025-07-10"]],
 S:[["小企業也可以做的導師學徒計劃，打造雇主品牌、培育人才、一舉多得！","https://bcorporation.tw/2025/08/27/sme-apprenticeship/","2025-08-27"],["常態缺工、食材漲，食品服務業如何吸引人才，連年成長10%！","https://bcorporation.tw/2025/05/15/cooktrading/","2025-05-15"]],
 E:[["鳳梨廢料變身永續綠金！40年紡織老將「優織隆」二代轉型，用B型企業敲開國際訂單大門","https://bcorporation.tw/2026/10/15/ukl/","2026-10-15"],["從格外品地瓜釀出國際品牌，到苦茶油帶動地方共創！日本COEDO、臺灣茶籽堂如何把循環變商機？","https://bcorporation.tw/2026/11/19/blabtaiwan_10thanni_circulareconomy/","2026-11-19"]]};
function cases(dim){$("r-cases").innerHTML=CASES[dim].map(c=>`<a class="case" href="${c[1]}" target="_blank" rel="noopener"><small>B Lab Taiwan・B 媒體・${c[2]}</small><b>${esc(c[0])}</b><span>閱讀全文 →</span></a>`).join("")}
// ---------- navigation ----------
function toOpen(){run++;skip=null;waiter=null;view="open";pos=-1;show("s-open");bk.hidden=true;nx.hidden=true;document.querySelector(".bar").hidden=true}
$("start").addEventListener("click",()=>{document.querySelector(".bar").hidden=false;pos=0;stageAnim(0,null)});
nx.addEventListener("click",tap);
dlg.addEventListener("click",tap);
dlg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tap()}});
bk.addEventListener("click",()=>{
  if(view==="form"){weekendStatic();return}
  if(view==="wk"){pos=SEQ.length-1;question(false);return}
  if(pos<=0){toOpen();return}
  go(pos-1,false);
});
toOpen();
}
