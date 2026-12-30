# 考研机试题单

给没打过竞赛、正在准备考研复试机试的同学。时间紧的话，每个知识点先挑一道题做，卡住了再看提示。

**[在线刷题、打卡](https://luohello.github.io/Kaoyan-Coding-List/)**　·　18 章　·　63 个知识点　·　127 条练习

### 我自己刷，自己写，尽量让你看了不烧心

我在[小罗题解](solutions/)里写自己是怎么想到解法的，也贴上自己写的代码。比如讲[快速幂](solutions/02/2.4-LC50.md)，先从一个小问题说起。算 $3^5$ 时，为什么算出了 $3^2$ 和 $3^4$，最后却只用把 $3^4$ 和 $3$ 乘起来？想明白这一步，再看代码里的位运算就容易多了。原创题解还在一篇篇补。

### 力扣 × 洛谷，同一个知识点练两种机试模式

63 个知识点里，有 **61 个同时配了力扣和洛谷题**。考核心代码模式，就去力扣练习写函数。考 ACM 模式，就去洛谷从 `main` 写起，自己处理输入输出。还不清楚两种模式差在哪儿？[第 0 章](https://luohello.github.io/Kaoyan-Coding-List/#chapter-0)可以并排看同一道加法题的两份 C++ 代码。

### 两个平台用同一套难度分，方便挑题

我调研了上万道题，用 32 组解题目标相同的跨平台题目对齐难度。评分参考平台官方难度和 [Zerotrac 力扣竞赛分](https://zerotrac.github.io/leetcode_problem_rating/#/)，再结合提交量、通过率等数据估分。打卡页的「评分分布统计」能看到每章各难度段的题量和平均分。分数供选题参考，具体怎么算可以点「评分说明」。

### 每道题都有两级提示，卡在哪一步就看到哪一步

127 条练习都配了[分层提示](hints/)。第一层给个思考方向，第二层再讲具体步骤。遇到有「小罗题解」的题，还可以先对照思路，等自己写完再展开代码。

## 关于这份题单

- 事先声明，这份题单主要以C/C++使用者为主，python也可以用，不过就不需要做STL那一部分了。

- 建议时长：45天左右，每天2-3题

- 本人彩笔，这份题单最早是给我一个哥们整理的，ta在准备最近的考研复试机考，本科计算机，没有竞赛基础。

- 我自己有大致的断断续续的三年竞赛题经验，做过保研复试的一些机考，就照着他的基础，挑了些我觉得复试前这两三个月值得练的知识点，主流的刷题的OJ还是洛谷（练I/O），leetcode专门练习算法。

- 题单总共有大致**127道例题**，但是实际上只有63 个练习专题，理论上你可以只做**63道例题**掌握所有知识点直接应付考试（开玩笑的，不过希望大家都能一遍过），其他大致都是洛谷上面找了一道，力扣找了一道，想选哪个就选哪个做。

## 章节目录

| 第 0～8 章 | 第 9～17 章 |
| --- | --- |
| [00 · 入门题](https://luohello.github.io/Kaoyan-Coding-List/#chapter-0) | [09 · 二分算法](https://luohello.github.io/Kaoyan-Coding-List/#chapter-9) |
| [01 · 枚举与模拟](https://luohello.github.io/Kaoyan-Coding-List/#chapter-1) | [10 · 单调栈与单调队列](https://luohello.github.io/Kaoyan-Coding-List/#chapter-10) |
| [02 · 位运算与基础数论](https://luohello.github.io/Kaoyan-Coding-List/#chapter-2) | [11 · 搜索算法](https://luohello.github.io/Kaoyan-Coding-List/#chapter-11) |
| [03 · STL 常用容器](https://luohello.github.io/Kaoyan-Coding-List/#chapter-3)（C++必做） | [12 · 二叉树](https://luohello.github.io/Kaoyan-Coding-List/#chapter-12) |
| [04 · 排序与贪心](https://luohello.github.io/Kaoyan-Coding-List/#chapter-4) | [13 · 并查集与最小生成树](https://luohello.github.io/Kaoyan-Coding-List/#chapter-13) |
| [05 · 动态规划](https://luohello.github.io/Kaoyan-Coding-List/#chapter-5) | [14 · 图的存储与遍历](https://luohello.github.io/Kaoyan-Coding-List/#chapter-14) |
| [06 · 背包问题](https://luohello.github.io/Kaoyan-Coding-List/#chapter-6) | [15 · 最短路径](https://luohello.github.io/Kaoyan-Coding-List/#chapter-15) |
| [07 · 前缀和、差分与离散化](https://luohello.github.io/Kaoyan-Coding-List/#chapter-7) | [16 · 字符串](https://luohello.github.io/Kaoyan-Coding-List/#chapter-16) |
| [08 · 双指针与滑动窗口](https://luohello.github.io/Kaoyan-Coding-List/#chapter-8) | [17 · 进阶数据结构](https://luohello.github.io/Kaoyan-Coding-List/#chapter-17) |

**[点这里看题单、打卡](https://luohello.github.io/Kaoyan-Coding-List/)**

题单里的题目都是自己做过觉得没啥问题的，顺手记下[我是怎么想的、代码是怎么写的](solutions/)。大家卡住了可以先看看提示，写完再来对对思路。

第0章和第1章节主要用来熟悉基本的做题流程的，对自身coding能力自信的同学或者时间不充足的同学可以考虑跳过，从第二章开始是真正的竞赛内容

## 来自小彩笔的建议

0. 这份题单是给临时备战复试机考的同学用的。不要适合直接用于竞赛
1. 我是按我哥们的水平选的题。你要是也没怎么刷过题，可以从第 0 章开始。同样是算 `a + b`，在力扣上交一次，再去洛谷交一次，就知道两边差在哪儿了。
2. **用 C++ 的话，STL 一定要练。** 比如读进来一串数，要去重、排序、统计每个数出现了几次，你得知道用什么容器，自己能写出来。
3. 题单里的题主要是抛砖引玉。比如做完一道前缀和，看题解觉得懂了，关掉题解又写不出来，那就搜「前缀和」，再找几道同类题练练。
4. 题目大致从易到难排，顺序仅供参考。
5. **力扣练算法，洛谷练标准输入输出。同一组题可以二选一。** 平时习惯刷力扣的同学，记得留点时间去洛谷，自己从 `main` 写起，尤其练练多组输入和带空格的整行读取。
6. 有题目选得不合适，或者想给打卡页加点有意思的功能，欢迎[提个 Issue](https://github.com/luohello/Kaoyan-Coding-List/issues)，咱们一起完善。

## 我自己刷了多少题

本人真实水平(截至2026年12月24号)，仅仅是为了混个研究生

| 我的主页 | 通过题数 | 比赛成绩 |
| --- | ---: | --- |
| [力扣 · luohello](https://leetcode.cn/u/luohello/) | 717 | 竞赛分 1951，全球前 5.1% |
| [洛谷 · lawhello](https://www.luogu.com.cn/user/1196460) | 465 | Elo 1450（最近一次计分赛后） |
| [牛客 · Hel0](https://ac.nowcoder.com/acm/contest/profile/169866517) | [145](https://ac.nowcoder.com/acm/contest/profile/169866517/practice-coding) | Rating 1412，打过 16 场计分赛 |
| [Codeforces · luohello](https://codeforces.com/profile/luohello) | 137 | Pupil，当前 1276，最高 1277 |

另外我也在杭电 OJ（HDU）和北大 OJ（POJ）刷过题，CCFCSP-300+。

上表记录于 2026 年 12 月 24 日。Codeforces 按[提交记录](https://codeforces.com/api/user.status?handle=luohello)中通过的题目去重统计。不同平台可能有重题，就不加起来算了。

<details>
<summary>题单怎么用？点开看 10 秒演示，不用担心进度损失，只要在同一个浏览器上做就行，别开无痕，浏览器历史会保留记录</summary>

[![按难度筛题、勾选进度，对比力扣和洛谷的 C++ 写法](assets/demo.gif)](https://luohello.github.io/Kaoyan-Coding-List/)

题单一共 18 章、63 个小节、127 条练习。可以按章节和难度挑题，也可以直接搜题号。卡住时先点「提示」，想再看一步就展开第二层。第 0 章有一道加法题能对照两种提交方式，右上角的「考场模板」里还有 5 个 C++ 输入输出示例。

总进度里可以分别看力扣、洛谷做了多少题，学过多少个知识点。比如第 0.1 节，力扣和洛谷任选一道做完，就算学过 1 个知识点。两道都做完，算 2 条练习、1 个知识点。

打卡进度保存在当前浏览器，换设备不会同步，清除网站数据也会清掉进度。想离线看题单，可以[下载仓库](https://github.com/luohello/Kaoyan-Coding-List/archive/refs/heads/main.zip)，解压后打开 `docs/index.html`。去力扣和洛谷看原题仍需联网。

</details>

## 致谢

整理这份题单时，我参考了自己这三年的算法学习路线，也参考了灵神（灵茶山艾府）的[《分享｜如何科学刷题？》](https://leetcode.cn/discuss/post/3141566/ru-he-ke-xue-shua-ti-by-endlesscheng-q3yd/)和洛谷的[《能力全面提升综合题单》](https://www.luogu.com.cn/training/9391)。

感谢灵神，也感谢参与整理洛谷题单的各位！
