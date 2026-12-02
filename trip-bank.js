/* 行程题 Q24～Q28 — 内容来自行程问题动画演示.html / _extract_problems.md */
window.TRIP_BANK = {
  "24": {
    id: "24",
    no: 24,
    nav: "平均速度",
    tag: "平均速度 ≠ 速度的平均值",
    title: "上坡下坡的平均速度",
    problem: "从甲地到乙地是一段坡路，小明骑自行车<b>上坡速度是 24 km/h</b>，<b>下坡速度是 36 km/h</b>，则小明上坡和下坡的平均速度是______ km/h。",
    answer: "28.8 km/h（不是 (24+36)÷2 = 30）",
    hasAnim: true,
    animType: "trip",
    facts: [
      { k: "已知", v: "上坡 24 km/h，下坡 36 km/h；去程与回程为同一段坡路，路程相等；题未给坡长。" },
      { k: "所求", v: "上坡、下坡合在一起全程的平均速度。" },
      { k: "易混", v: "平均速度 ≠ 两个速度的算术平均；只有两段用时相同才能直接 (v₁+v₂)÷2。" }
    ],
    steps: [
      {
        t: "读题",
        lead: "题没写坡有多长——可以设一段方便计算的公倍数路程。先盯住：求的是「整趟」的平均速度。",
        html:
          '<div class="paras"><p>去程上坡、回程下坡（或先到山顶再下来），<b>两段路程相等</b>，但速度快慢不同，<b>用时不同</b>。</p></div>' +
          '<div class="call"><span>关系</span><strong>平均速度 = 总路程 ÷ 总时间</strong></div>'
      },
      {
        t: "看动画",
        lead: "动画里先慢后快：上坡刻度走得慢、下坡走得快，时间条上 3 小时 + 2 小时一目了然。",
        showAnim: true,
        html:
          '<div class="paras"><p>观察：上坡花的时间更长，所以平均速度会被「拉」向慢的那一侧，不会停在 24 与 36 的正中间。</p></div>' +
          '<div class="call"><span>提示</span><strong>设甲乙相距 72 km（24 与 36 的最小公倍数），便于算时间。</strong></div>'
      },
      {
        t: "推演",
        lead: "设一段坡 72 km，分别求时间，再算总路程与总时间。",
        html:
          '<div class="eq">上坡时间 = 72 ÷ 24 = 3（小时）</div>' +
          '<div class="eq">下坡时间 = 72 ÷ 36 = 2（小时）</div>' +
          '<div class="eq">总路程 = 72 + 72 = 144（km）　总时间 = 3 + 2 = 5（小时）</div>' +
          '<div class="eq">平均速度 = 144 ÷ 5 = <span class="res">28.8</span>（km/h）</div>' +
          '<div class="paras"><p class="warn">错解：(24+36)÷2 = 30。上坡用时更长，28.8 &lt; 30。</p></div>'
      },
      {
        t: "本质",
        lead: "口诀：平均速度看总路程和总时间；只有时间相等时，才能把两个速度直接平均。",
        html:
          '<div class="call"><span>本质</span><strong>用时长的那段在平均值里「权重」更大，平均值会被拽向慢速一侧。</strong></div>' +
          '<div class="ans"><span>ANSWER</span><strong>28.8 km/h</strong></div>'
      }
    ]
  },
  "25": {
    id: "25",
    no: 25,
    nav: "相向而行",
    tag: "相遇前：距离变小 → 相遇后：距离变大",
    title: "相向而行后越走越远",
    problem: "在一条笔直的公路上，有两个骑车人从<b>相差 500 米</b>的 A、B 两地同时<b>相向</b>出发。甲从 A 地出发，每分钟行驶 <b>600 米</b>；乙从 B 地出发，每分钟行驶 <b>500 米</b>。经过______分钟两人相距 <b>2500 米</b>。",
    answer: "30/11 分钟（约 2.73 分，即 2 又 8/11 分）",
    hasAnim: true,
    animType: "trip",
    facts: [
      { k: "已知", v: "A、B 相距 500 米；相向；甲 600 米/分，乙 500 米/分。" },
      { k: "所求", v: "几分钟后两人相距 2500 米（不是相遇时刻）。" },
      { k: "易混", v: "2500 米时两人早已相遇；距离图象是 V 字形，最低点为 0。" }
    ],
    steps: [
      {
        t: "读题",
        lead: "「相距 2500 米」说明两人已经擦肩而过，正在越走越远。",
        html:
          '<div class="paras"><p>相向 → 距离先变小到 <b>0</b>（相遇），相遇后继续各走各的 → 距离再变大。</p></div>' +
          '<div class="call"><span>关系</span><strong>每分钟靠近或拉开的量 = 速度和 = 600 + 500 = 1100（米/分）</strong></div>'
      },
      {
        t: "看动画",
        lead: "下边折线是距离—时间图：先陡降到 0，再爬到 2500 米，整体像 V 字。",
        showAnim: true,
        html:
          '<div class="paras"><p>播放时看两车相向会合，再背向拉开；读数区会显示当前相距多少米。</p></div>'
      },
      {
        t: "推演",
        lead: "从相距 500 变到相距 2500，距离的总变化量要算上「先靠近的那段」。",
        html:
          '<div class="eq">总变化量 = 先靠近 500 米（相遇）+ 再拉开 2500 米 = 3000（米）</div>' +
          '<div class="eq">时间 = 3000 ÷ 1100 = <span class="res">30/11</span>（分钟）</div>' +
          '<div class="eq">方程：设 t 分钟后相距 2500 米 → 1100 × t − 500 = 2500 → t = 3000 ÷ 1100 = 30/11</div>'
      },
      {
        t: "本质",
        lead: "相向全程都在以速度和改变间距；相遇只是距离为 0 的一刻，公式不用分段。",
        html:
          '<div class="call"><span>本质</span><strong>遇前遇后每分钟变化量都是速度和；列式用「1100t 与起点间距 500」对齐。</strong></div>' +
          '<div class="ans"><span>ANSWER</span><strong>30/11 分钟</strong></div>'
      }
    ]
  },
  "26": {
    id: "26",
    no: 26,
    nav: "猫鼠追及",
    tag: "比速度 → 比路程 → 差 2 个 CE",
    title: "平行四边形上的猫鼠追及",
    problem: "一只老鼠沿着平行四边形 <b>A → B → C</b> 的方向逃跑，同时一只猫也从 A 点出发沿着 <b>A → D → C</b> 的方向追捕，结果在 <b>BC 边上的 E 点</b>捉住老鼠。已知老鼠的速度是猫的 <b>11/14</b>，且 <b>CE 长 6 米</b>，求平行四边形的周长。",
    answer: "周长 100 米",
    hasAnim: true,
    animType: "trip",
    facts: [
      { k: "已知", v: "鼠路线 A→B→C，猫路线 A→D→C，同起点同时出发，在 BC 上 E 点相遇；鼠速 : 猫速 = 11 : 14；CE = 6 米。" },
      { k: "所求", v: "平行四边形周长。" },
      { k: "易混", v: "不必求出每条边长；路程差只与 CE 有关，a、b 可整体代换。" }
    ],
    steps: [
      {
        t: "读题",
        lead: "设 AB = CD = a，AD = BC = b，把两只动物各自走过的折线路程写清楚。",
        html:
          '<div class="eq">老鼠走：AB + BE = a + (b − 6)</div>' +
          '<div class="eq">猫　走：AD + DC + CE = b + a + 6</div>'
      },
      {
        t: "看动画",
        lead: "平行四边形上两条路线同时动；捉住时猫比鼠多跑的路程会在画面上标出来。",
        showAnim: true,
        html:
          '<div class="paras"><p>注意 CE = 6 米：猫多走的路正好是 <b>2 × CE = 12 米</b>（去程多一个 CE、回程思路体现在路程差上）。</p></div>'
      },
      {
        t: "推演",
        lead: "先路程差，再速度比，最后求 a + b。",
        html:
          '<div class="eq">猫 − 鼠 = (a+b+6) − (a+b−6) = 12（米）= 2 × CE</div>' +
          '<div class="eq">同一段时间，路程比 = 速度比 = 11 : 14，相差 3 份 → 3 份 = 12 米 → 1 份 = 4 米</div>' +
          '<div class="eq">老鼠路程 = 11 × 4 = 44（米）→ a + b − 6 = 44 → a + b = 50（米）</div>' +
          '<div class="eq">周长 = 2 × (a + b) = 2 × 50 = <span class="res">100</span>（米）</div>'
      },
      {
        t: "本质",
        lead: "追及在同时间下比路程；折线总长可整体消元，只留边长和。",
        html:
          '<div class="call"><span>本质</span><strong>路程差由路线差决定（此处 2 个 CE）；再用速度比份数解出 a+b。</strong></div>' +
          '<div class="ans"><span>ANSWER</span><strong>100 米</strong></div>'
      }
    ]
  },
  "27": {
    id: "27",
    no: 27,
    nav: "往返相遇",
    tag: "折线（位置—时间）图 + 相遇规律",
    title: "往返长跑，第几次相遇离 A 最近",
    problem: "A、B 两地相距 <b>2400 米</b>，甲从 A 地、乙从 B 地同时出发，在 AB 两地<b>往返长跑</b>，甲每分钟跑 <b>300 米</b>，乙每分钟跑 <b>240 米</b>，<b>35 分钟</b>后停止。甲、乙在第几次相遇距 A 最近？",
    answer: "第 4 次相遇距 A 最近，距 A 地 800/3 米（约 266.7 米）",
    hasAnim: true,
    animType: "trip",
    facts: [
      { k: "已知", v: "全程 2400 米；甲 300 米/分，乙 240 米/分；往返跑；35 分钟后停止。" },
      { k: "所求", v: "第几次相遇时，相遇点离 A 最近。" },
      { k: "易混", v: "第 1 次相遇合走 1 个全程；之后每次再相遇要合走 2 个全程；位置要用折返算距 A。" }
    ],
    steps: [
      {
        t: "读题",
        lead: "往返相遇有规律：第一次 1 个全程，以后每多相遇一次再多合走 2 个全程。",
        html:
          '<div class="eq">第 1 次相遇时间 t₁ = 2400 ÷ (300+240) = 2400 ÷ 540 = 40/9（分）</div>' +
          '<div class="eq">第 n 次相遇时刻 tₙ = [2400 + (n−1) × 4800] ÷ 540</div>' +
          '<div class="call"><span>折返</span><strong>距 A 位置：跑出距离对 4800（两全程）取余，超过 2400 则折返。</strong></div>'
      },
      {
        t: "看动画",
        lead: "跑道折线与下方位置—时间图上的交点，对应各次相遇；第 4 次交点距 A 最近。",
        showAnim: true,
        html:
          '<div class="paras"><p>甲、乙折线每相交一次就是一次相遇；动画会在交点旁标次第。</p></div>'
      },
      {
        t: "推演",
        lead: "依次算前 4 次相遇时刻与距 A，并检验 35 分钟内能碰几次。",
        html:
          '<div class="paras"><p>两人速度和 540 米/分；每次相遇后多合走 4800 米。</p></div>' +
          '<div class="eq">' +
          '<table style="border-collapse:collapse;width:100%;font-size:14px;line-height:1.6;">' +
          '<tr><th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">次数</th>' +
          '<th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">时间（分）</th>' +
          '<th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">甲共跑（米）</th>' +
          '<th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">距 A</th></tr>' +
          '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;">第 1 次</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">40/9 ≈ 4.44</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">1333.3</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">1333.3 米</td></tr>' +
          '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;">第 2 次</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">40/3 ≈ 13.33</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">4000</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">800 米</td></tr>' +
          '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;">第 3 次</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">200/9 ≈ 22.22</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">6666.7</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;">1866.7 米</td></tr>' +
          '<tr><td style="border:1px solid #cbd5e1;padding:6px 8px;background:#fff7ed;">第 4 次</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;background:#fff7ed;">280/9 ≈ 31.11</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;background:#fff7ed;">9333.3</td>' +
          '<td style="border:1px solid #cbd5e1;padding:6px 8px;background:#fff7ed;"><span class="res">800/3 ≈ 266.7 米 ✓</span></td></tr>' +
          '</table></div>' +
          '<div class="eq">第 5 次需 40 分 &gt; 35 分，故 35 分钟内仅相遇 <span class="res">4 次</span>；其中第 4 次距 A 最近。</div>'
      },
      {
        t: "本质",
        lead: "往返相遇次数由「时间内合走几个全程」决定；最近点要逐次算距 A，不能只看第一次。",
        html:
          '<div class="call"><span>本质</span><strong>相遇时刻按合走路程递增；每人位置用折返函数 fold 方能和跑道对齐。</strong></div>' +
          '<div class="ans"><span>ANSWER</span><strong>第 4 次；距 A 800/3 米（约 266.7 米）</strong></div>'
      }
    ]
  },
  "28": {
    id: "28",
    no: 28,
    nav: "环形跑道",
    tag: "拖动滑块，自己「试」出答案",
    title: "环形跑道，提速后相遇点移动了 3 千米",
    problem: "甲、乙两车绕周长为 <b>400 千米</b>的环形跑道行驶，它们从同一地点同时出发，<b>相背而行</b>，<b>5 小时</b>相遇。如果两车每小时<b>各加快 10 千米</b>，那么相遇点距前一次相遇点 <b>3 千米</b>。已知<b>乙车比甲车快</b>，求原来甲车每小时行多少千米？",
    answer: "甲车原来 37 km/h（乙车 43 km/h）",
    hasAnim: true,
    animType: "trip",
    facts: [
      { k: "已知", v: "周长 400 km；同点相背出发；原速 5 小时相遇；各提速 10 km/h 后相遇点前移 3 km；乙比甲快。" },
      { k: "所求", v: "甲车原速 v（km/h）。" },
      { k: "易混", v: "环形相背相遇：速度和 = 周长 ÷ 时间；相遇点移动看甲（或乙）各跑的路程差。" }
    ],
    steps: [
      {
        t: "读题",
        lead: "先由第一次相遇定速度和，再比较两次相遇时甲走过的弧长差。",
        html:
          '<div class="eq">原速时速度和 = 400 ÷ 5 = 80（km/h）→ 设甲 = v，乙 = 80 − v（乙更快 ⇒ v &lt; 40）</div>' +
          '<div class="eq">提速后速度和 = 80 + 20 = 100，相遇时间 = 400 ÷ 100 = 4（小时）</div>'
      },
      {
        t: "看动画",
        lead: "环道演示原速 5 小时与提速 4 小时两段相遇点 M₁、M₂，以及两者沿跑道相距多少。",
        showAnim: true,
        html:
          '<div class="paras"><p>可把 <b>甲车原速 v</b> 滑块拖到不同数值试看两次相遇点间距；拖到 37 时正好相差 3 千米（Studio 会提供该滑块，不播放也可即时预览）。</p></div>' +
          '<div class="call"><span>关系</span><strong>第一次甲走 5v；第二次甲走 4(v+10)。两点相距 |5v − (4v+40)|。</strong></div>'
      },
      {
        t: "推演",
        lead: "列相遇点距离方程，并结合乙比甲快舍根。",
        html:
          '<div class="eq">M₁：甲跑了 5v（km）</div>' +
          '<div class="eq">M₂：甲跑了 4(v + 10) = 4v + 40（km）</div>' +
          '<div class="eq">|5v − (4v + 40)| = |v − 40| = 3</div>' +
          '<div class="eq">v &lt; 40 ⇒ 40 − v = 3 → <span class="res">v = 37</span>（舍 v = 43，否则甲比乙快，与题意矛盾）</div>' +
          '<div class="eq">验算：原速甲 37、乙 43，5 小时甲走 185 km；提速后 47、53，4 小时甲走 188 km → 188 − 185 = 3 km ✓</div>'
      },
      {
        t: "本质",
        lead: "环形相背相遇看速度和；相遇点平移量由同一人两次路程的差决定。",
        html:
          '<div class="call"><span>本质</span><strong>先定时间和速度关系，再用「一人路程差 = 题给位移」锁定未知数。</strong></div>' +
          '<div class="ans"><span>ANSWER</span><strong>37 km/h</strong></div>'
      }
    ]
  }
};