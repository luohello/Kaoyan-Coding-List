"use strict";
const basicArt = (() => {
  const C = {
    K: "#282925",
    G: "#e7dcba",
    G2: "#d8ca9f",
    W: "#ffffff",
    W2: "#f7f3e4",
    W3: "#ebe3cc",
    Y: "#ffe284",
    YL: "#fff2be",
    YD: "#e0a932",
    Y2: "#efab13",
    E: "#52b878",
    EL: "#a2e6b1",
    ED: "#2c7854",
    E2: "#1a523b",
    O: "#ee6142",
    OL: "#ff9d7e",
    OD: "#bc3c28",
    P: "#ff907a",
    B: "#59b5e6",
    BL: "#b8ecfb",
    BD: "#2e76b0",
    B2: "#204e7a",
    N: "#b86c3a",
    NL: "#dfa16e",
    ND: "#784124",
    PK: "#f7a5c2",
    PKL: "#ffd8e7",
    PKD: "#d46890",
    V: "#9b82d9",
    VL: "#d2c4f5",
    VD: "#624ca0",
    S: "#c7d0ca",
    SL: "#e7ede9",
    SD: "#7e8c86"
  };

  const I = v => Math.round(v);
  const r = (x, y, w, h, c) =>
    w > 0 && h > 0 ? `<rect x="${I(x)}" y="${I(y)}" width="${I(w)}" height="${I(h)}" fill="${c}"/>` : "";
  const p = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const poly = (pts, c) =>
    `<polygon points="${pts.map(([x, y]) => `${I(x)},${I(y)}`).join(" ")}" fill="${c}"/>`;
  const art = (...parts) =>
    `<g shape-rendering="crispEdges">${parts.flat(Infinity).filter(Boolean).join("")}</g>`;

  const grid = (ox, oy, rows, pal) => {
    const out = [];
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        const col = pal[ch];
        if (!col) {
          x++;
          continue;
        }
        let end = x + 1;
        while (end < row.length && row[end] === ch) end++;
        out.push(r(ox + x, oy + y, end - x, 1, col));
        x = end;
      }
    }
    return out.join("");
  };

  const shadow = (x, y, w) => {
    const xi = I(x);
    const yi = I(y);
    const wi = I(w);
    return r(xi + 1, yi, Math.max(2, wi - 2), 1, C.G) + r(xi, yi + 1, wi, 1, C.G);
  };

  const box = (x, y, w, h, fill, hi, sh, k = C.K) => {
    const xi = I(x), yi = I(y), wi = I(w), hi2 = I(h);
    return [
      r(xi + 1, yi, wi - 2, hi2, k),
      r(xi, yi + 1, wi, hi2 - 2, k),
      r(xi + 1, yi + 1, wi - 2, hi2 - 2, fill),
      hi ? r(xi + 1, yi + 1, wi - 2, 1, hi) + r(xi + 1, yi + 1, 1, Math.max(1, hi2 - 3), hi) : "",
      sh ? r(xi + 1, yi + hi2 - 2, wi - 2, 1, sh) + r(xi + wi - 2, yi + 2, 1, Math.max(1, hi2 - 3), sh) : ""
    ].join("");
  };

  const frame = (x, y, w, h, fill, hi, sh, k = C.K) => {
    const xi = I(x), yi = I(y), wi = I(w), hi2 = I(h);
    return [
      r(xi, yi, wi, hi2, k),
      r(xi + 1, yi + 1, wi - 2, hi2 - 2, fill),
      hi ? r(xi + 1, yi + 1, wi - 2, 1, hi) : "",
      sh ? r(xi + 1, yi + hi2 - 2, wi - 2, 1, sh) : ""
    ].join("");
  };

  const disc = (cx, cy, rad, fill, hi, sh, k = C.K) => {
    const out = [];
    const r2 = rad * rad;
    const ir = rad - 1;
    const ir2 = ir * ir;
    for (let dy = -rad; dy <= rad; dy++) {
      for (let dx = -rad; dx <= rad; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > r2 + 1) continue;
        let col = d2 > ir2 ? k : fill;
        if (col === fill) {
          if (sh && (dy >= Math.ceil(rad * 0.45) || (dx >= Math.ceil(rad * 0.5) && dy >= 0))) col = sh;
          if (hi && dx <= -1 && dy <= -1 && dx + dy <= -Math.max(2, Math.floor(rad * 0.6))) col = hi;
        }
        out.push(r(cx + dx, cy + dy, 1, 1, col));
      }
    }
    return out.join("");
  };

  const gem = (cx, cy, rx, ry, fill, hi, sh) => {
    const outer = poly([[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]], C.K);
    const inner = poly([[cx, cy - ry + 1], [cx + rx - 1, cy], [cx, cy + ry - 1], [cx - rx + 1, cy]], fill);
    const topL = poly([[cx, cy - ry + 1], [cx - rx + 1, cy], [cx, cy]], hi);
    const botR = poly([[cx + rx - 1, cy], [cx, cy + ry - 1], [cx, cy]], sh);
    return outer + inner + topL + botR + r(cx - 1, cy - Math.max(1, ry - 3), 1, 1, C.W);
  };

  const face = (x, y, gap, blush = true) => [
    r(x, y, 1, 2, C.K),
    r(x + gap, y, 1, 2, C.K),
    blush ? r(x - 1, y + 2, 1, 1, C.P) + r(x + gap + 1, y + 2, 1, 1, C.P) : "",
    r(x + 1, y + 2, Math.max(1, gap - 1), 1, C.K)
  ].join("");

  const spark = (x, y, c = C.Y2) =>
    r(x, y - 1, 1, 3, c) + r(x - 1, y, 3, 1, c);

  const dot = (x, y, c = C.Y2) => r(x, y, 1, 1, c);

  const plus = (x, y, size, c, hi, sh) => {
    const xi = I(x), yi = I(y), s = I(size);
    const arm = Math.max(1, Math.floor(s / 3));
    const off = Math.floor((s - arm) / 2);
    return [
      r(xi + off - 1, yi - 1, arm + 2, s + 2, C.K),
      r(xi - 1, yi + off - 1, s + 2, arm + 2, C.K),
      r(xi + off, yi, arm, s, c),
      r(xi, yi + off, s, arm, c),
      hi ? r(xi + off, yi, arm, 1, hi) + r(xi, yi + off, s - 1, 1, hi) : "",
      sh ? r(xi + off, yi + s - 1, arm, 1, sh) + r(xi + off + 1, yi + off + arm - 1, s - off - 1, 1, sh) : ""
    ].join("");
  };

  const bar = (x, y, w, h, c, hi, sh) => box(x, y, w, h, c, hi, sh);

  const lineH = (x, y, len, c) => r(x, y, len, 1, c);
  const lineV = (x, y, len, c) => r(x, y, 1, len, c);

  const flag = (x, y, h, fc = C.O, fl = C.OL) => [
    lineV(x, y, h, C.K),
    lineV(x + 1, y, h, C.N),
    poly([[x + 2, y], [x + 9, y + 3], [x + 2, y + 6]], C.K),
    poly([[x + 2, y + 1], [x + 7, y + 3], [x + 2, y + 5]], fc),
    r(x + 2, y + 1, 3, 1, fl)
  ].join("");

  const miniStar = (x, y, c = C.Y, hi = C.YL) =>
    r(x, y - 2, 1, 5, C.K) + r(x - 2, y, 5, 1, C.K) + r(x - 1, y - 1, 3, 3, C.K) +
    r(x, y - 1, 1, 3, c) + r(x - 1, y, 3, 1, c) + r(x, y, 1, 1, hi);

  // 延迟到展开时再生成 SVG，首屏只加载绘图函数。
  return {
    // 0.1 两整数相加
    LC2235: () => art(
      shadow(4, 27, 24),
      // 连接光弧
      r(11, 19, 10, 2, C.YL),
      r(12, 18, 8, 1, C.Y),
      // 左萌块（天蓝方糖）
      box(3, 13, 11, 13, C.B, C.BL, C.BD),
      r(5, 15, 2, 1, C.W),
      r(5, 16, 1, 1, C.W),
      r(11, 14, 1, 1, C.BL),
      face(6, 19, 4, true),
      // 左块顶小天线/萌芽
      r(7, 11, 2, 2, C.K),
      r(7, 12, 2, 1, C.BL),
      // 右萌块（薄荷绿方糖）
      box(18, 13, 11, 13, C.E, C.EL, C.ED),
      r(20, 15, 2, 1, C.W),
      r(20, 16, 1, 1, C.W),
      r(26, 14, 1, 1, C.EL),
      face(21, 19, 4, true),
      // 右块顶小芽
      r(23, 11, 2, 2, C.K),
      r(23, 12, 2, 1, C.EL),
      // 悬浮立体金色加号徽章
      r(12, 8, 8, 8, C.YL),
      plus(12, 6, 8, C.Y, C.W, C.YD),
      r(15, 7, 2, 1, C.W),
      // 闪光与小点
      spark(6, 6, C.Y2),
      spark(26, 6, C.O),
      dot(10, 4, C.B),
      dot(22, 4, C.E),
      dot(4, 9, C.Y2),
      dot(28, 10, C.Y2),
      dot(16, 23, C.Y2)
    ),

    // 0.1 A+B Problem（复古掌上计算器）
    P1001: () => art(
      shadow(6, 28, 20),
      box(6, 3, 20, 25, C.W2, C.W, C.W3),
      // 天蓝发光屏幕
      frame(8, 5, 16, 8, C.B, C.BL, C.BD),
      r(10, 7, 3, 1, C.W),
      r(10, 8, 1, 2, C.W),
      // 屏幕内小加号和光标
      r(17, 7, 1, 4, C.W),
      r(15, 8, 5, 2, C.W),
      r(21, 9, 1, 2, C.YL),
      // 彩色糖果按键
      box(8, 15, 5, 4, C.E, C.EL, C.ED),
      box(14, 15, 5, 4, C.Y, C.YL, C.YD),
      box(20, 15, 4, 4, C.O, C.OL, C.OD),
      box(8, 20, 5, 4, C.S, C.SL, C.SD),
      box(14, 20, 5, 4, C.B, C.BL, C.BD),
      box(20, 20, 4, 6, C.O, C.OL, C.OD),
      box(8, 24, 11, 2, C.W3, C.W, C.SD),
      spark(4, 7, C.Y2),
      spark(28, 12, C.B),
      dot(27, 4, C.O)
    ),

    // 0.3 标题统计（笔记页 + 空格字符块 + 斜插铅笔）
    P5015: () => art(
      shadow(4, 28, 24),
      // 笔记纸页
      box(4, 4, 19, 23, C.W2, C.W, C.W3),
      // 顶部绿色标题栏
      r(5, 5, 17, 4, C.E),
      r(5, 5, 17, 1, C.EL),
      // 装订小孔
      r(7, 6, 1, 2, C.W2),
      r(11, 6, 1, 2, C.W2),
      r(15, 6, 1, 2, C.W2),
      r(19, 6, 1, 2, C.W2),
      // 带空格断点的字符块
      r(7, 11, 3, 2, C.B),
      r(11, 11, 2, 2, C.Y),
      r(15, 11, 3, 2, C.O),
      r(7, 15, 2, 2, C.O),
      r(10, 15, 3, 2, C.E),
      r(15, 15, 3, 2, C.B),
      r(7, 19, 4, 2, C.S),
      r(12, 19, 3, 2, C.Y),
      r(7, 23, 8, 1, C.W3),
      // 斜插可爱像素铅笔
      grid(16, 8, [
        "...........KKK..",
        "..........KPPPK.",
        ".........KPPPKK.",
        "........KSSSKK..",
        ".......KYYYYK...",
        "......KYYYYK....",
        ".....KYYYYK.....",
        "....KYYYYK......",
        "...KYYODK.......",
        "..KYYODK........",
        ".KWWWDK.........",
        ".KWWKK..........",
        ".KKKK..........."
      ], { K: C.K, P: C.PK, S: C.S, Y: C.Y, O: C.YD, W: C.W2, D: C.N }),
      spark(26, 6, C.Y2),
      dot(3, 14, C.E)
    ),

    // 1.1 找出 3 位偶数（三联翻牌计数器 + 拉杆）
    LC2094: () => art(
      shadow(3, 27, 25),
      // 拉杆
      r(26, 12, 2, 9, C.K),
      r(27, 11, 2, 9, C.SD),
      r(25, 17, 2, 2, C.S),
      disc(27, 9, 2, C.O, C.OL, C.OD),
      // 天蓝机身
      box(3, 8, 22, 18, C.B, C.BL, C.BD),
      // 顶灯条
      r(8, 6, 12, 2, C.K),
      r(9, 7, 10, 1, C.Y),
      // 三联翻牌窗
      frame(5, 11, 5, 10, C.W2, C.W, C.W3),
      frame(11, 11, 5, 10, C.W2, C.W, C.W3),
      frame(17, 11, 6, 10, C.EL, C.W, C.E),
      // 窗内抽象竖条/横杠翻牌纹
      r(5, 16, 5, 1, C.S),
      r(11, 16, 5, 1, C.S),
      r(17, 16, 6, 1, C.E),
      r(7, 13, 1, 2, C.B),
      r(7, 17, 1, 2, C.BD),
      r(13, 13, 2, 2, C.N),
      r(13, 17, 1, 2, C.S),
      // 右侧偶数高亮绿灯条
      r(19, 13, 2, 2, C.E2),
      r(19, 17, 2, 2, C.Y2),
      // 底座脚
      r(5, 25, 4, 2, C.K),
      r(19, 25, 4, 2, C.K),
      spark(5, 5, C.Y2),
      dot(14, 4, C.E),
      dot(29, 21, C.Y2)
    ),

    // 1.1 三连击（升级版）（三枚阶梯连击星徽）
    P1618: () => art(
      shadow(4, 28, 24),
      // 速度线
      lineH(3, 17, 4, C.OL),
      lineH(7, 11, 4, C.BL),
      lineH(14, 5, 4, C.Y),
      // 左下橘红星徽
      disc(8, 21, 5, C.O, C.OL, C.OD),
      miniStar(8, 21, C.YL, C.W),
      // 中间天蓝星徽
      disc(16, 15, 5, C.B, C.BL, C.BD),
      miniStar(16, 15, C.YL, C.W),
      // 右上金黄升级星徽
      disc(24, 9, 5, C.Y, C.YL, C.YD),
      miniStar(24, 9, C.W, C.W),
      // 连接冲击小火花
      dot(12, 19, C.Y2),
      dot(20, 13, C.Y2),
      spark(27, 17, C.O),
      spark(5, 9, C.B)
    ),

    // 1.2 图片平滑器（木框像素风景画 + 天蓝画笔）
    LC661: () => art(
      shadow(4, 28, 23),
      // 木框
      box(3, 5, 22, 20, C.N, C.NL, C.ND),
      frame(5, 7, 18, 16, C.BL, C.W, C.B),
      // 左侧粗颗粒像素块
      r(6, 8, 5, 5, C.B),
      r(6, 13, 5, 5, C.EL),
      r(6, 18, 5, 4, C.E),
      r(11, 8, 3, 4, C.Y),
      // 右侧柔化平滑过渡
      r(11, 13, 5, 5, C.E),
      r(16, 14, 6, 4, C.EL),
      r(11, 18, 11, 4, C.ED),
      r(14, 8, 8, 5, C.BL),
      r(16, 9, 4, 2, C.W),
      r(10, 9, 2, 2, C.YL),
      // 斜扫画笔
      grid(17, 12, [
        "...........KK.",
        "..........KNK.",
        ".........KNNK.",
        "........KNNK..",
        ".......KNNK...",
        "......KSSK....",
        ".....KSSK.....",
        "...KKBBK......",
        "..KBLBBK......",
        ".KBBBKK.......",
        ".KKKK........."
      ], { K: C.K, N: C.NL, S: C.S, B: C.B, L: C.BL }),
      spark(27, 6, C.Y2),
      dot(4, 3, C.B)
    ),

    // 1.2 扫雷游戏（圆滚像素水雷 + 红三角小旗）
    P2670: () => art(
      shadow(4, 28, 24),
      // 水雷尖刺
      r(12, 5, 2, 4, C.K),
      r(12, 24, 2, 4, C.K),
      r(3, 14, 4, 2, C.K),
      r(19, 14, 4, 2, C.K),
      r(6, 8, 2, 2, C.K),
      r(18, 8, 2, 2, C.K),
      r(6, 20, 2, 2, C.K),
      r(18, 20, 2, 2, C.K),
      // 球体
      disc(13, 15, 7, C.SD, C.S, C.K),
      r(9, 11, 2, 2, C.W),
      r(8, 13, 1, 1, C.SL),
      // 橘红警戒灯
      disc(13, 15, 2, C.O, C.OL, C.OD),
      r(12, 14, 1, 1, C.W),
      // 右侧小红旗
      flag(22, 6, 21, C.O, C.OL),
      r(20, 25, 6, 2, C.K),
      r(21, 26, 4, 1, C.S),
      spark(5, 5, C.Y2),
      dot(28, 14, C.O)
    ),

    // 1.3 一年中的第几天（厚实日历本 + 翻页卷角 + 暖阳）
    LC1154: () => art(
      shadow(5, 28, 22),
      // 纸张厚度层
      box(6, 7, 20, 21, C.W3, C.W2, C.S),
      box(5, 6, 20, 20, C.W2, C.W, C.W3),
      // 橘红页眉
      r(6, 7, 18, 5, C.O),
      r(6, 7, 18, 1, C.OL),
      // 双金属装订环
      r(9, 3, 3, 5, C.K),
      r(10, 4, 1, 3, C.S),
      r(19, 3, 3, 5, C.K),
      r(20, 4, 1, 3, C.S),
      // 暖阳徽记
      disc(15, 18, 3, C.Y, C.YL, C.YD),
      dot(15, 13, C.Y2),
      dot(15, 23, C.Y2),
      dot(10, 18, C.Y2),
      dot(20, 18, C.Y2),
      // 翻起的右下角
      poly([[20, 25], [24, 21], [24, 25]], C.K),
      poly([[21, 24], [24, 21], [24, 24]], C.W3),
      poly([[20, 21], [24, 21], [20, 25]], C.Y),
      spark(3, 9, C.Y2),
      dot(28, 12, C.O)
    ),

    // 1.3 月份天数（弯月星夜 + 紧凑月历网格）
    P5716: () => art(
      shadow(5, 28, 22),
      // 夜空顶部弯月徽章
      box(5, 4, 22, 9, C.B2, C.BD, C.K),
      // 弯月
      disc(11, 8, 3, C.Y, C.YL, C.YD),
      r(12, 6, 3, 4, C.B2),
      dot(19, 6, C.YL),
      dot(22, 9, C.W),
      dot(16, 10, C.BL),
      // 紧凑月历格
      box(5, 13, 22, 14, C.W2, C.W, C.W3),
      r(7, 15, 3, 2, C.S),
      r(12, 15, 3, 2, C.S),
      r(17, 15, 3, 2, C.B),
      r(22, 15, 3, 2, C.S),
      r(7, 19, 3, 2, C.S),
      r(12, 19, 3, 2, C.E),
      r(17, 19, 3, 2, C.S),
      r(22, 19, 3, 2, C.S),
      r(7, 23, 3, 2, C.S),
      r(12, 23, 3, 2, C.S),
      // 闰日高亮方块
      r(17, 23, 3, 2, C.O),
      spark(28, 5, C.Y2),
      dot(3, 19, C.B)
    ),

    // 1.3 回文日期（发光中轴镜面 + 左右完全镜像块）
    P2010: () => art(
      shadow(4, 27, 24),
      // 左翼天蓝奶黄镜像块
      box(3, 10, 10, 13, C.B, C.BL, C.BD),
      r(5, 13, 2, 7, C.YL),
      r(8, 15, 3, 3, C.W),
      // 右翼严格镜像块
      box(19, 10, 10, 13, C.B, C.BL, C.BD),
      r(25, 13, 2, 7, C.YL),
      r(21, 15, 3, 3, C.W),
      // 中央发光薄荷绿镜面
      box(14, 4, 4, 23, C.EL, C.W, C.E),
      r(15, 6, 1, 19, C.W),
      // 对称装饰小方块
      box(5, 6, 6, 3, C.Y, C.YL, C.YD),
      box(21, 6, 6, 3, C.Y, C.YL, C.YD),
      spark(5, 25, C.Y2),
      spark(27, 25, C.Y2),
      dot(12, 4, C.E),
      dot(20, 4, C.E)
    ),

    // 1.4 七进制数（暖木框七珠算盘）
    LC504: () => art(
      shadow(3, 28, 26),
      // 算盘外框
      box(3, 5, 26, 22, C.N, C.NL, C.ND),
      frame(5, 7, 22, 18, C.W2, C.W, C.W3),
      // 横梁
      r(5, 14, 22, 2, C.K),
      r(6, 14, 20, 1, C.NL),
      // 三根算珠竖杆
      lineV(10, 8, 16, C.ND),
      lineV(16, 8, 16, C.ND),
      lineV(22, 8, 16, C.ND),
      // 7 颗彩色算珠
      box(8, 9, 5, 4, C.O, C.OL, C.OD),
      box(14, 9, 5, 4, C.Y, C.YL, C.YD),
      box(20, 9, 5, 4, C.B, C.BL, C.BD),
      box(8, 17, 5, 3, C.E, C.EL, C.ED),
      box(8, 21, 5, 3, C.Y, C.YL, C.YD),
      box(14, 20, 5, 4, C.O, C.OL, C.OD),
      box(20, 17, 5, 4, C.E, C.EL, C.ED),
      spark(28, 4, C.Y2),
      dot(2, 12, C.B)
    ),

    // 1.4 进制转换（金黄大齿轮 + 天蓝小齿轮 + 绿色双向箭头）
    P1143: () => art(
      shadow(4, 28, 24),
      // 金黄大齿轮
      r(9, 6, 4, 2, C.K),
      r(9, 22, 4, 2, C.K),
      r(2, 13, 2, 4, C.K),
      r(18, 13, 2, 4, C.K),
      r(4, 8, 2, 2, C.K),
      r(16, 8, 2, 2, C.K),
      r(4, 20, 2, 2, C.K),
      r(16, 20, 2, 2, C.K),
      disc(11, 15, 6, C.Y, C.YL, C.YD),
      disc(11, 15, 2, C.W2, C.W, C.S),
      // 天蓝小齿轮
      r(22, 12, 2, 2, C.K),
      r(22, 24, 2, 2, C.K),
      r(17, 17, 2, 2, C.K),
      r(27, 17, 2, 2, C.K),
      disc(23, 19, 4, C.B, C.BL, C.BD),
      disc(23, 19, 1, C.W2, C.W, C.S),
      // 顶部绿色向右箭头
      r(16, 6, 7, 2, C.E),
      poly([[22, 4], [26, 7], [22, 10]], C.E),
      r(17, 6, 5, 1, C.EL),
      // 底部绿色向左箭头
      r(10, 25, 7, 2, C.E),
      poly([[11, 23], [7, 26], [11, 29]], C.E),
      spark(27, 7, C.Y2),
      dot(3, 5, C.B)
    ),

    // 2.1 只出现一次的数字（中央金黄星晶 + 两侧成对灰石子）
    LC136: () => art(
      shadow(4, 28, 24),
      // 左侧成对暗石子
      disc(6, 22, 2, C.S, C.SL, C.SD),
      disc(9, 18, 2, C.S, C.SL, C.SD),
      // 右侧成对暗石子
      disc(23, 18, 2, C.S, C.SL, C.SD),
      disc(26, 22, 2, C.S, C.SL, C.SD),
      // 中央光芒与金黄晶石
      r(15, 3, 2, 23, C.YL),
      r(11, 13, 10, 2, C.YL),
      gem(16, 14, 6, 9, C.Y, C.YL, C.YD),
      r(14, 10, 2, 3, C.W),
      spark(8, 7, C.Y2),
      spark(24, 7, C.Y2),
      dot(16, 2, C.O),
      dot(4, 14, C.S),
      dot(28, 14, C.S)
    ),

    // 2.1 找筷子（蓝纹饭碗 + 成双木筷 + 孤立橘红筷子）
    P1469: () => art(
      shadow(6, 28, 20),
      // 左侧成双暖木筷
      poly([[8, 4], [10, 4], [15, 19], [13, 19]], C.K),
      poly([[9, 4], [10, 4], [14, 18], [13, 18]], C.NL),
      poly([[12, 3], [14, 3], [17, 19], [15, 19]], C.K),
      poly([[13, 3], [14, 3], [16, 18], [15, 18]], C.N),
      // 右侧孤立鲜亮橘红筷子
      poly([[23, 3], [26, 3], [20, 19], [17, 19]], C.K),
      poly([[24, 4], [25, 4], [19, 18], [18, 18]], C.O),
      dot(24, 5, C.OL),
      // 蓝纹奶白饭碗
      box(4, 16, 24, 4, C.W2, C.W, C.W3),
      poly([[5, 19], [27, 19], [23, 27], [9, 27]], C.K),
      poly([[6, 19], [26, 19], [22, 26], [10, 26]], C.W2),
      r(8, 21, 16, 2, C.B),
      r(10, 23, 12, 1, C.BL),
      r(10, 26, 12, 2, C.K),
      r(11, 26, 10, 1, C.S),
      spark(27, 8, C.Y2),
      dot(6, 9, C.B)
    ),

    // 2.2 找出数组的最大公约数（短长双木尺 + 等距金黄单位块）
    LC1979: () => art(
      shadow(3, 28, 26),
      // 短天蓝条（2 个单位）
      box(4, 7, 12, 5, C.B, C.BL, C.BD),
      lineV(10, 8, 3, C.BD),
      // 长橘红条（4 个单位）
      box(4, 14, 24, 5, C.O, C.OL, C.OD),
      lineV(10, 15, 3, C.OD),
      lineV(16, 15, 3, C.OD),
      lineV(22, 15, 3, C.OD),
      // 底部金色公共刻度单位块
      box(4, 22, 6, 4, C.Y, C.YL, C.YD),
      box(10, 22, 6, 4, C.Y, C.YL, C.YD),
      box(16, 22, 6, 4, C.YL, C.W, C.Y),
      box(22, 22, 6, 4, C.YL, C.W, C.Y),
      // 测量卡尺小标
      dot(10, 20, C.E),
      dot(16, 20, C.E),
      dot(22, 20, C.E),
      spark(26, 7, C.Y2),
      dot(21, 6, C.B)
    ),

    // 2.2 最大公约数和最小公倍数问题（黄铜天平平衡）
    P1029: () => art(
      shadow(7, 28, 18),
      // 底座与立柱
      box(9, 25, 14, 3, C.N, C.NL, C.ND),
      r(15, 8, 2, 17, C.K),
      r(15, 9, 1, 15, C.Y),
      // 顶支点
      disc(16, 8, 2, C.Y, C.YL, C.YD),
      // 水平横梁
      box(4, 9, 24, 3, C.YD, C.Y, C.N),
      // 左盘挂线 + 盘 + 绿块
      lineV(7, 12, 6, C.K),
      lineV(6, 14, 4, C.SD),
      lineV(8, 14, 4, C.SD),
      box(3, 18, 9, 2, C.Y, C.YL, C.YD),
      box(5, 13, 5, 5, C.E, C.EL, C.ED),
      // 右盘挂线 + 盘 + 橘块
      lineV(25, 12, 6, C.K),
      lineV(24, 14, 4, C.SD),
      lineV(26, 14, 4, C.SD),
      box(20, 18, 9, 2, C.Y, C.YL, C.YD),
      box(22, 13, 5, 5, C.O, C.OL, C.OD),
      spark(16, 3, C.Y2),
      dot(3, 6, C.E),
      dot(28, 6, C.O)
    ),

    // 2.3 对角线上的质数（方阵棋盘 + 交叉发光宝石对角线）
    LC2614: () => art(
      shadow(5, 28, 22),
      // 外框浅灰棋盘
      box(4, 4, 24, 24, C.W2, C.W, C.S),
      // 网格浅色格
      r(6, 6, 4, 4, C.SL),
      r(14, 6, 4, 4, C.SL),
      r(22, 6, 4, 4, C.SL),
      r(10, 10, 4, 4, C.SL),
      r(18, 10, 4, 4, C.SL),
      r(6, 14, 4, 4, C.SL),
      r(22, 14, 4, 4, C.SL),
      r(10, 18, 4, 4, C.SL),
      r(18, 18, 4, 4, C.SL),
      r(6, 22, 4, 4, C.SL),
      r(14, 22, 4, 4, C.SL),
      r(22, 22, 4, 4, C.SL),
      // 两条对角线镶嵌质数宝石
      box(6, 6, 5, 5, C.E, C.EL, C.ED),
      box(21, 6, 5, 5, C.E, C.EL, C.ED),
      box(6, 21, 5, 5, C.E, C.EL, C.ED),
      box(21, 21, 5, 5, C.E, C.EL, C.ED),
      gem(16, 16, 5, 5, C.Y, C.YL, C.YD),
      dot(8, 7, C.W),
      dot(23, 7, C.W),
      dot(8, 22, C.W),
      dot(23, 22, C.W),
      spark(29, 4, C.Y2),
      dot(2, 12, C.E)
    ),

    // 2.3 质数筛（斜倾淘金筛 + 金块留筛 + 灰石漏下）
    P5736: () => art(
      shadow(6, 28, 18),
      // 漏下的小灰石子
      r(11, 21, 2, 2, C.SD),
      r(16, 23, 2, 2, C.S),
      r(13, 26, 2, 2, C.SD),
      r(19, 25, 2, 2, C.S),
      // 暖木长手柄
      poly([[20, 12], [29, 6], [30, 9], [21, 15]], C.K),
      poly([[21, 12], [28, 7], [29, 8], [22, 13]], C.NL),
      // 淘金筛框
      box(4, 11, 19, 7, C.N, C.NL, C.ND),
      // 筛网底部
      r(5, 16, 17, 2, C.S),
      r(7, 16, 1, 2, C.K),
      r(11, 16, 1, 2, C.K),
      r(15, 16, 1, 2, C.K),
      r(19, 16, 1, 2, C.K),
      // 筛内发光金黄质数块
      box(6, 7, 5, 5, C.Y, C.YL, C.YD),
      box(12, 8, 5, 5, C.E, C.EL, C.ED),
      box(15, 5, 5, 5, C.Y, C.YL, C.YD),
      dot(8, 8, C.W),
      dot(17, 6, C.W),
      spark(6, 4, C.Y2),
      dot(25, 17, C.S)
    ),

    // 2.4 统计好数字的数目（金黄幸运奖杯 + 蓝黄交替格）
    LC1922: () => art(
      shadow(8, 28, 16),
      // 底座
      box(9, 24, 14, 4, C.N, C.NL, C.ND),
      r(14, 19, 4, 5, C.K),
      r(15, 19, 2, 5, C.YD),
      // 左右耳朵手柄
      box(4, 7, 5, 8, C.Y, C.YL, C.YD),
      r(6, 9, 2, 4, C.W2),
      box(23, 7, 5, 8, C.Y, C.YL, C.YD),
      r(24, 9, 2, 4, C.W2),
      // 金黄杯身
      box(7, 5, 18, 15, C.Y, C.YL, C.YD),
      // 蓝黄交替“好数字”格
      r(10, 9, 3, 3, C.B),
      r(14, 9, 3, 3, C.W),
      r(18, 9, 3, 3, C.B),
      r(10, 13, 3, 3, C.W),
      r(14, 13, 3, 3, C.B),
      r(18, 13, 3, 3, C.W),
      r(9, 6, 4, 1, C.W),
      spark(5, 3, C.Y2),
      spark(27, 3, C.O),
      dot(16, 2, C.W)
    ),

    // 2.4 快速幂（呼啸升空的闪电加速火箭）
    P1226: () => art(
      shadow(10, 28, 12),
      // 喷射火焰
      poly([[12, 21], [20, 21], [16, 29]], C.O),
      poly([[14, 21], [18, 21], [16, 26]], C.Y),
      dot(12, 25, C.OL),
      dot(20, 26, C.Y2),
      // 两侧翼片
      poly([[11, 16], [6, 22], [11, 22]], C.K),
      poly([[10, 17], [7, 21], [10, 21]], C.O),
      poly([[21, 16], [26, 22], [21, 22]], C.K),
      poly([[22, 17], [25, 21], [22, 21]], C.O),
      // 火箭机身
      poly([[16, 2], [22, 10], [22, 21], [10, 21], [10, 10]], C.K),
      poly([[16, 4], [21, 11], [21, 20], [11, 20], [11, 11]], C.W2),
      // 橘红弹头
      poly([[16, 4], [20, 10], [12, 10]], C.O),
      r(14, 6, 1, 2, C.OL),
      // 舷窗
      disc(16, 14, 3, C.B, C.BL, C.BD),
      // 机身金黄闪电条
      r(12, 18, 8, 2, C.Y),
      spark(5, 7, C.Y2),
      spark(27, 11, C.B),
      dot(25, 4, C.Y2)
    ),

    // 2.5 斐波那契数（黄金鹦鹉螺螺旋壳）
    LC509: () => art(
      shadow(6, 28, 20),
      // 外壳方形块阶梯卷曲
      box(4, 6, 14, 14, C.Y, C.YL, C.YD),
      box(17, 6, 11, 11, C.E, C.EL, C.ED),
      box(17, 16, 11, 11, C.B, C.BL, C.BD),
      box(4, 19, 8, 8, C.O, C.OL, C.OD),
      box(11, 19, 7, 8, C.W2, C.W, C.W3),
      // 中心螺旋亮纹与珍珠高光
      box(12, 11, 6, 6, C.YL, C.W, C.Y),
      disc(15, 14, 2, C.W, C.W, C.Y),
      r(7, 9, 2, 1, C.W),
      r(7, 10, 1, 2, C.W),
      spark(28, 4, C.Y2),
      dot(3, 4, C.B)
    ),

    // 2.5 斐波那契数列（绿草坡上一对圆润小白兔 + 小萝卜嫩芽）
    P1962: () => art(
      // 草坡
      box(2, 23, 28, 6, C.E, C.EL, C.ED),
      r(4, 23, 6, 1, C.W),
      // 左边大兔
      grid(4, 8, [
        "..KK.KK...",
        ".KPK.KPK..",
        ".KPK.KPK..",
        ".KWKKKWK..",
        ".KWWWWWK..",
        "KWWKWWKWK.",
        "KWPWWWPWK.",
        "KWWWWWWWK.",
        ".KWWWWWWK.",
        "KWWWWWWWWK",
        "KWWWWWWWKK",
        "KWWWWWWWKK",
        ".KWWSWWWK.",
        "..KWWWWWKK",
        "..KKKKKKK."
      ], { K: C.K, W: C.W2, P: C.PK, S: C.W3 }),
      // 右边小兔
      grid(16, 12, [
        ".KK.KK..",
        "KPK.KPK.",
        "KWKKKWK.",
        "KWWWWWK.",
        "KWKWWKWK",
        "KPWWWPWK",
        "KWWWWWWK",
        "KWWWWWWK",
        "KWWWSWWK",
        ".KWWWWW.",
        ".KKKKKK."
      ], { K: C.K, W: C.W2, P: C.PK, S: C.W3 }),
      // 小萝卜嫩芽
      r(26, 20, 2, 3, C.K),
      r(26, 21, 2, 2, C.O),
      r(25, 19, 1, 2, C.EL),
      r(28, 19, 1, 2, C.E),
      spark(15, 6, C.Y2),
      dot(26, 9, C.PK)
    ),

    // 2.6 恰好移动 k 步到达某一位置的方法数目（草地跳格石径 + 弧线 + 终点旗）
    LC2400: () => art(
      // 草地底垫
      box(2, 22, 28, 6, C.E, C.EL, C.ED),
      // 四块跳格石板
      box(3, 21, 5, 3, C.W2, C.W, C.S),
      box(10, 21, 5, 3, C.W2, C.W, C.S),
      box(17, 21, 5, 3, C.W2, C.W, C.S),
      box(24, 21, 5, 3, C.Y, C.YL, C.YD),
      // 彩色弹跳弧线点
      disc(5, 15, 1, C.B, C.BL, C.BD),
      r(7, 11, 2, 2, C.B),
      r(10, 12, 2, 2, C.B),
      r(12, 16, 2, 2, C.Y),
      r(15, 12, 2, 2, C.Y),
      r(18, 11, 2, 2, C.O),
      r(21, 14, 2, 2, C.O),
      // 终点红旗
      flag(25, 6, 15, C.O, C.OL),
      spark(9, 6, C.Y2),
      dot(20, 6, C.B)
    ),

    // 2.6 乘法逆元（金黄与天蓝互为倒影的魔法钥匙 + 晶核）
    U381899: () => art(
      shadow(4, 28, 24),
      // 左侧金黄钥匙
      disc(7, 16, 4, C.Y, C.YL, C.YD),
      disc(7, 16, 1, C.W2, C.W, C.S),
      r(10, 15, 5, 3, C.K),
      r(11, 15, 4, 2, C.Y),
      r(12, 18, 2, 3, C.YD),
      // 右侧天蓝镜像钥匙
      disc(25, 16, 4, C.B, C.BL, C.BD),
      disc(25, 16, 1, C.W2, C.W, C.S),
      r(17, 15, 5, 3, C.K),
      r(17, 15, 4, 2, C.B),
      r(18, 11, 2, 4, C.BD),
      // 中央发光晶核
      gem(16, 16, 3, 5, C.E, C.EL, C.ED),
      spark(16, 6, C.Y2),
      spark(16, 25, C.Y2),
      dot(8, 8, C.B),
      dot(24, 8, C.Y2)
    ),

    // 3.1 数组串联（两节可爱小火车厢相连）
    LC1929: () => art(
      // 铁轨
      r(2, 26, 28, 2, C.K),
      r(3, 26, 26, 1, C.SD),
      r(5, 28, 3, 1, C.N),
      r(12, 28, 3, 1, C.N),
      r(19, 28, 3, 1, C.N),
      r(26, 28, 3, 1, C.N),
      // 车钩
      box(14, 19, 4, 3, C.Y, C.YL, C.YD),
      // 前车厢（松绿）
      box(3, 13, 12, 9, C.E, C.EL, C.ED),
      box(5, 9, 4, 4, C.Y, C.YL, C.YD),
      box(10, 10, 4, 3, C.O, C.OL, C.OD),
      disc(6, 23, 2, C.K, C.S, C.K),
      disc(12, 23, 2, C.K, C.S, C.K),
      // 后车厢（天蓝，同样货物串联）
      box(17, 13, 12, 9, C.B, C.BL, C.BD),
      box(19, 9, 4, 4, C.Y, C.YL, C.YD),
      box(24, 10, 4, 3, C.O, C.OL, C.OD),
      disc(20, 23, 2, C.K, C.S, C.K),
      disc(26, 23, 2, C.K, C.S, C.K),
      spark(16, 6, C.Y2),
      dot(3, 6, C.B)
    ),

    // 3.1 询问学号（挂橘红挂绳的奶白学生证胸卡）
    P3156: () => art(
      shadow(6, 28, 20),
      // 橘红挂绳
      poly([[11, 2], [13, 2], [16, 9], [14, 9]], C.K),
      poly([[21, 2], [19, 2], [16, 9], [18, 9]], C.K),
      poly([[12, 2], [13, 2], [15, 8], [14, 8]], C.O),
      poly([[20, 2], [19, 2], [17, 8], [18, 8]], C.O),
      // 金属扣
      box(14, 7, 4, 4, C.S, C.W, C.SD),
      // 奶白胸卡
      box(5, 10, 22, 17, C.W2, C.W, C.W3),
      r(6, 11, 20, 3, C.B),
      r(6, 11, 20, 1, C.BL),
      // 左侧萌系头像框
      frame(7, 16, 7, 8, C.BL, C.W, C.B),
      disc(10, 19, 2, C.Y, C.YL, C.YD),
      r(9, 22, 3, 2, C.E),
      // 右侧信息条纹
      r(16, 16, 8, 2, C.K),
      r(16, 19, 6, 2, C.O),
      r(16, 22, 9, 2, C.S),
      spark(27, 6, C.Y2),
      dot(4, 7, C.B)
    ),

    // 3.2 最后一个单词的长度（黄色直尺量最末绿色词块）
    LC58: () => art(
      shadow(4, 28, 24),
      // 奶白单词块排成一行
      box(3, 9, 6, 6, C.W2, C.W, C.W3),
      box(10, 9, 5, 6, C.W2, C.W, C.W3),
      // 最后一个发光松绿词块
      box(18, 8, 11, 7, C.E, C.EL, C.ED),
      r(20, 10, 3, 1, C.W),
      r(20, 12, 6, 1, C.EL),
      // 下方黄色直尺
      box(16, 19, 14, 7, C.Y, C.YL, C.YD),
      // 刻度线
      lineV(18, 20, 3, C.K),
      lineV(20, 20, 2, C.K),
      lineV(22, 20, 3, C.K),
      lineV(24, 20, 2, C.K),
      lineV(26, 20, 3, C.K),
      lineV(28, 20, 2, C.K),
      // 竖向对齐虚线
      r(18, 16, 1, 2, C.E),
      r(28, 16, 1, 2, C.E),
      spark(27, 5, C.Y2),
      dot(6, 5, C.S)
    ),

    // 3.2 文字处理软件（复古奶油色电脑 + 光标 + 小剪刀）
    P5734: () => art(
      shadow(4, 28, 23),
      // 显示器底座
      r(12, 23, 6, 3, C.K),
      box(9, 25, 12, 3, C.W3, C.W2, C.SD),
      // 复古奶白机身
      box(3, 5, 23, 19, C.W2, C.W, C.W3),
      frame(5, 7, 19, 13, C.E2, C.ED, C.K),
      // 绿屏文档与闪烁光标
      r(7, 9, 9, 1, C.EL),
      r(7, 12, 6, 1, C.EL),
      r(14, 11, 2, 3, C.Y),
      r(7, 15, 12, 1, C.E),
      r(7, 17, 7, 1, C.E),
      // 机身电源灯
      dot(21, 21, C.O),
      // 右下可爱小剪刀
      disc(23, 25, 2, C.O, C.OL, C.OD),
      disc(28, 25, 2, C.O, C.OL, C.OD),
      r(25, 19, 2, 5, C.S),
      r(24, 21, 4, 2, C.SL),
      spark(28, 6, C.Y2)
    ),

    // 3.3 逆波兰表达式求值（竖直托架堆叠彩盘 + 顶部绿星）
    LC150: () => art(
      shadow(7, 28, 18),
      // 托架底与两侧杆
      box(6, 25, 20, 3, C.N, C.NL, C.ND),
      lineV(7, 10, 15, C.K),
      lineV(24, 10, 15, C.K),
      // 堆叠三只彩盘
      box(9, 20, 14, 4, C.B, C.BL, C.BD),
      box(9, 15, 14, 4, C.Y, C.YL, C.YD),
      box(9, 10, 14, 4, C.O, C.OL, C.OD),
      // 顶部弹出绿色运算星
      miniStar(16, 6, C.E, C.EL),
      spark(4, 7, C.Y2),
      spark(28, 7, C.B),
      dot(16, 2, C.O)
    ),

    // 3.3 后缀表达式（松绿像素漏斗机 + 双操作数入 + 金黄结果出）
    P1449: () => art(
      shadow(10, 28, 12),
      // 上方落入的蓝黄操作数块
      box(8, 3, 6, 5, C.B, C.BL, C.BD),
      box(18, 3, 6, 5, C.O, C.OL, C.OD),
      // 松绿漏斗机身
      poly([[4, 10], [28, 10], [20, 19], [20, 22], [12, 22], [12, 19]], C.K),
      poly([[6, 11], [26, 11], [19, 18], [19, 21], [13, 21], [13, 18]], C.E),
      r(6, 11, 20, 2, C.EL),
      r(14, 18, 4, 3, C.ED),
      // 输出金黄结果块
      box(12, 23, 8, 5, C.Y, C.YL, C.YD),
      dot(14, 24, C.W),
      spark(5, 6, C.Y2),
      spark(27, 22, C.E)
    ),

    // 3.4 两个数组的交集（双圆交叠维恩环 + 中央松绿光芒）
    LC349: () => art(
      shadow(5, 28, 22),
      // 左圆天蓝
      disc(11, 16, 8, C.B, C.BL, C.BD),
      // 右圆奶黄
      disc(21, 16, 8, C.Y, C.YL, C.YD),
      // 重叠交集透镜（松绿）
      p("M15 10h2v1h1v2h1v6h-1v2h-1v1h-2v-1h-1v-2h-1v-6h1v-2h1z", C.K),
      p("M15 11h2v1h1v2h1v4h-1v2h-1v1h-2v-1h-1v-2h-1v-4h1v-2h1z", C.E),
      r(15, 13, 2, 2, C.EL),
      r(15, 12, 1, 1, C.W),
      spark(16, 4, C.Y2),
      spark(16, 27, C.E),
      dot(4, 9, C.B),
      dot(28, 9, C.O)
    ),

    // 3.4 明明的随机数（立体奶白骰子 + 橘红一点 + 幸运星）
    P1059: () => art(
      shadow(6, 28, 20),
      // 立体骰子
      box(6, 6, 19, 19, C.W2, C.W, C.W3),
      // 底部阴影面
      r(7, 22, 17, 2, C.S),
      // 顶部彩点（红一点 + 四棕点）
      disc(15, 15, 2, C.O, C.OL, C.OD),
      r(9, 9, 3, 3, C.K),
      r(19, 9, 3, 3, C.K),
      r(9, 19, 3, 3, C.K),
      r(19, 19, 3, 3, C.K),
      r(9, 9, 1, 1, C.SD),
      r(19, 9, 1, 1, C.SD),
      spark(4, 5, C.Y2),
      spark(27, 10, C.B),
      spark(26, 23, C.O),
      dot(3, 19, C.E)
    ),

    // 3.5 最后一块石头的重量（两巨石碰撞爆星 + 迷你小石子）
    LC1046: () => art(
      shadow(4, 28, 24),
      // 左暖灰巨石
      poly([[2, 13], [6, 9], [12, 9], [14, 15], [10, 21], [3, 20]], C.K),
      poly([[3, 13], [6, 10], [11, 10], [13, 15], [9, 20], [4, 19]], C.S),
      r(5, 11, 4, 2, C.SL),
      // 右暖灰巨石
      poly([[18, 15], [20, 9], [26, 9], [30, 13], [29, 20], [22, 21]], C.K),
      poly([[19, 15], [21, 10], [26, 10], [29, 13], [28, 19], [23, 20]], C.S),
      r(22, 11, 4, 2, C.SL),
      // 中央碰撞爆星
      miniStar(16, 14, C.Y, C.W),
      spark(16, 6, C.O),
      dot(12, 6, C.Y2),
      dot(20, 6, C.Y2),
      // 滚出的迷你小石子
      disc(16, 25, 3, C.SL, C.W, C.SD)
    ),

    // 3.5 合并果子（暖木果篮满载苹果雪梨）
    P1090: () => art(
      shadow(5, 28, 22),
      // 篮子内水果
      disc(11, 12, 4, C.O, C.OL, C.OD),
      r(11, 7, 1, 2, C.ND),
      r(12, 6, 3, 2, C.E),
      disc(21, 12, 4, C.Y, C.YL, C.YD),
      r(21, 7, 1, 2, C.ND),
      r(18, 6, 3, 2, C.EL),
      disc(16, 14, 4, C.O, C.P, C.OD),
      // 暖木编织果篮
      poly([[3, 15], [29, 15], [25, 27], [7, 27]], C.K),
      poly([[4, 16], [28, 16], [24, 26], [8, 26]], C.N),
      box(3, 14, 26, 4, C.NL, C.Y, C.N),
      // 编织格纹
      r(9, 19, 3, 2, C.ND),
      r(15, 19, 3, 2, C.ND),
      r(21, 19, 3, 2, C.ND),
      r(12, 22, 3, 2, C.NL),
      r(18, 22, 3, 2, C.NL),
      spark(5, 7, C.Y2),
      dot(27, 6, C.E)
    ),

    // 3.6 字符串中的第一个唯一字符（木柄放大镜聚焦金砖）
    LC387: () => art(
      shadow(4, 28, 24),
      // 灰白字母砖排
      box(3, 14, 6, 6, C.W2, C.W, C.S),
      box(10, 14, 6, 6, C.Y, C.YL, C.YD),
      box(17, 14, 6, 6, C.W2, C.W, C.S),
      box(24, 14, 5, 6, C.W2, C.W, C.S),
      // 放大镜手柄
      poly([[18, 20], [21, 18], [28, 25], [25, 28]], C.K),
      poly([[19, 20], [21, 19], [27, 25], [25, 27]], C.N),
      r(21, 21, 2, 2, C.NL),
      // 放大镜圆框与天蓝镜片
      disc(13, 15, 8, C.K, C.SD, C.K),
      disc(13, 15, 6, C.BL, C.W, C.B),
      // 镜内放大的发光金块
      box(10, 12, 6, 6, C.Y, C.YL, C.YD),
      dot(11, 13, C.W),
      spark(5, 5, C.Y2),
      dot(23, 6, C.B)
    ),

    // 3.6 学籍管理（暖木档案柜 + 拉开抽屉与彩标签文件夹）
    P5266: () => art(
      shadow(4, 28, 24),
      // 档案柜主体
      box(4, 10, 24, 18, C.N, C.NL, C.ND),
      // 上层拉开抽屉里的彩色文件夹
      box(6, 5, 5, 7, C.O, C.OL, C.OD),
      box(11, 4, 5, 8, C.Y, C.YL, C.YD),
      box(16, 6, 5, 6, C.E, C.EL, C.ED),
      box(21, 5, 5, 7, C.B, C.BL, C.BD),
      // 上层抽屉前板
      box(3, 11, 26, 7, C.NL, C.Y, C.N),
      r(13, 14, 6, 2, C.K),
      r(14, 14, 4, 1, C.Y),
      // 下层抽屉前板
      box(6, 20, 20, 6, C.ND, C.N, C.K),
      r(13, 22, 6, 2, C.K),
      r(14, 22, 4, 1, C.S),
      spark(3, 5, C.Y2),
      dot(28, 4, C.O)
    ),

    // 3.7 找出游戏的获胜者（镶宝石金皇冠 + 橘红丝绒靠垫）
    LC1823: () => art(
      shadow(4, 28, 24),
      // 橘红丝绒靠垫
      box(3, 18, 26, 9, C.O, C.OL, C.OD),
      r(5, 22, 22, 2, C.YD),
      r(2, 19, 2, 2, C.Y),
      r(28, 19, 2, 2, C.Y),
      r(2, 25, 2, 2, C.Y),
      r(28, 25, 2, 2, C.Y),
      // 金皇冠
      poly([[6, 18], [5, 7], [11, 12], [16, 5], [21, 12], [27, 7], [26, 18]], C.K),
      poly([[7, 17], [6, 9], [11, 13], [16, 7], [21, 13], [26, 9], [25, 17]], C.Y),
      r(7, 15, 18, 2, C.YD),
      // 冠尖珍珠与中央宝石
      disc(5, 7, 1, C.W, C.W, C.S),
      disc(16, 5, 1, C.W, C.W, C.S),
      disc(27, 7, 1, C.W, C.W, C.S),
      r(15, 11, 2, 3, C.B),
      r(9, 13, 2, 2, C.O),
      r(21, 13, 2, 2, C.E),
      spark(10, 4, C.Y2),
      spark(22, 4, C.Y2)
    ),

    // 3.7 约瑟夫问题（彩色小棋子围圈 + 一枚出列弹跳）
    P1996: () => art(
      shadow(6, 28, 20),
      // 中央圆台
      disc(14, 17, 7, C.W2, C.W, C.W3),
      disc(14, 17, 4, C.EL, C.W, C.E),
      // 5 枚在圈内的彩色棋子
      disc(14, 9, 2, C.B, C.BL, C.BD),
      disc(21, 14, 2, C.Y, C.YL, C.YD),
      disc(19, 22, 2, C.E, C.EL, C.ED),
      disc(9, 22, 2, C.V, C.VL, C.VD),
      disc(7, 14, 2, C.S, C.SL, C.SD),
      // 出列弧线与弹跳的橘红棋子
      dot(23, 10, C.O),
      dot(25, 7, C.O),
      disc(27, 9, 2, C.O, C.OL, C.OD),
      spark(4, 6, C.Y2),
      dot(26, 20, C.Y2)
    ),

    // 3.8 数据流中的第 K 大元素（天蓝水流 + 三级领奖台 + 发光宝石）
    LC703: () => art(
      shadow(3, 28, 26),
      // 左上天蓝水流倾泻
      p("M2 5h10v4H7v4H4V9H2z", C.K),
      p("M3 6h8v2H6v4H5V8H3z", C.B),
      r(4, 6, 4, 1, C.BL),
      dot(3, 14, C.BL),
      dot(7, 15, C.B),
      // 三级金黄领奖台
      box(4, 20, 8, 8, C.S, C.SL, C.SD),
      box(12, 14, 8, 14, C.Y, C.YL, C.YD),
      box(20, 17, 8, 11, C.NL, C.Y, C.N),
      // 领奖台顶部宝石
      gem(16, 8, 4, 5, C.O, C.OL, C.OD),
      dot(15, 7, C.W),
      spark(24, 9, C.Y2),
      spark(28, 13, C.B)
    ),

    // 3.8 堆（三层金字塔二叉堆树）
    P3378: () => art(
      shadow(4, 28, 24),
      // 连接枝线
      poly([[15, 8], [17, 8], [10, 15], [8, 15]], C.K),
      poly([[15, 8], [17, 8], [24, 15], [22, 15]], C.K),
      poly([[8, 16], [10, 16], [6, 24], [4, 24]], C.K),
      poly([[8, 16], [10, 16], [13, 24], [11, 24]], C.K),
      poly([[22, 16], [24, 16], [20, 24], [18, 24]], C.K),
      poly([[22, 16], [24, 16], [27, 24], [25, 24]], C.K),
      // 顶层金黄宝石节点
      disc(16, 7, 4, C.Y, C.YL, C.YD),
      // 中层双松绿节点
      disc(9, 16, 3, C.E, C.EL, C.ED),
      disc(23, 16, 3, C.E, C.EL, C.ED),
      // 底层四天蓝节点
      disc(5, 24, 3, C.B, C.BL, C.BD),
      disc(12, 24, 3, C.B, C.BL, C.BD),
      disc(20, 24, 3, C.B, C.BL, C.BD),
      disc(27, 24, 3, C.B, C.BL, C.BD),
      spark(6, 5, C.Y2),
      spark(26, 5, C.Y2)
    ),

    // 4.1 按照频率将数组升序排序（四阶升序彩虹频次柱）
    LC1636: () => art(
      shadow(3, 28, 26),
      // 平整木底座
      box(2, 24, 28, 4, C.N, C.NL, C.ND),
      // 四阶升序柱（矮橘 -> 奶黄 -> 松绿 -> 高天蓝）
      bar(4, 18, 5, 6, C.O, C.OL, C.OD),
      bar(10, 14, 5, 10, C.Y, C.YL, C.YD),
      bar(16, 10, 5, 14, C.E, C.EL, C.ED),
      bar(22, 5, 5, 19, C.B, C.BL, C.BD),
      // 上升闪光箭头点
      dot(6, 15, C.O),
      dot(12, 11, C.Y2),
      dot(18, 7, C.E),
      spark(28, 3, C.Y2)
    ),

    // 4.1 奖学金（双燕尾绶带金黄奖章）
    P1093: () => art(
      shadow(8, 28, 16),
      // 橘红双燕尾绶带
      poly([[10, 16], [15, 16], [12, 29], [9, 26], [6, 28]], C.K),
      poly([[11, 17], [14, 17], [11, 27], [9, 25], [7, 26]], C.O),
      poly([[17, 16], [22, 16], [26, 28], [23, 26], [20, 29]], C.K),
      poly([[18, 17], [21, 17], [25, 26], [23, 25], [21, 27]], C.O),
      // 金黄奖章圆盘
      disc(16, 12, 8, C.Y, C.YL, C.YD),
      disc(16, 12, 5, C.YD, C.Y, C.N),
      // 中央亮星
      miniStar(16, 12, C.YL, C.W),
      spark(5, 6, C.Y2),
      spark(27, 6, C.B),
      dot(16, 2, C.O)
    ),

    // 4.2 分发饼干（可爱巧克力豆曲奇 + 萌咬痕 + 笑脸）
    LC455: () => art(
      shadow(6, 28, 20),
      grid(4, 4, [
        ".......KKKKKKKK.........",
        ".....KKYYYYYYYYKK.......",
        "...KKYYYYLLLLYYYYKK.....",
        "..KYYYYLLYYYYYYNNKK.....",
        ".KYYNNYYYYYYYYYYK.......",
        ".KYYYYYYYYYYYYYYK..K....",
        "KYYYYYYNNYYYYYYYYKK.K...",
        "KYYYYYYYYYYYYYYYYYYK....",
        "KYYYYYYYYYYYYYYYYYYYK...",
        "KYYYYYYYYYYYYYYYYYYYK...",
        "KYYYYYKYYKYYYYYYNNYYK...",
        "KYYYYYKYYKYYYYYYYYYYK...",
        "KYYYYPYYYYPYYYYYYYYYK...",
        "KYYYYYYKKYYYYYYYYYYYK...",
        "KYYNNYYYYYYYYYYDDYYYK...",
        "KYYYYYYYYYYYYYYYYDDYK...",
        ".KYYYYYYYYYYNNYYDDYK....",
        ".KYYYYYYYYYYYYYYDDK.....",
        "..KYYYYDDYYDDYYDDK......",
        "...KKDDDDDDDDDDKK.......",
        ".....KKKKKKKKKK........."
      ], { K: C.K, Y: C.NL, L: C.Y, N: C.ND, D: C.N, P: C.P }),
      // 饼干碎
      r(25, 11, 2, 2, C.NL),
      r(27, 15, 2, 2, C.YD),
      spark(4, 6, C.Y2),
      spark(27, 22, C.O)
    ),

    // 4.2 排队接水（黄铜水龙头 + 天蓝水流 + 松绿小水桶）
    P1223: () => art(
      shadow(9, 28, 14),
      // 墙壁水管
      box(2, 6, 8, 5, C.Y, C.YL, C.YD),
      r(5, 3, 2, 4, C.K),
      r(3, 3, 6, 2, C.YD),
      box(9, 7, 7, 4, C.Y, C.YL, C.YD),
      r(12, 10, 4, 3, C.K),
      r(13, 10, 2, 2, C.YD),
      // 清亮天蓝水流
      r(13, 13, 2, 7, C.B),
      r(13, 14, 1, 5, C.BL),
      dot(11, 18, C.BL),
      dot(17, 17, C.B),
      // 松绿小水桶
      poly([[9, 18], [23, 18], [21, 27], [11, 27]], C.K),
      poly([[10, 19], [22, 19], [20, 26], [12, 26]], C.E),
      r(10, 19, 12, 2, C.BL),
      r(12, 20, 5, 1, C.W),
      box(8, 17, 16, 2, C.EL, C.W, C.ED),
      spark(24, 9, C.B),
      dot(26, 20, C.Y2)
    ),

    // 4.3 无重叠区间（时间轴面板 + 3 条不重叠胶囊条）
    LC435: () => art(
      shadow(3, 28, 26),
      // 时间轴背景面板
      box(3, 5, 26, 22, C.W2, C.W, C.W3),
      // 底部标尺轴
      r(5, 23, 22, 1, C.SD),
      lineV(7, 22, 3, C.SD),
      lineV(13, 22, 3, C.SD),
      lineV(19, 22, 3, C.SD),
      lineV(25, 22, 3, C.SD),
      // 3 条互不重叠的彩色胶囊条
      box(5, 8, 8, 4, C.E, C.EL, C.ED),
      box(14, 13, 7, 4, C.B, C.BL, C.BD),
      box(22, 18, 6, 4, C.Y, C.YL, C.YD),
      // 错开虚线
      dot(13, 10, C.S),
      dot(21, 15, C.S),
      spark(27, 4, C.Y2),
      dot(4, 3, C.E)
    ),

    // 4.3 凌乱的 yyy / 线段覆盖（暖木布告板 + 红图钉彩便签）
    P1803: () => art(
      shadow(3, 28, 26),
      // 暖木布告板
      box(3, 4, 26, 23, C.N, C.NL, C.ND),
      frame(5, 6, 22, 19, C.W3, C.W2, C.S),
      // 彩色便签条
      box(6, 8, 11, 6, C.Y, C.YL, C.YD),
      disc(11, 9, 1, C.O, C.OL, C.OD),
      r(8, 11, 7, 1, C.ND),
      box(15, 11, 11, 7, C.BL, C.W, C.B),
      disc(20, 12, 1, C.O, C.OL, C.OD),
      r(17, 15, 7, 1, C.BD),
      box(7, 17, 12, 6, C.EL, C.W, C.E),
      disc(13, 18, 1, C.O, C.OL, C.OD),
      r(9, 20, 8, 1, C.ED),
      spark(28, 3, C.Y2)
    ),

    // 4.4 卡车上的最大单元数（可爱小货车满载木箱）
    LC1710: () => art(
      shadow(3, 27, 26),
      // 满载木箱货斗
      box(4, 6, 7, 6, C.Y, C.YL, C.YD),
      box(11, 8, 7, 4, C.NL, C.Y, C.N),
      box(3, 11, 16, 11, C.N, C.NL, C.ND),
      r(5, 13, 12, 1, C.YD),
      r(5, 16, 12, 1, C.YD),
      // 天蓝可爱车头
      box(19, 10, 9, 12, C.B, C.BL, C.BD),
      frame(21, 12, 5, 5, C.BL, C.W, C.B),
      r(22, 13, 2, 1, C.W),
      // 车灯与底盘
      r(27, 18, 2, 2, C.Y),
      r(3, 21, 26, 2, C.K),
      // 深棕车轮
      disc(8, 24, 3, C.K, C.SD, C.K),
      dot(8, 24, C.S),
      disc(23, 24, 3, C.K, C.SD, C.K),
      dot(23, 24, C.S),
      spark(26, 5, C.Y2),
      dot(2, 6, C.O)
    ),

    // 4.4 部分背包问题（焦糖皮背包 + 切开一角的金黄奶酪块）
    P2240: () => art(
      shadow(4, 28, 24),
      // 焦糖皮背包
      r(8, 4, 6, 3, C.K),
      r(9, 5, 4, 1, C.ND),
      box(3, 7, 15, 20, C.N, C.NL, C.ND),
      // 翻盖与金扣
      box(3, 7, 15, 8, C.O, C.OL, C.OD),
      box(9, 13, 3, 4, C.Y, C.YL, C.YD),
      // 前袋
      box(5, 18, 11, 7, C.NL, C.Y, C.N),
      // 切开一角的金黄奶酪/金块
      poly([[19, 17], [28, 14], [29, 24], [19, 26]], C.K),
      poly([[20, 18], [27, 15], [28, 23], [20, 25]], C.Y),
      poly([[20, 18], [27, 15], [25, 19], [20, 19]], C.YL),
      r(22, 21, 2, 2, C.YD),
      r(25, 20, 1, 1, C.YD),
      // 切出的一小角
      poly([[21, 11], [25, 9], [26, 13]], C.Y),
      spark(28, 7, C.Y2),
      dot(4, 4, C.E)
    ),

    // 5.1 三角形最小路径和（石阶金字塔 + 发光薄荷绿最优路径）
    LC120: () => art(
      shadow(4, 28, 24),
      // 4 层金字塔方块
      box(13, 4, 6, 5, C.E, C.EL, C.ED),
      box(10, 10, 5, 5, C.W2, C.W, C.S),
      box(16, 10, 5, 5, C.E, C.EL, C.ED),
      box(7, 16, 5, 5, C.W2, C.W, C.S),
      box(13, 16, 5, 5, C.E, C.EL, C.ED),
      box(19, 16, 5, 5, C.W2, C.W, C.S),
      box(4, 22, 5, 5, C.W2, C.W, C.S),
      box(10, 22, 5, 5, C.W2, C.W, C.S),
      box(16, 22, 5, 5, C.E, C.EL, C.ED),
      box(22, 22, 5, 5, C.W2, C.W, C.S),
      // 发光亮点连线
      dot(16, 9, C.YL),
      dot(17, 15, C.YL),
      dot(17, 21, C.YL),
      spark(5, 8, C.Y2),
      spark(26, 8, C.E)
    ),

    // 5.1 数字三角形（金黄橘红圆砖金字塔 + 顶星）
    P1216: () => art(
      shadow(4, 28, 24),
      // 顶星
      miniStar(16, 4, C.Y, C.W),
      // 4 层圆砖
      disc(16, 9, 3, C.O, C.OL, C.OD),
      disc(12, 14, 3, C.Y, C.YL, C.YD),
      disc(20, 14, 3, C.B, C.BL, C.BD),
      disc(8, 19, 3, C.E, C.EL, C.ED),
      disc(16, 19, 3, C.O, C.OL, C.OD),
      disc(24, 19, 3, C.Y, C.YL, C.YD),
      disc(5, 24, 3, C.B, C.BL, C.BD),
      disc(12, 24, 3, C.E, C.EL, C.ED),
      disc(20, 24, 3, C.Y, C.YL, C.YD),
      disc(27, 24, 3, C.O, C.OL, C.OD),
      dot(6, 7, C.B),
      dot(26, 7, C.O)
    ),

    // 5.1.1 最大子数组和（街机能量仪表 + 中段炽热波峰）
    LC53: () => art(
      shadow(3, 28, 26),
      // 深框仪表机身
      box(3, 6, 26, 21, C.K, C.SD, C.K),
      frame(5, 8, 22, 17, C.B2, C.BD, C.K),
      // 左右暗灰低柱
      r(6, 18, 2, 5, C.SD),
      r(9, 16, 2, 7, C.S),
      // 中央高亮爆发炽热子段
      r(12, 12, 2, 11, C.O),
      r(12, 12, 2, 2, C.Y),
      r(15, 9, 3, 14, C.O),
      r(15, 9, 3, 3, C.YL),
      r(19, 11, 2, 12, C.O),
      r(19, 11, 2, 2, C.Y),
      // 右侧暗灰低柱
      r(22, 17, 2, 6, C.S),
      r(25, 20, 2, 3, C.SD),
      // 顶部高亮括号
      r(12, 24, 9, 1, C.Y),
      spark(16, 3, C.O),
      dot(6, 3, C.Y2),
      dot(26, 3, C.B)
    ),

    // 5.1.1 最大子段和（横切地层块 + 中段翠绿金矿脉）
    P1115: () => art(
      shadow(3, 28, 26),
      // 横切岩层主体
      box(3, 9, 26, 18, C.SD, C.S, C.K),
      r(4, 10, 24, 4, C.N),
      r(4, 10, 24, 1, C.NL),
      // 中央翠绿金矿脉爆发
      box(10, 12, 12, 13, C.ED, C.E, C.E2),
      gem(13, 18, 3, 4, C.EL, C.W, C.E),
      gem(19, 17, 3, 5, C.Y, C.YL, C.YD),
      dot(16, 22, C.W),
      // 两侧暗石点缀
      r(5, 17, 3, 2, C.K),
      r(6, 22, 2, 2, C.S),
      r(24, 16, 3, 2, C.K),
      r(25, 21, 2, 2, C.S),
      spark(16, 5, C.Y2),
      dot(8, 6, C.E),
      dot(24, 6, C.Y2)
    ),

    // 5.1.2 最长递增子序列（递增台阶 + 跳跃橘红小球）
    LC300: () => art(
      shadow(3, 28, 26),
      // 四级递增台阶
      box(3, 22, 6, 5, C.S, C.SL, C.SD),
      box(9, 18, 6, 9, C.B, C.BL, C.BD),
      box(15, 14, 6, 13, C.E, C.EL, C.ED),
      box(21, 9, 7, 18, C.Y, C.YL, C.YD),
      // 跳跃弧线点
      dot(6, 18, C.O),
      dot(10, 13, C.O),
      dot(15, 9, C.O),
      // 跳跃中的可爱橘红小球
      disc(24, 5, 3, C.O, C.OL, C.OD),
      dot(23, 4, C.W),
      spark(8, 7, C.Y2),
      dot(29, 12, C.B)
    ),

    // 5.1.2 最长上升子序列（陶盆里节节拔高翠竹 + 顶星）
    B3637: () => art(
      shadow(9, 28, 14),
      // 陶盆
      poly([[10, 21], [22, 21], [20, 28], [12, 28]], C.K),
      poly([[11, 22], [21, 22], [19, 27], [13, 27]], C.N),
      box(9, 19, 14, 3, C.NL, C.Y, C.N),
      // 一节节拔高生长的竹竿
      box(14, 15, 4, 5, C.E, C.EL, C.ED),
      box(14, 10, 4, 5, C.E, C.EL, C.ED),
      box(14, 5, 4, 5, C.EL, C.W, C.E),
      // 舒展竹叶
      poly([[18, 14], [24, 11], [21, 15]], C.E),
      poly([[14, 11], [8, 8], [11, 12]], C.EL),
      poly([[18, 7], [23, 5], [21, 8]], C.EL),
      // 顶星
      miniStar(16, 3, C.Y, C.W),
      dot(7, 15, C.E),
      dot(25, 18, C.Y2)
    ),

    // 5.1.3 最长公共子序列（上下蓝橘丝带 + 3 道发光金桥）
    LC1143: () => art(
      shadow(4, 28, 24),
      // 3 道金黄连桥
      r(8, 11, 2, 10, C.K),
      r(9, 12, 1, 8, C.Y),
      r(15, 11, 2, 10, C.K),
      r(16, 12, 1, 8, C.Y),
      r(22, 11, 2, 10, C.K),
      r(23, 12, 1, 8, C.Y),
      // 上排天蓝丝带
      box(3, 6, 26, 6, C.B, C.BL, C.BD),
      r(7, 7, 4, 4, C.Y),
      r(14, 7, 4, 4, C.Y),
      r(21, 7, 4, 4, C.Y),
      // 下排橘红丝带
      box(3, 20, 26, 6, C.O, C.OL, C.OD),
      r(7, 21, 4, 4, C.Y),
      r(14, 21, 4, 4, C.Y),
      r(21, 21, 4, 4, C.Y),
      spark(16, 3, C.Y2),
      dot(5, 15, C.B),
      dot(27, 15, C.O)
    ),

    // 5.1.3 最长公共子序列（松绿与奶黄拼图块严丝合缝嵌合）
    B2175: () => art(
      shadow(4, 28, 24),
      // 左块松绿拼图
      box(4, 8, 12, 16, C.E, C.EL, C.ED),
      r(10, 5, 4, 4, C.K),
      r(11, 6, 2, 3, C.E),
      // 右块奶黄拼图
      box(16, 8, 12, 16, C.Y, C.YL, C.YD),
      r(20, 23, 4, 4, C.K),
      r(21, 23, 2, 3, C.YD),
      // 中央咬合凸榫
      box(14, 13, 5, 6, C.E, C.EL, C.ED),
      // 接缝闪光星
      miniStar(16, 16, C.W, C.YL),
      spark(5, 4, C.Y2),
      spark(27, 4, C.E)
    ),

    // 5.1.4 最长重复子数组（上下双胶片带 + 中段高亮一致窗）
    LC718: () => art(
      shadow(3, 28, 26),
      // 上胶片带
      box(2, 5, 28, 9, C.K, C.SD, C.K),
      r(4, 7, 5, 5, C.S),
      r(11, 7, 5, 5, C.O),
      r(17, 7, 5, 5, C.Y),
      r(24, 7, 4, 5, C.S),
      // 下胶片带
      box(2, 18, 28, 9, C.K, C.SD, C.K),
      r(4, 20, 5, 5, C.S),
      r(11, 20, 5, 5, C.O),
      r(17, 20, 5, 5, C.Y),
      r(24, 20, 4, 5, C.S),
      // 中段对齐高亮连接框
      r(10, 14, 13, 4, C.YL),
      r(10, 14, 1, 4, C.O),
      r(22, 14, 1, 4, C.O),
      spark(16, 16, C.O),
      dot(12, 8, C.W),
      dot(12, 21, C.W)
    ),

    // 5.1.4 最长公共子串（双色手链连环 + 中段 4 节天蓝金环闪亮）
    T493246: () => art(
      shadow(4, 28, 24),
      // 左右暗色链环
      box(2, 13, 5, 6, C.S, C.SL, C.SD),
      r(3, 15, 3, 2, C.W2),
      box(25, 13, 5, 6, C.S, C.SL, C.SD),
      r(26, 15, 3, 2, C.W2),
      // 中段连续 4 节闪亮天蓝金环
      box(6, 11, 6, 10, C.B, C.BL, C.BD),
      r(8, 13, 2, 6, C.W2),
      box(11, 12, 6, 8, C.Y, C.YL, C.YD),
      r(13, 14, 2, 4, C.W2),
      box(16, 11, 6, 10, C.B, C.BL, C.BD),
      r(18, 13, 2, 6, C.W2),
      box(21, 12, 5, 8, C.Y, C.YL, C.YD),
      r(23, 14, 1, 4, C.W2),
      // 同步闪光
      spark(10, 6, C.Y2),
      spark(21, 6, C.B),
      spark(16, 25, C.Y2)
    ),

    // 5.2 最长回文子序列（完全镜像对称的可爱像素蝴蝶）
    LC516: () => art(
      shadow(6, 28, 20),
      // 触角
      r(13, 5, 2, 3, C.K),
      r(17, 5, 2, 3, C.K),
      dot(12, 4, C.O),
      dot(19, 4, C.O),
      // 左上翅膀 + 右上镜像翅膀
      poly([[15, 14], [4, 6], [3, 15], [13, 17]], C.K),
      poly([[14, 14], [5, 8], [4, 14], [13, 16]], C.O),
      r(7, 10, 3, 3, C.Y),
      dot(6, 11, C.W),
      poly([[17, 14], [28, 6], [29, 15], [19, 17]], C.K),
      poly([[18, 14], [27, 8], [28, 14], [19, 16]], C.O),
      r(22, 10, 3, 3, C.Y),
      dot(25, 11, C.W),
      // 左下翅膀 + 右下镜像翅膀
      poly([[15, 17], [6, 18], [8, 26], [14, 23]], C.K),
      poly([[14, 18], [7, 19], [9, 25], [14, 22]], C.B),
      dot(10, 21, C.BL),
      poly([[17, 17], [26, 18], [24, 26], [18, 23]], C.K),
      poly([[18, 18], [25, 19], [23, 25], [18, 22]], C.B),
      dot(21, 21, C.BL),
      // 对称身体
      box(14, 9, 4, 15, C.N, C.NL, C.ND),
      spark(16, 2, C.Y2)
    ),

    // 5.2 石子合并（弱化版）（三颗叠放圆润鹅卵石 + 金黄合拢弧线）
    P1775: () => art(
      shadow(4, 28, 24),
      // 底层大石（暖灰 + 奶棕）
      box(3, 18, 13, 9, C.S, C.SL, C.SD),
      box(16, 18, 13, 9, C.NL, C.Y, C.N),
      // 顶层苔绿圆石
      box(10, 9, 12, 9, C.E, C.EL, C.ED),
      r(12, 11, 3, 1, C.W),
      // 金黄合拢箭头弧线
      r(5, 12, 3, 2, C.Y),
      r(6, 14, 2, 2, C.Y),
      r(24, 12, 3, 2, C.Y),
      r(24, 14, 2, 2, C.Y),
      spark(16, 5, C.Y2),
      dot(5, 8, C.E),
      dot(27, 8, C.O)
    ),

    // 6.1 分割等和子集（圆滚大西瓜整齐切开成等大两半）
    LC416: () => art(
      shadow(3, 28, 26),
      // 左半西瓜
      poly([[14, 5], [7, 8], [3, 15], [7, 23], [14, 26]], C.K),
      poly([[14, 7], [8, 9], [5, 15], [8, 22], [14, 24]], C.E),
      poly([[14, 9], [9, 11], [7, 15], [9, 20], [14, 22]], C.O),
      r(10, 12, 1, 2, C.K),
      r(11, 17, 1, 2, C.K),
      r(8, 15, 1, 1, C.K),
      r(6, 10, 1, 3, C.EL),
      // 右半西瓜（等大镜像微距浮分）
      poly([[18, 5], [25, 8], [29, 15], [25, 23], [18, 26]], C.K),
      poly([[18, 7], [24, 9], [27, 15], [24, 22], [18, 24]], C.E),
      poly([[18, 9], [23, 11], [25, 15], [23, 20], [18, 22]], C.O),
      r(21, 12, 1, 2, C.K),
      r(20, 17, 1, 2, C.K),
      r(23, 15, 1, 1, C.K),
      r(25, 10, 1, 3, C.EL),
      // 中央等分发光线
      spark(16, 4, C.Y2),
      spark(16, 26, C.Y2)
    ),

    // 6.1 采药（编织竹背篓装满翠绿草药与小红果）
    P1048: () => art(
      shadow(6, 28, 20),
      // 茂盛翠绿草药枝叶
      poly([[10, 14], [6, 7], [12, 9], [14, 14]], C.E),
      poly([[16, 14], [15, 4], [19, 8], [18, 14]], C.EL),
      poly([[20, 14], [26, 7], [24, 13], [21, 14]], C.E),
      // 药材小红果
      disc(11, 9, 1, C.O, C.OL, C.OD),
      disc(21, 10, 1, C.O, C.OL, C.OD),
      disc(16, 7, 1, C.Y, C.YL, C.YD),
      // 编织竹背篓
      poly([[5, 14], [27, 14], [23, 27], [9, 27]], C.K),
      poly([[6, 15], [26, 15], [22, 26], [10, 26]], C.NL),
      box(4, 13, 24, 3, C.YD, C.Y, C.N),
      // 编织纹理
      r(9, 18, 3, 2, C.N),
      r(15, 18, 3, 2, C.N),
      r(21, 18, 2, 2, C.N),
      r(12, 22, 3, 2, C.ND),
      r(18, 22, 3, 2, C.ND),
      spark(4, 6, C.BL),
      dot(27, 5, C.Y2)
    ),

    // 6.2 零钱兑换（粉橘色可爱小猪存钱罐 + 上方投入金币）
    LC322: () => art(
      shadow(5, 28, 22),
      // 投入的闪亮金币
      disc(16, 5, 3, C.Y, C.YL, C.YD),
      dot(15, 4, C.W),
      // 小猪翘耳
      poly([[8, 10], [10, 7], [13, 10]], C.K),
      poly([[9, 10], [10, 8], [12, 10]], C.PK),
      poly([[19, 10], [22, 7], [24, 10]], C.K),
      poly([[20, 10], [22, 8], [23, 10]], C.PK),
      // 圆嘟嘟猪身
      box(5, 11, 21, 14, C.PK, C.PKL, C.PKD),
      // 投币口
      r(13, 11, 6, 2, C.K),
      // 猪鼻
      box(22, 16, 5, 6, C.P, C.PKL, C.OD),
      r(24, 18, 1, 2, C.K),
      r(26, 18, 1, 2, C.K),
      // 黑豆眼与腮红
      r(19, 15, 2, 2, C.K),
      dot(19, 15, C.W),
      r(16, 18, 2, 1, C.O),
      // 尾巴
      r(3, 16, 2, 2, C.PKD),
      // 短粗小腿
      box(8, 24, 4, 3, C.PKD, C.PK, C.K),
      box(19, 24, 4, 3, C.PKD, C.PK, C.K),
      spark(6, 5, C.Y2),
      dot(27, 6, C.B)
    ),

    // 6.2 疯狂的采药（满溢翡翠魔法草药的炼药小坩埚）
    P1616: () => art(
      shadow(6, 28, 20),
      // 沸腾腾起的绿金魔法药叶与星花
      poly([[8, 14], [5, 7], [11, 8], [12, 14]], C.E),
      poly([[14, 13], [16, 4], [20, 9], [18, 13]], C.EL),
      poly([[21, 14], [27, 6], [25, 13], [22, 14]], C.E),
      spark(11, 4, C.Y2),
      spark(24, 4, C.Y2),
      // 坩埚锅口冒泡
      box(5, 13, 22, 4, C.EL, C.W, C.E),
      disc(11, 12, 2, C.Y, C.YL, C.YD),
      disc(21, 12, 2, C.EL, C.W, C.E),
      // 饱满圆滚坩埚身
      box(6, 16, 20, 10, C.SD, C.S, C.K),
      r(8, 18, 3, 2, C.W),
      r(9, 21, 1, 2, C.SL),
      // 金色箍带
      r(7, 21, 18, 2, C.YD),
      // 坩埚脚
      r(8, 26, 4, 2, C.K),
      r(20, 26, 4, 2, C.K),
      dot(3, 12, C.E),
      dot(28, 14, C.Y2)
    ),

    // 6.3 获得分数的方法数（同心圆箭靶 + 绿羽箭正中靶心）
    LC2585: () => art(
      shadow(6, 28, 20),
      // 靶支架
      poly([[9, 23], [11, 23], [7, 28], [5, 28]], C.N),
      poly([[19, 23], [21, 23], [25, 28], [23, 28]], C.N),
      // 同心圆箭靶
      disc(15, 15, 10, C.B, C.BL, C.BD),
      disc(15, 15, 7, C.W2, C.W, C.S),
      disc(15, 15, 5, C.O, C.OL, C.OD),
      disc(15, 15, 2, C.Y, C.YL, C.YD),
      // 绿羽像素箭斜插靶心
      poly([[15, 14], [26, 5], [27, 7], [16, 16]], C.K),
      poly([[16, 14], [25, 6], [26, 7], [17, 15]], C.N),
      poly([[24, 3], [29, 3], [26, 6]], C.E),
      poly([[26, 6], [29, 9], [29, 4]], C.EL),
      spark(5, 6, C.Y2),
      dot(28, 20, C.O)
    ),

    // 6.3 宝物筛选（打开的暖木镶金宝箱满溢宝石）
    P1776: () => art(
      shadow(4, 28, 24),
      // 打开的箱盖
      box(4, 5, 24, 8, C.N, C.NL, C.ND),
      r(5, 7, 22, 1, C.Y),
      r(7, 5, 3, 8, C.YD),
      r(22, 5, 3, 8, C.YD),
      // 箱内满溢宝石与金币
      gem(10, 13, 3, 4, C.B, C.BL, C.BD),
      gem(16, 11, 4, 5, C.O, C.OL, C.OD),
      gem(22, 13, 3, 4, C.E, C.EL, C.ED),
      disc(13, 15, 2, C.Y, C.YL, C.YD),
      disc(19, 15, 2, C.Y, C.YL, C.YD),
      // 暖木宝箱下半身
      box(4, 15, 24, 12, C.N, C.NL, C.ND),
      r(7, 15, 3, 12, C.YD),
      r(22, 15, 3, 12, C.YD),
      // 金锁扣
      box(14, 15, 4, 5, C.Y, C.YL, C.YD),
      dot(16, 17, C.K),
      spark(4, 11, C.Y2),
      spark(28, 10, C.B)
    ),

    // 6.4 和为目标值的最长子序列的长度（彩色积木柱叠到目标标尺线 + 绿旗）
    LC2915: () => art(
      shadow(4, 28, 24),
      // 金黄目标标尺线
      r(3, 9, 20, 2, C.K),
      r(4, 9, 18, 1, C.Y),
      // 彩色积木柱稳稳叠到标尺线
      box(6, 22, 11, 5, C.B, C.BL, C.BD),
      box(6, 17, 11, 5, C.E, C.EL, C.ED),
      box(6, 13, 11, 4, C.O, C.OL, C.OD),
      box(6, 9, 11, 4, C.Y, C.YL, C.YD),
      // 右侧对比矮积木
      box(19, 21, 5, 6, C.S, C.SL, C.SD),
      box(19, 16, 5, 5, C.W2, C.W, C.S),
      // 绿色达标小旗
      flag(20, 3, 13, C.E, C.EL),
      spark(4, 5, C.Y2),
      dot(14, 5, C.O)
    ),

    // 6.4 樱花（暖木枝头饱满五瓣樱粉像素樱花 + 嫩叶 + 飘瓣）
    P1833: () => art(
      shadow(6, 28, 20),
      // 暖木树枝
      poly([[2, 23], [14, 16], [28, 11], [29, 14], [15, 19], [3, 26]], C.K),
      poly([[3, 23], [14, 17], [27, 12], [28, 13], [15, 18], [4, 24]], C.N),
      // 嫩绿小叶
      poly([[20, 12], [26, 7], [25, 12]], C.E),
      poly([[9, 20], [5, 14], [10, 16]], C.EL),
      // 五瓣饱满樱粉花瓣
      disc(15, 8, 4, C.PK, C.PKL, C.PKD),
      disc(21, 13, 4, C.PK, C.PKL, C.PKD),
      disc(19, 20, 4, C.PK, C.PKL, C.PKD),
      disc(11, 20, 4, C.PK, C.PKL, C.PKD),
      disc(9, 13, 4, C.PK, C.PKL, C.PKD),
      // 金黄花蕊中心
      disc(15, 15, 3, C.Y, C.YL, C.YD),
      dot(14, 14, C.W),
      // 飘落花瓣与亮点
      r(4, 6, 2, 2, C.PKL),
      r(26, 21, 2, 2, C.PK),
      r(28, 24, 2, 1, C.PKL),
      spark(27, 5, C.Y2)
    )
  };
})();
