/* extracted from 行程问题动画演示.html — canvas engines */
window.TRIP = (function(){
"use strict";

"use strict";

/* ================= 通用工具 ================= */
var $ = function(s){ return document.querySelector(s); };
function P(x,y){ return {x:x,y:y}; }
function lerp(a,b,t){ return P(a.x+(b.x-a.x)*t, a.y+(b.y-a.y)*t); }
function angOf(a,b){ return Math.atan2(b.y-a.y, b.x-a.x); }
function clamp(v,a,b){ return v<a?a:(v>b?b:v); }

function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);     ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function text(ctx,s,x,y,o){
  o = o||{};
  ctx.save();
  ctx.font = (o.weight||"400")+" "+(o.size||14)+'px "Microsoft YaHei","PingFang SC",system-ui,sans-serif';
  ctx.fillStyle = o.color||"#334155";
  ctx.textAlign = o.align||"left";
  ctx.textBaseline = o.base||"alphabetic";
  ctx.fillText(s,x,y);
  ctx.restore();
}
function box(ctx,x,y,w,h,o){
  o=o||{};
  ctx.save();
  roundRect(ctx,x,y,w,h,o.r==null?12:o.r);
  ctx.fillStyle=o.fill||"#f8fafc"; ctx.fill();
  if(o.stroke!==false){ ctx.strokeStyle=o.stroke||"#e2e8f0"; ctx.lineWidth=1; ctx.stroke(); }
  ctx.restore();
}
function arrow(ctx,x1,y1,x2,y2,color,w,head){
  color=color||"#334155"; w=w||2; head=head||8;
  ctx.save();
  ctx.strokeStyle=color; ctx.lineCap="round"; ctx.lineJoin="round";
  var a=Math.atan2(y2-y1,x2-x1);
  if(head>0){
    ctx.beginPath(); ctx.moveTo(x1,y1);
    ctx.lineTo(x2-head*0.9*Math.cos(a), y2-head*0.9*Math.sin(a)); ctx.lineWidth=w; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2,y2);
    ctx.lineTo(x2-head*Math.cos(a-0.42), y2-head*Math.sin(a-0.42));
    ctx.lineTo(x2-head*Math.cos(a+0.42), y2-head*Math.sin(a+0.42));
    ctx.closePath(); ctx.fillStyle=color; ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.lineWidth=w; ctx.stroke();
  }
  ctx.restore();
}
/* 横向距离括号 */
function bracket(ctx,x1,x2,y,label,color,up){
  color=color||"#334155";
  ctx.save();
  ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=1.6; ctx.lineCap="round";
  var d = up? -1 : 1, h = 7;
  ctx.beginPath();
  ctx.moveTo(x1,y); ctx.lineTo(x1,y+d*h); ctx.lineTo(x2,y+d*h); ctx.lineTo(x2,y);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x1,y); ctx.lineTo(x1+4,y-3.5); ctx.lineTo(x1+4,y+3.5); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x2,y); ctx.lineTo(x2-4,y-3.5); ctx.lineTo(x2-4,y+3.5); ctx.closePath(); ctx.fill();
  ctx.restore();
  text(ctx,label,(x1+x2)/2, y + (up? -12 : 20), {size:13,weight:"700",color:color,align:"center"});
}

