/* extracted from 数学讲义分步演示.html — content only */
window.LECTURE = (function(){
function fr(n,d){return '<span class="frac"><i>'+n+'</i><em>'+d+'</em></span>';}
/* ---------- 动画数学工具 ---------- */
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
const seg=(t,s,e)=>clamp((t-s)/(e-s));                 // 全局t -> 区间[s,e]内局部进度
const eIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;        // easeInOutQuad
const segE=(t,s,e)=>eIO(seg(t,s,e));
/* ---------- 动画播放器 ---------- */
function mountAnim(host,A){
  host.innerHTML='<div class="animstage">'+A.svg+'</div>'+
    '<div class="actrl"><button class="aplay">▶ 播放动画</button><div class="atrack"><i></i></div>'+
    '<span class="acap"></span><span class="ahint">可反复重播</span></div>';
  const svg=host.querySelector('svg'),bar=host.querySelector('.atrack i'),
        cap=host.querySelector('.acap'),btn=host.querySelector('.aplay');
  const scope={}; if(A.refs)A.refs(scope,svg);
  let raf=null,start=null,playing=false;
  function frame(t){
    A.run(t,scope,svg);
    bar.style.width=(t*100).toFixed(1)+'%';
    if(A.phases){let c='';for(const p of A.phases){if(t+1e-6>=p[0])c=p[1];}if(cap.textContent!==c)cap.textContent=c;}
  }
  function play(){
    cancelAnimationFrame(raf);frame(0);start=null;playing=true;btn.textContent='⏵ 播放中…';
    const step=ts=>{if(!start)start=ts;let t=(ts-start)/(A.duration||3600);
      if(t>=1){frame(1);playing=false;btn.textContent='↻ 重播';return;}frame(t);raf=requestAnimationFrame(step);};
    raf=requestAnimationFrame(step);
  }
  btn.onclick=play; frame(0);
  host._play=play; setTimeout(play,300);   // 出现即自动播放
}
/* 可复用绘图元件 */
function carBody(c,w){w=w||'#fff';return '<rect x="1" y="6" width="38" height="15" rx="4" fill="'+c+'"/><path d="M9 6 L14 -1 L26 -1 L31 6 Z" fill="'+c+'" opacity=".82"/><rect x="14" y="0" width="11" height="6" rx="2" fill="'+w+'" opacity=".7"/><circle cx="11" cy="23" r="5" fill="#1f2937"/><circle cx="29" cy="23" r="5" fill="#1f2937"/>';}
function trainBody(c){return '<rect x="0" y="2" width="112" height="32" rx="6" fill="'+c+'"/><rect x="8" y="8" width="22" height="14" rx="2" fill="#dbeafe" opacity=".8"/><rect x="40" y="8" width="22" height="14" rx="2" fill="#dbeafe" opacity=".8"/><rect x="72" y="8" width="30" height="14" rx="2" fill="#dbeafe" opacity=".8"/><circle cx="24" cy="38" r="8" fill="#1f2937"/><circle cx="88" cy="38" r="8" fill="#1f2937"/><polygon points="112,8 126,14 112,28" fill="'+c+'"/>';}
const questions = [
{
  no:1, tag:'百分数应用',
  problem:'小红把 <b>2000 元</b> 存入银行，存期一年，年利率 <b>2.68%</b>，利息税 <b>5%</b>，到期时可得利息多少元？',
  steps:[
    {t:'先看动画：钱是怎么变化的', color:'purple',
     anim:{duration:5600,
       phases:[[0,'本金 2000 元存入银行（数额大，单独画一条）'],[.26,'存一年“长”出利息 53.6 元（放大来看）'],[.55,'利息里只有 5% 要交税，是很小的一块'],[.84,'剩下 95% = 50.92 元，才是到手利息']],
       svg:'<svg viewBox="0 0 520 230" class="svgtext" width="500">'+
        '<text x="20" y="32" font-size="13.5" fill="#334155" font-weight="bold">本金（数额大，单独一条）</text>'+
        '<rect id="ben" x="20" y="42" width="380" height="32" rx="6" fill="#bfdbfe" stroke="#3b82f6" stroke-width="1.6"/>'+
        '<text x="34" y="63" font-size="14" fill="#1e3a8a" font-weight="bold">2000 元</text>'+
        '<text id="arrow1" x="20" y="104" font-size="13.5" fill="#334155" font-weight="bold" opacity="0">存一年 ↓ 产生利息 53.6 元（下图把利息放大）</text>'+
        '<text x="20" y="132" font-size="13.5" fill="#334155" font-weight="bold">利息 53.6 元 = 100%</text>'+
        '<rect x="20" y="140" width="300" height="42" rx="6" fill="#eef2f7" stroke="#cbd5e1" stroke-width="1.4"/>'+
        '<rect id="got" x="20" y="140" width="0" height="42" rx="6" fill="#86efac"/>'+
        '<rect id="shui" x="20" y="140" width="0" height="42" fill="#fca5a5"/>'+
        '<text id="gotT" x="30" y="167" font-size="14" fill="#065f46" font-weight="bold" opacity="0">税后 50.92（95%）</text>'+
        '<text id="shuiT" font-size="12" fill="#991b1b" font-weight="bold" opacity="0"></text>'+
        '<text id="formula" x="20" y="212" font-size="14.5" fill="#7c3aed" font-weight="bold"></text>'+
       '</svg>',
       refs:(s,q)=>{['ben','arrow1','got','shui','gotT','shuiT','formula'].forEach(id=>s[id]=q.querySelector('#'+id));
         s.shuiT.setAttribute('x','0');},
       run:(t,s)=>{
         s.arrow1.setAttribute('opacity',seg(t,.2,.3));
         // 税后部分占 95% = 285px，税占 5% = 15px（严格按比例）
         const gw=segE(t,.5,.72)*285; s.got.setAttribute('width',gw.toFixed(1));
         const sw=segE(t,.58,.8)*15; const sep=seg(t,.82,.95)*8;
         s.shui.setAttribute('x',(20+gw+sep).toFixed(1)); s.shui.setAttribute('width',sw.toFixed(1));
         s.gotT.setAttribute('opacity',seg(t,.72,.82));
         const showT=seg(t,.66,.78);
         s.shuiT.setAttribute('opacity',showT);
         if(showT>0){s.shuiT.setAttribute('x',(20+gw+sep+19).toFixed(0));s.shuiT.setAttribute('y','166');s.shuiT.textContent='税5%';}
         s.formula.textContent=t>.86?'53.6 ×（1 − 5%）= 50.92 元（税只有 2.68 元，很小）':'';
       }}},
    {t:'分步列式', color:'orange',
     eq:'税前利息 = 2000 × 2.68% × 1 = 53.6（元）'},
    {t:'扣 5% 利息税', color:'green',
     eq:'53.6 ×（1 − 5%）= <span class="res">50.92 元</span>'}
  ],
  final:'50.92 元'
},
{
  no:2, tag:'行程问题 · 火车过桥',
  problem:'一列火车长 <b>200 米</b>，以 <b>72 千米/时</b> 经过一座大桥，从车头上桥到车尾离开桥共用 <b>2 分钟</b>，桥长多少米？',
  steps:[
    {t:'统一单位', color:'orange',
     eq:'72 千米/时 = 20 米/秒<span class="arrow">；</span>2 分 = 120 秒'},
    {t:'动画看懂：火车过桥到底走了多远', p:'注意观察车头：从“刚到桥头”一直开到“车尾离开桥尾”。', color:'purple',
     anim:{duration:6000,
       phases:[[0,'① 车头刚到桥头，开始上桥'],[.35,'② 车头在桥上向前行驶…'],[.7,'③ 车头已到桥尾，但车身还在桥上，不能停！'],[1,'④ 车尾离开桥尾：路程 = 桥长 + 车长']],
       svg:'<svg viewBox="0 0 560 250" class="svgtext" width="530">'+
        '<line x1="0" y1="150" x2="560" y2="150" stroke="#94a3b8" stroke-width="2"/>'+
        '<rect x="120" y="140" width="280" height="11" fill="#cbd5e1"/>'+
        '<rect x="128" y="151" width="11" height="34" fill="#94a3b8"/><rect x="381" y="151" width="11" height="34" fill="#94a3b8"/>'+
        '<text x="260" y="132" font-size="13" fill="#475569" text-anchor="middle">大 桥</text>'+
        '<line id="trail" x1="120" y1="100" x2="120" y2="100" stroke="#3b82f6" stroke-width="2.4" stroke-dasharray="5 4"/>'+
        '<g id="train" transform="translate(10,104)">'+trainBody('#60a5fa')+'</g>'+
        '<text x="20" y="40" font-size="15" fill="#1d4ed8" font-weight="bold">车头已走路程：<tspan id="dist">0</tspan> 米</text>'+
        '<line x1="120" y1="210" x2="400" y2="210" stroke="#f59e0b" stroke-width="2"/>'+
        '<text x="260" y="230" font-size="13" fill="#b45309" text-anchor="middle" font-weight="bold">桥长 = ？</text>'+
        '<g id="cl"><line x1="0" y1="60" x2="112" y2="60" stroke="#8b5cf6" stroke-width="2"/><text x="56" y="52" font-size="12" fill="#6d28d9" text-anchor="middle">车长200米</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.train=q.querySelector('#train');s.dist=q.querySelector('#dist');s.trail=q.querySelector('#trail');s.cl=q.querySelector('#cl');},
       run:(t,s)=>{const e=eIO(t);const X=lerp(10,400,e);
         s.train.setAttribute('transform','translate('+X+',104)');
         s.cl.setAttribute('transform','translate('+X+',0)');
         const head=X+126; s.trail.setAttribute('x2',Math.max(120,head));
         s.dist.textContent=Math.round(lerp(0,2400,t));
       }}},
    {t:'算总路程，再减车身', color:'green',
     eq:'20 × 120 = 2400（米）<span class="arrow">；</span>桥长 = 2400 − 200 = <span class="res">2200 米</span>'}
  ],
  final:'2200 米'
},
{
  no:3, tag:'相遇问题 · 距中点',
  problem:'甲、乙两车同时从 A、B 两地相向而行，相遇时距两地<b>中心处 8 千米</b>，甲车速度是乙车的 <b>1.2 倍</b>，A、B 相距多少千米？',
  steps:[
    {t:'动画：两车同时出发，在何处相遇', p:'注意：同时出发、同时相遇，时间相同，所以<b>路程比 = 速度比</b>；甲车快，走的路更长。', color:'purple',
     anim:{duration:6200,
       phases:[[0,'两车同时从 A、B 出发，相向而行'],[.45,'相同时间，甲走 6 份、乙走 5 份（速度比 1.2∶1 = 6∶5）'],[.9,'相遇点落在中点偏向 B 的一侧'],[1,'相遇点到中点的距离 = 8 千米，对应全程的 1/22']],
       svg:'<svg viewBox="0 0 560 250" class="svgtext" width="530">'+
        '<line x1="40" y1="150" x2="520" y2="150" stroke="#334155" stroke-width="2.2"/>'+
        '<line x1="280" y1="120" x2="280" y2="182" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>'+
        '<text x="280" y="200" font-size="13" fill="#475569" text-anchor="middle">中点</text>'+
        '<text x="40" y="200" font-size="15" font-weight="bold">A</text><text x="512" y="200" font-size="15" font-weight="bold">B</text>'+
        '<line id="jl" x1="40" y1="150" x2="40" y2="150" stroke="#3b82f6" stroke-width="4" opacity=".55"/>'+
        '<line id="yl" x1="520" y1="150" x2="520" y2="150" stroke="#10b981" stroke-width="4" opacity=".55"/>'+
        '<g id="jia" transform="translate(10,118)">'+carBody('#3b82f6')+'<text x="20" y="-8" font-size="12" fill="#1d4ed8" text-anchor="middle" font-weight="bold">甲(快)</text></g>'+
        '<g id="yi" transform="translate(490,118) scale(-1,1)"><g transform="translate(-40,0)">'+carBody('#10b981')+'</g></g>'+
        '<g id="meet" opacity="0"><circle cx="300.9" cy="150" r="6" fill="#ef4444"/><text x="300.9" y="112" font-size="13" fill="#dc2626" text-anchor="middle" font-weight="bold">相遇</text>'+
        '<line x1="280" y1="222" x2="300.9" y2="222" stroke="#dc2626" stroke-width="2.4"/><text x="290" y="240" font-size="12.5" fill="#dc2626" text-anchor="middle" font-weight="bold">8千米</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.jia=q.querySelector('#jia');s.yi=q.querySelector('#yi');s.jl=q.querySelector('#jl');s.yl=q.querySelector('#yl');s.meet=q.querySelector('#meet');},
       run:(t,s)=>{const e=eIO(t);
         const jc=lerp(50,300.9,e),yc=lerp(510,300.9,e);
         s.jia.setAttribute('transform','translate('+(jc-20)+',118)');
         s.yi.setAttribute('transform','translate('+(yc+20)+',118) scale(-1,1)');
         s.jl.setAttribute('x2',jc);s.yl.setAttribute('x2',yc);
         s.meet.setAttribute('opacity',seg(t,.88,1));
       }}},
    {t:'路程比 = 速度比', color:'orange',
     eq:'甲 : 乙 = 1.2 : 1 = <span class="hl">6 : 5</span>，甲走全程的 '+fr(6,11)},
    {t:'甲超过中点几分之几', color:'orange',
     eq:fr(6,11)+' − '+fr(1,2)+' = '+fr(1,22)},
    {t:'量率对应求全程', color:'green',
     eq:'8 ÷ '+fr(1,22)+' = <span class="res">176 千米</span>',
     sub:'检验：甲走 96、乙走 80，中点在 88，96−88 = 8 ✓'}
  ],
  final:'A、B 两地相距 176 千米'
},
{
  no:4, tag:'分数应用',
  problem:'小亮买一条中国结红丝带，用去它的 <b>'+fr(2,5)+'</b> 后还多 2 米，剩下的比用去的多 6 米，丝带长多少米？',
  steps:[
    {t:'动画把丝带分段', color:'purple',
     anim:{duration:5600,
       phases:[[0,'整条丝带看作单位“1”'],[.22,'先用去全长的 2/5'],[.45,'还多用了 2 米'],[.68,'剩下 3/5 少 2 米'],[.9,'剩下比用去正好多 6 米']],
       svg:'<svg viewBox="0 0 520 210" class="svgtext" width="500">'+
        '<rect x="30" y="70" width="460" height="30" rx="4" fill="#e2e8f0" stroke="#94a3b8"/>'+
        '<rect id="remain" x="230" y="70" width="260" height="30" fill="#a7f3d0" opacity="0"/>'+
        '<rect id="used" x="30" y="70" width="0" height="30" fill="#93c5fd"/>'+
        '<rect id="extra" x="214" y="70" width="0" height="30" fill="#2563eb"/>'+
        '<line id="cut" x1="230" y1="60" x2="230" y2="112" stroke="#334155" stroke-width="0"/>'+
        '<text id="ulab" x="130" y="60" font-size="13" fill="#1d4ed8" text-anchor="middle" font-weight="bold" opacity="0">用去 2/5 + 2米</text>'+
        '<text id="rlab" x="360" y="60" font-size="13" fill="#047857" text-anchor="middle" font-weight="bold" opacity="0">剩下 3/5 − 2米</text>'+
        '<g id="diff" opacity="0"><line x1="230" y1="133" x2="230" y2="147" stroke="#dc2626" stroke-width="2"/><line x1="230" y1="140" x2="490" y2="140" stroke="#dc2626" stroke-width="2.4"/><line x1="490" y1="133" x2="490" y2="147" stroke="#dc2626" stroke-width="2"/><text x="360" y="166" font-size="13" fill="#dc2626" text-anchor="middle" font-weight="bold">剩下比用去多 6 米</text></g>'+
        '<text id="cap2" x="30" y="198" font-size="13.5" fill="#7c3aed" font-weight="bold"></text>'+
       '</svg>',
       refs:(s,q)=>{['used','extra','cut','ulab','rlab','diff','cap2','remain'].forEach(id=>s[id]=q.querySelector('#'+id));},
       run:(t,s)=>{
         s.used.setAttribute('width',(segE(t,.18,.4)*184).toFixed(1));
         const ex=segE(t,.42,.62); s.extra.setAttribute('x','214');s.extra.setAttribute('width',(ex*16).toFixed(1));
         s.remain.setAttribute('opacity',seg(t,.6,.72));
         s.cut.setAttribute('stroke-width',(seg(t,.6,.72)*2).toFixed(1));
         s.ulab.setAttribute('opacity',seg(t,.3,.45));s.rlab.setAttribute('opacity',seg(t,.6,.75));
         s.diff.setAttribute('opacity',seg(t,.82,.95));
         s.cap2.textContent=t>.9?'假设不多用那2米 → 差额变 6+2+2 = 10 米，对应 1/5':'';
       }}},
    {t:'找 10 米对应的分率', color:'orange',
     eq:'（6+2+2）÷（1 − '+fr(2,5)+' − '+fr(2,5)+'）= 10 ÷ '+fr(1,5)},
    {t:'求全长', color:'green',
     eq:'10 ÷ '+fr(1,5)+' = <span class="res">50 米</span>',sub:'检验：用去 22 米、剩下 28 米，正好多 6 米 ✓'}
  ],
  final:'50 米'
},
{
  no:5, tag:'利润 · 打折',
  problem:'商店进 <b>100 支</b>钢笔，每支 <b>4 元</b>。原定每支卖 <b>6 元</b>，卖一部分后剩下的打九折（每支 <b>5.4 元</b>售完，最终共获利 <b>188 元</b>。打九折卖了多少支？',
  steps:[
    {t:'动画：100 支笔分成两种卖法', color:'purple',
     anim:{duration:5600,
       phases:[[0,'100 支钢笔，进价都是 4 元'],[.2,'一部分按原价 6 元卖出（绿色）'],[.5,'剩下的打九折，每支 5.4 元（橙色）'],[.82,'总收入 − 总成本 400 元 = 利润 188 元']],
       svg:'<svg viewBox="0 0 520 230" class="svgtext" width="500">'+
        '<text x="10" y="24" font-size="13.5" fill="#334155" font-weight="bold">100 支钢笔：</text><g id="grid" transform="translate(10,34)"></g>'+
        '<text x="300" y="60" font-size="13.5" fill="#047857" font-weight="bold" id="g1"></text>'+
        '<text x="300" y="100" font-size="13.5" fill="#b45309" font-weight="bold" id="g2"></text>'+
        '<text x="10" y="200" font-size="15" fill="#7c3aed" font-weight="bold" id="g3"></text>'+
       '</svg>',
       refs:(s,q)=>{s.cells=[];const g=q.querySelector('#grid');
         for(let i=0;i<100;i++){const r=document.createElementNS('http://www.w3.org/2000/svg','rect');
           const x=(i%10)*26,y=Math.floor(i/10)*15;r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',22);r.setAttribute('height',11);r.setAttribute('rx',2);r.setAttribute('fill','#e2e8f0');g.appendChild(r);s.cells.push(r);}
         s.g1=q.querySelector('#g1');s.g2=q.querySelector('#g2');s.g3=q.querySelector('#g3');},
       run:(t,s)=>{const ng=Math.round(seg(t,.18,.5)*80),no=Math.round(seg(t,.48,.72)*20);
         for(let i=0;i<100;i++){s.cells[i].setAttribute('fill',i<ng?'#86efac':(i<80+no?'#fdba74':'#e2e8f0'));}
         s.g1.textContent=ng>0?('原价卖出 '+ng+' 支 ×6 = '+(ng*6)+' 元'):'';
         s.g2.textContent=no>0?('九折卖出 '+no+' 支 ×5.4 = '+(no*5.4).toFixed(0)+' 元'):'';
         s.g3.textContent=t>.8?'原价 480 + 九折 108 − 成本 400 = 利润 188 元 ✓':'';
       }}},
    {t:'设打九折 x 支，列方程', color:'orange',
     eq:'6(100−x) + 5.4x − 4×100 = 188'},
    {t:'解方程', color:'green',
     eq:'600 − 0.6x − 400 = 188 → 0.6x = 12 → <span class="res">x = 20 支</span>'}
  ],
  final:'打九折出售的钢笔有 20 支'
},
{
  no:6, tag:'几何 · 等积变形',
  problem:'正方形 ABCD 中，E、F 分别是 AB、BC 的中点，AF 与 CE 交于 O。求四边形 AOCD 占正方形面积的几分之几？',
  steps:[
    {t:'动画：辅助线一条条画出来', p:'看绿色区域 AOCD 是怎么被“切”出来的。', color:'purple',
     anim:{duration:6800,
       phases:[[0,'正方形 ABCD，E、F 是两条边的中点'],[.18,'连接 AF'],[.34,'连接 CE，两线交于 O'],[.52,'再连辅助线 OB'],[.72,'△AOE、△BOE、△BOF、△COF 面积都相等，各记 1 份'],[.9,'绿色 AOCD = 正方形 − 这 4 个小三角形']],
       svg:'<svg viewBox="0 0 300 300" class="svgtext" width="320">'+
        '<polygon id="aocd" points="40,30 186.67,103.33 260,250 40,250" fill="#10b981" opacity="0"/>'+
        '<rect x="40" y="30" width="220" height="220" fill="none" stroke="#334155" stroke-width="2.2"/>'+
        '<text x="30" y="26" font-size="14" font-weight="bold">A</text><text x="264" y="26" font-size="14" font-weight="bold">B</text>'+
        '<text x="264" y="268" font-size="14" font-weight="bold">C</text><text x="30" y="268" font-size="14" font-weight="bold">D</text>'+
        '<circle id="ePt" cx="150" cy="30" r="4" fill="#ef4444" opacity="0"/><circle id="fPt" cx="260" cy="140" r="4" fill="#ef4444" opacity="0"/>'+
        '<text x="146" y="20" font-size="12" fill="#dc2626" opacity="0" id="eT">E</text><text x="270" y="144" font-size="12" fill="#dc2626" opacity="0" id="fT">F</text>'+
        '<line id="af" x1="40" y1="30" x2="260" y2="140" stroke="#3b82f6" stroke-width="2.4" stroke-dasharray="246" stroke-dashoffset="246"/>'+
        '<line id="ce" x1="260" y1="250" x2="150" y2="30" stroke="#8b5cf6" stroke-width="2.4" stroke-dasharray="246" stroke-dashoffset="246"/>'+
        '<line id="ob" x1="186.67" y1="103.33" x2="260" y2="30" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="104" stroke-dashoffset="104"/>'+
        '<circle id="oPt" cx="186.67" cy="103.33" r="5" fill="#dc2626" opacity="0"/><text x="172" y="100" font-size="13" font-weight="bold" opacity="0" id="oT">O</text>'+
       '</svg>',
       refs:(s,q)=>['af','ce','ob','oPt','oT','ePt','fPt','eT','fT','aocd'].forEach(id=>s[id]=q.querySelector('#'+id)),
       run:(t,s)=>{
         s.ePt.setAttribute('opacity',seg(t,.1,.2));s.fPt.setAttribute('opacity',seg(t,.1,.2));
         s.eT.setAttribute('opacity',seg(t,.1,.2));s.fT.setAttribute('opacity',seg(t,.1,.2));
         s.af.setAttribute('stroke-dashoffset',246*(1-segE(t,.18,.34)));
         s.ce.setAttribute('stroke-dashoffset',246*(1-segE(t,.34,.5)));
         s.ob.setAttribute('stroke-dashoffset',104*(1-segE(t,.52,.68)));
         const oo=seg(t,.5,.6);s.oPt.setAttribute('opacity',oo);s.oT.setAttribute('opacity',oo);
         s.aocd.setAttribute('opacity',segE(t,.86,1)*.85);
       }}},
    {t:'设每份面积，找等量关系', color:'orange',
     eq:'设 △AOE=△BOE=a，△BOF=△COF=b（E、F 是中点）'},
    {t:'用 △ABF、△BCE 列方程', color:'orange',
     eq:'△ABF = 2a+b = '+fr(1,4)+'，△BCE = a+2b = '+fr(1,4)+' → a=b='+fr(1,12)},
    {t:'求 AOCD', color:'green',
     eq:'AOCD = '+fr(1,2)+' + 2a = '+fr(1,2)+' + '+fr(1,6)+' = <span class="res">'+fr(2,3)+'</span>'}
  ],
  final:'占正方形面积的 '+fr(2,3)
},
{
  no:7, tag:'有序枚举 · 子集和',
  problem:'用 1、3、9、27、81、243 六个数，每次取若干个数求和（每个数最多用一次），共得 63 个和，从小到大第 60 个是多少？',
  steps:[
    {t:'动画：从最大和里“倒着去掉”', p:'第 60 个 = 倒数第 4 个，等价于从“全选最大和”里去掉最小的组合。', color:'purple',
     anim:{duration:6400,
       phases:[[0,'六个数全选 = 364（第 63 个，最大）'],[.22,'去掉 1、保留 3 → 363（第 62）'],[.46,'把 1 加回来，改成去掉 3 → 361（第 61）'],[.74,'再把 1、3 同时去掉 → 360（第 60）']],
       svg:'<svg viewBox="0 0 520 200" class="svgtext" width="500">'+
        '<g id="b1" transform="translate(20,60)"><rect width="64" height="46" rx="7" fill="#fca5a5" stroke="#ef4444"/><text x="32" y="30" font-size="18" text-anchor="middle" font-weight="bold">1</text></g>'+
        '<g id="b3" transform="translate(96,60)"><rect width="64" height="46" rx="7" fill="#fdba74" stroke="#f59e0b"/><text x="32" y="30" font-size="18" text-anchor="middle" font-weight="bold">3</text></g>'+
        '<g transform="translate(172,60)"><rect width="64" height="46" rx="7" fill="#bfdbfe" stroke="#3b82f6"/><text x="32" y="30" font-size="16" text-anchor="middle" font-weight="bold">9</text></g>'+
        '<g transform="translate(248,60)"><rect width="64" height="46" rx="7" fill="#bfdbfe" stroke="#3b82f6"/><text x="32" y="30" font-size="15" text-anchor="middle" font-weight="bold">27</text></g>'+
        '<g transform="translate(324,60)"><rect width="64" height="46" rx="7" fill="#bfdbfe" stroke="#3b82f6"/><text x="32" y="30" font-size="15" text-anchor="middle" font-weight="bold">81</text></g>'+
        '<g transform="translate(400,60)"><rect width="64" height="46" rx="7" fill="#bfdbfe" stroke="#3b82f6"/><text x="32" y="30" font-size="14" text-anchor="middle" font-weight="bold">243</text></g>'+
        '<text x="20" y="150" font-size="22" font-weight="bold" fill="#1d4ed8" id="sum">总和 = 364</text>'+
        '<text x="20" y="184" font-size="13.5" fill="#7c3aed" id="note7"></text>'+
       '</svg>',
       refs:(s,q)=>{s.b1=q.querySelector('#b1');s.b3=q.querySelector('#b3');s.sum=q.querySelector('#sum');s.note7=q.querySelector('#note7');
         [s.b1,s.b3].forEach(g=>{g.style.transition='opacity .28s ease';});},
       run:(t,s)=>{
         const stage=t<.22?0:t<.46?1:t<.74?2:3;
         function blk(g,x,off){g.style.opacity=off?.2:1;
           g.style.transform='translate('+x+'px,'+(off?46:60)+'px) scale('+(off?.88:1)+')';}
         blk(s.b1,20,stage===1||stage===3);   // 数字1：阶段1、3 被去掉；阶段2 恢复
         blk(s.b3,96,stage===2||stage===3);   // 数字3：阶段2、3 被去掉
         s.sum.textContent='当前和 = '+[364,363,361,360][stage];
         s.note7.textContent=['',
           '去掉 1：364 − 1 = 363（3 仍保留）',
           '1 加回来、去掉 3：364 − 3 = 361',
           '1、3 都去掉：364 − 1 − 3 = 360，即第 60 个 ✓'][stage];
       }}},
    {t:'确定排序位置', color:'orange', eq:'63 个和，第 60 个 = 倒数第 4 个'},
    {t:'倒推', color:'green', eq:'最大 364，依次去掉 1、3、1+3 → <span class="res">360</span>'}
  ],
  final:'第 60 个数是 360'
},
{
  no:8, tag:'比例 · 混合交换',
  problem:'两块合金：一块含铜 400 克，一块含铁 600 克。从两块中各取相同质量交换后，两块含铜与含铁的比相同，交换了多少克？',
  steps:[
    {t:'动画：等量交换的过程', color:'purple',
     anim:{duration:6200,
       phases:[[0,'交换前：左边纯铜 400g，右边纯铁 600g'],[.2,'各挖下相同质量 x（两块一样重，沿虚线位置取出）'],[.44,'挖下的铜走上弧、铁走下弧，互换位置（互不重叠）'],[.8,'交换后两块的铜∶铁都 = 总量比 400∶600 = 2∶3']],
       svg:'<svg viewBox="0 0 520 240" class="svgtext" width="500">'+
        '<text x="95" y="48" font-size="13.5" text-anchor="middle" fill="#b45309" font-weight="bold">铜块 400g</text>'+
        '<text x="425" y="48" font-size="13.5" text-anchor="middle" fill="#475569" font-weight="bold">铁块 600g</text>'+
        '<rect x="20" y="66" width="80" height="70" rx="8" fill="#fbbf24" stroke="#d97706" stroke-width="1.6"/>'+
        '<rect x="100" y="66" width="70" height="70" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>'+
        '<rect x="350" y="66" width="70" height="70" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>'+
        '<rect x="420" y="66" width="80" height="70" rx="8" fill="#94a3b8" stroke="#64748b" stroke-width="1.6"/>'+
        '<text x="60" y="108" font-size="12" text-anchor="middle" fill="#7c2d12" font-weight="bold">留铜160</text>'+
        '<text x="460" y="108" font-size="12" text-anchor="middle" fill="#1e293b" font-weight="bold">留铁360</text>'+
        '<g id="flyCu"><rect width="70" height="70" rx="8" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text x="35" y="40" font-size="13" text-anchor="middle" fill="#7c2d12" font-weight="bold">铜</text><text x="35" y="56" font-size="11" text-anchor="middle" fill="#7c2d12">x克</text></g>'+
        '<g id="flyFe"><rect width="70" height="70" rx="8" fill="#64748b" stroke="#fff" stroke-width="2"/><text x="35" y="40" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">铁</text><text x="35" y="56" font-size="11" text-anchor="middle" fill="#fff">x克</text></g>'+
        '<text id="r1" x="95" y="172" font-size="13.5" text-anchor="middle" fill="#334155" font-weight="bold"></text>'+
        '<text id="r2" x="425" y="172" font-size="13.5" text-anchor="middle" fill="#334155" font-weight="bold"></text>'+
        '<text id="eq8" x="260" y="214" font-size="14" text-anchor="middle" fill="#7c3aed" font-weight="bold"></text>'+
       '</svg>',
       refs:(s,q)=>{s.fc=q.querySelector('#flyCu');s.ff=q.querySelector('#flyFe');s.r1=q.querySelector('#r1');s.r2=q.querySelector('#r2');s.eq8=q.querySelector('#eq8');},
       run:(t,s)=>{
         const fly=segE(t,.42,.74);
         const cux=lerp(100,350,fly),cuy=66-Math.sin(fly*Math.PI)*48;
         const fex=lerp(350,100,fly),fey=66+Math.sin(fly*Math.PI)*48;
         s.fc.setAttribute('transform','translate('+cux.toFixed(1)+','+cuy.toFixed(1)+')');
         s.ff.setAttribute('transform','translate('+fex.toFixed(1)+','+fey.toFixed(1)+')');
         s.r1.textContent=t>.8?'铜160 : 铁240 = 2 : 3':'';
         s.r2.textContent=t>.8?'铜240 : 铁360 = 2 : 3':'';
         s.eq8.textContent=t>.86?'两块铜铁比相同 → 解得交换质量 x = 240 克':'';
       }}},
    {t:'交换后比 = 总量比', color:'orange', eq:'总铜∶总铁 = 400∶600 = 2∶3'},
    {t:'列比例', color:'green', eq:'（400−x）∶x = 2∶3 → <span class="res">x = 240 克</span>'}
  ],
  final:'240 克'
},
{
  no:9, tag:'工程问题',
  problem:'原计划 5 个工人做 855 个零件。前 2 天有 1 人请假 1 天，共做 135 个；照这样效率，剩下的要在 8 天内完成，能否按期？需增援几人？',
  steps:[
    {t:'动画：先求单人效率，再看人手够不够', color:'purple',
     anim:{duration:5800,
       phases:[[0,'前 2 天：5 人但有 1 人请假 1 天 → 合计 9 个“工日”'],[.3,'9 个工日做了 135 个 → 每个工日做 15 个'],[.55,'剩 720 个、8 天，每天要做 90 个 = 需 6 人'],[.82,'现在只有 5 人，做不完，差 1 人']],
       svg:'<svg viewBox="0 0 520 210" class="svgtext" width="500">'+
        '<g id="workers"></g>'+
        '<rect x="20" y="80" width="300" height="26" rx="5" fill="#e2e8f0"/><rect id="done" x="20" y="80" width="0" height="26" rx="5" fill="#86efac"/><text x="26" y="99" font-size="13" fill="#065f46" font-weight="bold" id="dt">前2天 135 个</text>'+
        '<rect x="20" y="120" width="300" height="26" rx="5" fill="#e2e8f0"/><rect id="need" x="20" y="120" width="0" height="26" rx="5" fill="#93c5fd"/><text x="26" y="139" font-size="13" fill="#1e3a8a" font-weight="bold" id="nt"></text>'+
        '<rect id="gap" x="20" y="160" width="0" height="26" rx="5" fill="#fca5a5"/><text x="26" y="179" font-size="13" fill="#991b1b" font-weight="bold" id="gt"></text>'+
       '</svg>',
       refs:(s,q)=>{const g=q.querySelector('#workers');s.ws=[];
         for(let i=0;i<6;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
           c.setAttribute('cx',40+i*40);c.setAttribute('cy',36);c.setAttribute('r',15);c.setAttribute('fill',i<5?'#60a5fa':'#fca5a5');c.setAttribute('stroke','#1d4ed8');c.setAttribute('opacity',i<5?1:0);g.appendChild(c);s.ws.push(c);}
         s.done=q.querySelector('#done');s.need=q.querySelector('#need');s.gap=q.querySelector('#gap');
         s.nt=q.querySelector('#nt');s.gt=q.querySelector('#gt');},
       run:(t,s)=>{
         s.done.setAttribute('width',segE(t,.12,.34)*300*(135/855));
         s.need.setAttribute('width',segE(t,.5,.7)*300*(720/855));
         s.ws[5].setAttribute('opacity',seg(t,.78,.9));
         s.nt.textContent=t>.5?'剩 720 个 / 8 天：每天需 6 人':'';
         s.gt.textContent=t>.82?'现有 5 人 → 增援 1 人（共 6 人）':'';
       }}},
    {t:'求单人每天效率', color:'orange', eq:'9 个工日做 135 个 → 135÷9 = 15（个/工日）'},
    {t:'算需要人数', color:'green', eq:'剩 720 个 ÷ 8 天 ÷ 15 = 6（人），现有 5 人 → <span class="res">增援 1 人</span>'}
  ],
  final:'不能按期完成；最少增援 1 人（共需 6 人）'
},
{
  no:10, tag:'利润 · 薄利多销',
  problem:'商品进价 80 元，原售价 96 元，每天卖 120 件；后降价 5%，销量翻一番（240 件）。每天利润比原来增加多少元？',
  steps:[
    {t:'动画：前后利润柱子比一比', color:'purple',
     anim:{duration:5000,
       phases:[[0,'原来：每件赚 16 元，卖 120 件'],[.3,'原来每天利润 1920 元'],[.5,'降价后售价 91.2 元，每件赚 11.2 元，卖 240 件'],[.8,'新利润 2688 元，比原来多 768 元']],
       svg:'<svg viewBox="0 0 500 240" class="svgtext" width="480">'+
        '<line x1="60" y1="200" x2="460" y2="200" stroke="#94a3b8" stroke-width="2"/>'+
        '<rect id="c1" x="110" y="200" width="90" height="0" fill="#93c5fd"/><text x="155" y="220" font-size="13" text-anchor="middle">原来</text><text id="v1" x="155" y="190" font-size="15" text-anchor="middle" font-weight="bold" fill="#1e3a8a"></text>'+
        '<rect id="c2" x="300" y="200" width="90" height="0" fill="#6ee7b7"/><text x="345" y="220" font-size="13" text-anchor="middle">降价后</text><text id="v2" x="345" y="190" font-size="15" text-anchor="middle" font-weight="bold" fill="#065f46"></text>'+
        '<text id="d10" x="250" y="60" font-size="17" text-anchor="middle" font-weight="bold" fill="#dc2626"></text>'+
       '</svg>',
       refs:(s,q)=>{s.c1=q.querySelector('#c1');s.c2=q.querySelector('#c2');s.v1=q.querySelector('#v1');s.v2=q.querySelector('#v2');s.d10=q.querySelector('#d10');},
       run:(t,s)=>{const h1=segE(t,.15,.4)*130;s.c1.setAttribute('height',h1);s.c1.setAttribute('y',200-h1);
         const h2=segE(t,.5,.78)*182;s.c2.setAttribute('height',h2);s.c2.setAttribute('y',200-h2);
         s.v1.textContent=t>.4?'1920':'';s.v2.textContent=t>.78?'2688':'';
         s.v1.setAttribute('y',200-h1-8);s.v2.setAttribute('y',200-h2-8);
         s.d10.textContent=t>.85?'增加 2688 − 1920 = 768 元 ✓':'';
       }}},
    {t:'原来的利润', color:'orange', eq:'(96−80)×120 = 1920（元）'},
    {t:'降价后的利润', color:'green', eq:'新售价 96×0.95=91.2；(91.2−80)×240=2688；增加 <span class="res">768 元</span>'}
  ],
  final:'每天利润比原来增加 768 元'
},
{
  no:11, tag:'圆柱体积 · 排水',
  problem:'圆柱形玻璃杯底面周长 31.4 cm，里面装了 '+fr(2,3)+' 杯水。放入两个同样的鸡蛋后水面上升 8 cm 刚好到杯口。求玻璃杯容积。',
  steps:[
    {t:'动画：鸡蛋放进去，水面往上涨', p:'水面上升的那一段，正好是原来空着的 '+fr(1,3)+'，它高 8 cm。', color:'purple',
     anim:{duration:6000,
       phases:[[0,'杯里原有 2/3 杯水'],[.2,'放入两个鸡蛋，沉到杯底'],[.48,'鸡蛋占了空间，水面被“挤”得往上升'],[.82,'上升 8 cm 正好到杯口，这 8 cm 就是杯子的 1/3']],
       svg:'<svg viewBox="0 0 260 330" class="svgtext" width="280">'+
        '<rect x="62" y="40" width="136" height="230" fill="#dbeafe" opacity="0"/>'+
        '<path d="M60 40 L60 270 Q60 280 70 280 L190 280 Q200 280 200 270 L200 40" fill="none" stroke="#334155" stroke-width="2.4"/>'+
        '<rect id="water" x="62" y="116.7" width="136" height="153.3" fill="#60a5fa" opacity=".75"/>'+
        '<g id="eggs"><ellipse cx="105" cy="246" rx="18" ry="24" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><ellipse cx="155" cy="246" rx="18" ry="24" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/></g>'+
        '<line x1="200" y1="116.7" x2="214" y2="116.7" stroke="#64748b" stroke-width="1.5"/><text x="218" y="120" font-size="11" fill="#475569">原 2/3</text>'+
        '<line x1="200" y1="40" x2="214" y2="40" stroke="#64748b" stroke-width="1.5"/><text x="218" y="44" font-size="11" fill="#475569">杯口</text>'+
        '<g id="up8" opacity="0"><line x1="232" y1="40" x2="232" y2="116.7" stroke="#dc2626" stroke-width="2.4"/><text x="240" y="82" font-size="12" fill="#dc2626" font-weight="bold">上升</text><text x="240" y="98" font-size="12" fill="#dc2626" font-weight="bold">8cm</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.water=q.querySelector('#water');s.eggs=q.querySelector('#eggs');s.up8=q.querySelector('#up8');},
       run:(t,s)=>{const fall=segE(t,.2,.55);s.eggs.setAttribute('transform','translate(0,'+lerp(-120,0,fall)+')');
         const wt=segE(t,.46,.82);const wy=lerp(116.7,40,wt);s.water.setAttribute('y',wy);s.water.setAttribute('height',270-wy);
         s.up8.setAttribute('opacity',seg(t,.82,.95));
       }}},
    {t:'上升的 8 cm 对应 1/3，求杯高', color:'orange', eq:'8 ÷（1 − '+fr(2,3)+'）= 8 ÷ '+fr(1,3)+' = 24（cm）'},
    {t:'由周长求半径', color:'orange', eq:'31.4 ÷ 3.14 ÷ 2 = 5（cm）'},
    {t:'求容积', color:'green', eq:'3.14 × 5² × 24 = <span class="res">1884 立方厘米（毫升）</span>'}
  ],
  final:'玻璃杯容积是 1884 立方厘米（即 1884 毫升）'
},
{
  no:12, tag:'工程问题 · 分数',
  problem:'一批零件，师徒合作 6 天完成 '+fr(2,5)+'，接着徒弟又单独做 6 天，还剩 '+fr(13,30)+'。已知师傅效率提高 '+fr(1,10)+'、徒弟提高 '+fr(1,5)+' 后合作 15 天可完成，师傅单独做需几天？',
  steps:[
    {t:'动画：把整批零件看成一条进度条', color:'purple',
     anim:{duration:5600,
       phases:[[0,'整条 = 这批零件总量'],[.2,'师徒合作 6 天，完成 2/5（蓝色）'],[.45,'徒弟再单干 6 天，又完成一段（橙色）'],[.7,'还剩 13/30（灰色），反推徒弟单干 6 天做了 1/6']],
       svg:'<svg viewBox="0 0 500 190" class="svgtext" width="480">'+
        '<rect x="20" y="70" width="460" height="40" rx="6" fill="#e2e8f0"/>'+
        '<rect id="p1" x="20" y="70" width="0" height="40" fill="#60a5fa"/>'+
        '<rect id="p2" x="20" y="70" width="0" height="40" fill="#fdba74"/>'+
        '<text id="t1" x="20" y="56" font-size="13" fill="#1d4ed8" font-weight="bold"></text>'+
        '<text id="t2" x="20" y="140" font-size="13" fill="#b45309" font-weight="bold"></text>'+
        '<text id="t3" x="20" y="170" font-size="13.5" fill="#7c3aed" font-weight="bold"></text>'+
       '</svg>',
       refs:(s,q)=>{s.p1=q.querySelector('#p1');s.p2=q.querySelector('#p2');s.t1=q.querySelector('#t1');s.t2=q.querySelector('#t2');s.t3=q.querySelector('#t3');},
       run:(t,s)=>{const w1=segE(t,.18,.4)*460*(2/5);s.p1.setAttribute('width',w1);
         const w2=segE(t,.44,.68)*460*(1/6);s.p2.setAttribute('x',20+460*(2/5));s.p2.setAttribute('width',w2);
         s.t1.textContent=t>.2?'合作6天 = 2/5':'';s.t2.textContent=t>.45?'徒弟单干6天 = 1−2/5−13/30 = 1/6':'';
         s.t3.textContent=t>.7?'徒弟效率 = 1/36，再逐步反推师傅单独效率…':'';
       }}},
    {t:'求徒弟原来的效率', color:'orange', eq:'徒弟 6 天做 1 − '+fr(2,5)+' − '+fr(13,30)+' = '+fr(1,6)+' → 徒效 '+fr(1,36)},
    {t:'求合作与师傅效率', color:'orange', eq:'提高后合作日效 '+fr(1,15)+'，徒弟 '+fr(1,30)+'，师傅 '+fr(1,30)},
    {t:'还原师傅原来效率', color:'green', eq:fr(1,30)+' ÷（1+'+fr(1,10)+'）= '+fr(1,33)+' → <span class="res">33 天</span>'}
  ],
  final:'师傅一人单独做需要 33 天'
},
{
  no:13, tag:'立体容积 · 倒置',
  problem:'啤酒瓶瓶身看作圆柱。正放时水深 12 cm；拧紧瓶盖倒置，水面离瓶底 20 cm（瓶高 30 cm）。求空余体积与瓶子容积之比。',
  steps:[
    {t:'动画：把瓶子倒过来看', p:'水的体积不变；倒置后空出来的部分是规则圆柱，就能算了。', color:'purple',
     anim:{duration:6800,
       phases:[[0,'正放：水在瓶底，水深 12 cm（形状规则）'],[.32,'把瓶子翻转 180°…'],[.55,'倒置后水流向瓶颈一端'],[.8,'空出的圆柱高 = 30 − 20 = 10 cm'],[.95,'容积 = 水 12S + 空 10S = 22S，空余∶容积 = 10∶22 = 5∶11']],
       svg:'<svg viewBox="0 0 260 340" class="svgtext" width="260">'+
        '<g id="bottle" transform="rotate(0 130 165)">'+
          '<path d="M105 30 L105 90 L70 90 L70 285 Q70 295 80 295 L180 295 Q190 295 190 285 L190 90 L155 90 L155 30 Z" fill="none" stroke="#334155" stroke-width="2.4"/>'+
          '<rect id="wSpin" x="72" y="205" width="116" height="88" fill="#60a5fa" opacity=".72"/>'+
          '<g id="wFinal" opacity="0"><rect x="106" y="30" width="48" height="60" fill="#60a5fa" opacity=".78"/><rect x="70" y="90" width="120" height="48" fill="#60a5fa" opacity=".78"/></g>'+
          '<text id="lab12" x="130" y="255" font-size="13" text-anchor="middle" fill="#1d4ed8" font-weight="bold">水深12cm</text>'+
        '</g>'+
        '<g id="airCol" opacity="0"><rect x="70" y="35" width="120" height="157" fill="#fca5a5" opacity=".26"/><line x1="190" y1="35" x2="206" y2="35" stroke="#dc2626" stroke-width="1.6"/><line x1="190" y1="192" x2="206" y2="192" stroke="#dc2626" stroke-width="1.6"/><text x="210" y="108" font-size="12" fill="#dc2626" font-weight="bold">空气柱</text><text x="210" y="124" font-size="12" fill="#dc2626" font-weight="bold">10cm</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.b=q.querySelector('#bottle');s.ws=q.querySelector('#wSpin');s.wf=q.querySelector('#wFinal');s.air=q.querySelector('#airCol');s.l12=q.querySelector('#lab12');},
       run:(t,s)=>{const ang=segE(t,.34,.6)*180;s.b.setAttribute('transform','rotate('+ang+' 130 165)');
         s.ws.setAttribute('opacity',.72*(1-seg(t,.6,.68)));
         s.wf.setAttribute('opacity',seg(t,.66,.76));
         s.air.setAttribute('opacity',seg(t,.78,.9));
         s.l12.setAttribute('opacity',1-seg(t,.34,.5));
       }}},
    {t:'倒置后空气柱是规则圆柱', color:'orange', eq:'空气柱高 = 30 − 20 = 10（cm），体积 10S'},
    {t:'水的体积不变', color:'orange', eq:'V水 = 12S，容积 = 12S + 10S = 22S'},
    {t:'求比', color:'green', eq:'空余∶容积 = 10∶22 = <span class="res">5∶11</span>'}
  ],
  final:'空余体积 : 瓶子容积 = 5 : 11（空余占 5/11）'
},
{
  no:14, tag:'利润 · 打折（同第5题）',
  problem:'商店进 100 支钢笔，每支 4 元。原定每支 6 元，卖一部分后剩下打九折（5.4 元）售完，共获利 188 元。打九折卖了多少支？（与第 5 题相同）',
  steps:[
    {t:'动画回顾：两种卖法', color:'purple',
     anim:{duration:4200,
       phases:[[0,'原价卖 80 支、九折卖 20 支'],[.5,'80×6 + 20×5.4 − 400 = 188'],[.85,'和第 5 题完全一样，答案 20 支']],
       svg:'<svg viewBox="0 0 480 150" class="svgtext" width="470">'+
        '<rect x="30" y="40" width="320" height="40" rx="6" fill="#86efac"/><rect x="350" y="40" width="80" height="40" rx="6" fill="#fdba74"/>'+
        '<text x="190" y="66" font-size="14" text-anchor="middle" fill="#065f46" font-weight="bold">原价 80支 ×6 = 480</text>'+
        '<text x="390" y="66" font-size="12" text-anchor="middle" fill="#92400e" font-weight="bold">九折20支</text>'+
        '<text id="r14" x="30" y="120" font-size="15" fill="#7c3aed" font-weight="bold"></text></svg>',
       refs:(s,q)=>{s.r=q.querySelector('#r14');},
       run:(t,s)=>{s.r.textContent=t>.5?'480 + 108 − 成本400 = 188 ✓ → 九折 20 支':'';}}},
    {t:'同第 5 题解法', color:'green', eq:'6(100−x)+5.4x−400=188 → <span class="res">x = 20 支</span>'}
  ],
  final:'打九折出售的钢笔有 20 支'
},
{
  no:15, tag:'分段计费',
  problem:'某地电话收费：100 分钟内每分钟 0.5 元，超过 100 分钟部分每分钟 0.4 元。(1) 交 68 元打了多久？(2) 平均每分钟 0.44 元时打了多久？',
  steps:[
    {t:'动画：费用随分钟“折线”增长', p:'前 100 分钟坡度陡（0.5 元/分），超过后坡度变缓（0.4 元/分）。', color:'purple',
     anim:{duration:6400,
       phases:[[0,'0～100 分钟：每分钟 0.5 元（坡陡）'],[.36,'100 分钟时正好 50 元，之后每分钟只加 0.4 元（坡缓）'],[.58,'走到 68 元 → 145 分钟（第1问）'],[.86,'均价 0.44 元 → 250 分钟（第2问）']],
       svg:'<svg viewBox="0 0 520 250" class="svgtext" width="500">'+
        '<line x1="40" y1="200" x2="500" y2="200" stroke="#94a3b8" stroke-width="2"/><line x1="40" y1="40" x2="40" y2="200" stroke="#94a3b8" stroke-width="2"/>'+
        '<line x1="186.7" y1="40" x2="186.7" y2="200" stroke="#cbd5e1" stroke-dasharray="4 3"/><text x="186.7" y="218" font-size="11" text-anchor="middle">100分/50元</text>'+
        '<text x="492" y="218" font-size="11" text-anchor="end">分钟→</text><text x="34" y="46" font-size="11" text-anchor="end">元↑</text>'+
        '<path id="fee" d="M40 200" fill="none" stroke="#3b82f6" stroke-width="3"/><circle id="dot" cx="40" cy="200" r="6" fill="#ef4444"/>'+
        '<g id="mk1" opacity="0"><circle cx="252.7" cy="122.3" r="4" fill="#10b981"/><text x="258" y="112" font-size="12" fill="#047857" font-weight="bold">68元 → 145分</text></g>'+
        '<g id="mk2" opacity="0"><circle cx="406.7" cy="73.8" r="4" fill="#f59e0b"/><text x="330" y="60" font-size="12" fill="#b45309" font-weight="bold">均价0.44 → 250分</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.fee=q.querySelector('#fee');s.dot=q.querySelector('#dot');s.m1=q.querySelector('#mk1');s.m2=q.querySelector('#mk2');},
       run:(t,s)=>{const m=lerp(0,280,eIO(t));const X=v=>40+v*440/300;const F=v=>v<=100?.5*v:50+.4*(v-100);const Y=v=>200-v*150/130;
         let d='M40 200';
         if(m<=100){d+=' L'+X(m).toFixed(1)+' '+Y(F(m)).toFixed(1);}
         else{d+=' L'+X(100)+' '+Y(50)+' L'+X(m).toFixed(1)+' '+Y(F(m)).toFixed(1);}
         s.fee.setAttribute('d',d);s.dot.setAttribute('cx',X(m));s.dot.setAttribute('cy',Y(F(m)));
         s.m1.setAttribute('opacity',seg(t,.58,.68));s.m2.setAttribute('opacity',seg(t,.86,.96));
       }}},
    {t:'第(1)问', color:'orange', eq:'超过部分 (68−50)÷0.4 = 45 分 → 100+45 = <span class="res">145 分钟</span>'},
    {t:'第(2)问（设 x 分钟）', color:'green', eq:'50+0.4(x−100)=0.44x → <span class="res">x = 250 分钟</span>'}
  ],
  final:'(1) 145 分钟　(2) 250 分钟'
},
{
  no:16, tag:'牛吃草问题',
  problem:'三片牧场草一样密、生长速度相同。第一片 10/3 公顷养 12 头牛吃 4 周；第二片 10 公顷养 21 头牛吃 9 周。第三片 24 公顷可供多少头牛吃 18 周？',
  steps:[
    {t:'动画：统一成 10 公顷，对比总草量', color:'purple',
     anim:{duration:6000,
       phases:[[0,'都换算成 10 公顷：12 头 ×4 周 → 36 头 ×4 周，吃 144 份'],[.34,'21 头 ×9 周，吃 189 份'],[.58,'多出的 45 份，是多养 5 周新长出来的草'],[.82,'每周长 9 份，进而算得每公顷原有草 10.8 份']],
       svg:'<svg viewBox="0 0 500 230" class="svgtext" width="480">'+
        '<line x1="70" y1="190" x2="470" y2="190" stroke="#94a3b8" stroke-width="2"/>'+
        '<rect id="ba" x="110" y="190" width="90" height="0" fill="#93c5fd"/><text x="155" y="208" font-size="12" text-anchor="middle">36头×4周</text>'+
        '<rect id="bb" x="300" y="190" width="90" height="0" fill="#6ee7b7"/><text x="345" y="208" font-size="12" text-anchor="middle">21头×9周</text>'+
        '<text id="ta" x="155" y="176" font-size="14" text-anchor="middle" font-weight="bold" fill="#1e3a8a"></text><text id="tb" x="345" y="176" font-size="14" text-anchor="middle" font-weight="bold" fill="#065f46"></text>'+
        '<g id="diff" opacity="0"><line x1="300" y1="120" x2="390" y2="120" stroke="#dc2626" stroke-width="3"/><text x="345" y="110" font-size="13" text-anchor="middle" fill="#dc2626" font-weight="bold">差45份=5周新草</text></g>'+
       '</svg>',
       refs:(s,q)=>{s.ba=q.querySelector('#ba');s.bb=q.querySelector('#bb');s.ta=q.querySelector('#ta');s.tb=q.querySelector('#tb');s.df=q.querySelector('#diff');},
       run:(t,s)=>{const ha=segE(t,.12,.34)*144/189*140;s.ba.setAttribute('height',ha);s.ba.setAttribute('y',190-ha);
         const hb=segE(t,.34,.56)*140;s.bb.setAttribute('height',hb);s.bb.setAttribute('y',190-hb);
         s.ta.textContent=t>.34?'144份':'';s.ta.setAttribute('y',190-ha-6);
         s.tb.textContent=t>.56?'189份':'';s.tb.setAttribute('y',190-hb-6);
         s.df.setAttribute('opacity',seg(t,.58,.7));
       }}},
    {t:'求每周新生草', color:'orange', eq:'(21×9 − 36×4) ÷ (9−4) = 45÷5 = 9（份/周）'},
    {t:'求每公顷原有草', color:'orange', eq:'(144 − 9×4) ÷ 10 = 10.8（份/公顷）'},
    {t:'算 24 公顷 18 周', color:'green', eq:'总草 = 24×10.8 + 24×(9/10)×18 = 648 份；648÷18 = <span class="res">36 头</span>'}
  ],
  final:'第三块牧场可供 36 头牛吃 18 周'
},
{
  no:17, tag:'容斥原理 · 韦恩图', tip:'<div class="tip"><div class="et">⚠ 读题关键</div>“既爱英语又爱数学 7 人、既爱语文又爱英语 5 人”要理解成<b>只</b>喜欢这两门（不含三门都喜欢的），否则会比“三门都喜欢的 14 人”还少，自相矛盾。</div>',
  problem:'80 个学生：爱英语 37、爱数学 28、爱语文 27；同时爱英数 7、语英 5、数语（只两门）若干，三门都爱 14，三样都不爱的 0。已知只爱英语 11，求只爱语文的人数。',
  steps:[
    {t:'动画：把人数一个个填进韦恩图', color:'purple',
     anim:{duration:6800,
       phases:[[0,'三个圆 = 英语、数学、语文'],[.16,'正中间：三门都喜欢 14 人'],[.3,'只爱英数 7、只爱语英 5'],[.46,'只爱英语 = 37−7−5−14 = 11'],[.66,'设只爱数语为 x，用总人数 80 列方程，解得 x = 12'],[.9,'只爱语文 = 27 − 12 = 15 人（绿色）']],
       svg:'<svg viewBox="0 0 360 280" class="svgtext" width="380">'+
        '<circle cx="130" cy="115" r="78" fill="#3b82f6" opacity=".13" stroke="#3b82f6" stroke-width="2"/>'+
        '<circle cx="230" cy="115" r="78" fill="#10b981" opacity=".13" stroke="#10b981" stroke-width="2"/>'+
        '<circle cx="180" cy="178" r="78" fill="#f59e0b" opacity=".15" stroke="#f59e0b" stroke-width="2"/>'+
        '<text x="70" y="60" font-size="13" fill="#1d4ed8" font-weight="bold">英语37</text><text x="262" y="60" font-size="13" fill="#047857" font-weight="bold">数学28</text><text x="150" y="262" font-size="13" fill="#b45309" font-weight="bold">语文27</text>'+
        '<text id="z14" x="180" y="140" font-size="17" text-anchor="middle" font-weight="bold" fill="#334155" opacity="0">14</text>'+
        '<text id="z7"  x="180" y="86" font-size="14" text-anchor="middle" font-weight="bold" fill="#334155" opacity="0">7</text>'+
        '<text id="z5"  x="121" y="160" font-size="14" text-anchor="middle" font-weight="bold" fill="#334155" opacity="0">5</text>'+
        '<text id="zx"  x="239" y="160" font-size="14" text-anchor="middle" font-weight="bold" fill="#334155" opacity="0">x=12</text>'+
        '<text id="z11" x="72" y="120" font-size="14" text-anchor="middle" font-weight="bold" fill="#1d4ed8" opacity="0">11</text>'+
        '<text id="z15" x="180" y="232" font-size="17" text-anchor="middle" font-weight="bold" fill="#059669" opacity="0">15</text>'+
       '</svg>',
       refs:(s,q)=>['z14','z7','z5','zx','z11','z15'].forEach(id=>s[id]=q.querySelector('#'+id)),
       run:(t,s,svg)=>{const pop=(el,a,b)=>{const k=seg(t,a,b);el.setAttribute('opacity',k);};
         pop(s.z14,.16,.26);pop(s.z7,.3,.4);pop(s.z5,.3,.4);pop(s.z11,.46,.56);pop(s.zx,.66,.78);pop(s.z15,.88,.98);
       }}},
    {t:'先求只爱英语（检验）', color:'orange', eq:'37 − 7 − 5 − 14 = 11（人）'},
    {t:'设只爱数语 x，按总人数列方程', color:'orange',
     eq:'(28−x) + 11 + (27−x) + 7 + 5 + x + 14 = 80 → x = 12'},
    {t:'求只爱语文', color:'green', eq:'27 − x = 27 − 12 = <span class="res">15 人</span>'}
  ],
  final:'只喜欢语文的有 15 人'
}
//__Q_INSERT__//
];
/* ---------- 引擎 ---------- */
const _u=new URLSearchParams(location.search);
let qIdx=Math.max(0,+(_u.get('q')||0)),sIdx=Math.max(0,+(_u.get('s')||0));

return { fr:fr, lerp:lerp, clamp:clamp, seg:seg, eIO:eIO, segE:segE, mountAnim:mountAnim, carBody:carBody, trainBody:trainBody, questions:questions };
})();
