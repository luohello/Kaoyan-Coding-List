const chapters = [
  {
    "number": 0,
    "title": "入门题",
    "sections": [
      {
        "id": "0.1",
        "title": "最简输入输出",
        "priority": 0,
        "problems": [
          {
            "id": "LC 2235",
            "title": "两整数相加",
            "url": "https://leetcode.cn/problems/add-two-integers/",
            "level": "简单",
            "focus": "用 `return` 返回两数之和"
          },
          {
            "id": "P1001",
            "title": "A+B Problem",
            "url": "https://www.luogu.com.cn/problem/P1001",
            "level": "简单",
            "focus": "用 `cin` 和 `cout` 读写单组数据"
          }
        ],
        "lcHint": "平台传入 num1 和 num2，直接返回两数之和。",
        "lgHint": "只读一组整数。用 cout 输出和，不要输出提示语。"
      },
      {
        "id": "0.2",
        "title": "浮点数格式化输出",
        "priority": 0,
        "problems": [
          {
            "id": "P5706",
            "title": "再分肥宅水",
            "url": "https://www.luogu.com.cn/problem/P5706",
            "level": "简单",
            "focus": "用 `fixed << setprecision(3)` 或 `%.3f` 保留三位小数"
          }
        ],
        "lgHint": "用 double 读入总量。输入 10 4 时，第一行应为 2.500，第二行为 8。"
      },
      {
        "id": "0.3",
        "title": "含空格整行读取",
        "priority": 0,
        "problems": [
          {
            "id": "P5015",
            "title": "标题统计",
            "url": "https://www.luogu.com.cn/problem/P5015",
            "level": "简单",
            "focus": "用 `getline` 读取含空格的整行"
          }
        ],
        "lgHint": "标题就在第一行，直接 getline。输入 A1 b2 时，读入五个字符，计数结果为 4。"
      }
    ]
  },
  {
    "number": 1,
    "title": "枚举与模拟",
    "sections": [
      {
        "id": "1.1",
        "title": "枚举",
        "priority": 0,
        "problems": [
          {
            "id": "LC 2094",
            "title": "找出 3 位偶数",
            "url": "https://leetcode.cn/problems/finding-3-digit-even-numbers/",
            "level": "简单",
            "focus": "枚举三位偶数，检查每个数字的可用次数"
          },
          {
            "id": "P1618",
            "title": "三连击（升级版）",
            "url": "https://www.luogu.com.cn/problem/P1618",
            "level": "中等",
            "focus": "枚举首个三位数"
          }
        ],
        "lcHint": "从 100 开始每次加 2，逐位检查所需数量是否超过输入中该数字的出现次数。",
        "lgHint": "枚举第一个数，按比例得到另两个数，再检查数字是否重复。"
      },
      {
        "id": "1.2",
        "title": "模拟",
        "priority": 0,
        "problems": [
          {
            "id": "LC 661",
            "title": "图片平滑器",
            "url": "https://leetcode.cn/problems/image-smoother/",
            "level": "简单",
            "focus": "用方向数组扫描九宫格"
          },
          {
            "id": "P2670",
            "title": "扫雷游戏",
            "url": "https://www.luogu.com.cn/problem/P2670",
            "level": "简单",
            "focus": "方向数组模拟八邻域"
          }
        ],
        "lcHint": "把中心格也算入平均值，边角只除以实际参与的格数。扫雷只看周围八格。",
        "lgHint": "枚举八个方向，单独测试角落和边界。"
      },
      {
        "id": "1.3",
        "title": "日期模拟",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1154",
            "title": "一年中的第几天",
            "url": "https://leetcode.cn/problems/day-of-the-year/",
            "level": "简单",
            "focus": "判断闰年，累加当月之前各月的天数"
          },
          {
            "id": "P5716",
            "title": "月份天数",
            "url": "https://www.luogu.com.cn/problem/P5716",
            "level": "简单",
            "focus": "用月份天数表处理大小月和闰年二月"
          },
          {
            "id": "P2010",
            "title": "回文日期",
            "url": "https://www.luogu.com.cn/problem/P2010",
            "level": "中等",
            "focus": "枚举年份，反转年份构造月日并检查日期是否合法"
          }
        ],
        "lcHint": "先把答案设为当天的日号，再加上前面各月的天数。用闰年的 2 月 29 日和 3 月 1 日检查是否多算了一天。",
        "lgHint": "P5716 用 1900 年和 2000 年的二月自测，整百年要能被 400 整除才是闰年。P2010 把年份 `2010` 反转得到 `0102`，先验证月日，再检查完整日期是否落在给定闭区间内。"
      },
      {
        "id": "1.4",
        "title": "进制转换",
        "priority": 0,
        "problems": [
          {
            "id": "LC 504",
            "title": "七进制数",
            "url": "https://leetcode.cn/problems/base-7/",
            "level": "简单",
            "focus": "反复除以 7，逆序拼接余数"
          },
          {
            "id": "P1143",
            "title": "进制转换",
            "url": "https://www.luogu.com.cn/problem/P1143",
            "level": "中等",
            "focus": "按位乘加转成十进制，再除基取余转成目标进制"
          }
        ],
        "lcHint": "输入为 0 时直接返回 `\"0\"`。负数先取绝对值，反转余数序列后再把负号放到最前面。",
        "lgHint": "从左到右读入每一位，按 `x = x * n + 当前位的值` 累加。转出时用 `0123456789ABCDEF` 查表，把余数换成字符。"
      }
    ]
  },
  {
    "number": 2,
    "title": "位运算与基础数论",
    "sections": [
      {
        "id": "2.1",
        "title": "基础位运算",
        "priority": 0,
        "problems": [
          {
            "id": "LC 136",
            "title": "只出现一次的数字",
            "url": "https://leetcode.cn/problems/single-number/",
            "level": "简单",
            "focus": "异或累积"
          },
          {
            "id": "P1469",
            "title": "找筷子",
            "url": "https://www.luogu.com.cn/problem/P1469",
            "level": "中等",
            "focus": "按位异或"
          }
        ],
        "lcHint": "相同的数两两抵消。用 0 初始化，遍历一遍。",
        "lgHint": "利用两个相同数异或为零的性质。"
      },
      {
        "id": "2.2",
        "title": "最大公约数与最小公倍数",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1979",
            "title": "找出数组的最大公约数",
            "url": "https://leetcode.cn/problems/find-greatest-common-divisor-of-array/",
            "level": "简单",
            "focus": "手写辗转相除法"
          },
          {
            "id": "P1029",
            "title": "最大公约数和最小公倍数问题",
            "url": "https://www.luogu.com.cn/problem/P1029",
            "level": "中等",
            "focus": "辗转相除法与最小公倍数公式"
          }
        ],
        "lcHint": "先找最小值和最大值，再对这两个数做辗转相除。洛谷还要用到最小公倍数。",
        "lgHint": "利用两数乘积等于最大公约数和最小公倍数的乘积，枚举因数对并核对最大公约数，注意有序对计数。"
      },
      {
        "id": "2.3",
        "title": "质数判定",
        "priority": 1,
        "problems": [
          {
            "id": "LC 2614",
            "title": "对角线上的质数",
            "url": "https://leetcode.cn/problems/prime-in-diagonal/",
            "level": "简单",
            "focus": "两条对角线逐个试除"
          },
          {
            "id": "P5736",
            "title": "质数筛",
            "url": "https://www.luogu.com.cn/problem/P5736",
            "level": "中等",
            "focus": "逐个试除至平方根"
          }
        ],
        "lcHint": "只查每行第 i 和第 n−1−i 列。1 不是质数，没有质数时返回 0。",
        "lgHint": "逐个试除到平方根即可，单独处理 1。"
      },
      {
        "id": "2.4",
        "title": "快速幂",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1922",
            "title": "统计好数字的数目",
            "url": "https://leetcode.cn/problems/count-good-numbers/",
            "level": "中等",
            "focus": "计数后用模快速幂"
          },
          {
            "id": "P1226",
            "title": "快速幂",
            "url": "https://www.luogu.com.cn/problem/P1226",
            "level": "中等",
            "focus": "二进制快速幂，每步取模"
          }
        ],
        "lcHint": "从下标 0 开始，偶数位有 5 种选择，奇数位有 4 种。两次幂相乘后对 10⁹+7 取模。",
        "lgHint": "按指数的二进制位处理，乘法后立即取模。注意指数为 0 的情况，按题面原样输出算式。"
      },
      {
        "id": "2.5",
        "title": "矩阵快速幂",
        "priority": 2,
        "problems": [
          {
            "id": "LC 509",
            "title": "斐波那契数",
            "url": "https://leetcode.cn/problems/fibonacci-number/",
            "level": "简单",
            "focus": "手写 2×2 矩阵快速幂"
          },
          {
            "id": "P1962",
            "title": "斐波那契数列",
            "url": "https://www.luogu.com.cn/problem/P1962",
            "level": "中等",
            "focus": "2×2 矩阵乘法与二进制快速幂"
          }
        ],
        "lcHint": "先处理 F(0)=0，再对转移矩阵做快速幂。小数据用普通递推核对答案。",
        "lgHint": "用 `[[1,1],[1,0]]` 推进相邻两项，取矩阵的 `n−1` 次幂的左上角，乘法中对 `1 000 000 007` 取模。"
      },
      {
        "id": "2.6",
        "title": "同余与乘法逆元",
        "priority": 2,
        "problems": [
          {
            "id": "LC 2400",
            "title": "恰好移动 k 步到达某一位置的方法数目",
            "url": "https://leetcode.cn/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/",
            "level": "中等",
            "focus": "变式 · 组合数与费马逆元"
          },
          {
            "id": "U381899",
            "title": "乘法逆元",
            "url": "https://www.luogu.com.cn/problem/U381899",
            "level": "中等",
            "focus": "费马小定理与模快速幂"
          }
        ],
        "lcHint": "令 d 为终点减起点。若绝对距离大于 k 或 k+d 为奇数，答案为 0。否则右移 r=(k+d)/2 次。用阶乘算 C(k,r) 时，将分母替换为它在模 10⁹+7 下的逆元。",
        "lgHint": "要找的是满足 `b × x ≡ 1 (mod p)` 的 x。题目保证 p 是质数且 b 与 p 互质，复用 2.4 计算 `b^(p−2) mod p`。"
      }
    ]
  },
  {
    "number": 3,
    "title": "STL 常用容器",
    "sections": [
      {
        "id": "3.1",
        "title": "vector",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1929",
            "title": "数组串联",
            "url": "https://leetcode.cn/problems/concatenation-of-array/",
            "level": "简单",
            "focus": "用 `vector` 扩容和追加"
          },
          {
            "id": "P3156",
            "title": "询问学号",
            "url": "https://www.luogu.com.cn/problem/P3156",
            "level": "简单",
            "focus": "`vector` 下标访问"
          }
        ],
        "lcHint": "先预留 2n 个位置，再把原数组追加两遍。注意 `reserve` 只预留容量。",
        "lgHint": "按下标查询，注意题目的编号从 1 开始。"
      },
      {
        "id": "3.2",
        "title": "string",
        "priority": 0,
        "problems": [
          {
            "id": "LC 58",
            "title": "最后一个单词的长度",
            "url": "https://leetcode.cn/problems/length-of-last-word/",
            "level": "简单",
            "focus": "用 `string` 从末尾定位单词"
          },
          {
            "id": "P5734",
            "title": "文字处理软件",
            "url": "https://www.luogu.com.cn/problem/P5734",
            "level": "中等",
            "focus": "`string` 成员函数"
          }
        ],
        "lcHint": "先跳过末尾空格，再向前数连续的非空格字符，避免下标越界。",
        "lgHint": "练习拼接、截取、插入和查找。"
      },
      {
        "id": "3.3",
        "title": "stack",
        "priority": 0,
        "problems": [
          {
            "id": "LC 150",
            "title": "逆波兰表达式求值",
            "url": "https://leetcode.cn/problems/evaluate-reverse-polish-notation/",
            "level": "中等",
            "focus": "用 `stack` 对逆波兰式求值"
          },
          {
            "id": "P1449",
            "title": "后缀表达式",
            "url": "https://www.luogu.com.cn/problem/P1449",
            "level": "中等",
            "focus": "`stack` 计算后缀表达式"
          }
        ],
        "lcHint": "先弹右操作数，再弹左操作数。力扣已分词，洛谷需要自己解析连续数字。",
        "lgHint": "遇到运算符时，先弹出的是右操作数。"
      },
      {
        "id": "3.4",
        "title": "set",
        "priority": 0,
        "problems": [
          {
            "id": "LC 349",
            "title": "两个数组的交集",
            "url": "https://leetcode.cn/problems/intersection-of-two-arrays/",
            "level": "简单",
            "focus": "用 `set` 去重并求交集"
          },
          {
            "id": "P1059",
            "title": "明明的随机数",
            "url": "https://www.luogu.com.cn/problem/P1059",
            "level": "中等",
            "focus": "`set` 有序去重"
          }
        ],
        "lcHint": "把第一组放入集合，扫描第二组，命中后删除对应元素，避免重复输出。",
        "lgHint": "利用有序性，去重后依次输出。"
      },
      {
        "id": "3.5",
        "title": "multiset",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1046",
            "title": "最后一块石头的重量",
            "url": "https://leetcode.cn/problems/last-stone-weight/",
            "level": "简单",
            "focus": "用 `multiset` 取出两个最大值"
          },
          {
            "id": "P1090",
            "title": "合并果子",
            "url": "https://www.luogu.com.cn/problem/P1090",
            "level": "中等",
            "focus": "`multiset` 逐个删除最小值"
          }
        ],
        "lcHint": "每次用迭代器删除一块石头，再取下一块。有差值才放回。洛谷改取最小的两堆并放回它们的和。",
        "lgHint": "练习取出两个最小值。重量相同时，每次用迭代器只删一个。"
      },
      {
        "id": "3.6",
        "title": "map",
        "priority": 0,
        "problems": [
          {
            "id": "LC 387",
            "title": "字符串中的第一个唯一字符",
            "url": "https://leetcode.cn/problems/first-unique-character-in-a-string/",
            "level": "简单",
            "focus": "用 `map` 计数并按原串查找"
          },
          {
            "id": "P5266",
            "title": "学籍管理",
            "url": "https://www.luogu.com.cn/problem/P5266",
            "level": "中等",
            "focus": "`map` 按键增删查改"
          }
        ],
        "lcHint": "先统计，再按原串顺序找第一个次数为 1 的字符，避免按键顺序取答案。",
        "lgHint": "区分查询、更新和删除，避免查询时意外插入新键。"
      },
      {
        "id": "3.7",
        "title": "queue",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1823",
            "title": "找出游戏的获胜者",
            "url": "https://leetcode.cn/problems/find-the-winner-of-the-circular-game/",
            "level": "中等",
            "focus": "用 `queue` 循环报数"
          },
          {
            "id": "P1996",
            "title": "约瑟夫问题",
            "url": "https://www.luogu.com.cn/problem/P1996",
            "level": "中等",
            "focus": "`queue` 循环出队和入队"
          }
        ],
        "lcHint": "每轮把前 k−1 人移到队尾，再移除队首。力扣返回最后一人，洛谷要输出完整出列顺序。",
        "lgHint": "让报数后留在圈内的人重新排到队尾。"
      },
      {
        "id": "3.8",
        "title": "priority_queue",
        "priority": 0,
        "problems": [
          {
            "id": "LC 703",
            "title": "数据流中的第 K 大元素",
            "url": "https://leetcode.cn/problems/kth-largest-element-in-a-stream/",
            "level": "简单",
            "focus": "用 `priority_queue` 维护大小为 k 的小根堆"
          },
          {
            "id": "P3378",
            "title": "堆",
            "url": "https://www.luogu.com.cn/problem/P3378",
            "level": "中等",
            "focus": "`priority_queue` 小根堆"
          }
        ],
        "lcHint": "超过 k 个就弹出堆顶，留下最大的 k 个。此时堆顶就是第 k 大。",
        "lgHint": "用小根堆处理三种操作。这里保留所有入堆元素，无需限制堆大小。"
      }
    ]
  },
  {
    "number": 4,
    "title": "排序与贪心",
    "sections": [
      {
        "id": "4.1",
        "title": "排序",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1636",
            "title": "按照频率将数组升序排序",
            "url": "https://leetcode.cn/problems/sort-array-by-increasing-frequency/",
            "level": "简单",
            "focus": "频次统计与自定义比较函数"
          },
          {
            "id": "P1093",
            "title": "奖学金",
            "url": "https://www.luogu.com.cn/problem/P1093",
            "level": "中等",
            "focus": "自定义多关键字排序"
          }
        ],
        "lcHint": "先按出现次数升序，同频时按数值降序，比较函数对相等元素应返回 false。",
        "lgHint": "依次比较总分、语文成绩和学号。"
      },
      {
        "id": "4.2",
        "title": "基础贪心",
        "priority": 0,
        "problems": [
          {
            "id": "LC 455",
            "title": "分发饼干",
            "url": "https://leetcode.cn/problems/assign-cookies/",
            "level": "简单",
            "focus": "排序后优先满足胃口最小的孩子"
          },
          {
            "id": "P1223",
            "title": "排队接水",
            "url": "https://www.luogu.com.cn/problem/P1223",
            "level": "中等",
            "focus": "按耗时从短到长安排"
          }
        ],
        "lcHint": "尽量用最小的可用饼干满足当前孩子。两道题都试着解释交换顺序的影响。",
        "lgHint": "比较相邻两个人交换位置前后的总等待时间。"
      },
      {
        "id": "4.3",
        "title": "区间贪心",
        "priority": 0,
        "problems": [
          {
            "id": "LC 435",
            "title": "无重叠区间",
            "url": "https://leetcode.cn/problems/non-overlapping-intervals/",
            "level": "中等",
            "focus": "按右端点排序，贪心保留区间"
          },
          {
            "id": "P1803",
            "title": "凌乱的 yyy / 线段覆盖",
            "url": "https://www.luogu.com.cn/problem/P1803",
            "level": "中等",
            "focus": "按结束时间排序后贪心选取"
          }
        ],
        "lcHint": "先求最多能留下多少个区间。力扣用总数减去它，洛谷直接输出它。",
        "lgHint": "考虑先选结束最早的区间，注意端点相接的情况。"
      },
      {
        "id": "4.4",
        "title": "分数背包",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1710",
            "title": "卡车上的最大单元数",
            "url": "https://leetcode.cn/problems/maximum-units-on-a-truck/",
            "level": "简单",
            "focus": "变式 · 按每箱单元数降序取整箱"
          },
          {
            "id": "P2240",
            "title": "部分背包问题",
            "url": "https://www.luogu.com.cn/problem/P2240",
            "level": "中等",
            "focus": "按单位价值降序取物品"
          }
        ],
        "lcHint": "每个箱子占一个位置，只能整箱拿。洛谷允许切分物品，要按单位重量价值排序。",
        "lgHint": "按单位重量的价值排序，最后一件可以只取一部分。"
      }
    ]
  },
  {
    "number": 5,
    "title": "动态规划",
    "sections": [
      {
        "id": "5.1",
        "title": "线性 DP",
        "priority": 0,
        "problems": [
          {
            "id": "LC 120",
            "title": "三角形最小路径和",
            "url": "https://leetcode.cn/problems/triangle/",
            "level": "中等",
            "focus": "自底向上求最小路径和"
          },
          {
            "id": "P1216",
            "title": "数字三角形",
            "url": "https://www.luogu.com.cn/problem/P1216",
            "level": "中等",
            "focus": "自底向上递推"
          }
        ],
        "lcHint": "每格选下方两个候选中的较小值。换到数字三角形时取较大值，留意负数。",
        "lgHint": "从底层向上递推，每格取两个孩子的最大值加上自身。"
      },
      {
        "id": "5.1.1",
        "title": "最大连续子数组和",
        "priority": 0,
        "problems": [
          {
            "id": "LC 53",
            "title": "最大子数组和",
            "url": "https://leetcode.cn/problems/maximum-subarray/",
            "level": "中等",
            "focus": "以当前位置结尾的线性 DP"
          },
          {
            "id": "P1115",
            "title": "最大子段和",
            "url": "https://www.luogu.com.cn/problem/P1115",
            "level": "中等",
            "focus": "以当前位置结尾的线性 DP"
          }
        ],
        "lcHint": "在重新开始和延续上一段之间取较大值。答案用首元素初始化。",
        "lgHint": "区分以当前位置结尾的最优值和全局答案，测试全负数。"
      },
      {
        "id": "5.1.2",
        "title": "最长递增子序列 LIS",
        "priority": 1,
        "problems": [
          {
            "id": "LC 300",
            "title": "最长递增子序列",
            "url": "https://leetcode.cn/problems/longest-increasing-subsequence/",
            "level": "中等",
            "focus": "O(n²) 枚举前驱"
          },
          {
            "id": "B3637",
            "title": "最长上升子序列",
            "url": "https://www.luogu.com.cn/problem/B3637",
            "level": "中等",
            "focus": "O(n²) 序列 DP"
          }
        ],
        "lcHint": "令 dp[i] 表示以第 i 个数结尾的最优长度。只从严格更小的数转移。",
        "lgHint": "每个位置的初始长度为 1，答案取所有结尾中的最大值。"
      },
      {
        "id": "5.1.3",
        "title": "最长公共子序列 LCS",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1143",
            "title": "最长公共子序列",
            "url": "https://leetcode.cn/problems/longest-common-subsequence/",
            "level": "中等",
            "focus": "双序列前缀 DP"
          },
          {
            "id": "B2175",
            "title": "最长公共子序列",
            "url": "https://www.luogu.com.cn/problem/B2175",
            "level": "中等",
            "focus": "双序列前缀 DP"
          }
        ],
        "lcHint": "末尾相等时由左上角加 1，否则取上方和左方的较大值。换成整数序列时逻辑相同。",
        "lgHint": "用两个前缀长度定义状态，字符或数字可以不连续。"
      },
      {
        "id": "5.1.4",
        "title": "最长公共子串",
        "priority": 1,
        "problems": [
          {
            "id": "LC 718",
            "title": "最长重复子数组",
            "url": "https://leetcode.cn/problems/maximum-length-of-repeated-subarray/",
            "level": "中等",
            "focus": "连续公共后缀 DP"
          },
          {
            "id": "T493246",
            "title": "最长公共子串",
            "url": "https://www.luogu.com.cn/problem/T493246",
            "level": "简单",
            "focus": "连续公共后缀 DP"
          }
        ],
        "lcHint": "元素不等时置零。答案取所有格子的最大值，不能只看右下角。",
        "lgHint": "字符不等时当前连续长度归零。如果题页无法提交，可沿用 B2175 的输入，自测最长连续公共段。"
      },
      {
        "id": "5.2",
        "title": "区间 DP",
        "priority": 2,
        "problems": [
          {
            "id": "LC 516",
            "title": "最长回文子序列",
            "url": "https://leetcode.cn/problems/longest-palindromic-subsequence/",
            "level": "中等",
            "focus": "按区间长度递增，比较左右端点"
          },
          {
            "id": "P1775",
            "title": "石子合并（弱化版）",
            "url": "https://www.luogu.com.cn/problem/P1775",
            "level": "中等",
            "focus": "按区间长度递推并枚举分割点"
          }
        ],
        "lcHint": "相等时尝试同时选中两端，不等时舍去一端。石子合并需要另行枚举分割点。",
        "lgHint": "按区间长度递增，枚举最后一次合并的分界点。"
      }
    ]
  },
  {
    "number": 6,
    "title": "背包问题",
    "sections": [
      {
        "id": "6.1",
        "title": "01 背包",
        "priority": 1,
        "problems": [
          {
            "id": "LC 416",
            "title": "分割等和子集",
            "url": "https://leetcode.cn/problems/partition-equal-subset-sum/",
            "level": "中等",
            "focus": "一维 01 背包，倒序更新可达性"
          },
          {
            "id": "P1048",
            "title": "采药",
            "url": "https://www.luogu.com.cn/problem/P1048",
            "level": "中等",
            "focus": "一维 DP 倒序枚举容量"
          }
        ],
        "lcHint": "总和为奇数时直接失败。其余情况判断能否恰好凑出总和的一半。",
        "lgHint": "每种草药只能采一次，一维写法倒序枚举容量。"
      },
      {
        "id": "6.2",
        "title": "完全背包",
        "priority": 1,
        "problems": [
          {
            "id": "LC 322",
            "title": "零钱兑换",
            "url": "https://leetcode.cn/problems/coin-change/",
            "level": "中等",
            "focus": "一维完全背包，正序求最少枚数"
          },
          {
            "id": "P1616",
            "title": "疯狂的采药",
            "url": "https://www.luogu.com.cn/problem/P1616",
            "level": "中等",
            "focus": "一维 DP 正序枚举容量"
          }
        ],
        "lcHint": "只让金额 0 的初值为 0，其余初始化为不可达。洛谷求最大价值，初始化也随之改变。",
        "lgHint": "允许重复采集，一维写法正序枚举容量，注意答案范围。"
      },
      {
        "id": "6.3",
        "title": "多重背包",
        "priority": 2,
        "problems": [
          {
            "id": "LC 2585",
            "title": "获得分数的方法数",
            "url": "https://leetcode.cn/problems/number-of-ways-to-earn-points/",
            "level": "困难",
            "focus": "多重背包计数，枚举每类所选数量"
          },
          {
            "id": "P1776",
            "title": "宝物筛选",
            "url": "https://www.luogu.com.cn/problem/P1776",
            "level": "中等",
            "focus": "二进制拆分后做 01 背包"
          }
        ],
        "lcHint": "对每类题枚举答对的数量，从 0 到该类上限，按题意取模。计数时直接套二进制拆分可能重复计算同一方案。",
        "lgHint": "把 13 件相同物品拆成 1、2、4、6 件四组，每组的重量和价值都乘以件数，再把每组当作一件 01 物品。"
      },
      {
        "id": "6.4",
        "title": "混合背包（01 与完全）",
        "priority": 2,
        "problems": [
          {
            "id": "LC 2915",
            "title": "和为目标值的最长子序列的长度",
            "url": "https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/",
            "level": "中等",
            "focus": "变式 · 按值分组，将数量足够的组转成完全背包"
          },
          {
            "id": "P1833",
            "title": "樱花",
            "url": "https://www.luogu.com.cn/problem/P1833",
            "level": "中等",
            "focus": "在同一个一维数组上分别做 01 和完全背包转移"
          }
        ],
        "lcHint": "原题可做 01 背包。为练混合转移，先统计每个正数 v 的出现次数 c，忽略大于目标值的数。若 c≥⌊target/v⌋，库存不会限制答案，按完全背包正序更新。其余按 01 逐件倒序，只从可达状态转移。",
        "lgHint": "把时间差换算成分钟。次数为 1 时倒序，次数为 0 时正序，次数大于 1 时沿用 6.3 的拆分方法。"
      }
    ]
  },
  {
    "number": 7,
    "title": "前缀和、差分与离散化",
    "sections": [
      {
        "id": "7.1",
        "title": "一维前缀和",
        "priority": 0,
        "problems": [
          {
            "id": "LC 303",
            "title": "区域和检索 - 数组不可变",
            "url": "https://leetcode.cn/problems/range-sum-query-immutable/",
            "level": "简单",
            "focus": "预处理一维前缀和"
          },
          {
            "id": "P8218",
            "title": "求区间和",
            "url": "https://www.luogu.com.cn/problem/P8218",
            "level": "中等",
            "focus": "一维前缀和"
          }
        ],
        "lcHint": "设前缀数组第 0 项为 0。力扣的闭区间 [l,r] 取 pre[r+1]−pre[l]，洛谷下标从 1 起。",
        "lgHint": "留出第 0 项，统一处理从第 1 项开始的区间。"
      },
      {
        "id": "7.2",
        "title": "一维差分",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1109",
            "title": "航班预订统计",
            "url": "https://leetcode.cn/problems/corporate-flight-bookings/",
            "level": "中等",
            "focus": "区间加差分，最后取前缀和"
          },
          {
            "id": "P2367",
            "title": "语文成绩",
            "url": "https://www.luogu.com.cn/problem/P2367",
            "level": "中等",
            "focus": "差分数组与前缀还原"
          }
        ],
        "lcHint": "从首航班开始加，在末航班的下一个位置减。给差分数组多留一格。",
        "lgHint": "每次只改两个边界，最后一次性还原成绩。"
      },
      {
        "id": "7.3",
        "title": "二维前缀和",
        "priority": 1,
        "problems": [
          {
            "id": "LC 304",
            "title": "二维区域和检索 - 矩阵不可变",
            "url": "https://leetcode.cn/problems/range-sum-query-2d-immutable/",
            "level": "中等",
            "focus": "二维前缀和与四角容斥"
          },
          {
            "id": "P2004",
            "title": "领地选择",
            "url": "https://www.luogu.com.cn/problem/P2004",
            "level": "中等",
            "focus": "二维前缀和与容斥"
          }
        ],
        "lcHint": "多留一行一列 0，先写出查询任意矩形的函数，再用于洛谷枚举固定大小的正方形。",
        "lgHint": "用四个前缀值求正方形内的总和，检查坐标输出顺序。"
      },
      {
        "id": "7.4",
        "title": "离散化",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1331",
            "title": "数组序号转换",
            "url": "https://leetcode.cn/problems/rank-transform-of-an-array/",
            "level": "简单",
            "focus": "排序去重后映射排名"
          },
          {
            "id": "P1496",
            "title": "火烧赤壁",
            "url": "https://www.luogu.com.cn/problem/P1496",
            "level": "中等",
            "focus": "端点离散化与差分"
          }
        ],
        "lcHint": "相等的值共用同一排名。排名用来索引，真实区间长度仍要用原坐标相减。",
        "lgHint": "练习对端点排序去重，计算长度时使用原坐标的差。"
      }
    ]
  },
  {
    "number": 8,
    "title": "双指针与滑动窗口",
    "sections": [
      {
        "id": "8.1",
        "title": "相向双指针",
        "priority": 0,
        "problems": [
          {
            "id": "LC 881",
            "title": "救生艇",
            "url": "https://leetcode.cn/problems/boats-to-save-people/",
            "level": "中等",
            "focus": "排序后首尾配对"
          },
          {
            "id": "P1094",
            "title": "纪念品分组",
            "url": "https://www.luogu.com.cn/problem/P1094",
            "level": "中等",
            "focus": "排序后左右夹逼"
          }
        ],
        "lcHint": "最重的人必须上船，尝试带上最轻的人。若超重，最重者单独走。",
        "lgHint": "排序后用最轻和最重的物品尝试配对。"
      },
      {
        "id": "8.2",
        "title": "同向双指针",
        "priority": 0,
        "problems": [
          {
            "id": "LC 209",
            "title": "长度最小的子数组",
            "url": "https://leetcode.cn/problems/minimum-size-subarray-sum/",
            "level": "中等",
            "focus": "正数数组上的同向双指针"
          },
          {
            "id": "P1102",
            "title": "A-B 数对",
            "url": "https://www.luogu.com.cn/problem/P1102",
            "level": "中等",
            "focus": "排序后同向移动两个边界"
          }
        ],
        "lcHint": "右端扩张到区间和达标，再持续收缩左端。洛谷则在有序数组中维护相等目标值的边界。",
        "lgHint": "排序后维护目标值出现区间的左右边界，用 64 位整数累计数对，重复值的每个位置都要计入。"
      },
      {
        "id": "8.3",
        "title": "定长滑动窗口",
        "priority": 0,
        "problems": [
          {
            "id": "LC 643",
            "title": "子数组最大平均数 I",
            "url": "https://leetcode.cn/problems/maximum-average-subarray-i/",
            "level": "简单",
            "focus": "维护固定长度窗口的和"
          },
          {
            "id": "P1614",
            "title": "爱与愁的心痛",
            "url": "https://www.luogu.com.cn/problem/P1614",
            "level": "简单",
            "focus": "定长窗口滚动求和"
          }
        ],
        "lcHint": "窗口大小相同，先找最大和，最后一次浮点除法即可。洛谷改为求最小和。",
        "lgHint": "先算第一个窗口的和，向右滑动一步就减去离开的值、加上新值，记录最小和。"
      }
    ]
  },
  {
    "number": 9,
    "title": "二分算法",
    "sections": [
      {
        "id": "9.1",
        "title": "基础二分查找",
        "priority": 0,
        "problems": [
          {
            "id": "LC 34",
            "title": "在排序数组中查找元素的第一个和最后一个位置",
            "url": "https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/",
            "level": "中等",
            "focus": "手写两次边界二分"
          },
          {
            "id": "P2249",
            "title": "查找",
            "url": "https://www.luogu.com.cn/problem/P2249",
            "level": "中等",
            "focus": "手写二分查找左边界"
          }
        ],
        "lcHint": "分别找第一个 ≥ target 和第一个 > target 的位置。左边界还需检查是否命中。",
        "lgHint": "有重复值时找第一次出现的位置，并处理查找失败。"
      },
      {
        "id": "9.2",
        "title": "二分答案",
        "priority": 0,
        "problems": [
          {
            "id": "LC 875",
            "title": "爱吃香蕉的珂珂",
            "url": "https://leetcode.cn/problems/koko-eating-bananas/description/",
            "level": "中等",
            "focus": "二分最小可行速度"
          },
          {
            "id": "P1873",
            "title": "砍树",
            "url": "https://www.luogu.com.cn/problem/P1873",
            "level": "中等",
            "focus": "二分高度与可行性判断"
          }
        ],
        "lcHint": "逐堆计算向上取整的小时数，用 64 位整数累加。力扣找最小可行速度，洛谷找最大可行高度。",
        "lgHint": "把高度作为答案，判断木材总量能否达到要求。"
      }
    ]
  },
  {
    "number": 10,
    "title": "单调栈与单调队列",
    "sections": [
      {
        "id": "10.1",
        "title": "单调栈",
        "priority": 1,
        "problems": [
          {
            "id": "LC 739",
            "title": "每日温度",
            "url": "https://leetcode.cn/problems/daily-temperatures/",
            "level": "中等",
            "focus": "单调栈保存未解决的下标"
          },
          {
            "id": "P5788",
            "title": "单调栈",
            "url": "https://www.luogu.com.cn/problem/P5788",
            "level": "中等",
            "focus": "单调栈存下标"
          }
        ],
        "lcHint": "遇到严格更高的温度才弹栈。力扣输出距离，洛谷输出从 1 开始的下标。",
        "lgHint": "栈里保存下标，找到右侧第一个严格更大的元素。"
      },
      {
        "id": "10.2",
        "title": "单调队列",
        "priority": 2,
        "problems": [
          {
            "id": "LC 239",
            "title": "滑动窗口最大值",
            "url": "https://leetcode.cn/problems/sliding-window-maximum/",
            "level": "困难",
            "focus": "单调双端队列求窗口最大值"
          },
          {
            "id": "P1886",
            "title": "滑动窗口",
            "url": "https://www.luogu.com.cn/problem/P1886",
            "level": "中等",
            "focus": "双端队列维护窗口最值"
          }
        ],
        "lcHint": "队首记录窗口最大值的下标。洛谷还需反转比较条件，再维护一份最小值。",
        "lgHint": "从队首删除过期下标，从队尾删除不可能再成为最值的下标。"
      }
    ]
  },
  {
    "number": 11,
    "title": "搜索算法",
    "sections": [
      {
        "id": "11.1",
        "title": "DFS",
        "priority": 0,
        "problems": [
          {
            "id": "LC 79",
            "title": "单词搜索",
            "url": "https://leetcode.cn/problems/word-search/",
            "level": "中等",
            "focus": "网格 DFS 与回溯"
          },
          {
            "id": "P1605",
            "title": "迷宫",
            "url": "https://www.luogu.com.cn/problem/P1605",
            "level": "中等",
            "focus": "递归 DFS 与回溯"
          }
        ],
        "lcHint": "递归匹配下一个字符前标记当前格，返回时恢复。力扣只需判断存在性，洛谷要数路径。",
        "lgHint": "沿路径标记访问状态，返回上一层后恢复。"
      },
      {
        "id": "11.2",
        "title": "记忆化 DFS",
        "priority": 1,
        "problems": [
          {
            "id": "LC 329",
            "title": "矩阵中的最长递增路径",
            "url": "https://leetcode.cn/problems/longest-increasing-path-in-a-matrix/",
            "level": "困难",
            "focus": "按单元格记忆化 DFS"
          },
          {
            "id": "P1434",
            "title": "滑雪",
            "url": "https://www.luogu.com.cn/problem/P1434",
            "level": "中等",
            "focus": "DFS 缓存每格的最优值"
          }
        ],
        "lcHint": "每次只走向更大的相邻格，严格递增保证不会成环。洛谷把方向改成严格递减。",
        "lgHint": "缓存从每个位置出发的最长下降路径。"
      },
      {
        "id": "11.3",
        "title": "BFS",
        "priority": 0,
        "problems": [
          {
            "id": "LC 1926",
            "title": "迷宫中离入口最近的出口",
            "url": "https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/",
            "level": "中等",
            "focus": "按层 BFS，入队时去重"
          },
          {
            "id": "P1135",
            "title": "奇怪的电梯",
            "url": "https://www.luogu.com.cn/problem/P1135",
            "level": "中等",
            "focus": "队列 BFS 求最少步数"
          }
        ],
        "lcHint": "入口即使在边缘也不算出口。洛谷把相邻格换成当前楼层能到达的两个楼层。",
        "lgHint": "每个楼层首次入队时记录步数，避免重复扩展。"
      },
      {
        "id": "11.4",
        "title": "回溯求全排列",
        "priority": 0,
        "problems": [
          {
            "id": "LC 46",
            "title": "全排列",
            "url": "https://leetcode.cn/problems/permutations/",
            "level": "中等",
            "focus": "用 `used` 数组标记已选元素，回溯时撤销标记"
          },
          {
            "id": "P1706",
            "title": "全排列问题",
            "url": "https://www.luogu.com.cn/problem/P1706",
            "level": "中等",
            "focus": "从小到大枚举未选的数，按字典序输出全排列"
          }
        ],
        "lcHint": "每层决定一个位置放哪个数。递归返回后，弹出路径末尾的元素，同时清除对应的使用标记。",
        "lgHint": "每层都从 1 枚举到 `n`，跳过已选的数。每输出一个数都要重新设置 `setw(5)`。"
      },
      {
        "id": "11.5",
        "title": "回溯求组合",
        "priority": 0,
        "problems": [
          {
            "id": "LC 77",
            "title": "组合",
            "url": "https://leetcode.cn/problems/combinations/",
            "level": "中等",
            "focus": "用 `start` 限定下一层的枚举起点，避免重复组合"
          },
          {
            "id": "P1157",
            "title": "组合的输出",
            "url": "https://www.luogu.com.cn/problem/P1157",
            "level": "中等",
            "focus": "递增选取 `r` 个数，按字典序输出组合"
          }
        ],
        "lcHint": "选了 `i`，下一层就从 `i + 1` 开始。这样只会生成 `[1, 2]`，不会再生成 `[2, 1]`。",
        "lgHint": "选满 `r` 个数就输出，每个数用 `setw(3)`。剩余可选的数不够填满组合时，提前返回。"
      }
    ]
  },
  {
    "number": 12,
    "title": "二叉树",
    "sections": [
      {
        "id": "12.1",
        "title": "二叉树的遍历",
        "priority": 0,
        "problems": [
          {
            "id": "LC 94",
            "title": "二叉树的中序遍历",
            "url": "https://leetcode.cn/problems/binary-tree-inorder-traversal/",
            "level": "简单",
            "focus": "递归中序遍历"
          },
          {
            "id": "P1305",
            "title": "新二叉树",
            "url": "https://www.luogu.com.cn/problem/P1305",
            "level": "中等",
            "focus": "按输入建树，递归先序遍历"
          }
        ],
        "lcHint": "先左、再根、后右。洛谷要先序输出，把访问根节点的语句移到递归之前。",
        "lgHint": "用首条记录的父节点作根，遇到 `*` 返回。依次记录根、左子树、右子树。"
      },
      {
        "id": "12.2",
        "title": "根据中序与后序遍历建树",
        "priority": 0,
        "problems": [
          {
            "id": "LC 106",
            "title": "从中序与后序遍历序列构造二叉树",
            "url": "https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
            "level": "中等",
            "focus": "用后序末尾确定根节点，按中序位置递归构造左右子树"
          },
          {
            "id": "P1030",
            "title": "求先序排列",
            "url": "https://www.luogu.com.cn/problem/P1030",
            "level": "中等",
            "focus": "递归划分中序与后序区间，按根、左、右的顺序输出"
          }
        ],
        "lcHint": "在中序序列中找到根，根左边的节点数就是左子树的大小。用这个长度切分后序序列，记得排除末尾的根。",
        "lgHint": "确定根后立即输出，再递归处理左、右子树。区间为空时返回，无需额外存树。"
      },
      {
        "id": "12.3",
        "title": "层序遍历与最大深度",
        "priority": 0,
        "problems": [
          {
            "id": "LC 102",
            "title": "二叉树的层序遍历",
            "url": "https://leetcode.cn/problems/binary-tree-level-order-traversal/",
            "level": "中等",
            "focus": "用队列逐层遍历，按层保存节点值"
          },
          {
            "id": "LC 104",
            "title": "二叉树的最大深度",
            "url": "https://leetcode.cn/problems/maximum-depth-of-binary-tree/",
            "level": "简单",
            "focus": "递归求左右子树深度，取较大值加 1"
          },
          {
            "id": "P4913",
            "title": "二叉树深度",
            "url": "https://www.luogu.com.cn/problem/P4913",
            "level": "中等",
            "focus": "用数组存左右孩子编号，按层 BFS 统计树的深度"
          }
        ],
        "lcHint": "LC 102 每层开始时记下队列长度，只处理这么多个节点。LC 104 规定空树深度为 0，只有根节点时深度为 1。",
        "lgHint": "从编号 1 的根节点开始，每处理完一层就把深度加 1。孩子编号为 0 时跳过。树很深时，用队列可以避免递归栈溢出。"
      }
    ]
  },
  {
    "number": 13,
    "title": "并查集与最小生成树",
    "sections": [
      {
        "id": "13.1",
        "title": "并查集",
        "priority": 1,
        "problems": [
          {
            "id": "LC 547",
            "title": "省份数量",
            "url": "https://leetcode.cn/problems/number-of-provinces/",
            "level": "中等",
            "focus": "并查集与路径压缩"
          },
          {
            "id": "P1551",
            "title": "亲戚",
            "url": "https://www.luogu.com.cn/problem/P1551",
            "level": "中等",
            "focus": "路径压缩并查集"
          }
        ],
        "lcHint": "扫描矩阵上三角，合并有直接连接的城市。每次成功合并才把集合数减 1。",
        "lgHint": "实现查找、路径压缩与合并，用根节点判断是否同属一个集合。"
      },
      {
        "id": "13.2",
        "title": "Kruskal 最小生成树",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1584",
            "title": "连接所有点的最小费用",
            "url": "https://leetcode.cn/problems/min-cost-to-connect-all-points/",
            "level": "中等",
            "focus": "Kruskal · 建边、排序、并查集"
          },
          {
            "id": "P3366",
            "title": "最小生成树",
            "url": "https://www.luogu.com.cn/problem/P3366",
            "level": "中等",
            "focus": "按边权排序与并查集判环"
          }
        ],
        "lcHint": "每对点只建一条曼哈顿距离边。按边权从小到大处理，选满 n−1 条边就结束。",
        "lgHint": "按边权从小到大尝试合并，检查能否选出 n−1 条边。"
      },
      {
        "id": "13.3",
        "title": "Prim 最小生成树",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1584",
            "title": "连接所有点的最小费用",
            "url": "https://leetcode.cn/problems/min-cost-to-connect-all-points/",
            "level": "中等",
            "focus": "Prim · 维护连接到已选点集的最小代价"
          },
          {
            "id": "P1546",
            "title": "最短网络",
            "url": "https://www.luogu.com.cn/problem/P1546",
            "level": "中等",
            "focus": "邻接矩阵与朴素 Prim"
          }
        ],
        "lcHint": "第二遍不存全部边。每次选代价最小的新点，现场算曼哈顿距离，更新其余点的代价。",
        "lgHint": "用 `low[v]` 记录从已选点集到 v 的最小边权。每轮加入一个代价最小的未选点，再用它更新其余点。"
      }
    ]
  },
  {
    "number": 14,
    "title": "图的存储与遍历",
    "sections": [
      {
        "id": "14.1",
        "title": "图的存储",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1971",
            "title": "寻找图中是否存在路径",
            "url": "https://leetcode.cn/problems/find-if-path-exists-in-graph/",
            "level": "简单",
            "focus": "邻接表建无向图，再用 BFS 或 DFS"
          },
          {
            "id": "P5318",
            "title": "查找文献",
            "url": "https://www.luogu.com.cn/problem/P5318",
            "level": "中等",
            "focus": "邻接表建图并运行 DFS、BFS"
          }
        ],
        "lcHint": "每条无向边需要加入两个方向。洛谷是有向图，还要按指定顺序遍历。",
        "lgHint": "把有向边存入邻接表，按题目要求排列相邻节点，再运行 DFS 和 BFS。"
      },
      {
        "id": "14.2",
        "title": "图的遍历与连通性",
        "priority": 0,
        "problems": [
          {
            "id": "LC 200",
            "title": "岛屿数量",
            "url": "https://leetcode.cn/problems/number-of-islands/",
            "level": "中等",
            "focus": "从每块未访问陆地做 DFS 或 BFS"
          },
          {
            "id": "P1596",
            "title": "Lake Counting",
            "url": "https://www.luogu.com.cn/problem/P1596",
            "level": "中等",
            "focus": "八方向 DFS 或 BFS 统计连通块"
          }
        ],
        "lcHint": "力扣只连上下左右四格。洛谷统计水塘，两个只在对角相邻的水格也相连。",
        "lgHint": "把每个水格看作顶点，沿八个方向访问，统计连通块。"
      },
      {
        "id": "14.3",
        "title": "拓扑排序",
        "priority": 1,
        "problems": [
          {
            "id": "LC 207",
            "title": "课程表",
            "url": "https://leetcode.cn/problems/course-schedule/",
            "level": "中等",
            "focus": "入度数组与队列拓扑排序"
          },
          {
            "id": "P1113",
            "title": "杂务",
            "url": "https://www.luogu.com.cn/problem/P1113",
            "level": "中等",
            "focus": "入度队列法拓扑排序"
          }
        ],
        "lcHint": "先修课指向后续课。若出队总数小于课程数，图中有环。洛谷还需传递最早完成时间。",
        "lgHint": "练习入度归零入队，并用所有前置任务中最晚的完成时间更新当前任务。"
      }
    ]
  },
  {
    "number": 15,
    "title": "最短路径",
    "sections": [
      {
        "id": "15.1",
        "title": "堆优化 Dijkstra",
        "priority": 1,
        "problems": [
          {
            "id": "LC 743",
            "title": "网络延迟时间",
            "url": "https://leetcode.cn/problems/network-delay-time/",
            "level": "中等",
            "focus": "小根堆优化 Dijkstra"
          },
          {
            "id": "P4779",
            "title": "单源最短路径（标准版）",
            "url": "https://www.luogu.com.cn/problem/P4779",
            "level": "中等",
            "focus": "小根堆优化 Dijkstra"
          }
        ],
        "lcHint": "从信号源求到所有点的最短路。力扣取最大到达时间，有不可达点时返回 −1。",
        "lgHint": "用小根堆取出当前距离最小的点，跳过失效记录。"
      },
      {
        "id": "15.2",
        "title": "Floyd",
        "priority": 1,
        "problems": [
          {
            "id": "LC 1334",
            "title": "阈值距离内邻居最少的城市",
            "url": "https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
            "level": "中等",
            "focus": "Floyd 全源最短路"
          },
          {
            "id": "P2910",
            "title": "Clear And Present Danger",
            "url": "https://www.luogu.com.cn/problem/P2910",
            "level": "中等",
            "focus": "Floyd 三重循环"
          }
        ],
        "lcHint": "将中转点放在最外层。统计邻居时排除自身，并列时取编号较大的城市。",
        "lgHint": "以中转点为最外层循环，求出任意两点间距离，再按给定路线累加。"
      }
    ]
  },
  {
    "number": 16,
    "title": "字符串",
    "sections": [
      {
        "id": "16.1",
        "title": "基础字符串处理",
        "priority": 0,
        "problems": [
          {
            "id": "LC 125",
            "title": "验证回文串",
            "url": "https://leetcode.cn/problems/valid-palindrome/",
            "level": "简单",
            "focus": "双指针跳过非字母数字字符，忽略大小写比较"
          },
          {
            "id": "LC 151",
            "title": "反转字符串中的单词",
            "url": "https://leetcode.cn/problems/reverse-words-in-a-string/",
            "level": "中等",
            "focus": "按空格拆分单词，逆序拼接并去掉多余空格"
          },
          {
            "id": "P1308",
            "title": "统计单词数",
            "url": "https://www.luogu.com.cn/problem/P1308",
            "level": "中等",
            "focus": "忽略大小写匹配完整单词，统计次数并记录首次出现的位置"
          }
        ],
        "lcHint": "LC 125 要保留数字，可以用 `isalnum` 筛选。LC 151 用 `istringstream` 逐词读取，逆序拼接时只在相邻单词之间补一个空格。",
        "lgHint": "按原文下标扫描，记下每个单词的起点。连续空格也占位置，首次匹配的下标从 0 开始。没有匹配时只输出 `-1`。"
      },
      {
        "id": "16.2",
        "title": "KMP 字符串匹配",
        "priority": 2,
        "problems": [
          {
            "id": "LC 28",
            "title": "找出字符串中第一个匹配项的下标",
            "url": "https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/",
            "level": "简单",
            "focus": "手写 KMP，禁用现成查找函数"
          },
          {
            "id": "P3375",
            "title": "KMP",
            "url": "https://www.luogu.com.cn/problem/P3375",
            "level": "中等",
            "focus": "手写前缀函数与 KMP 匹配"
          }
        ],
        "lcHint": "先算模式串的前缀函数。力扣返回首个匹配的零基下标，洛谷输出全部一基位置及前缀函数。",
        "lgHint": "先求模式串的前缀函数。完整匹配后回退到最长相等真前后缀的长度，保留重叠匹配，并按题意输出从 1 开始的位置。"
      }
    ]
  },
  {
    "number": 17,
    "title": "进阶数据结构",
    "sections": [
      {
        "id": "17.1",
        "title": "线段树",
        "priority": 2,
        "problems": [
          {
            "id": "LC 307",
            "title": "区域和检索 - 数组可修改",
            "url": "https://leetcode.cn/problems/range-sum-query-mutable/",
            "level": "中等",
            "focus": "线段树单点赋值与区间求和"
          },
          {
            "id": "P2068",
            "title": "统计和",
            "url": "https://www.luogu.com.cn/problem/P2068",
            "level": "中等",
            "focus": "线段树单点加、区间求和"
          }
        ],
        "lcHint": "力扣把叶子改成新值再向上合并。洛谷的更新是累加，别把原值覆盖掉。",
        "lgHint": "初始序列全为 0。修改时从叶子向上更新区间和，查询时累加完全落在查询范围内的节点。用 `long long` 存和。"
      },
      {
        "id": "17.2",
        "title": "树状数组",
        "priority": 2,
        "problems": [
          {
            "id": "LC 307",
            "title": "区域和检索 - 数组可修改",
            "url": "https://leetcode.cn/problems/range-sum-query-mutable/",
            "level": "中等",
            "focus": "树状数组单点增量与前缀和"
          },
          {
            "id": "P3374",
            "title": "树状数组 1",
            "url": "https://www.luogu.com.cn/problem/P3374",
            "level": "中等",
            "focus": "树状数组单点加、区间求和"
          }
        ],
        "lcHint": "再次做 LC 307 时保留旧值，按新值减旧值更新。内部索引加 1，避免 lowbit(0) 造成死循环。",
        "lgHint": "下标从 1 开始。修改时沿 `i += i & -i` 向上更新，求前缀和时沿 `i -= i & -i` 回退，两个前缀和相减即可得到区间和。"
      }
    ]
  }
];