/* ---- 小人 / 自行车 / 小车 / 小动物 ---- */
function drawRunner(ctx,x,y,s,color,dir,ph){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir*s, s);
  var sw = Math.sin(ph)*6.5;
  ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath(); ctx.arc(0,-21,5,0,Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0,-16); ctx.lineTo(0,-4);
  ctx.moveTo(0,-4); ctx.lineTo(-sw,7);  ctx.moveTo(0,-4); ctx.lineTo(sw,7);
  ctx.moveTo(-sw,7); ctx.lineTo(-sw-2,10); ctx.moveTo(sw,7); ctx.lineTo(sw+2,10);
  ctx.moveTo(0,-13); ctx.lineTo(-sw,-6); ctx.moveTo(0,-13); ctx.lineTo(sw,-6);
  ctx.stroke(); ctx.restore();
}
function drawBike(ctx,x,y,s,color,dir,ph){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s);
  ctx.strokeStyle=color; ctx.lineWidth=2.2; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.fillStyle=color;
  var r1 = (ph||0);
  ctx.beginPath(); ctx.arc(-9,0,6,0,Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(9,0,6,0,Math.PI*2); ctx.stroke();
  ctx.save(); ctx.translate(-9,0); ctx.rotate(r1);
  ctx.beginPath(); ctx.moveTo(-5,0); ctx.lineTo(5,0); ctx.moveTo(0,-5); ctx.lineTo(0,5); ctx.lineWidth=1; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(9,0); ctx.rotate(r1);
  ctx.beginPath(); ctx.moveTo(-5,0); ctx.lineTo(5,0); ctx.moveTo(0,-5); ctx.lineTo(0,5); ctx.lineWidth=1; ctx.stroke(); ctx.restore();
  ctx.lineWidth=2.2;
  ctx.beginPath();
  ctx.moveTo(-9,0); ctx.lineTo(-2,-11); ctx.lineTo(8,-11); ctx.lineTo(9,0);
  ctx.moveTo(-2,-11); ctx.lineTo(0,0); ctx.lineTo(9,0);
  ctx.moveTo(8,-11); ctx.lineTo(6,-14.5);
  ctx.moveTo(-2,-11); ctx.lineTo(-4,-14.5);
  ctx.stroke();
  ctx.beginPath(); ctx.arc(1.5,-20,4.3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-2,-11); ctx.lineTo(1,-16); ctx.lineWidth=2.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1,-16); ctx.lineTo(8,-13); ctx.lineWidth=2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1,-16); ctx.lineTo(-6,-14); ctx.lineWidth=2.2; ctx.stroke();
  ctx.restore();
}
function drawCar(ctx,x,y,ang,s,color){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang); ctx.scale(s,s);
  ctx.fillStyle=color; roundRect(ctx,-15,-9,30,13,4); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.85)"; roundRect(ctx,-5,-7,12,6,2); ctx.fill();
  ctx.fillStyle="#334155";
  ctx.beginPath(); ctx.arc(-8,5.5,4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(8,5.5,4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#94a3b8";
  ctx.beginPath(); ctx.arc(-8,5.5,1.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(8,5.5,1.5,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawCritter(ctx,x,y,s,ang,color,kind){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang); ctx.scale(s,s);
  ctx.fillStyle=color; ctx.strokeStyle=color; ctx.lineWidth=1.8; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(-10,-2); ctx.quadraticCurveTo(-20,-6,-17,-14); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0,0,11.5,6.5,0,0,Math.PI*2); ctx.fill();
  if(kind==="cat"){
    ctx.beginPath(); ctx.moveTo(7,-7); ctx.lineTo(8,-14); ctx.lineTo(13,-7); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(13,-7); ctx.lineTo(16,-12); ctx.lineTo(17,-5); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(9,-8,3.4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#f9a8d4"; ctx.beginPath(); ctx.arc(9,-8,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=color;
  }
  ctx.beginPath(); ctx.arc(12,-3,5.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(14,-4.5,1.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#0f172a"; ctx.beginPath(); ctx.arc(14.3,-4.5,0.8,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=color; ctx.lineWidth=1.8;
  ctx.beginPath();
  ctx.moveTo(-6,5); ctx.lineTo(-6,10); ctx.moveTo(5,5); ctx.lineTo(5,10);
  ctx.stroke();
  ctx.restore();
}
function star(ctx,x,y,r,color){
  ctx.save(); ctx.translate(x,y); ctx.fillStyle=color;
  ctx.beginPath();
  for(var i=0;i<10;i++){
    var rr = i%2? r*0.45 : r;
    var a = -Math.PI/2 + i*Math.PI/5;
    var px = rr*Math.cos(a), py = rr*Math.sin(a);
    if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/* ================= 播放器 ================= */
var players = {};
function makePlayer(id, cfg){
  var cv = document.getElementById("cv"+id);
  var W = cfg.W, H = cfg.H;
  var ctx=null, t=0, playing=false, speed=1, last=0, raf=null;
  var playBtn = document.querySelector('[data-play="'+id+'"]');
  var resetBtn = document.querySelector('[data-reset="'+id+'"]');
  var spInput = document.getElementById("sp"+id);

  function fit(){
    var dpr = window.devicePixelRatio||1;
    var cssW = cv.clientWidth || W;
    var cssH = cssW*H/W;
    cv.style.height = cssH+"px";
    cv.width = Math.round(cssW*dpr);
    cv.height = Math.round(cssH*dpr);
    ctx = cv.getContext("2d");
    var k = (cssW/W)*dpr;
    ctx.setTransform(k,0,0,k,0,0);
    render();
  }
  function render(){
    if(!ctx) return;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#fff"; ctx.fillRect(0,0,W,H);
    cfg.draw(ctx,t,W,H);
    if(cfg.readout) cfg.readout(t);
  }
  function loop(now){
    if(!last) last=now;
    var dt = Math.min((now-last)/1000, 0.05); last=now;
    t += dt*speed*cfg.timeScale;
    if(t>=cfg.duration){ t=cfg.duration; stop(); if(cfg.onEnd) cfg.onEnd(); }
    render();
    if(playing) raf = requestAnimationFrame(loop);
  }
  function start(){
    if(playing) return;
    if(t>=cfg.duration-1e-6) t=0;
    playing=true; last=0;
    if(playBtn) playBtn.textContent="⏸ 暂停";
    raf=requestAnimationFrame(loop);
  }
  function stop(){
    playing=false; if(raf) cancelAnimationFrame(raf);
    if(playBtn) playBtn.textContent = (t>=cfg.duration-1e-6) ? "↻ 再看一次" : "▶ 播放";
  }
  function reset(){
    stop(); t=0;
    if(playBtn) playBtn.textContent="▶ 播放";
    if(cfg.onReset) cfg.onReset();
    render();
  }
  if(playBtn) playBtn.addEventListener("click", function(){ playing? stop() : start(); });
  if(resetBtn) resetBtn.addEventListener("click", reset);
  if(spInput) spInput.addEventListener("input", function(){ speed=parseFloat(spInput.value); });

  var api = { fit:fit, render:render, reset:reset, stop:stop,
              get t(){return t;}, set t(v){t=v; render();}, cfg:cfg };
  players[id]=api;
  return api;
}

/* ================= 24：平均速度 ================= */
var A24=P(112,288), B24=P(648,116);
var S24 = {
  W:760, H:412, duration:5, timeScale:0.78,
  draw:function(ctx,t){
    var up = t<=3, p = up ? t/3 : 1-(t-3)/2;
    var spd = up?24:36, gone = up? 24*t : 72+36*(t-3);

    // 地面
    ctx.save();
    ctx.fillStyle="#f1f6f2";
    ctx.beginPath(); ctx.moveTo(0,412); ctx.lineTo(A24.x,A24.y); ctx.lineTo(B24.x,B24.y);
    ctx.lineTo(760,B24.y); ctx.lineTo(760,412); ctx.closePath(); ctx.fill();
    ctx.restore();

    // 路面
    ctx.save();
    ctx.lineCap="round";
    ctx.strokeStyle="#d8dee8"; ctx.lineWidth=18;
    ctx.beginPath(); ctx.moveTo(A24.x,A24.y); ctx.lineTo(B24.x,B24.y); ctx.stroke();
    ctx.strokeStyle="#aab4c4"; ctx.lineWidth=2; ctx.setLineDash([9,9]);
    ctx.beginPath(); ctx.moveTo(A24.x,A24.y); ctx.lineTo(B24.x,B24.y); ctx.stroke();
    ctx.restore();

    // 每 24 千米一个刻度
    [24,48].forEach(function(d){
      var q = lerp(A24,B24,d/72);
      ctx.save(); ctx.fillStyle="#94a3b8";
      ctx.beginPath(); ctx.arc(q.x,q.y,3.5,0,Math.PI*2); ctx.fill(); ctx.restore();
      text(ctx, d+"km", q.x-8, q.y+22, {size:11,color:"#94a3b8",align:"center"});
    });

    // 地名
    ctx.save(); ctx.fillStyle="#64748b";
    ctx.beginPath(); ctx.moveTo(A24.x-9,A24.y+8); ctx.lineTo(A24.x+9,A24.y+8); ctx.lineTo(A24.x+9,A24.y-2);
    ctx.lineTo(A24.x,A24.y-9); ctx.lineTo(A24.x-9,A24.y-2); ctx.closePath(); ctx.fill(); ctx.restore();
    text(ctx,"甲地（山脚）",A24.x,A24.y+26,{size:13,weight:"700",align:"center",color:"#0f172a"});
    star(ctx,B24.x,B24.y-16,8,"#f59e0b");
    text(ctx,"乙地（山顶）",B24.x,B24.y-30,{size:13,weight:"700",align:"center",color:"#0f172a"});

    // 全程 72 千米
    var mid=lerp(A24,B24,0.5);
    text(ctx,"单程 72 千米", mid.x+16, mid.y+30, {size:13,weight:"700",color:"#64748b",align:"center"});

    // 骑车人
    var ang = angOf(A24,B24);
    var pos = lerp(A24,B24,p);
    var nx = -Math.sin(ang), ny = Math.cos(ang)*-1;
    // 法线（朝上）
    var perp = P(-(B24.y-A24.y), (B24.x-A24.x));
    var L = Math.hypot(perp.x,perp.y); perp = P(perp.x/L, perp.y/L);
    if(perp.y>0) perp = P(-perp.x,-perp.y);
    var cx = pos.x + perp.x*20, cy = pos.y + perp.y*20;
    var dir = up?1:-1;

    // 速度箭头
    var ax = pos.x + perp.x*42, ay = pos.y + perp.y*42;
    var ddx = (B24.x-A24.x)/Math.hypot(B24.x-A24.x,B24.y-A24.y)*dir*46;
    var ddy = (B24.y-A24.y)/Math.hypot(B24.x-A24.x,B24.y-A24.y)*dir*46;
    arrow(ctx, ax-ddx*0.5, ay-ddy*0.5, ax+ddx*0.5, ay+ddy*0.5, up?"#f97316":"#2563eb", 3.5, 10);
    text(ctx, spd+" km/h", ax, ay-16, {size:14,weight:"700",align:"center",color: up?"#ea580c":"#1d4ed8"});
    text(ctx, up?"上坡（慢）":"下坡（快）", ax, ay-33, {size:12,weight:"700",align:"center",color: up?"#ea580c":"#1d4ed8"});

    drawBike(ctx,cx,cy,1.35, up?"#f97316":"#2563eb", dir, t*7);
    text(ctx, up?"小明":"小明", cx, cy+22, {size:12,weight:"700",align:"center",color: up?"#ea580c":"#1d4ed8"});

    // 时钟
    box(ctx,648,26,86,52,{fill:"#0f172a",stroke:false,r:10});
    text(ctx,"⌚ 用时",691,46,{size:11,align:"center",color:"#cbd5e1"});
    text(ctx, t.toFixed(1)+" 小时",691,66,{size:15,weight:"700",align:"center",color:"#fff"});

    // 时间条
    var bx=112, bw=536, by=352;
    box(ctx,bx,by,bw,22,{fill:"#eef2f9",stroke:"#dbe3ef",r:11});
    ctx.save();
    roundRect(ctx,bx,by,bw,22,11); ctx.clip();
    ctx.fillStyle="#fed7aa"; ctx.fillRect(bx,by,bw*3/5,22);
    ctx.fillStyle="#bfdbfe"; ctx.fillRect(bx+bw*3/5,by,bw*2/5,22);
    ctx.fillStyle="rgba(15,23,42,.82)"; ctx.fillRect(bx,by,bw*t/5,22);
    ctx.restore();
    for(var i=1;i<5;i++){ ctx.save(); ctx.strokeStyle="rgba(255,255,255,.9)"; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.moveTo(bx+bw*i/5,by+2); ctx.lineTo(bx+bw*i/5,by+20); ctx.stroke(); ctx.restore(); }
    text(ctx,"上坡 3 小时",bx+bw*0.3,by+16,{size:12,weight:"700",align:"center",color:"#7c2d12"});
    text(ctx,"下坡 2 小时",bx+bw*0.8,by+16,{size:12,weight:"700",align:"center",color:"#1e3a8a"});
    text(ctx,"时间条",bx-8,by+16,{size:12,weight:"700",align:"right",color:"#64748b"});

    // 数据条
    text(ctx,"已行路程 "+gone.toFixed(0)+" 千米",112,398,{size:13,weight:"700",color:"#334155"});
    text(ctx,"已用时间 "+t.toFixed(1)+" 小时",320,398,{size:13,weight:"700",color:"#334155",align:"center"});
    text(ctx,"当前速度 "+spd+" km/h",648,398,{size:13,weight:"700",color: up?"#ea580c":"#1d4ed8",align:"right"});

    // 结果
    if(t>=5-1e-6){
      box(ctx,92,24,330,110,{fill:"#fff7ed",stroke:"#fdba74",r:14});
      text(ctx,"全程结束，算一算平均速度",110,48,{size:14,weight:"700",color:"#b45309"});
      text(ctx,"总路程 = 72 + 72 = 144 千米",110,70,{size:13,color:"#7c2d12"});
      text(ctx,"总时间 = 72÷24 + 72÷36 = 3 + 2 = 5 小时",110,90,{size:13,color:"#7c2d12"});
      text(ctx,"平均速度 = 144 ÷ 5 = 28.8 km/h",110,112,{size:15,weight:"700",color:"#dc2626"});
      text(ctx,"✗ (24+36)÷2 = 30 是错的",110,130,{size:12,weight:"700",color:"#b91c1c"});
    }
  },
  readout:function(t){
    var up=t<=3;
    document.getElementById("ro24").innerHTML =
      '<span class="chip '+(up?'o':'b')+'">'+(up?'上坡中':'下坡中')+'</span> '+
      (up? '慢，占了 3 小时' : '快，只占 2 小时') +
      '　·　已行 '+(up?24*t:72+36*(t-3)).toFixed(0)+' 千米';
  }
};

/* ================= 25：相向而行 ================= */
var T25 = 30/11, S25K = 640/2600;
function X25(m){ return 70 + (m+900)*S25K; }
var S25 = {
  W:760, H:426, duration:T25, timeScale:0.42,
  draw:function(ctx,t){
    var ja = 600*t, yb = 500-500*t;
    var d = Math.abs(ja - yb);

    // 公路
    ctx.save();
    ctx.fillStyle="#f1f5f9"; ctx.fillRect(60,120,640,15);
    ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(60,127.5); ctx.lineTo(700,127.5); ctx.stroke();
    ctx.setLineDash([14,14]); ctx.strokeStyle="#e2e8f0"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(60,127.5); ctx.lineTo(700,127.5); ctx.stroke();
    ctx.restore();

    // A / B 标记
    [["A地",0,"#dc2626"],["B地",500,"#2563eb"]].forEach(function(o){
      var x=X25(o[1]);
      ctx.save(); ctx.strokeStyle=o[2]; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.moveTo(x,80); ctx.lineTo(x,140); ctx.stroke(); ctx.restore();
      box(ctx,x-24,58,48,22,{fill:o[2],stroke:false,r:6});
      text(ctx,o[0],x,74,{size:12,weight:"700",align:"center",color:"#fff"});
    });
    bracket(ctx, X25(0), X25(500), 152, "出发时相距 500 米", "#64748b", true);

    // 两人
    var px1=X25(ja), px2=X25(yb);
    drawBike(ctx,px1,120,1.2,"#dc2626",1,t*11);
    drawBike(ctx,px2,120,1.2,"#2563eb",-1,t*11);
    text(ctx,"甲 600米/分",px1,168,{size:12,weight:"700",align:"center",color:"#dc2626"});
    text(ctx,"乙 500米/分",px2,168,{size:12,weight:"700",align:"center",color:"#2563eb"});
    arrow(ctx,px1+16,110,px1+52,110,"#dc2626",2.5,8);
    arrow(ctx,px2-16,110,px2-52,110,"#2563eb",2.5,8);
    text(ctx,"合起来每分钟靠近/拉开 1100 米",(px1+px2)/2,95,{size:12,weight:"700",align:"center",color:"#7c3aed"});

    // 实时距离
    var meet = d<1;
    var col = meet? "#059669" : "#dc2626";
    bracket(ctx, Math.min(px1,px2), Math.max(px1,px2), 184,
            (meet?"相遇啦！相距 0 米":"现在相距 "+d.toFixed(0)+" 米"), col, false);

    // 计时
    box(ctx,640,26,96,50,{fill:"#0f172a",stroke:false,r:10});
    text(ctx,"⌚ 已过",688,44,{size:11,align:"center",color:"#cbd5e1"});
    text(ctx, t.toFixed(2)+" 分",688,66,{size:15,weight:"700",align:"center",color:"#fff"});

    /* ---- 距离—时间 V 形图 ---- */
    var gy0=340, gy1=236, gx0=80, gx1=690;
    function YD(v){ return gy0 - v/2500*(gy0-gy1); }
    function XT(v){ return gx0 + v/T25*(gx1-gx0); }
    box(ctx,64,212,632,152,{fill:"#fbfcfe",stroke:"#e6ebf3",r:12});
    text(ctx,"两人之间的距离随时间变化（V 字形）",76,228,{size:12.5,weight:"700",color:"#475569"});
    // 网格
    ctx.save(); ctx.strokeStyle="#eef2f7"; ctx.lineWidth=1;
    for(var k=0;k<=5;k++){ var yy=gy0-(gy0-gy1)*k/5;
      ctx.beginPath(); ctx.moveTo(gx0,yy); ctx.lineTo(gx1,yy); ctx.stroke();
      text(ctx,(k*500)+"",gx0-8,yy+4,{size:10,align:"right",color:"#94a3b8"}); }
    ctx.restore();
    text(ctx,"米",gx0-8,gy1-8,{size:10,align:"right",color:"#94a3b8"});
    // 轴
    ctx.save(); ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(gx0,gy1-4); ctx.lineTo(gx0,gy0); ctx.lineTo(gx1,gy0); ctx.stroke(); ctx.restore();
    for(var m=0;m<=2;m++){ text(ctx, m+" 分", XT(m), gy0+18, {size:11,align:"center",color:"#94a3b8"}); }
    text(ctx,"时间（分）",gx1,gy0+18,{size:11,align:"right",color:"#94a3b8"});
    // 曲线
    ctx.save(); ctx.strokeStyle="#7c3aed"; ctx.lineWidth=2.8; ctx.lineJoin="round";
    ctx.beginPath();
    for(var i=0;i<=200;i++){ var tt=T25*i/200; if(tt>t) break;
      var v=Math.abs(1100*tt-500); var X=XT(tt), Y=YD(v);
      if(i===0) ctx.moveTo(X,Y); else ctx.lineTo(X,Y); }
    ctx.stroke(); ctx.restore();
    // 目标虚线
    ctx.save(); ctx.setLineDash([5,5]); ctx.strokeStyle="#f59e0b"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(gx0,YD(2500)); ctx.lineTo(gx1,YD(2500)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(XT(T25),gy0); ctx.lineTo(XT(T25),gy1); ctx.stroke(); ctx.restore();
    text(ctx,"2500 米（目标）",gx1-4,YD(2500)-7,{size:11,weight:"700",align:"right",color:"#b45309"});
    // 当前点
    ctx.save(); ctx.fillStyle="#7c3aed";
    ctx.beginPath(); ctx.arc(XT(t),YD(d),6,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=2.5; ctx.stroke(); ctx.restore();
    // 相遇点
    ctx.save(); ctx.fillStyle="#059669";
    ctx.beginPath(); ctx.arc(XT(500/1100),YD(0),5,0,Math.PI*2); ctx.fill(); ctx.restore();
    text(ctx,"相遇",XT(500/1100),YD(0)+22,{size:11,weight:"700",align:"center",color:"#059669"});

    if(t>=T25-1e-6){
      box(ctx,70,372,620,44,{fill:"#ecfdf5",stroke:"#6ee7b7",r:12});
      text(ctx,"✓ 相距正好 2500 米　→　1100 × t − 500 = 2500　→　t = 3000 ÷ 1100 = 30/11 分",
           92,400,{size:14,weight:"700",color:"#047857"});
    }
  },
  readout:function(t){
    var d=Math.abs(1100*t-500), meet=d<1;
    document.getElementById("ro25").innerHTML =
      '<span class="chip '+(meet?'g':(t<500/1100?'r':'b'))+'">'+(meet?'相遇':(t<500/1100?'靠近中':'拉开中'))+'</span> '+
      '相距 '+d.toFixed(0)+' 米　·　'+t.toFixed(2)+' 分';
  }
};

/* ================= 26：猫鼠追及 ================= */
var a26=20, b26=30;                    // AB=20m, BC=30m
var A26=P(120,330), B26=P(300,330);
var D26=P(255,96.17), C26=P(435,96.17);
var E26=P(408,142.94);
function mp26(d){
  if(d<=20) return {x:lerp(A26,B26,d/20).x, y:lerp(A26,B26,d/20).y, ang:angOf(A26,B26)};
  var q=lerp(B26,E26,(d-20)/24); return {x:q.x,y:q.y,ang:angOf(B26,E26)};
}
function cp26(d){
  if(d<=30){ var q1=lerp(A26,D26,d/30); return {x:q1.x,y:q1.y,ang:angOf(A26,D26)}; }
  if(d<=50){ var q2=lerp(D26,C26,(d-30)/20); return {x:q2.x,y:q2.y,ang:angOf(D26,C26)}; }
  var q3=lerp(C26,E26,(d-50)/6); return {x:q3.x,y:q3.y,ang:angOf(C26,E26)};
}
var S26 = {
  W:760, H:410, duration:4, timeScale:0.72,
  draw:function(ctx,t){
    var dm = clamp(11*t,0,44), dc = clamp(14*t,0,56);

    // 平行四边形
    ctx.save();
    ctx.beginPath(); ctx.moveTo(A26.x,A26.y); ctx.lineTo(B26.x,B26.y); ctx.lineTo(C26.x,C26.y);
    ctx.lineTo(D26.x,D26.y); ctx.closePath();
    ctx.fillStyle="#eef2ff"; ctx.fill();
    ctx.strokeStyle="#6366f1"; ctx.lineWidth=3; ctx.lineJoin="round"; ctx.stroke();
    ctx.restore();

    // 路线
    ctx.save(); ctx.setLineDash([7,6]); ctx.lineWidth=3;
    ctx.strokeStyle="#94a3b8";
    ctx.beginPath(); ctx.moveTo(A26.x,A26.y); ctx.lineTo(B26.x,B26.y); ctx.lineTo(E26.x,E26.y); ctx.stroke();
    ctx.strokeStyle="#f59e0b";
    ctx.beginPath(); ctx.moveTo(A26.x,A26.y); ctx.lineTo(D26.x,D26.y); ctx.lineTo(C26.x,C26.y); ctx.lineTo(E26.x,E26.y); ctx.stroke();
    ctx.restore();

    // 顶点
    [["A",A26,6,-26],["B",B26,26,26],["C",C26,10,-14],["D",D26,-14,-14]].forEach(function(o){
      ctx.save(); ctx.fillStyle="#4f46e5";
      ctx.beginPath(); ctx.arc(o[1].x,o[1].y,5.5,0,Math.PI*2); ctx.fill(); ctx.restore();
      text(ctx,o[0],o[1].x+o[2],o[1].y+o[3],{size:15,weight:"700",color:"#3730a3"});
    });
    // E 点
    ctx.save(); ctx.fillStyle="#dc2626";
    ctx.beginPath(); ctx.arc(E26.x,E26.y,6,0,Math.PI*2); ctx.fill(); ctx.restore();
    text(ctx,"E",E26.x+14,E26.y-8,{size:15,weight:"700",color:"#dc2626"});
    // CE = 6
    ctx.save(); ctx.strokeStyle="#dc2626"; ctx.lineWidth=5; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(C26.x,C26.y); ctx.lineTo(E26.x,E26.y); ctx.stroke(); ctx.restore();
    text(ctx,"CE = 6 米",C26.x+24,C26.y+22,{size:12.5,weight:"700",color:"#dc2626"});
    // 边长
    text(ctx,"AB = 20 米",(A26.x+B26.x)/2,A26.y+22,{size:12.5,weight:"700",align:"center",color:"#3730a3"});
    text(ctx,"BC = 30 米",B26.x+42,(B26.y+E26.y)/2+30,{size:12.5,weight:"700",color:"#3730a3"});

    // 动物
    var M=mp26(dm), K=cp26(dc);
    drawCritter(ctx,M.x,M.y,1.15,M.ang,"#64748b","mouse");
    drawCritter(ctx,K.x,K.y,1.15,K.ang,"#f59e0b","cat");
    text(ctx,"老鼠",M.x-4,M.y+26,{size:12,weight:"700",align:"center",color:"#475569"});
    text(ctx,"猫",K.x-4,K.y+26,{size:12,weight:"700",align:"center",color:"#b45309"});

    if(t>=4-1e-6){
      var r=Math.abs(Math.sin(t*6))*10+8;
      ctx.save(); ctx.strokeStyle="#dc2626"; ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(E26.x,E26.y,r+6,0,Math.PI*2); ctx.stroke(); ctx.restore();
      text(ctx,"捉住啦！",E26.x,E26.y-24,{size:14,weight:"700",align:"center",color:"#dc2626"});
    }

    // 右侧数据面板
    box(ctx,470,42,272,190,{fill:"#fafbfe",stroke:"#e6ebf3",r:12});
    text(ctx,"跑过的路程（实时）",486,66,{size:13,weight:"700",color:"#0f172a"});
    text(ctx,"老鼠 = AB + BE",486,92,{size:13,color:"#475569"});
    text(ctx,"= 20 + "+Math.max(0,dm-20).toFixed(0)+" = "+dm.toFixed(0)+" 米",486,112,{size:14,weight:"700",color:"#475569"});
    text(ctx,"猫 = AD + DC + CE",486,138,{size:13,color:"#b45309"});
    var be=Math.max(0,dc-50);
    text(ctx,"= 30 + "+Math.min(20,Math.max(0,dc-30)).toFixed(0)+" + "+be.toFixed(0)+" = "+dc.toFixed(0)+" 米",486,158,{size:14,weight:"700",color:"#b45309"});
    ctx.save(); ctx.strokeStyle="#e6ebf3"; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(486,174); ctx.lineTo(726,174); ctx.stroke(); ctx.restore();
    text(ctx,"速度比 11 : 14　→　路程比 11 : 14",486,196,{size:13,weight:"700",color:"#7c3aed"});
    text(ctx,"猫比老鼠多跑 "+(dc-dm).toFixed(0)+" 米 = 2 × CE",486,220,{size:13,weight:"700",color:"#dc2626"});

    if(t>=4-1e-6){
      box(ctx,470,244,272,152,{fill:"#fff7ed",stroke:"#fdba74",r:12});
      text(ctx,"列式求解",486,268,{size:13,weight:"700",color:"#b45309"});
      text(ctx,"多跑 12 米 = 3 份 → 1 份 = 4 米",486,292,{size:12.5,color:"#7c2d12"});
      text(ctx,"老鼠 44 米，猫 56 米",486,312,{size:12.5,color:"#7c2d12"});
      text(ctx,"AB + BC − 6 = 44",486,334,{size:12.5,color:"#7c2d12"});
      text(ctx,"AB + BC = 50 米",486,354,{size:13,weight:"700",color:"#b45309"});
      text(ctx,"周长 = 2 × 50 = 100 米",486,378,{size:15,weight:"700",color:"#dc2626"});
    }
  },
  readout:function(t){
    document.getElementById("ro26").innerHTML =
      '<span class="chip r">🐭老鼠 '+Math.min(44,11*t).toFixed(0)+' 米</span>'+
      '<span class="chip o">🐱猫 '+Math.min(56,14*t).toFixed(0)+' 米</span>'+
      (t>=4?'<span class="chip g">✓ 猫多跑 12 米</span>':'');
  }
};

/* ================= 27：往返相遇 ================= */
function fold27(u){ var m=((u%4800)+4800)%4800; return m<=2400? m : 4800-m; }
var MT27 = [
  {n:1, t:40/9,  pos:4000/3},
  {n:2, t:40/3,  pos:800},
  {n:3, t:200/9, pos:5600/3},
  {n:4, t:280/9, pos:800/3}
];
var S27 = {
  W:760, H:520, duration:35, timeScale:4.2,
  draw:function(ctx,t){
    var pa = fold27(300*t), pb = fold27(2400-240*t);
    var X = function(p){ return 80 + p/2400*600; };

    // 跑道
    ctx.save();
    ctx.fillStyle="#f1f5f9"; ctx.fillRect(70,86,620,12);
    ctx.strokeStyle="#94a3b8"; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(70,92); ctx.lineTo(690,92); ctx.stroke(); ctx.restore();
    // A B
    [["A 地",0,80],["B 地",2400,690]].forEach(function(o){
      var x=X(o[1]);
      ctx.save(); ctx.strokeStyle="#475569"; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.moveTo(x,60); ctx.lineTo(x,110); ctx.stroke(); ctx.restore();
      box(ctx,x-26,34,52,22,{fill:"#475569",stroke:false,r:6});
      text(ctx,o[0],x,49,{size:12,weight:"700",align:"center",color:"#fff"});
    });
    text(ctx,"全程 2400 米",380,74,{size:12.5,weight:"700",align:"center",color:"#64748b"});

    // 相遇标记（路上）
    MT27.forEach(function(m){
      if(t<m.t) return;
      var x=X(m.pos);
      ctx.save(); ctx.strokeStyle="#059669"; ctx.lineWidth=2.2; ctx.setLineDash([4,4]);
      ctx.beginPath(); ctx.moveTo(x,96); ctx.lineTo(x,132); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle="#059669";
      ctx.beginPath(); ctx.arc(x,138,11,0,Math.PI*2); ctx.fill(); ctx.restore();
      text(ctx,String(m.n),x,142,{size:12,weight:"700",align:"center",color:"#fff"});
      text(ctx, m.pos.toFixed(0)+"m", x, 158, {size:10.5,weight:"700",align:"center",color:"#059669"});
    });

    // 运动员
    var da = (fold27(300*(t+0.02))-fold27(300*t))>=0?1:-1;
    var db = (fold27(2400-240*(t+0.02))-fold27(2400-240*t))>=0?1:-1;
    drawRunner(ctx,X(pa),86,1.15,"#dc2626",da,t*9);
    drawRunner(ctx,X(pb),86,1.15,"#2563eb",db,t*9);
    text(ctx,"甲 300米/分",X(pa),118,{size:11.5,weight:"700",align:"center",color:"#dc2626"});
    text(ctx,"乙 240米/分",X(pb),118,{size:11.5,weight:"700",align:"center",color:"#2563eb"});
    text(ctx,"距A "+pa.toFixed(0)+"m",X(pa),176,{size:11,weight:"700",align:"center",color:"#dc2626"});
    text(ctx,"距A "+pb.toFixed(0)+"m",X(pb),176,{size:11,weight:"700",align:"center",color:"#2563eb"});

    // 计时
    box(ctx,646,26,90,50,{fill:"#0f172a",stroke:false,r:10});
    text(ctx,"⌚ 第",691,44,{size:11,align:"center",color:"#cbd5e1"});
    text(ctx,t.toFixed(1)+" 分",691,66,{size:15,weight:"700",align:"center",color:"#fff"});

    /* ---- 位置—时间 折线图 ---- */
    var gx0=80, gx1=690, gyA=470, gyB=214;   // gyA: 0米 ; gyB: 2400米
    function XT(v){ return gx0 + v/35*(gx1-gx0); }
    function YP(v){ return gyA - v/2400*(gyA-gyB); }
    box(ctx,64,196,632,296,{fill:"#fbfcfe",stroke:"#e6ebf3",r:12});
    text(ctx,"位置—时间图（折线的交点 = 相遇）",76,214,{size:12.5,weight:"700",color:"#475569"});
    ctx.save(); ctx.strokeStyle="#eef2f7"; ctx.lineWidth=1;
    for(var k=0;k<=4;k++){ var vv=k*600, yy=YP(vv);
      ctx.beginPath(); ctx.moveTo(gx0,yy); ctx.lineTo(gx1,yy); ctx.stroke();
      text(ctx,vv+"",gx0-8,yy+4,{size:10,align:"right",color:"#94a3b8"}); }
    for(var m2=0;m2<=35;m2+=5){ var xx=XT(m2);
      ctx.beginPath(); ctx.moveTo(xx,gyB); ctx.lineTo(xx,gyA); ctx.stroke();
      text(ctx,m2+"",xx,gyA+16,{size:10,align:"center",color:"#94a3b8"}); }
    ctx.restore();
    text(ctx,"位置（距A 米）",gx0-8,gyB-10,{size:10,align:"right",color:"#94a3b8"});
    text(ctx,"时间（分）",gx1,gyA+16,{size:10,align:"right",color:"#94a3b8"});
    ctx.save(); ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(gx0,gyB-4); ctx.lineTo(gx0,gyA); ctx.lineTo(gx1,gyA); ctx.stroke(); ctx.restore();

    // 折线
    [[ "#dc2626", function(tt){return fold27(300*tt);} ],
     [ "#2563eb", function(tt){return fold27(2400-240*tt);} ]].forEach(function(ser){
      ctx.save(); ctx.strokeStyle=ser[0]; ctx.lineWidth=2.6; ctx.lineJoin="round";
      ctx.beginPath();
      for(var i=0;i<=1400;i++){ var tt=35*i/1400; if(tt>t) break;
        var X0=XT(tt), Y0=YP(ser[1](tt));
        if(i===0) ctx.moveTo(X0,Y0); else ctx.lineTo(X0,Y0); }
      ctx.stroke(); ctx.restore();
    });
    // 35 分钟竖线
    ctx.save(); ctx.setLineDash([5,5]); ctx.strokeStyle="#f59e0b"; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(XT(35),gyA); ctx.lineTo(XT(35),gyB); ctx.stroke(); ctx.restore();
    text(ctx,"停止",XT(35)-4,gyB+2,{size:11,weight:"700",align:"right",color:"#b45309"});

    // 交点
    MT27.forEach(function(m){
      if(t<m.t) return;
      var X0=XT(m.t), Y0=YP(m.pos);
      var isBest = (m.n===4);
      ctx.save();
      ctx.fillStyle= isBest? "#059669" : "#fff";
      ctx.strokeStyle= isBest? "#059669" : "#334155"; ctx.lineWidth=2.6;
      ctx.beginPath(); ctx.arc(X0,Y0,isBest?9:7,0,Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.restore();
      text(ctx,String(m.n),X0,Y0+4,{size:11,weight:"700",align:"center",color: isBest?"#fff":"#334155"});
      if(isBest){
        box(ctx,X0-72,Y0-52,72,30,{fill:"#ecfdf5",stroke:"#6ee7b7",r:8});
        text(ctx,"第4次 · 最近！",X0-36,Y0-32,{size:11.5,weight:"700",align:"center",color:"#047857"});
      }
    });
    // 当前点
    ctx.save();
    ctx.fillStyle="#dc2626"; ctx.beginPath(); ctx.arc(XT(t),YP(pa),5.5,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle="#2563eb"; ctx.beginPath(); ctx.arc(XT(t),YP(pb),5.5,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.stroke();
    ctx.restore();
    // 图例
    text(ctx,"—— 甲",gx1-96,gyB+2,{size:11.5,weight:"700",color:"#dc2626"});
    text(ctx,"—— 乙",gx1-40,gyB+2,{size:11.5,weight:"700",color:"#2563eb"});
  },
  readout:function(t){
    var done = MT27.filter(function(m){return t>=m.t;});
    document.getElementById("ro27").innerHTML =
      '<span class="chip r">第 '+t.toFixed(1)+' 分</span>已相遇 '+
      '<b style="color:#059669">'+done.length+'</b> 次';
    var rows='<table class="mini"><tr><th>次数</th><th>相遇时刻</th><th>距 A 地</th></tr>';
    MT27.forEach(function(m){
      var got = t>=m.t;
      rows += '<tr'+(m.n===4&&got?' class="hi"':'')+'><td>第 '+m.n+' 次</td><td>'+
        (got? m.t.toFixed(2)+' 分（'+(m.t*60).toFixed(0)+' 秒）':'—')+'</td><td>'+
        (got? m.pos.toFixed(1)+' 米':'—')+'</td></tr>';
    });
    rows += '</table>';
    if(done.length===4){
      rows += '<div style="font-size:13.5px;color:#059669;font-weight:700;margin-top:8px;">'+
              '35 分钟只够相遇 4 次（第 5 次要等到 40 分钟），其中第 4 次距 A 最近，只有 800/3 ≈ 266.7 米。</div>';
    }
    document.getElementById("ro27b").innerHTML = rows;
  }
};

/* ================= 28：环形跑道 ================= */
var C28 = P(232,232), R28 = 150;
var v28 = 30;
function angAt(d){ return -Math.PI/2 + d/400*2*Math.PI; }
function arcPt(cx,cy,r,a){ return P(cx+r*Math.cos(a), cy+r*Math.sin(a)); }
var S28 = {
  W:760, H:566, duration:9, timeScale:1.35,
  draw:function(ctx,t){
    var v=v28, u=80-v;
    var ph = t<=5? 1 : 2;
    var M1 = 5*v, M2 = 4*(v+10);
    var dA, dB;
    if(ph===1){ dA = v*t; dB = u*t; }
    else { dA = (v+10)*(t-5); dB = (u+10)*(t-5); }

    // 跑道
    ctx.save();
    ctx.strokeStyle="#e2e8f0"; ctx.lineWidth=22;
    ctx.beginPath(); ctx.arc(C28.x,C28.y,R28,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.arc(C28.x,C28.y,R28+11,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(C28.x,C28.y,R28-11,0,Math.PI*2); ctx.stroke();
    ctx.restore();
    text(ctx,"环形跑道 周长 400 千米",C28.x,C28.y-4,{size:13,weight:"700",align:"center",color:"#94a3b8"});
    text(ctx,"（相背而行）",C28.x,C28.y+16,{size:12,align:"center",color:"#cbd5e1"});

    // 起点 O
    var O = arcPt(C28.x,C28.y,R28,-Math.PI/2);
    ctx.save(); ctx.fillStyle="#0f172a";
    ctx.beginPath(); ctx.arc(O.x,O.y,6,0,Math.PI*2); ctx.fill(); ctx.restore();
    text(ctx,"起点 O",O.x,O.y-14,{size:12,weight:"700",align:"center",color:"#0f172a"});

    // 已走过的弧（甲方向）
    ctx.save();
    ctx.strokeStyle="rgba(220,38,38,.45)"; ctx.lineWidth=6; ctx.lineCap="round";
    ctx.beginPath(); ctx.arc(C28.x,C28.y,R28,-Math.PI/2, -Math.PI/2+dA/400*2*Math.PI); ctx.stroke();
    ctx.restore();

    // 两车
    var aA = angAt(dA), aB = -Math.PI/2 - dB/400*2*Math.PI;
    var pA = arcPt(C28.x,C28.y,R28,aA), pB = arcPt(C28.x,C28.y,R28,aB);
    drawCar(ctx,pA.x,pA.y,aA+Math.PI/2,1,"#dc2626");
    drawCar(ctx,pB.x,pB.y,aB-Math.PI/2,1,"#2563eb");
    text(ctx,"甲",pA.x+(pA.x-C28.x)*0.2,pA.y+(pA.y-C28.y)*0.2+5,{size:12,weight:"700",align:"center",color:"#dc2626"});
    text(ctx,"乙",pB.x+(pB.x-C28.x)*0.2,pB.y+(pB.y-C28.y)*0.2+5,{size:12,weight:"700",align:"center",color:"#2563eb"});

    // M1
    if(t>=5){
      var p1 = arcPt(C28.x,C28.y,R28,angAt(M1));
      ctx.save(); ctx.fillStyle="#f59e0b"; ctx.strokeStyle="#fff"; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.arc(p1.x,p1.y,9,0,Math.PI*2); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx,"M₁",p1.x+(p1.x-C28.x)*0.22,p1.y+(p1.y-C28.y)*0.22+5,{size:12,weight:"700",align:"center",color:"#b45309"});
    }
    // M2 + 高亮弧
    if(t>=9-1e-6){
      var s = Math.min(M1,M2), e = Math.max(M1,M2);
      ctx.save(); ctx.strokeStyle="#059669"; ctx.lineWidth=9; ctx.lineCap="butt";
      ctx.beginPath(); ctx.arc(C28.x,C28.y,R28,angAt(s),angAt(e)); ctx.stroke(); ctx.restore();
      var p2 = arcPt(C28.x,C28.y,R28,angAt(M2));
      ctx.save(); ctx.fillStyle="#059669"; ctx.strokeStyle="#fff"; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.arc(p2.x,p2.y,9,0,Math.PI*2); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx,"M₂",p2.x+(p2.x-C28.x)*0.22,p2.y+(p2.y-C28.y)*0.22+5,{size:12,weight:"700",align:"center",color:"#047857"});
    }

    // 计时
    box(ctx,60,26,110,54,{fill:"#0f172a",stroke:false,r:10});
    text(ctx, ph===1? "第 1 次（原速）":"第 2 次（提速）",115,46,{size:11,weight:"700",align:"center",color:"#cbd5e1"});
    text(ctx, (ph===1? t : t-5).toFixed(1)+" 小时（共 "+ (ph===1?5:4) +"h）",115,68,{size:11.5,weight:"700",align:"center",color:"#fff"});

    /* ---- 右侧面板 ---- */
    box(ctx,428,42,320,352,{fill:"#fafbfe",stroke:"#e6ebf3",r:12});
    text(ctx,"数量关系",446,68,{size:14,weight:"700",color:"#0f172a"});
    var y=96;
    function line(s1,s2,c,w){ text(ctx,s1,446,y,{size:13,color:c||"#475569",weight:w||"400"});
      if(s2) text(ctx,s2,730,y,{size:13,color:c||"#0f172a",weight:w||"700",align:"right"}); y+=24; }
    line("速度和 = 400 ÷ 5","80 千米/时");
    line("甲车原速 v", v+" 千米/时","#dc2626","700");
    line("乙车原速 80 − v", (80-v)+" 千米/时","#2563eb","700");
    y+=6;
    ctx.save(); ctx.strokeStyle="#e6ebf3"; ctx.beginPath(); ctx.moveTo(446,y-14); ctx.lineTo(730,y-14); ctx.stroke(); ctx.restore();
    line("① 原速跑 5 小时相遇","","","400");
    line("　甲走了 5v", (5*v)+" 千米","#dc2626","700");
    y+=6;
    line("② 各加 10 → 速度和 100","4 小时相遇");
    line("　甲走了 4(v+10)", M2+" 千米","#dc2626","700");
    y+=6;
    ctx.save(); ctx.strokeStyle="#e6ebf3"; ctx.beginPath(); ctx.moveTo(446,y-14); ctx.lineTo(730,y-14); ctx.stroke(); ctx.restore();
    var gap = Math.abs(M1-M2);
    line("两个相遇点相距 |v − 40|", gap+" 千米", gap===3? "#059669":"#dc2626","700");
    y+=8;
    if(gap===3){
      box(ctx,446,y-14,284,72,{fill:"#ecfdf5",stroke:"#6ee7b7",r:10});
      text(ctx,"✓ 正好 3 千米，符合题意！",462,y+8,{size:13.5,weight:"700",color:"#047857"});
      text(ctx,"甲车 = "+v+" 千米/时，乙车 = "+(80-v)+" 千米/时",462,y+32,{size:13,weight:"700",color:"#059669"});
      text(ctx,"乙比甲快 ✓（"+(80-v)+" > "+v+"）",462,y+54,{size:12,color:"#065f46"});
    } else {
      box(ctx,446,y-14,284,48,{fill:"#fef2f2",stroke:"#fecaca",r:10});
      text(ctx, gap>3? "相距 "+(gap-3)+" 千米，偏大 → 调大 v" : "相距 "+(3-gap)+" 千米，偏小 → 调小 v",
           462,y+8,{size:13,weight:"700",color:"#b91c1c"});
      text(ctx,"拖动滑块，试试 v = 37",462,y+30,{size:12.5,color:"#991b1b"});
    }

    /* ---- 底部放大镜：把相遇点附近拉直 ---- */
    var lo=(M1+M2)/2-15, hi=lo+30;
    var sx=function(d){ return 92 + (d-lo)/(hi-lo)*576; };
    box(ctx,64,408,632,148,{fill:"#fbfcfe",stroke:"#e6ebf3",r:12});
    text(ctx,"把跑道展开拉直，放大看两个相遇点（单位：千米，从起点 O 沿甲的方向量）",
         80,428,{size:12.5,weight:"700",color:"#475569"});
    var ly=528;
    // 差距括号
    bracket(ctx, sx(Math.min(M1,M2)), sx(Math.max(M1,M2)), 456,
            "两个相遇点相距 "+gap+" 千米（题目要求 3 千米）", gap===3?"#059669":"#dc2626", true);
    // M1 / M2 竖标（上下错开，避免文字重叠）
    ctx.save(); ctx.lineWidth=3; ctx.lineCap="round";
    ctx.strokeStyle="#f59e0b"; ctx.beginPath(); ctx.moveTo(sx(M1),506); ctx.lineTo(sx(M1),530); ctx.stroke();
    ctx.strokeStyle="#059669"; ctx.beginPath(); ctx.moveTo(sx(M2),506); ctx.lineTo(sx(M2),530); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.fillStyle="#f59e0b"; ctx.beginPath(); ctx.arc(sx(M1),512,6,0,Math.PI*2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.fillStyle="#059669"; ctx.beginPath(); ctx.arc(sx(M2),512,6,0,Math.PI*2); ctx.fill(); ctx.restore();
    text(ctx,"M₁ 第一次 = 5v = "+M1+" 千米",sx(M1),494,{size:12,weight:"700",align:"center",color:"#b45309"});
    text(ctx,"M₂ 第二次 = 4(v+10) = "+M2+" 千米",sx(M2),476,{size:12,weight:"700",align:"center",color:"#047857"});
    // 刻度尺
    ctx.save(); ctx.strokeStyle="#cbd5e1"; ctx.lineWidth=3; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(92,ly); ctx.lineTo(668,ly); ctx.stroke(); ctx.restore();
    var start=Math.ceil(lo/5)*5;
    for(var kk=start; kk<=hi; kk+=5){
      var xx=sx(kk);
      ctx.save(); ctx.strokeStyle="#94a3b8"; ctx.lineWidth=1.4;
      ctx.beginPath(); ctx.moveTo(xx,ly); ctx.lineTo(xx,ly+7); ctx.stroke(); ctx.restore();
      text(ctx,kk+"",xx,ly+22,{size:11,align:"center",color:"#94a3b8"});
    }
  },
  readout:function(t){
    var v=v28, gap=Math.abs(5*v-(4*(v+10)));
    document.getElementById("ro28").innerHTML =
      '<span class="chip r">甲 '+v+'</span><span class="chip b">乙 '+(80-v)+'</span>'+
      '<span class="chip '+(gap===3?'g':'o')+'">相距 '+gap+' 千米</span>'+
      (t>=5?'（第二次演示中）':'（第一次演示中）');
  }
};

/* ================= 初始化 ================= */

  function ensureShim(id, host){
    host = host || document.body;
    function need(rid, tag, attrs){
      var el = document.getElementById(rid);
      if(el) return el;
      el = document.createElement(tag || "div");
      el.id = rid;
      if(attrs) Object.keys(attrs).forEach(function(k){ el.setAttribute(k, attrs[k]); });
      host.appendChild(el);
      return el;
    }
    need("ro"+id);
    need("ro"+id+"b");
    need("sp"+id, "input", {type:"range", min:"0.3", max:"2", step:"0.1", value:"1"});
    need("v28", "input", {type:"range", min:"20", max:"39", step:"1", value:"30"});
    need("vlab28");
    [].forEach.call(document.querySelectorAll('[data-play="'+id+'"],[data-reset="'+id+'"]'), function(n){ n.remove(); });
    var play = document.createElement("button");
    play.setAttribute("data-play", id);
    play.type = "button";
    play.style.display = "none";
    host.appendChild(play);
    var reset = document.createElement("button");
    reset.setAttribute("data-reset", id);
    reset.type = "button";
    reset.style.display = "none";
    host.appendChild(reset);
    return { play: play, reset: reset, sp: document.getElementById("sp"+id) };
  }
  function mount(id, canvas, opts){
    opts = opts || {};
    id = String(id);
    var map = { "24":S24, "25":S25, "26":S26, "27":S27, "28":S28 };
    var cfg = map[id];
    if(!cfg || !canvas) return null;
    canvas.id = "cv" + id;
    var shim = ensureShim(id, opts.host || canvas.parentNode);
    if(players[id]){ try{ players[id].stop(); }catch(err){} }
    var api = makePlayer(id, cfg);
    api.fit();
    return {
      api: api,
      play: function(){ shim.play.click(); },
      pause: function(){ if(players[id]) players[id].stop(); },
      reset: function(){ shim.reset.click(); },
      setSpeed: function(v){ shim.sp.value = v; shim.sp.dispatchEvent(new Event("input")); },
      fit: function(){ api.fit(); }
    };
  }
  return {
    mount: mount,
    players: players,
    setV28: function(v){
      v28 = v;
      var lab = document.getElementById("vlab28");
      if(lab) lab.textContent = v;
      var inp = document.getElementById("v28");
      if(inp) inp.value = v;
      if(players["28"]) players["28"].render();
    }
  };
})();
