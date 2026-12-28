# 分层提示

按题号搜索，点「编辑」直接改对应的 Markdown。保留两个标题，空着的一层在打卡页显示「暂无」。

提示一用一句话点出观察角度，也可以问一个小问题，把算法名、公式和操作留给提示二。提示二按动手的顺序写清关键步骤，有易错的边界时可以举个小例子。

例如 [P1179 数字统计](01/P1179.md) 可以这样写。

```markdown
## 提示一

遇到 22，你打算给答案加几？

## 提示二

从 L 枚举到 R，复制当前整数。反复取个位检查是否为 2，再整除 10 去掉个位，直到变成 0。
```

可以用反引号标记代码，用 `$...$` 或 `$$...$$` 写公式。同一章内重复的题号按小节分开编辑。

提交到 `main` 后，[查看自动同步进度](https://github.com/luohello/Kaoyan-Coding-List/actions/workflows/sync-solutions.yml)。发布完成后刷新[打卡页](https://luohello.github.io/Kaoyan-Coding-List/)即可。

本地预览时，在仓库根目录运行 `python -B tools/hints.py`，再打开 `docs/index.html`。本页和 `docs/hints.js` 会自动生成。

## 第 0 章　入门题

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 0.1 最简输入输出 | [LC 2235 两整数相加](00/LC2235.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/00/LC2235.md) |
| 0.1 最简输入输出 | [P1001 A+B Problem](00/P1001.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/00/P1001.md) |
| 0.2 浮点数格式化输出 | [P5706 再分肥宅水](00/P5706.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/00/P5706.md) |
| 0.3 含空格整行读取 | [P5015 标题统计](00/P5015.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/00/P5015.md) |

## 第 1 章　枚举与模拟

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 1.1 枚举 | [LC 2094 找出 3 位偶数](01/LC2094.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/LC2094.md) |
| 1.1 枚举 | [P1618 三连击（升级版）](01/P1618.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/P1618.md) |
| 1.2 模拟 | [LC 661 图片平滑器](01/LC661.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/LC661.md) |
| 1.2 模拟 | [P1179 数字统计](01/P1179.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/P1179.md) |
| 1.3 日期模拟 | [LC 1154 一年中的第几天](01/LC1154.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/LC1154.md) |
| 1.3 日期模拟 | [U172045 计算星期几](01/U172045.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/U172045.md) |
| 1.4 进制转换 | [LC 504 七进制数](01/LC504.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/LC504.md) |
| 1.4 进制转换 | [P1143 进制转换](01/P1143.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/01/P1143.md) |

## 第 2 章　位运算与基础数论

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 2.1 基础位运算 | [LC 136 只出现一次的数字](02/LC136.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC136.md) |
| 2.1 基础位运算 | [LC 231 2 的幂](02/LC231.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC231.md) |
| 2.1 基础位运算 | [P7071 优秀的拆分](02/P7071.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/P7071.md) |
| 2.2 最大公约数与最小公倍数 | [LC 1979 找出数组的最大公约数](02/LC1979.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC1979.md) |
| 2.2 最大公约数与最小公倍数 | [P1029 最大公约数和最小公倍数问题](02/P1029.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/P1029.md) |
| 2.3 质数判定 | [LC 2614 对角线上的质数](02/LC2614.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC2614.md) |
| 2.3 质数判定 | [P5736 质数筛](02/P5736.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/P5736.md) |
| 2.4 快速幂 | [LC 1922 统计好数字的数目](02/LC1922.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC1922.md) |
| 2.4 快速幂 | [P1226 快速幂](02/P1226.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/P1226.md) |
| 2.5 矩阵快速幂 | [LC 509 斐波那契数](02/LC509.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC509.md) |
| 2.5 矩阵快速幂 | [P1962 斐波那契数列](02/P1962.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/P1962.md) |
| 2.6 同余与乘法逆元 | [LC 2400 恰好移动 k 步到达某一位置的方法数目](02/LC2400.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/LC2400.md) |
| 2.6 同余与乘法逆元 | [U381899 乘法逆元](02/U381899.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/02/U381899.md) |

## 第 3 章　STL 常用容器

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 3.1 stack | [LC 150 逆波兰表达式求值](03/LC150.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC150.md) |
| 3.1 stack | [P1449 后缀表达式](03/P1449.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P1449.md) |
| 3.2 set | [LC 349 两个数组的交集](03/LC349.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC349.md) |
| 3.2 set | [P1059 明明的随机数](03/P1059.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P1059.md) |
| 3.3 multiset | [LC 1046 最后一块石头的重量](03/LC1046.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC1046.md) |
| 3.3 multiset | [P1090 合并果子](03/P1090.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P1090.md) |
| 3.4 map | [LC 387 字符串中的第一个唯一字符](03/LC387.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC387.md) |
| 3.4 map | [P5266 学籍管理](03/P5266.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P5266.md) |
| 3.5 queue | [LC 1823 找出游戏的获胜者](03/LC1823.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC1823.md) |
| 3.5 queue | [P1996 约瑟夫问题](03/P1996.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P1996.md) |
| 3.6 priority_queue | [LC 703 数据流中的第 K 大元素](03/LC703.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/LC703.md) |
| 3.6 priority_queue | [P3378 堆](03/P3378.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/03/P3378.md) |

## 第 4 章　排序与贪心

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 4.1 排序 | [LC 1636 按照频率将数组升序排序](04/LC1636.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/LC1636.md) |
| 4.1 排序 | [P1093 奖学金](04/P1093.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/P1093.md) |
| 4.2 基础贪心 | [LC 455 分发饼干](04/LC455.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/LC455.md) |
| 4.2 基础贪心 | [P1223 排队接水](04/P1223.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/P1223.md) |
| 4.3 区间贪心 | [LC 435 无重叠区间](04/LC435.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/LC435.md) |
| 4.3 区间贪心 | [P1803 凌乱的 yyy / 线段覆盖](04/P1803.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/P1803.md) |
| 4.4 分数背包 | [LC 1710 卡车上的最大单元数](04/LC1710.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/LC1710.md) |
| 4.4 分数背包 | [P2240 部分背包问题](04/P2240.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/04/P2240.md) |

## 第 5 章　动态规划

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 5.1 线性 DP | [LC 120 三角形最小路径和](05/LC120.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC120.md) |
| 5.1 线性 DP | [P1216 数字三角形](05/P1216.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/P1216.md) |
| 5.1.1 最大连续子数组和 | [LC 53 最大子数组和](05/LC53.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC53.md) |
| 5.1.1 最大连续子数组和 | [P1115 最大子段和](05/P1115.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/P1115.md) |
| 5.1.2 最长递增子序列 LIS | [LC 300 最长递增子序列](05/LC300.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC300.md) |
| 5.1.2 最长递增子序列 LIS | [B3637 最长上升子序列](05/B3637.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/B3637.md) |
| 5.1.3 最长公共子序列 LCS | [LC 1143 最长公共子序列](05/LC1143.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC1143.md) |
| 5.1.3 最长公共子序列 LCS | [B2175 最长公共子序列](05/B2175.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/B2175.md) |
| 5.1.4 最长公共子串 | [LC 718 最长重复子数组](05/LC718.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC718.md) |
| 5.1.4 最长公共子串 | [T493246 最长公共子串](05/T493246.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/T493246.md) |
| 5.2 区间 DP | [LC 516 最长回文子序列](05/LC516.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/LC516.md) |
| 5.2 区间 DP | [P1775 石子合并（弱化版）](05/P1775.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/05/P1775.md) |

## 第 6 章　背包问题

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 6.1 01 背包 | [LC 416 分割等和子集](06/LC416.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/LC416.md) |
| 6.1 01 背包 | [P1048 采药](06/P1048.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/P1048.md) |
| 6.2 完全背包 | [LC 322 零钱兑换](06/LC322.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/LC322.md) |
| 6.2 完全背包 | [P1616 疯狂的采药](06/P1616.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/P1616.md) |
| 6.3 多重背包 | [LC 2585 获得分数的方法数](06/LC2585.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/LC2585.md) |
| 6.3 多重背包 | [P1776 宝物筛选](06/P1776.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/P1776.md) |
| 6.4 混合背包（01 与完全） | [LC 2915 和为目标值的最长子序列的长度](06/LC2915.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/LC2915.md) |
| 6.4 混合背包（01 与完全） | [P1833 樱花](06/P1833.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/06/P1833.md) |

## 第 7 章　前缀和、差分与离散化

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 7.1 一维前缀和 | [LC 303 区域和检索 - 数组不可变](07/LC303.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/LC303.md) |
| 7.1 一维前缀和 | [P8218 求区间和](07/P8218.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/P8218.md) |
| 7.2 一维差分 | [LC 1109 航班预订统计](07/LC1109.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/LC1109.md) |
| 7.2 一维差分 | [P2367 语文成绩](07/P2367.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/P2367.md) |
| 7.3 二维前缀和 | [LC 304 二维区域和检索 - 矩阵不可变](07/LC304.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/LC304.md) |
| 7.3 二维前缀和 | [P2004 领地选择](07/P2004.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/P2004.md) |
| 7.4 离散化 | [LC 1331 数组序号转换](07/LC1331.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/LC1331.md) |
| 7.4 离散化 | [P1496 火烧赤壁](07/P1496.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/07/P1496.md) |

## 第 8 章　双指针与滑动窗口

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 8.1 相向双指针 | [LC 881 救生艇](08/LC881.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/LC881.md) |
| 8.1 相向双指针 | [P1094 纪念品分组](08/P1094.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/P1094.md) |
| 8.2 同向双指针 | [LC 209 长度最小的子数组](08/LC209.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/LC209.md) |
| 8.2 同向双指针 | [P1102 A-B 数对](08/P1102.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/P1102.md) |
| 8.3 定长滑动窗口 | [LC 643 子数组最大平均数 I](08/LC643.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/LC643.md) |
| 8.3 定长滑动窗口 | [P1614 爱与愁的心痛](08/P1614.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/08/P1614.md) |

## 第 9 章　二分算法

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 9.1 基础二分查找 | [LC 34 在排序数组中查找元素的第一个和最后一个位置](09/LC34.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/09/LC34.md) |
| 9.1 基础二分查找 | [P2249 查找](09/P2249.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/09/P2249.md) |
| 9.2 二分答案 | [LC 875 爱吃香蕉的珂珂](09/LC875.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/09/LC875.md) |
| 9.2 二分答案 | [P1873 砍树](09/P1873.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/09/P1873.md) |

## 第 10 章　单调栈与单调队列

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 10.1 单调栈 | [LC 739 每日温度](10/LC739.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/10/LC739.md) |
| 10.1 单调栈 | [P5788 单调栈](10/P5788.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/10/P5788.md) |
| 10.2 单调队列 | [LC 239 滑动窗口最大值](10/LC239.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/10/LC239.md) |
| 10.2 单调队列 | [P1886 滑动窗口](10/P1886.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/10/P1886.md) |

## 第 11 章　搜索算法

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 11.1 DFS | [LC 79 单词搜索](11/LC79.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/LC79.md) |
| 11.1 DFS | [P1605 迷宫](11/P1605.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/P1605.md) |
| 11.2 记忆化 DFS | [LC 329 矩阵中的最长递增路径](11/LC329.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/LC329.md) |
| 11.2 记忆化 DFS | [P1434 滑雪](11/P1434.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/P1434.md) |
| 11.3 BFS | [LC 1926 迷宫中离入口最近的出口](11/LC1926.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/LC1926.md) |
| 11.3 BFS | [P1135 奇怪的电梯](11/P1135.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/P1135.md) |
| 11.4 回溯求全排列 | [LC 46 全排列](11/LC46.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/LC46.md) |
| 11.4 回溯求全排列 | [P1706 全排列问题](11/P1706.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/P1706.md) |
| 11.5 回溯求组合 | [LC 77 组合](11/LC77.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/LC77.md) |
| 11.5 回溯求组合 | [P1157 组合的输出](11/P1157.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/11/P1157.md) |

## 第 12 章　二叉树

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 12.1 二叉树的遍历 | [LC 94 二叉树的中序遍历](12/LC94.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/LC94.md) |
| 12.1 二叉树的遍历 | [P1305 新二叉树](12/P1305.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/P1305.md) |
| 12.2 根据中序与后序遍历建树 | [LC 106 从中序与后序遍历序列构造二叉树](12/LC106.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/LC106.md) |
| 12.2 根据中序与后序遍历建树 | [P1030 求先序排列](12/P1030.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/P1030.md) |
| 12.3 层序遍历与最大深度 | [LC 102 二叉树的层序遍历](12/LC102.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/LC102.md) |
| 12.3 层序遍历与最大深度 | [LC 104 二叉树的最大深度](12/LC104.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/LC104.md) |
| 12.3 层序遍历与最大深度 | [P4913 二叉树深度](12/P4913.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/12/P4913.md) |

## 第 13 章　并查集与最小生成树

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 13.1 并查集 | [LC 547 省份数量](13/LC547.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/LC547.md) |
| 13.1 并查集 | [P1551 亲戚](13/P1551.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/P1551.md) |
| 13.2 Kruskal 最小生成树 | [LC 1584 连接所有点的最小费用](13/13.2-LC1584.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/13.2-LC1584.md) |
| 13.2 Kruskal 最小生成树 | [P3366 最小生成树](13/P3366.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/P3366.md) |
| 13.3 Prim 最小生成树 | [LC 1584 连接所有点的最小费用](13/13.3-LC1584.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/13.3-LC1584.md) |
| 13.3 Prim 最小生成树 | [P1546 最短网络](13/P1546.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/13/P1546.md) |

## 第 14 章　图的存储与遍历

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 14.1 图的存储 | [LC 1971 寻找图中是否存在路径](14/LC1971.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/LC1971.md) |
| 14.1 图的存储 | [P5318 查找文献](14/P5318.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/P5318.md) |
| 14.2 图的遍历与连通性 | [LC 200 岛屿数量](14/LC200.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/LC200.md) |
| 14.2 图的遍历与连通性 | [P1596 Lake Counting](14/P1596.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/P1596.md) |
| 14.3 拓扑排序 | [LC 207 课程表](14/LC207.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/LC207.md) |
| 14.3 拓扑排序 | [P1113 杂务](14/P1113.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/14/P1113.md) |

## 第 15 章　最短路径

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 15.1 堆优化 Dijkstra | [LC 743 网络延迟时间](15/LC743.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/15/LC743.md) |
| 15.1 堆优化 Dijkstra | [P4779 单源最短路径（标准版）](15/P4779.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/15/P4779.md) |
| 15.2 Floyd | [LC 1334 阈值距离内邻居最少的城市](15/LC1334.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/15/LC1334.md) |
| 15.2 Floyd | [P2910 Clear And Present Danger](15/P2910.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/15/P2910.md) |

## 第 16 章　字符串

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 16.1 基础字符串处理 | [LC 125 验证回文串](16/LC125.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/16/LC125.md) |
| 16.1 基础字符串处理 | [LC 151 反转字符串中的单词](16/LC151.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/16/LC151.md) |
| 16.1 基础字符串处理 | [P1308 统计单词数](16/P1308.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/16/P1308.md) |
| 16.2 KMP 字符串匹配 | [LC 28 找出字符串中第一个匹配项的下标](16/LC28.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/16/LC28.md) |
| 16.2 KMP 字符串匹配 | [P3375 KMP](16/P3375.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/16/P3375.md) |

## 第 17 章　进阶数据结构

| 小节 | 题目 | 修改提示 |
| --- | --- | --- |
| 17.1 线段树 | [LC 307 区域和检索 - 数组可修改](17/17.1-LC307.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/17/17.1-LC307.md) |
| 17.1 线段树 | [P2068 统计和](17/P2068.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/17/P2068.md) |
| 17.2 树状数组 | [LC 307 区域和检索 - 数组可修改](17/17.2-LC307.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/17/17.2-LC307.md) |
| 17.2 树状数组 | [P3374 树状数组 1](17/P3374.md) | [编辑](https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/17/P3374.md) |
