const solutionFiles = {
  "0.1/LC 2235": {
    "note": "",
    "complexity": "## 复杂度（由 AI 根据代码分析）\n\n时间复杂度为 `O(1)`。只做一次整数加法，直接返回结果。\n\n额外空间复杂度为 `O(1)`。计算时只需要常数大小的空间。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\npublic:\n    int sum(int num1, int num2) {\n        return num1+num2;\n    }\n};",
        "path": "00/0.1-LC2235.md"
      }
    ],
    "files": [
      "00/0.1-LC2235.md"
    ]
  },
  "0.1/P1001": {
    "note": "",
    "complexity": "## 复杂度（由 AI 根据代码分析）\n\n时间复杂度为 `O(1)`。只读入两个固定范围的整数，做一次加法并输出结果。\n\n额外空间复杂度为 `O(1)`。只用两个 `long long` 变量保存输入。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<stdio.h>\nint main()\n{\n    long long a,b;\n    scanf(\"%lld%lld\",&a,&b);\n    printf(\"%lld\",a+b);\n    return 0;\n}",
        "path": "00/0.1-P1001.md"
      }
    ],
    "files": [
      "00/0.1-P1001.md"
    ]
  },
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
  },
  "0.3/P5015": {
    "note": "## 我的思路\n\n注意，`gets` 函数在 C++14 中就被移除了，现在各大OJ甚至可能机考也不会支持这个函数，作者在这里也遭过殃。😢",
    "complexity": "## 复杂度（由 AI 根据代码分析）\n\n设标题的长度为 `n`，包括空格。\n\n时间复杂度为 `O(n)`。`getline` 读入整行，再遍历一遍字符串，每个字符只需做常数次比较。\n\n额外空间复杂度为 `O(n)`。字符串 `s` 保存整行标题。如果不计存储输入的空间，统计时只需 `O(1)` 的额外空间。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\nusing namespace std;\nbool valid(char ch){\n    return (ch>='A'&&ch<='Z')||(ch>='a'&&ch<='z')||(ch>='0'&&ch<='9');\n}\nint main(){\n    string s;\n    getline(cin,s);//注意这个函数读取换行符，但是不会放入字符串s\n    int ans=0;\n    for(auto &ch:s){\n        if(valid(ch))ans++;\n    }\n    cout<<ans;\n}",
        "path": "00/0.3-P5015.md"
      }
    ],
    "files": [
      "00/0.3-P5015.md"
    ]
  },
  "1.1/LC 2094": {
    "note": "## 我的思路\n暴力枚举，但是枚举有技巧；\n包子，真的是喂宝宝一样给你写注释了，我尽力了",
    "complexity": "## 复杂度（由 AI 根据代码分析）\n\n设 `n` 为数组 `digits` 的长度。\n\n时间复杂度为 `O(n)`。统计数字出现次数需要遍历一次数组。后面只枚举 100 到 999，最多检查 450 个三位偶数。答案也最多有 450 个，所以最后的排序不改变关于 `n` 的时间复杂度。\n\n额外空间复杂度为 `O(1)`。两个计数数组的长度都是 11，答案数组和排序所需的空间也都有固定上限。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\npublic:\n    vector<int> findEvenNumbers(vector<int>& digits) {\n        vector<int>cnt(11,0);\n        vector<int>ans;\n        for(auto num:digits)cnt[num]++;\n        for(int i=100;i<=999;i++){//从100开始枚举，排除掉前导零\n            if(i%2)continue;//排除掉奇数\n\n            int x=i;//新建一个空间，防止污染原数\n            vector<int>tem(11,0);\n            for(int j=1;j<=3;j++){\n                tem[x%10]++;\n                x/=10;\n            }\n            int flag=0;\n            for(int j=0;j<=9;j++)\n                if(tem[j]>cnt[j]){\n                    flag=1;\n                    break;\n                }\n            if(flag)continue;\n            ans.push_back(i);//只有真正的勇士才能躲避所有的continue，到达这里，成为最终的答案\n        }\n        sort(ans.begin(),ans.end());//记得排序\n        return ans;\n    }\n};",
        "path": "01/1.1-LC2094.md"
      }
    ],
    "files": [
      "01/1.1-LC2094.md"
    ]
  }
};
