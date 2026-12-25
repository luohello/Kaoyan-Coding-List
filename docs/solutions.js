const solutionFiles = {
  "0.2/P5706": {
    "note": "## 我的思路\n\n主要考关于IO的运用，因为有些人做leetcode不练IO，发现机考要用IO，不会了，需要专门上洛谷这种OJ练习IO",
    "complexity": "## 复杂度（由 AI 根据代码分析）\n\n时间复杂度为 `O(1)`。用 `t / n` 算出每人分到的饮料量，用 `2 * n` 算出杯子总数。人数再多，也只需做一次除法、一次乘法，输出两行。\n\n额外空间复杂度为 `O(1)`。只用 `t` 和 `n` 两个变量，不需要为每个人单独存一份结果。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define ll long long\n#define INF 0x3f3f3f3f\n#define mem(a,b) memset(a,b,sizeof(a))\nusing namespace std;\nint main(){\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    //固定模板，用于加速使用cin/cout的速度，尤其是面对大体量的输入输出\n\n    double t;\n    int n;\n    cin>>t>>n;\n    //注意输出是三位小数，需要做一个格式化输出\n    cout << fixed << setprecision(3) << t / (double)n<<endl;\n    cout<<2*n<<endl;\n    //也可以使用printf(\"%.3f\",t/(double)n);\n}",
        "path": "00/0.2-P5706.md"
      }
    ],
    "files": [
      "00/0.2-P5706.md"
    ]
  }
};
