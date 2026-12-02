/* math-studio 题库目录
 * 七大模块：计算、计数、几何、应用题、行程、组合、数论
 * 全部进入 studio 新模板
 */
window.CATALOG = [
  {
    id: "jisuan",
    name: "计算",
    brief: "速算巧算、数列数表、分数小数运算。",
    groups: []
  },
  {
    id: "jishu",
    name: "计数",
    brief: "枚举、加乘原理、排列组合入门。",
    groups: [
      {
        name: "有序枚举",
        items: [
          { no: 7, title: "第 60 个数是多少", tip: "从最大和倒着去掉", href: "studio.html?id=7", badge: "studio" }
        ]
      }
    ]
  },
  {
    id: "jihe",
    name: "几何",
    brief: "平面图形、等积变形、立体与容积。",
    groups: [
      {
        name: "平面几何",
        items: [
          { no: 6, title: "面积不变，形状怎么变", tip: "辅助线找相等面积", href: "studio.html?id=6", badge: "studio" }
        ]
      },
      {
        name: "立体几何",
        items: [
          { no: 11, title: "水面上涨，杯子有多大", tip: "上升那段对应空着的部分", href: "studio.html?id=11", badge: "studio" },
          { no: 13, title: "瓶子倒过来之后", tip: "水体积不变", href: "studio.html?id=13", badge: "studio" }
        ]
      }
    ]
  },
  {
    id: "yingyong",
    name: "应用题",
    brief: "和差倍、工程、经济、分数百分数、牛吃草等。",
    groups: [
      {
        name: "分数与百分数",
        items: [
          { no: 1, title: "到期能拿到多少利息", tip: "税打在利息上", href: "studio.html?id=1", badge: "studio" },
          { no: 4, title: "丝带用去一段，还剩多长", tip: "先补回「还多」的米数", href: "studio.html?id=4", badge: "studio" }
        ]
      },
      {
        name: "经济问题",
        items: [
          { no: 5, title: "打九折的钢笔有多少支", tip: "两种卖法，锁住总成本", href: "studio.html?id=5", badge: "studio" },
          { no: 10, title: "降价以后利润增加多少", tip: "前后利润各算一遍", href: "studio.html?id=10", badge: "studio" },
          { no: 14, title: "钢笔打折（巩固）", tip: "与第 5 题同一模型", href: "studio.html?id=14", badge: "studio" }
        ]
      },
      {
        name: "工程问题",
        items: [
          { no: 9, title: "还要不要再加人", tip: "先求一个人一天做多少", href: "studio.html?id=9", badge: "studio" },
          { no: 12, title: "师傅单独做要几天", tip: "分数效率也先求一份", href: "studio.html?id=12", badge: "studio" }
        ]
      },
      {
        name: "比例与混合",
        items: [
          { no: 8, title: "铜和铁交换了多少", tip: "交换后比的是总量", href: "studio.html?id=8", badge: "studio" }
        ]
      },
      {
        name: "牛吃草问题",
        items: [
          { no: 16, title: "草一边长，牛一边吃", tip: "原有草和新长草分开", href: "studio.html?id=16", badge: "studio" }
        ]
      },
      {
        name: "分段计费",
        items: [
          { no: 15, title: "超时以后怎么收费", tip: "超出后再换单价", href: "studio.html?id=15", badge: "studio" }
        ]
      }
    ]
  },
  {
    id: "xingcheng",
    name: "行程",
    brief: "过桥、平均速度、相遇追及、往返与环形。",
    groups: [
      {
        name: "过桥与过点",
        items: [
          { no: 2, title: "火车过桥，桥长是多少", tip: "路程 = 桥长 + 车长", href: "studio.html?id=2", badge: "studio" },
          { no: 3, title: "相遇点离中点有多远", tip: "同时出发，路程比 = 速度比", href: "studio.html?id=3", badge: "studio" }
        ]
      },
      {
        name: "平均速度",
        items: [
          { no: 24, title: "上坡下坡的平均速度", tip: "总路程 ÷ 总时间", href: "studio.html?id=24", badge: "studio" }
        ]
      },
      {
        name: "相遇与追及",
        items: [
          { no: 25, title: "相遇之后越走越远", tip: "距离先变小再变大", href: "studio.html?id=25", badge: "studio" },
          { no: 26, title: "平行四边形上的猫和鼠", tip: "整体代换求周长", href: "studio.html?id=26", badge: "studio" }
        ]
      },
      {
        name: "往返与环形",
        items: [
          { no: 27, title: "第几次相遇离 A 最近", tip: "往返相遇规律", href: "studio.html?id=27", badge: "studio" },
          { no: 28, title: "提速后相遇点移动了", tip: "环形跑道看甲跑了多远", href: "studio.html?id=28", badge: "studio" }
        ]
      }
    ]
  },
  {
    id: "zuhe",
    name: "组合",
    brief: "抽屉原理、容斥原理、逻辑推理与最值。",
    groups: [
      {
        name: "容斥原理",
        items: [
          { no: 17, title: "只喜欢语文的有多少人", tip: "每一格只站一拨人", href: "studio.html?id=17", badge: "studio" }
        ]
      }
    ]
  },
  {
    id: "shulun",
    name: "数论",
    brief: "整除、余数、质数合数、约数倍数。",
    groups: []
  }
];
