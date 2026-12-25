'use strict';
// 第 7～17 章。每次只绘制正在展开的练习，按行合并同色像素。
const topicArt = (() => {
  const ink = '#282925',
    paper = '#fffdf2',
    sun = '#ffcc42',
    amber = '#e78024';
  const sky = '#91dbed',
    sea = '#438cbd',
    deep = '#365371',
    snow = '#e0fafa';
  const mint = '#83d8a0',
    leaf = '#3c9569',
    pine = '#1d6556',
    wood = '#9d5536';
  const red = '#ef654b',
    rose = '#ffac9b',
    wine = '#aa423b',
    sand = '#ffdfa2';
  const colors = [sky, sun, mint, red];
  let pixels;
  const dot = (x, y, c) => {
    if (x >= 0 && x < 32 && y >= 0 && y < 32) pixels[y][x] = c;
  };
  function rect(x, y, w, h, c = ink) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, y + j, c);
  }
  function line(x, y, X, Y, c = ink, size = 1) {
    const n = Math.max(1, Math.abs(X - x), Math.abs(Y - y));
    for (let i = 0; i <= n; i++)
      rect(Math.round(x + ((X - x) * i) / n), Math.round(y + ((Y - y) * i) / n), size, size, c);
  }
  function disc(x, y, r, c) {
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r / 2) dot(x + i, y + j, c);
  }
  function box(x, y, w, h, c, shade) {
    rect(x + 1, y, w - 2, h);
    rect(x, y + 1, w, h - 2);
    rect(x + 1, y + 1, w - 2, h - 2, c);
    if (shade) rect(x + 1, y + h - 3, w - 2, 2, shade);
    if (h > 5) rect(x + 2, y + 1, w - 4, 1, paper);
  }
  function gem(x, y, c, r = 3) {
    disc(x, y, r, ink);
    disc(x, y, r - 1, c);
    dot(x - 1, y - 1, paper);
  }
  function face(x, y) {
    rect(x - 4, y, 1, 2);
    rect(x + 4, y, 1, 2);
    rect(x - 1, y + 2, 3, 1);
    dot(x - 2, y + 1, ink);
    dot(x + 2, y + 1, ink);
    rect(x - 6, y + 2, 2, 1, rose);
    rect(x + 5, y + 2, 2, 1, rose);
  }
  function spark(x, y, c = sun) {
    rect(x - 2, y, 5, 1, c);
    rect(x, y - 2, 1, 5, c);
    dot(x, y, paper);
  }
  function tag(x, y, c = red) {
    rect(x, y, 2, 10);
    rect(x + 1, y, 8, 6);
    rect(x + 2, y + 1, 6, 4, c);
    rect(x + 2, y + 1, 2, 1, paper);
  }
  function lens(x, y, c = sky) {
    line(x + 4, y + 4, x + 10, y + 10, ink, 4);
    line(x + 6, y + 6, x + 10, y + 10, wood, 2);
    disc(x, y, 8, ink);
    disc(x, y, 6, c);
    line(x - 4, y, x, y - 4, paper, 2);
    dot(x + 2, y - 3, paper);
  }
  function bars(values, active = []) {
    const w = Math.floor(26 / values.length);
    values.forEach((h, i) =>
      box(3 + i * w, 26 - h, w, h, active.includes(i) ? sun : sky, active.includes(i) ? amber : sea),
    );
    rect(2, 26, 28, 2);
  }
  function grid(x, y, n, m, paint, step = 6) {
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) box(x + step * i, y + step * j, step + 1, step + 1, paint(i, j));
  }
  function paperPad(c = sky) {
    box(5, 4, 22, 24, c, sea);
    box(7, 6, 18, 19, paper);
    box(11, 2, 10, 6, sun, amber);
    for (let i = 0; i < 3; i++) rect(10, 11 + 4 * i, 11 - i * 2, 1, deep);
  }
  function wave(y = 25) {
    for (let i = 0; i < 3; i++) {
      const x = 3 + i * 9;
      rect(x, y, 7, 2, sea);
      rect(x + 1, y + 3, 5, 1, sky);
    }
  }
  function heart(x, y) {
    for (let i = 0; i < 7; i++) line(x - 7 + i, y + 2 + i, x + 7 - i, y + 2 + i, ink, 2);
    disc(x - 4, y, 5, ink);
    disc(x + 4, y, 5, ink);
    disc(x - 4, y, 4, red);
    disc(x + 4, y, 4, red);
    for (let i = 0; i < 7; i++) rect(x - 7 + i, y + 1 + i, 15 - 2 * i, 1, red);
    rect(x - 6, y - 2, 3, 2, paper);
    rect(x - 7, y, 1, 1, paper);
  }
  function tree(x, y) {
    rect(x - 1, y - 5, 3, 6);
    rect(x, y - 4, 1, 4, wood);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 5; i++) {
        rect(x - i, y - 14 + j * 3 + i, i * 2 + 1, 2);
        if (i) rect(x - i + 1, y - 14 + j * 3 + i, i * 2 - 1, 1, j === 0 ? mint : j === 1 ? leaf : pine);
      }
  }
  function hills() {
    for (let i = 0; i < 19; i++) {
      const w = Math.floor(i * 0.72);
      rect(15 - w, 5 + i, w * 2 + 1, 2);
      if (i > 1) rect(16 - w, 5 + i, w * 2 - 1, 1, i < 8 ? paper : sky);
      if (i >= 8) rect(16, 5 + i, w - 1, 1, sea);
    }
    rect(4, 24, 24, 2);
    rect(8, 27, 16, 1, sky);
  }
  function house(x, y, c) {
    box(x - 5, y, 11, 10, paper, sand);
    rect(x - 1, y + 5, 3, 5);
    rect(x + 2, y + 3, 2, 2, sea);
    for (let i = 0; i <= 6; i++) {
      rect(x - i, y - 5 + i, 2 * i + 1, 2);
      if (i) rect(x - i + 1, y - 5 + i, 2 * i - 1, 1, c);
    }
  }
  function nodes(points, edges, highlight = []) {
    edges.forEach(([a, b], i) => line(...points[a], ...points[b], highlight.includes(i) ? amber : deep, 2));
    points.forEach(([x, y], i) => gem(x, y, colors[i % 4]));
  }
  function binary(levels, glow = [], stems = wood) {
    const rows = [
      [16, 5],
      [9, 14],
      [23, 14],
      [5, 24],
      [12, 24],
      [20, 24],
      [27, 24],
    ].slice(0, levels);
    rows.forEach(([x, y], i) => {
      if (i) line(x, y, ...rows[(i - 1) >> 1], stems, 2);
    });
    rows.forEach(([x, y], i) => gem(x, y, glow.includes(i) ? sun : i < 3 ? mint : sky, i === 0 ? 4 : 3));
  }
  function windowFrame(x, y, w, h) {
    rect(x, y, w, h, ink);
    rect(x + 1, y + 1, w - 2, h - 2, sun);
    rect(x + 2, y + 2, w - 4, h - 4, paper);
  }
  function cards(cols) {
    cols.forEach((c, i) => {
      const x = 3 + i * 9;
      box(x, 10, 9, 13, c);
      disc(x + 4, 16, 2, ink);
      dot(x + 4, 15, paper);
    });
  }
  function arrow(x, y, right = true) {
    const d = right ? 1 : -1;
    line(x, y, x + d * 7, y, ink, 2);
    line(x + d * 5, y - 3, x + d * 8, y, ink, 2);
    line(x + d * 5, y + 3, x + d * 8, y, ink, 2);
  }
  // 第 7～10 章，区间、窗口与有序结构。
  const scenes = {
    LC303() {
      bars([7, 13, 9, 16, 6, 11], [1, 2, 3]);
      rect(7, 5, 12, 2);
      rect(7, 6, 2, 3);
      rect(17, 6, 2, 3);
      spark(25, 5);
    },
    P8218() {
      box(3, 10, 26, 13, sun, amber);
      for (let i = 0; i < 8; i++) rect(5 + 3 * i, 11, 1, i % 2 ? 3 : 5);
      rect(9, 6, 14, 2, red);
      rect(9, 4, 2, 6, red);
      rect(21, 4, 2, 6, red);
      face(16, 16);
      spark(26, 26);
    },
    LC1109() {
      line(3, 23, 19, 7, ink, 5);
      line(5, 24, 21, 8, sky, 2);
      box(2, 13, 28, 7, paper, sky);
      rect(3, 9, 4, 7);
      rect(4, 10, 2, 5, red);
      rect(5, 15, 2, 3, red);
      for (let i = 10; i < 24; i += 4) rect(i, 15, 2, 2, deep);
      line(11, 19, 7, 25, ink, 4);
      line(12, 19, 8, 25, sky, 2);
      spark(25, 6);
      rect(19, 24, 7, 1, sea);
    },
    P2367() {
      paperPad();
      line(15, 16, 18, 19, red, 2);
      line(18, 19, 26, 9, red, 2);
      spark(27, 5);
    },
    LC304() {
      grid(3, 3, 4, 4, (i, j) => (i >= 1 && i <= 2 && j >= 1 && j <= 2 ? sun : sky));
      spark(27, 26, red);
    },
    P2004() {
      grid(3, 8, 4, 3, (i, j) => (i + j < 3 ? mint : sand));
      tag(17, 2);
      rect(6, 11, 2, 2, pine);
      spark(6, 5);
    },
    LC1331() {
      box(3, 17, 9, 10, sky, sea);
      box(11, 11, 10, 16, sun, amber);
      box(20, 20, 9, 7, mint, leaf);
      gem(16, 6, sun, 4);
      rect(15, 15, 2, 6);
      rect(14, 20, 4, 1);
    },
    P1496() {
      wave();
      rect(4, 19, 24, 2);
      rect(6, 21, 20, 3, wood);
      for (const [x, y] of [
        [6, 10],
        [13, 3],
        [21, 8],
      ]) {
        line(x + 3, y, x, 16, red, 4);
        line(x + 5, y + 5, x + 4, 16, amber, 3);
        rect(x + 2, 14, 3, 5, sun);
      }
      rect(8, 5, 2, 2, red);
      dot(24, 4, amber);
    },
    LC881() {
      wave();
      rect(3, 15, 26, 4);
      rect(5, 19, 22, 3);
      rect(7, 22, 18, 2);
      rect(4, 16, 24, 2, sun);
      rect(6, 18, 20, 3, red);
      rect(8, 21, 16, 2, wine);
      for (const x of [10, 21]) {
        gem(x, 10, sand, 5);
        rect(x - 2, 10, 1, 2);
        rect(x + 2, 10, 1, 2);
        box(x - 4, 14, 9, 5, sun);
      }
      spark(16, 4);
    },
    P1094() {
      for (const [x, y, c] of [
        [4, 9, sky],
        [15, 15, red],
      ]) {
        box(x, y, 13, 12, c);
        box(x - 1, y - 2, 15, 5, c);
        rect(x + 5, y - 1, 3, 12, sun);
        gem(x + 4, y - 4, sun, 2);
        gem(x + 8, y - 4, sun, 2);
      }
      spark(24, 6);
    },
    LC209() {
      bars([5, 9, 15, 19, 8], [2, 3]);
      rect(13, 3, 10, 2, red);
      rect(13, 5, 2, 3, red);
      rect(21, 5, 2, 3, red);
    },
    P1102() {
      gem(7, 17, sky, 5);
      gem(24, 17, red, 5);
      rect(13, 16, 6, 2);
      rect(7, 24, 18, 2);
      rect(7, 22, 2, 2);
      rect(23, 22, 2, 2);
      spark(15, 7);
    },
    LC643() {
      bars([12, 18, 8, 17, 14], [1, 2, 3]);
      for (let i = 1; i < 29; i += 4) rect(i, 12, 3, 2, wine);
      spark(25, 5);
    },
    P1614() {
      heart(15, 12);
      line(3, 16, 9, 16, paper);
      line(10, 16, 12, 12, paper);
      line(12, 12, 15, 19, paper);
      line(15, 19, 18, 15, paper);
      rect(18, 15, 10, 1, paper);
      spark(26, 5);
      spark(6, 23, sky);
    },
    LC34() {
      grid(3, 12, 4, 1, (i) => (i === 1 || i === 2 ? sun : sky));
      arrow(2, 6);
      arrow(28, 24, false);
      rect(9, 21, 13, 1, red);
    },
    P2249() {
      paperPad(mint);
      lens(16, 15);
      dot(16, 15, ink);
      rect(18, 14, 2, 2, deep);
    },
    LC875() {
      for (let i = 0; i < 2; i++) {
        let x = 7 + 5 * i,
          y = 5 + 2 * i;
        line(x, y, x + 2, y + 9, ink, 5);
        line(x + 2, y + 9, x + 8, y + 14, ink, 5);
        line(x + 8, y + 14, x + 12, y + 14, ink, 5);
        line(x + 1, y + 1, x + 3, y + 10, sun, 3);
        line(x + 3, y + 10, x + 9, y + 15, sun, 3);
        line(x + 9, y + 15, x + 12, y + 15, amber, 3);
        rect(x, y - 2, 4, 3, wood);
      }
      spark(23, 8);
      spark(5, 24);
    },
    P1873() {
      tree(9, 24);
      tree(19, 18);
      rect(3, 25, 25, 2, wood);
      line(16, 13, 27, 26, ink, 3);
      line(17, 14, 28, 27, wood);
      box(14, 12, 10, 6, sky, sea);
      rect(13, 14, 2, 6, deep);
    },
    LC739() {
      disc(21, 10, 8, sun);
      spark(27, 19, amber);
      box(7, 3, 8, 22, paper);
      disc(11, 23, 6, ink);
      disc(11, 23, 5, paper);
      disc(11, 23, 4, red);
      rect(10, 10, 3, 14, red);
      for (let y = 6; y < 19; y += 4) rect(13, y, 2, 1);
      face(21, 9);
    },
    P5788() {
      for (let i = 0; i < 4; i++) box(4 + i, 22 - i * 5, 18 - i * 2, 6, colors[i]);
      rect(24, 7, 2, 19);
      line(20, 11, 24, 6, ink, 2);
      line(24, 6, 28, 11, ink, 2);
    },
    LC239() {
      bars([6, 11, 18, 8, 14]);
      for (let x of [6, 21]) rect(x, 5, 2, 23, red);
      rect(6, 4, 17, 2, red);
      rect(6, 27, 17, 2, red);
      spark(15, 5);
    },
    P1886() {
      windowFrame(5, 4, 22, 20);
      rect(8, 7, 16, 14, sky);
      rect(15, 5, 2, 19);
      line(9, 12, 13, 8, paper, 2);
      line(18, 15, 22, 11, paper, 2);
      rect(2, 24, 28, 2);
      rect(8, 27, 15, 1, sea);
    },

    // 第 11～13 章，搜索、树与连通性。
    LC79() {
      grid(3, 4, 4, 4, (i, j) => (i === j ? sun : mint));
      lens(16, 14);
      rect(15, 11, 3, 1);
      rect(14, 12, 1, 6);
      rect(18, 12, 1, 6);
      rect(15, 14, 3, 1);
    },
    P1605() {
      box(3, 3, 26, 26, sand);
      for (const [x, y, w, h] of [
        [4, 10, 10, 2],
        [9, 11, 2, 10],
        [4, 23, 12, 2],
        [16, 4, 2, 13],
        [16, 16, 8, 2],
        [22, 9, 6, 2],
        [20, 21, 2, 7],
      ])
        rect(x, y, w, h, wood);
      gem(7, 7, mint, 2);
      gem(25, 24, red, 2);
    },
    LC329() {
      grid(3, 4, 4, 4, (i, j) => (i + j < 3 ? sky : mint));
      for (let i = 0; i < 4; i++) {
        rect(5 + i * 6, 24 - i * 6, 3, 3, red);
        if (i < 3) {
          rect(7 + i * 6, 25 - i * 6, 6, 1, red);
          rect(12 + i * 6, 19 - i * 6, 1, 7, red);
        }
      }
      spark(24, 4);
    },
    P1434() {
      hills();
      line(15, 4, 27, 21, paper, 2);
      line(8, 9, 24, 27, red, 2);
      line(5, 11, 21, 29, amber, 2);
      spark(5, 5, sky);
    },
    LC1926() {
      box(4, 4, 23, 24, deep, ink);
      box(7, 6, 15, 21, mint, leaf);
      gem(18, 17, sun, 2);
      rect(11, 10, 10, 8, mint);
      arrow(10, 12);
      rect(4, 27, 24, 2, wood);
      spark(26, 6);
    },
    P1135() {
      box(5, 3, 22, 26, deep, ink);
      box(7, 9, 18, 18, sky, sea);
      rect(15, 9, 2, 18);
      rect(11, 5, 10, 2, sun);
      for (let i = 0; i < 3; i++) {
        rect(11 - i, 14 + i, 2 * i + 1, 1, pine);
        rect(20 - i, 21 - i, 2 * i + 1, 1, wine);
      }
      rect(10, 16, 3, 4, pine);
      rect(19, 16, 3, 4, wine);
    },
    LC46() {
      cards([red, sun, sky]);
      arrow(4, 5);
      arrow(25, 26, false);
      spark(24, 5);
    },
    P1706() {
      for (let i = 0; i < 3; i++) {
        const x = 4 + i * 8,
          y = [16, 5, 12][i];
        box(x, y, 9, 12, colors[i]);
        for (let j = 0; j <= i; j++) rect(x + 3, y + 3 + 2 * j, 3, 1);
      }
      spark(5, 7);
      spark(24, 25, red);
    },
    LC77() {
      cards([sky, mint, sky]);
      line(5, 6, 7, 8, leaf, 2);
      line(7, 8, 11, 3, leaf, 2);
      line(22, 6, 24, 8, leaf, 2);
      line(24, 8, 28, 3, leaf, 2);
      rect(6, 25, 20, 2, amber);
    },
    P1157() {
      for (const [x, y, c] of [
        [6, 9, red],
        [16, 9, mint],
        [26, 9, sky],
        [11, 21, sun],
        [21, 21, red],
      ])
        gem(x, y, c, 4);
      rect(6, 27, 20, 2, pine);
      spark(22, 3);
    },
    LC94() {
      binary(7, [3, 1, 4]);
      spark(25, 5);
    },
    P1305() {
      tree(16, 28);
      tree(8, 25);
      tree(23, 25);
      rect(5, 27, 22, 2, leaf);
      gem(16, 7, red, 5);
      spark(7, 6);
    },
    LC106() {
      binary(5, [0, 2]);
      box(18, 20, 12, 8, sun, amber);
      rect(22, 18, 4, 3);
      rect(22, 19, 4, 3, sun);
    },
    P1030() {
      binary(7, [0, 1, 3]);
      tag(22, 2, red);
      rect(3, 28, 26, 1, leaf);
    },
    LC102() {
      for (const [x, y, n] of [
        [12, 3, 8],
        [5, 12, 22],
        [1, 21, 30],
      ])
        rect(x, y, n, 7, sand);
      binary(7, [1, 2]);
      spark(6, 6);
    },
    LC104() {
      nodes(
        [
          [9, 4],
          [6, 14],
          [16, 14],
          [11, 24],
          [21, 24],
        ],
        [
          [0, 1],
          [0, 2],
          [2, 3],
          [2, 4],
        ],
        [1, 3],
      );
      rect(26, 4, 3, 24, amber);
      for (let i = 0; i < 5; i++) rect(25, 5 + i * 5, 3, 1);
    },
    P4913() {
      tree(8, 26);
      rect(5, 27, 22, 2, wood);
      tree(20, 25);
      disc(20, 10, 8, ink);
      disc(20, 10, 7, mint);
      disc(17, 9, 3, leaf);
      gem(22, 7, red, 2);
      rect(20, 16, 2, 10, wood);
      spark(6, 5);
    },
    LC547() {
      house(9, 10, red);
      house(22, 18, sky);
      line(4, 23, 12, 23, leaf, 2);
      tree(24, 15);
      spark(16, 4);
    },
    P1551() {
      line(8, 11, 23, 11, wood, 2);
      rect(14, 11, 3, 10, wood);
      for (const [x, y, c] of [
        [8, 9, sun],
        [23, 9, sky],
        [15, 22, mint],
      ]) {
        gem(x, y, c, 6);
        rect(x - 2, y, 1, 2);
        rect(x + 2, y, 1, 2);
        dot(x, y + 2, ink);
      }
    },
    '13.2/LC1584'() {
      nodes(
        [
          [5, 7],
          [16, 11],
          [26, 5],
          [5, 24],
          [23, 24],
        ],
        [
          [0, 1],
          [1, 2],
          [1, 3],
          [1, 4],
        ],
        [0, 1],
      );
      spark(14, 25);
    },
    P3366() {
      nodes(
        [
          [5, 5],
          [16, 6],
          [27, 7],
          [10, 17],
          [24, 17],
          [16, 26],
        ],
        [
          [0, 3],
          [1, 3],
          [2, 4],
          [3, 4],
          [3, 5],
        ],
        [2, 3, 4],
      );
    },
    '13.3/LC1584'() {
      grid(4, 4, 4, 4, () => snow);
      nodes(
        [
          [5, 6],
          [15, 6],
          [26, 15],
          [15, 25],
          [5, 20],
        ],
        [
          [0, 1],
          [0, 4],
          [4, 3],
          [1, 2],
        ],
        [0, 1, 2, 3],
      );
    },
    P1546() {
      for (const x of [6, 25]) {
        line(x, 7, x - 4, 26, deep, 2);
        line(x, 7, x + 4, 26, deep, 2);
        rect(x - 4, 20, 10, 2, deep);
        rect(x - 4, 12, 10, 2, deep);
        gem(x, 7, red, 3);
      }
      line(7, 8, 16, 14, amber, 2);
      line(16, 14, 25, 8, amber, 2);
      spark(15, 6);
    },
    // 第 14～17 章，图与字符串、区间更新。
    LC1971() {
      nodes(
        [
          [6, 25],
          [8, 12],
          [16, 18],
          [25, 23],
          [26, 9],
        ],
        [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
        ],
        [0, 1, 2, 3],
      );
      tag(13, 2);
    },
    P5318() {
      box(3, 9, 20, 20, red, wine);
      box(6, 5, 20, 20, sky, sea);
      box(9, 2, 19, 20, paper, sand);
      for (let i = 0; i < 4; i++) rect(12, 6 + i * 3, 11 - i, 1, deep);
      lens(12, 19, mint);
    },
    LC200() {
      wave();
      disc(16, 21, 6, sand);
      rect(7, 21, 18, 3, amber);
      rect(9, 20, 14, 2, sun);
      line(16, 9, 13, 20, wood, 3);
      for (let i = 0; i < 4; i++) {
        const x = [5, 10, 22, 26][i];
        line(17, 9, x, i === 1 || i === 2 ? 4 : 12, pine, 3);
        line(17, 8, x, i === 1 || i === 2 ? 3 : 11, mint, 2);
      }
      gem(17, 12, wood, 2);
      spark(5, 5);
    },
    P1596() {
      grid(3, 4, 4, 4, (i, j) =>
        [
          [0, 1, 1, 0],
          [1, 1, 0, 0],
          [0, 0, 0, 1],
          [0, 0, 1, 1],
        ][j][i]
          ? sea
          : mint,
      );
      rect(11, 7, 4, 1, paper);
      rect(6, 13, 6, 1, paper);
      rect(21, 25, 5, 1, paper);
      gem(7, 21, leaf, 2);
    },
    LC207() {
      box(4, 17, 23, 10, red, wine);
      rect(7, 19, 19, 5, paper);
      rect(19, 18, 4, 7, sun);
      box(7, 10, 17, 7, deep);
      for (let i = 0; i < 6; i++) rect(15 - i * 2, 3 + i, 2 + i * 4, 11 - 2 * i, ink);
      rect(26, 9, 2, 8, sun);
      gem(27, 17, sun, 2);
      rect(10, 8, 10, 1, sea);
    },
    P1113() {
      paperPad(sun);
      for (let i = 0; i < 3; i++) {
        line(18, 12 + 4 * i, 20, 14 + 4 * i, leaf, 2);
        line(20, 14 + 4 * i, 24, 10 + 4 * i, leaf, 2);
      }
      spark(5, 4);
    },
    LC743() {
      for (let r = 12; r >= 4; r -= 4)
        for (let x = -r; x <= r; x++)
          rect(15 + x, 17 - r + Math.round((x * x) / (2 * r)), 2, 2, r === 8 ? sea : pine);
      gem(16, 20, sun, 4);
      rect(15, 23, 2, 4);
      rect(9, 27, 14, 2);
    },
    P4779() {
      nodes(
        [
          [5, 24],
          [6, 7],
          [15, 13],
          [25, 20],
          [26, 5],
        ],
        [
          [0, 1],
          [0, 2],
          [2, 3],
          [1, 2],
          [2, 4],
          [3, 4],
        ],
        [1, 4],
      );
      spark(17, 24);
    },
    LC1334() {
      disc(15, 15, 13, sky);
      disc(15, 15, 12, snow);
      house(15, 14, red);
      gem(6, 8, mint);
      gem(23, 7, sun);
      gem(26, 22, sky);
      gem(7, 24, red);
    },
    P2910() {
      rect(4, 25, 24, 2, leaf);
      house(8, 15, sky);
      house(24, 15, red);
      rect(12, 19, 8, 3, wood);
      rect(15, 16, 2, 5);
      tag(15, 2);
      spark(5, 5);
    },
    LC125() {
      box(4, 6, 24, 18, sky, sea);
      rect(15, 4, 2, 23);
      for (const x of [6, 19]) {
        rect(x, 11, 7, 9, paper);
        rect(x + 2, 9, 3, 2, paper);
        rect(x + 1, 15, 1, 2);
        rect(x + 5, 15, 1, 2);
        dot(x + 3, 18, red);
      }
      spark(25, 5);
      rect(10, 27, 12, 1, amber);
    },
    LC151() {
      box(4, 8, 13, 7, sky);
      box(18, 8, 10, 7, sun);
      box(4, 18, 10, 7, sun);
      box(15, 18, 13, 7, sky);
      arrow(9, 3);
      arrow(22, 27, false);
    },
    P1308() {
      paperPad(red);
      rect(10, 10, 6, 3, sun);
      rect(10, 18, 6, 3, sun);
      gem(22, 21, sky, 6);
      rect(19, 20, 6, 2);
      rect(21, 18, 2, 6);
    },
    LC28() {
      grid(3, 5, 4, 1, (i) => [mint, sun, sky, sun][i]);
      grid(9, 15, 2, 1, (i) => (i ? sky : sun));
      lens(13, 15, snow);
      rect(10, 14, 3, 4, amber);
      rect(14, 14, 3, 4, sea);
    },
    P3375() {
      for (let i = 0; i < 5; i++) {
        box(2 + i * 5, 6, 6, 7, [sky, red, sky, red, sun][i]);
        box(5 + i * 5, 17, 6, 7, [red, sky, red, sun, mint][i]);
      }
      rect(7, 14, 18, 2, amber);
      arrow(12, 27);
    },
    '17.1/LC307'() {
      bars([6, 10, 9, 14, 6], [1, 2, 3]);
      line(15, 15, 24, 4, ink, 4);
      line(16, 15, 25, 4, sun, 2);
      rect(24, 3, 4, 4, red);
      dot(14, 19, ink);
    },
    P2068() {
      box(4, 5, 23, 21, wood);
      rect(6, 7, 19, 17, sand);
      for (let y = 9; y < 23; y += 6) {
        rect(5, y, 20, 1);
        for (let i = 0; i < 3; i++) gem(8 + i * 5 + (y === 15 ? 5 : 0), y, y === 15 ? sky : red, 2);
      }
      spark(26, 5);
    },
    '17.2/LC307'() {
      for (let i = 0; i < 4; i++) box(3 + i * 6, 21, 7, 7, sky);
      box(3, 13, 13, 7, mint);
      box(15, 13, 13, 7, mint);
      box(3, 5, 25, 7, sun);
      spark(23, 5, red);
    },
    P3374() {
      for (let i = 0; i < 4; i++) box(4 + 6 * i, 22, 6, 6, sky);
      box(4, 16, 12, 6, mint);
      box(16, 16, 12, 6, mint);
      box(4, 10, 24, 6, sun);
      rect(24, 3, 2, 6);
      rect(22, 5, 6, 2);
      spark(9, 5);
    },
  };

  return (key, id) => {
    const draw = scenes[key] || scenes[id];
    if (!draw) return '';
    pixels = Array.from({ length: 32 }, () => Array(32).fill(null));
    rect(7, 29, 18, 1, '#e7dcba');
    draw();
    const paths = new Map();
    pixels.forEach((row, y) => {
      for (let x = 0; x < 32; ) {
        const color = row[x],
          start = x++;
        while (x < 32 && row[x] === color) x++;
        if (color)
          paths.set(
            color,
            (paths.get(color) || '') + 'M' + start + ' ' + y + 'h' + (x - start) + 'v1H' + start + 'Z',
          );
      }
    });
    return Array.from(paths, ([fill, d]) => '<path fill="' + fill + '" d="' + d + '"/>').join('');
  };
})();
