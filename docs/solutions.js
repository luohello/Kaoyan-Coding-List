const solutionFiles = {
  "0.1/LC 2235": {
    "note": "",
    "complexity": "## 复杂度\n\n时间复杂度为 `O(1)`。只做一次整数加法，直接返回结果。\n\n额外空间复杂度为 `O(1)`。计算时只需要常数大小的空间。",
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
    "complexity": "## 复杂度\n\n时间复杂度为 `O(1)`。只读入两个固定范围的整数，做一次加法并输出结果。\n\n额外空间复杂度为 `O(1)`。只用两个 `long long` 变量保存输入。",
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
    "note": "## 思路\n\n主要考关于IO的运用，因为有些人做leetcode不练IO，发现机考要用IO，不会了，需要专门上洛谷这种OJ练习IO",
    "complexity": "## 复杂度\n\n时间复杂度为 `O(1)`。用 `t / n` 算出每人分到的饮料量，用 `2 * n` 算出杯子总数。人数再多，也只需做一次除法、一次乘法，输出两行。\n\n额外空间复杂度为 `O(1)`。只用 `t` 和 `n` 两个变量，不需要为每个人单独存一份结果。",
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
    "note": "## 思路\n\n注意，`gets` 函数在 C++14 中就被移除了，现在各大OJ甚至可能机考也不会支持这个函数，作者在这里也遭过殃。😢",
    "complexity": "## 复杂度\n\n设标题的长度为 `n`，包括空格。\n\n时间复杂度为 `O(n)`。`getline` 读入整行，再遍历一遍字符串，每个字符只需做常数次比较。\n\n额外空间复杂度为 `O(n)`。字符串 `s` 保存整行标题。如果不计存储输入的空间，统计时只需 `O(1)` 的额外空间。",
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
    "note": "## 思路\n暴力枚举，但是枚举有技巧；\n包子，注释我尽力了",
    "complexity": "## 复杂度\n\n设 `n` 为数组 `digits` 的长度。\n\n时间复杂度为 `O(n)`。统计数字出现次数需要遍历一次数组。后面只枚举 100 到 999，最多检查 450 个三位偶数。答案也最多有 450 个，所以最后的排序不改变关于 `n` 的时间复杂度。\n\n额外空间复杂度为 `O(1)`。两个计数数组的长度都是 11，答案数组和排序所需的空间也都有固定上限。",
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
  },
  "1.1/P1618": {
    "methods": [
      {
        "note": "## 思路\n\n这道题我提供两个思路。第一种要用到最大公约数，还没学过的同学可以先看解法 2。\n\n三个数都要枚举吗？已知比例 $A:B:C$，只要定下第一个数 $i$，后面的 $j$ 和 $k$ 也就跟着定下来了。用 $1$ 到 $9$ 里互不重复的数字拼三位数，最小是 $123$，最大是 $987$。我们就从小到大枚举 $i$，找到答案直接输出，连排序都省了。\n\n### 为什么要先约分？\n\n比如给你 $5:10:15$。要是上来就要求 $i$ 能被 $5$ 整除，$192$ 就被跳过了。可 $192:384:576$ 明明就是 $1:2:3$，九个数字也刚好各用了一次。\n\n先把三个数的最大公约数除掉。代码里的 `cal_gcd` 一次算两个数，所以这里要算两次。\n\n$$\nd=\\gcd(A,\\gcd(B,C))\n$$\n\n$$\na=\\frac{A}{d},\\quad b=\\frac{B}{d},\\quad c=\\frac{C}{d}\n$$\n\n此时 $\\gcd(a,b,c)=1$。假如放大的倍数是一个最简分数 $\\frac{p}{q}$，要让三个乘积都是整数，分母 $q$ 就得同时整除 $a,b,c$。它们的最大公约数是 $1$，所以 $q$ 只能是 $1$。也就是说，约分后的比例只需要考虑整数倍。\n\n这就解释了代码里为什么可以先判断 `i % a == 0`。能整除时，算出倍数 $t$，另外两个数也就有了。\n\n$$\nt=\\frac{i}{a},\\qquad j=tb,\\qquad k=tc\n$$\n\n### 最后交给 `isok`\n\n把三个数逐位拆开，共用一个计数数组。碰到重复数字直接返回 `false`，最后再看看有没有 $0$。\n\n题目保证 $A<B<C$，所以 $i<j<k$。第一个数已经是三位数，后两个至少也是三位数。要是有一个到了四位，三个数加起来至少有十位，只有九个非零数字可用，肯定过不了检查。\n\n还有两个细节。$A$ 可能是 $0$，本人在这里翻车了！！！三个三位数都得是正数，遇到这种情况直接输出 `No!!!`。无解时的 `No!!!` 建议从题面复制，三个感叹号别打少了 hhh",
        "complexity": "## 复杂度\n\n时间复杂度为 $O(\\log M+N)$。令 $M=C$，两次辗转相除共需 $O(\\log M)$ 时间。枚举的候选数有 $N=987-123+1=865$ 个。十进制只有十种数字，`isok` 最迟读到第十一位就会发现重复，所以每次检查只需常数时间。本题中 $M\\le 999$，枚举范围也固定，总时间可以写成 $O(1)$。\n\n额外空间复杂度为 $O(1)$。求最大公约数用的是循环，计数数组的长度固定为 $11$，答案直接输出。",
        "code": [
          {
            "lang": "cpp",
            "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define INF 0x3f3f3f3f\n#define ll long long\nusing namespace std;\nint a,b,c;\nint cal_gcd(int x,int y){//求两个数的最大公约数，之后会有专门的专题进行练习\n    while(y){\n        int tem=x;\n        x=y;\n        y=(tem%y);\n    }\n    return x;\n}\nbool isok(int x,int y,int z){\n    vector<int>cnt(11,0);\n    while(x){\n        if(cnt[x%10]==1)return false;//已经有数被占用了，以下同理\n        cnt[x%10]++;\n        x/=10;\n    }\n    while(y){\n        if(cnt[y%10]==1)return false;\n        cnt[y%10]++;\n        y/=10;\n    }\n    while(z){\n        if(cnt[z%10]==1)return false;\n        cnt[z%10]++;\n        z/=10;\n    }\n    if(cnt[0])return false;\n    return true;\n}\nint main(){\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin>>a>>b>>c;\n\n    if(a==0||b==0||c==0){\n        cout<<\"No!!!\";\n        return 0;\n    }\n\n    int d=cal_gcd(a,cal_gcd(b,c));\n    a/=d,b/=d,c/=d;//化简\n    int flag=0;\n    for(int i=123;i<=987;i++){//排除一些无用的数\n        if(i%a==0){\n            int j=(i/a)*b;\n            int k=(i/a)*c;\n            //isok函数，要有函数意识，尤其是面对模拟题或者稍微复杂一些的讨论题\n            if(isok(i,j,k))cout<<i<<\" \"<<j<<\" \"<<k<<endl,flag=1;//得到答案直接输出，因为已经是按照第一个数字升序输出了\n        }\n    }\n    if(!flag)cout<<\"No!!!\";\n}",
            "path": "01/1.1-P1618_s1.md"
          }
        ],
        "files": [
          "01/1.1-P1618_s1.md"
        ],
        "title": "先约分，再枚举"
      },
      {
        "note": "## 思路\n\n不用最大公约数的版本，只需要做一点代数变换。\n\n还是从 $123$ 枚举到 $987$，先定下第一个三位数 $i$。题目要求 $i:j:k=A:B:C$。如果 $A=0$，三个正数不可能满足这个比例，直接输出 `No!!!`。接下来就可以放心用 $A$ 做除数了。\n\n### 怎么把比例写成代码？\n\n分别拿后两个数跟第一个数比。\n\n$$\n\\frac{j}{i}=\\frac{B}{A},\\qquad \\frac{k}{i}=\\frac{C}{A}\n$$\n\n交叉相乘，得到 $Aj=iB$ 和 $Ak=iC$。两边再除以 $A$，就能把 $j$ 和 $k$ 单独写出来。\n\n$$\nj=\\frac{iB}{A},\\qquad k=\\frac{iC}{A}\n$$\n\n我们要的是整数，所以先用 `%` 看看两个分子能不能都被 $A$ 整除。对应到代码里，就是 `(i*b)%a == 0 && (i*c)%a == 0`。\n\n### 为什么得先乘再除？\n\n拿 $5:10:15$ 和 $i=192$ 试一下。如果先算 `192 / 5`，C++ 整数除法只会留下 $38$，再乘 $10$ 就成了 $380$。换个顺序算算看。\n\n$$\nj=\\frac{192\\times10}{5}=384\n$$\n\n$$\nk=\\frac{192\\times15}{5}=576\n$$\n\n所以，不用要求 $i$ 本身能被 $A$ 整除，乘完以后能除尽就行了。这里 $i\\le 987$ 且 $C\\le 999$，两个乘积都能用 32 位 `int` 存下。\n\n能除尽只说明比例对了。比如比例是 $1:2:3$，取 $i=123$，算出 $123$、$246$ 和 $369$，数字 $2$ 就用重了。\n\n最后还得用 `isok` 一起检查三个数。因为 $i<j<k$ 且 $i$ 已经有三位，三个数加起来至少有九位。只要没有 $0$ 和重复数字，就只能恰好用完 $1$ 到 $9$。按 $i$ 从小到大输出即可。如果一组都没找到，记得输出 `No!!!`。",
        "complexity": "## 复杂度\n\n时间复杂度为 $O(N)$，其中 $N=987-123+1=865$。每轮只做常数次整数运算，十进制只有十种数字，`isok` 最多读到第十一位就会发现重复或已检查完毕。枚举范围固定，所以本题的总时间也可以写成 $O(1)$。\n\n额外空间复杂度为 $O(1)$。计数数组的长度固定为 $11$，不需要保存所有答案。",
        "code": [
          {
            "lang": "cpp",
            "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define INF 0x3f3f3f3f\n#define ll long long\nusing namespace std;\nint a,b,c;\nbool isok(int x,int y,int z){\n    vector<int>cnt(11,0);\n    while(x){\n        if(cnt[x%10]==1)return false;//已经有数被占用了，以下同理\n        cnt[x%10]++;\n        x/=10;\n    }\n    while(y){\n        if(cnt[y%10]==1)return false;\n        cnt[y%10]++;\n        y/=10;\n    }\n    while(z){\n        if(cnt[z%10]==1)return false;\n        cnt[z%10]++;\n        z/=10;\n    }\n    if(cnt[0])return false;\n    return true;\n}\nint main(){\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin>>a>>b>>c;\n\n    if(a==0||b==0||c==0){\n        cout<<\"No!!!\";\n        return 0;\n    }\n    int flag=0;\n    for(int i=123;i<=987;i++){//排除一些无用的数\n        int j,k;\n        if((i*b)%a==0&&(i*c)%a==0){//简单的比例运算\n            j=(i*b)/a;\n            k=(i*c)/a;\n            if(isok(i,j,k))cout<<i<<\" \"<<j<<\" \"<<k<<endl,flag=1;\n        }\n    }\n    if(!flag)cout<<\"No!!!\";\n}",
            "path": "01/1.1-P1618_s2.md"
          }
        ],
        "files": [
          "01/1.1-P1618_s2.md"
        ],
        "title": "交叉相乘，判断整除"
      }
    ]
  },
  "1.2/LC 661": {
    "note": "## 思路\n\n朴素思路，直接模拟取对应格子周围的值的综合作为平均值，但是复杂度直接升为O(8*n^2)。\n（可选）如果可以的话可以试试二维前缀和的方法将常数降低，这是某些题目可能出现的情况，即便算法时间复杂度量级相同，也有可能出现常数过大而超时的情况",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(nm)$。设图片有 $n$ 行、$m$ 列。每个格子都要检查固定的 $8$ 个方向，共处理 $nm$ 个格子。若图片是 $n$ 行 $n$ 列的正方形，则为 $O(n^2)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\n    vector<vector<int>>dir={{0,1},{0,-1},{-1,0},{-1,-1},{1,1},{1,0},{1,-1},{-1,1}};\n    int solve(int x,int y,vector<vector<int>>& img){//'&'传引用调用不会直接复制数组\n        int n=img.size();\n        int m=img[0].size();\n        int res=img[x][y];\n        int cnt=1;\n        for(int i=0;i<8;i++){\n            int nx=x+dir[i][0];\n            int ny=y+dir[i][1];\n            if(nx>=0&&nx<n&&ny>=0&&ny<m)res+=img[nx][ny],cnt++;\n        }\n        return res/cnt;\n    }\npublic:\n    vector<vector<int>> imageSmoother(vector<vector<int>>& img) {\n        int n=img.size();\n        int m=img[0].size();\n        vector<vector<int>>ans(n,vector<int>(m,0));\n        for(int i=0;i<n;i++){\n            for(int j=0;j<m;j++)ans[i][j]=solve(i,j,img);\n        }\n        return ans;\n    }\n};",
        "path": "01/1.2-LC661.md"
      }
    ],
    "files": [
      "01/1.2-LC661.md"
    ]
  },
  "1.2/P1179": {
    "note": "## 思路\n\n这题的反映的一个点不在于怎么去模拟，而在于在不知道题的难度情况怎么知道是使用模拟去做会比较方便。\n\n如果是我的话，我建议是遇到任何算法题，都先想想能不能先使用最简单的算法做出来（模拟、暴力枚举、贪心），如果能做出来，时间复杂度是多少，数据范围能不能过？再去想比较高阶的算法或者数据结构能不能做\n\n像这道题的话，很轻松就可以看出来，每个数统计2的时间为常数，同时区间大小刚好",
    "complexity": "## 复杂度\n\n时间复杂度为 $O((R-L+1)D)$，其中 $D$ 是 $R$ 的十进制位数。区间内共有 $R-L+1$ 个整数，每个整数最多检查 $D$ 位。本题中 $R \\le 100000$，每个数最多检查 $6$ 位，所以按区间长度计为 $O(R-L+1)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define INF 0x3f3f3f3f\nusing namespace std;\nint solve(int x){\n    int res=0;\n    while(x){\n        res+=(x%10)==2;\n        x/=10;\n    }\n    return res;\n}\nint main(){\n    int l,r;\n    cin>>l>>r;\n    //模拟统计即可\n    int ans=0;\n    for(int i=l;i<=r;i++){\n        ans+=solve(i);\n    }\n    cout<<ans<<endl;\n}",
        "path": "01/1.2-P1179.md"
      }
    ],
    "files": [
      "01/1.2-P1179.md"
    ]
  },
  "1.3/LC 1154": {
    "note": "## 思路\n\n这种模拟日期题，可以考验常识，也可以锻炼针对细节的处理能力，而且确实各大机考都爱考",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(1)$。日期字符串的长度固定为 10，判断闰年只需常数次运算。即使输入的是 12 月，也只需累加前 11 个月的天数。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\n    vector<int>mo={0,31,28,31,30,31,30,31,31,30,31,30,31};\npublic:\n    int dayOfYear(string date) {\n        //转日期\n        int year=0,day=0,month=0;\n        for(int i=0;i<4;i++)year=year*10+(date[i]-'0');\n        for(int i=5;i<7;i++)month=month*10+(date[i]-'0');\n        for(int i=8;i<10;i++)day=day*10+(date[i]-'0');\n\n\n        //计算闰年\n        int flag=0;//先计算是否是闰年\n        if(year%400==0||((year%4==0)&&(year%100!=0)))flag=1;//常识杀手\n\n        int ans=0;\n        for(int i=1;i<month;i++){\n            ans+=mo[i];\n            if(i==2&&flag)ans++;//注意下如果超过两月且在闰年的话就加一天\n        }\n        return ans+day;\n    }\n};",
        "path": "01/1.3-LC1154.md"
      }
    ],
    "files": [
      "01/1.3-LC1154.md"
    ]
  },
  "1.3/U172045": {
    "note": "## 思路\n\n难点在于，怎样将年份转换成统一的度量，然后发现一周7天可以使用模数的技巧，其他的就不难了\n\n注意细节的处理，可以多看看我的注释",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(y)$，其中 $y$ 是输入年份。计算目标日期时，`calday` 遍历 $y-1000$ 个完整年份。计算基准日时，`calday` 固定遍历 $1000$ 年。两次合计遍历 $y$ 年，每次最多再累加 11 个月的天数。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define ll long long\nusing namespace std;\n//我们以1000年1月1日为零点，计算每个日期离这个日期的天数\n//拟一个函数,方便后续复用\nvector<int>mo={0,31,28,31,30,31,30,31,31,30,31,30,31};\nvector<string>rec={\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\",\"Saturday\",\"Sunday\"};\nint calday(int y,int m,int d){\n    int res=0;\n    //注意闰年\n    for(int i=1000;i<y;i++){\n        res+=365;\n        if(i%400==0||((i%4==0)&&(i%100!=0)))res++;//闰年多一天\n    }\n\n    //注意2月\n    for(int i=1;i<m;i++){\n        res+=mo[i];\n        if(i==2&&(y%400==0||((y%4==0)&&(y%100!=0))))res++;\n    }\n    res+=d;\n    return res;\n}\nint main(){\n    int y,m,d;\n    cin>>y>>m>>d;\n    int cur=calday(y,m,d);\n    int std=calday(2000,1,1);\n    int ans=cur-std;\n    ans=ans%7;//因为每隔七天，星期不变\n    int week=6-1;//考虑之后的模数存在的偏移量\n    week=((ans+week)%7+7)%7;\n    cout<<rec[week];\n}",
        "path": "01/1.3-U172045.md"
      }
    ],
    "files": [
      "01/1.3-U172045.md"
    ]
  },
  "1.4/LC 504": {
    "note": "## 思路\n\n将负数转化为正数，统一处理逻辑，最后再把符号回加上去\n\n多多考虑边界情况：\n\n注意0的特殊性",
    "complexity": "## 复杂度\n\n设 $k$ 为输入整数的绝对值用七进制表示时的位数。非零时，每轮对 $7$ 取余得到一位，再整除 $7$，共循环 $k$ 次，最后反转字符串也需要 $O(k)$ 时间。因此时间复杂度为 $O(k)$。输入为 $0$ 时直接返回，时间复杂度为 $O(1)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\npublic:\n    string convertToBase7(int num) {\n\n        //针对0单独讨论\n        if(num==0)return \"0\";\n        \n        //记录是否有符号\n        int flag=0;\n        string ans=\"\";\n        if(num<0)num=-num,flag=1;\n        while(num){\n            ans+='0'+num%7;\n            num/=7;\n        }\n\n        //由于最后我们的添加顺序是反的，所以还需要倒转顺序\n        ans+=flag?\"-\":\"\";\n        reverse(ans.begin(),ans.end());\n        return ans;\n    }\n};",
        "path": "01/1.4-LC504.md"
      }
    ],
    "files": [
      "01/1.4-LC504.md"
    ]
  },
  "1.4/P1143": {
    "note": "## 思路\n\n对于这种未知进制的转换，化未知为已知，采用10进制作为中间桥梁，因为我们有10进制转其他进制的经验，写的会更加得心应手一些",
    "complexity": "## 复杂度\n\n设输入有 $n$ 位，转换后的结果有 $m$ 位。`cv2ten` 从左到右扫描输入，耗时 $O(n)$。`ten2ans` 每次取余得到一位，生成并反转结果共耗时 $O(m)$。因此总时间复杂度为 $O(n+m)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "//依旧是找一个基准或者参照物做进制转换\n//例如我们最熟悉的10进制\n\n#include<bits/stdc++.h>\n#define ll long long\nusing namespace std;\nint start,target;\nstring num;\nint digit(char ch){\n    if(ch>='0'&&ch<='9')return ch-'0';//10以内\n    else return ch-'A'+10;//A-F\n}\nchar letter(ll x){\n    if(x<10)return x+'0';\n    else return 'A'+x-10;\n}//digit函数的逆应用\nll cv2ten(string s){\n    ll res=0;\n    for(auto &ch:s){\n        res=(res*start)+digit(ch);\n    }\n    return res;\n}\nstring ten2ans(ll x){\n    string res=\"\";\n    while(x){\n        res+=letter(x%target);\n        x/=target;\n    }\n    reverse(res.begin(),res.end());\n    return res;\n}\nint main(){\n    cin>>start;\n    cin>>num;\n    cin>>target;\n    \n    //函数化思想的重要性，大逻辑产分成小逻辑，再复杂的问题都不难\n    ll temnum=cv2ten(num);\n    // cout<<temnum<<endl;\n    cout<<ten2ans(temnum);\n}",
        "path": "01/1.4-P1143.md"
      }
    ],
    "files": [
      "01/1.4-P1143.md"
    ]
  },
  "2.1/LC 136": {
    "note": "## 思路\n\n想一想异或的三大关键性质:\n\n - 两个相同的数异或为0\n - 异或具有可逆性\n - 0在异或运算中可省",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(n)$。设 $n$ 为数组长度。每个元素参与一次异或，遍历一遍即可。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int ans=0;\n        for(auto &v:nums)ans^=v;\n        return ans;\n    }\n};",
        "path": "02/2.1-LC136.md"
      }
    ],
    "files": [
      "02/2.1-LC136.md"
    ]
  },
  "2.1/LC 231": {
    "note": "## 思路\n\n这里涉及到一个关于位运算常用的结论，建议记忆，因为常用的不多：\n\n- $n \\mathbin{\\&} (-n)$ 表示 $n$ 的二进制从右往左的第一个二进制 $1$ 的大小",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(1)$。对固定宽度的整数，只需常数次比较、取负和按位与运算。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\npublic:\n    bool isPowerOfTwo(int n) {\n        return n>0&&((n==(n&(-n))));\n    }\n};",
        "path": "02/2.1-LC231.md"
      }
    ],
    "files": [
      "02/2.1-LC231.md"
    ]
  },
  "2.1/P7071": {
    "methods": [
      {
        "note": "## 思路\n\n如果化成二进制看，会发现题干想要的恰好就是二进制上的1的大小，但是恰好不包含最右边的1，因此不包含奇数\n\n第一时间想到暴力枚举，枚举每一位上是否是1，然后输出答案",
        "complexity": "## 复杂度\n\n偶数的时间复杂度为 $O(\\log n)$。先右移求出二进制位数，再从高位到低位检查一遍。奇数直接输出 `-1`，时间复杂度为 $O(1)$。",
        "code": [
          {
            "lang": "cpp",
            "text": "#include<bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin>>n;\n    if(n%2)cout<<-1;\n    else{\n        int len=0;\n        int tem=n;\n        while(tem)tem>>=1,len++;\n        for(int i=len-1;i>=0;i--)\n            if((n>>i)&1)cout<<(1<<i)<<\" \";\n    }\n}",
            "path": "02/2.1-P7071_s1.md"
          }
        ],
        "files": [
          "02/2.1-P7071_s1.md"
        ],
        "title": "逐位枚举"
      },
      {
        "note": "## 思路\n\n这是这道题的第二种解法，是在第一个解法的基础上改进的，基于位运算的结论\n\n$n \\mathbin{\\&} (-n)$ 提取二进制最右边的 $1$ 的大小，可以用来进行遍历\n\n$n \\gets n \\mathbin{\\&} (n-1)$ 消除二进制最右边的 $1$，是遍历的快捷结论\n\n这样能够时间复杂度进一步缩小为 $n$ 在二进制中含有的二进制 $1$ 的个数",
        "complexity": "## 复杂度\n\n设 $k$ 是 $n$ 的二进制表示中 $1$ 的个数。对于偶数，每轮循环消去一个 $1$，共执行 $k$ 轮，逆序输出也需要 $O(k)$ 时间，总时间复杂度为 $O(k)$。奇数直接输出 `-1`，时间复杂度为 $O(1)$。",
        "code": [
          {
            "lang": "cpp",
            "text": "#include<bits/stdc++.h>\nusing namespace std;\nint main(){\n    int n;\n    cin>>n;\n    if(n%2)cout<<-1;\n    else{\n        vector<int>ans;\n        while(n){\n            ans.push_back(n&(-n));//n&(-n)提取二进制最右边的1的大小\n            n=n&(n-1);//n=n&(n-1)消除二进制最右边的1\n        }\n        for(int i=ans.size()-1;i>=0;i--)cout<<ans[i]<<\" \";\n    }\n}",
            "path": "02/2.1-P7071_s2.md"
          }
        ],
        "files": [
          "02/2.1-P7071_s2.md"
        ],
        "title": "只遍历二进制中的 1"
      }
    ]
  },
  "2.2/LC 2413": {
    "note": "## 思路\n\n前置数学知识：最大公约数以及最小公倍数。\n\n二级结论，假设两个正整数 $x,y$ 的最大公约数为 $d=\\gcd(x,y)$，最小公倍数为 $\\ell=\\operatorname{lcm}(x,y)$，则\n\n$$\nd\\cdot\\ell=x\\cdot y\n$$\n\n这个结论可以通过算术基本定理（唯一分解定理）证明，不过时间紧，只需要记住结论就行哩。\n\n这道题把 $x=2$、$y=n$ 代进去，要求的最小偶倍数就是\n\n$$\n\\operatorname{lcm}(2,n)=\\frac{2n}{\\gcd(2,n)}\n$$",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(1)$。因为其中一个数固定为 $2$，辗转相除时，第一次取余的结果最多为 $2$，整个过程最多取余 $3$ 次。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\n    int egcd(int a,int b){//求最大公约数\n        while(b){\n            int tem=a;\n            a=b;\n            b=tem%b;\n        }\n        return a;\n    }\n    int lcm(int a,int b){\n        return (a*b)/egcd(a,b);\n    }\npublic:\n    int smallestEvenMultiple(int n) {\n        return lcm(2,n);\n    }\n};",
        "path": "02/2.2-LC2413.md"
      }
    ],
    "files": [
      "02/2.2-LC2413.md"
    ]
  },
  "2.2/P1029": {
    "note": "## 思路\n\n这道题比较有思维。\n\n这题是对同一节力扣题结论的一个巧妙应用，也即两个正整数的乘积等于它们的最大公约数乘以最小公倍数。\n\n$$\np\\cdot q=\\gcd(p,q)\\cdot\\operatorname{lcm}(p,q)\n$$\n\n注意，以上结论是针对两个数的，不能直接推广到三个或更多的数。\n\n一旦题目同时涉及到了最小公倍数和最大公约数这两个东西，很大概率考的就是以上二级结论。\n\n题目给了最大公约数 $x$ 和最小公倍数 $y$，因此我们要找的两个数满足 $pq=xy$。\n\n那么朴素思想就是，枚举两个乘积为 $xy$ 的数，看看是否符合题意。枚举较小的那个数，要从 $1$ 试到 $\\lfloor\\sqrt{xy}\\rfloor$。\n\n我们进一步优化，发现最大公约数这个条件还没用足。既然 $p,q$ 的最大公约数为 $x$，那么它们各自都含有一个因子 $x$。把这个因子提出来，剩下的两个数一定互质，否则原来的最大公约数就比 $x$ 大了。\n\n$$\np=xa,\\quad q=xb,\\quad \\gcd(a,b)=1\n$$\n\n从 $pq=xy$ 两边约去 $x^2$，就得到\n\n$$\nab=\\frac{pq}{x^2}=\\frac{xy}{x^2}=\\frac{y}{x}\n$$\n\n如果 $y$ 不能被 $x$ 整除，直接输出 $0$。否则令 $m=y/x$，现在只需要找出 $m$ 的所有互质因子对。\n\n枚举较小的因子 $a$，另一个因子就是 $b=m/a$。如果两数互质，交换顺序还能得到一组答案。只有 $a=b$ 时，交换前后是同一组，只算一次。\n\n比如 $x=3$、$y=60$，原本要试到 $\\lfloor\\sqrt{180}\\rfloor=13$，现在只要试到 $\\lfloor\\sqrt{20}\\rfloor=4$。因子对 $(2,10)$ 不互质，剩下 $(1,20)$ 和 $(4,5)$，算上交换顺序，一共 $4$ 组。",
    "complexity": "## 复杂度\n\n若 $x$ 不能整除 $y$，时间复杂度为 $O(1)$。否则，枚举次数从原来的 $\\lfloor\\sqrt{xy}\\rfloor$ 降到了 $\\lfloor\\sqrt{m}\\rfloor$。只有找到因子时才需要用辗转相除法判断是否互质，每次至多花 $O(\\log(m+1))$ 时间，因此总时间复杂度的上界为 $O(\\sqrt{m}\\log(m+1))$。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define maxn 100500\n#define ll long long\nusing namespace std;\nll x,y;\nint egcd(int a,int b){//求解两个数的最大公约数\n    while(b){\n        int tem=a;\n        a=b;\n        b=tem%b;\n    }\n    return a;\n}\nint main(){\n    cin>>x>>y;\n    ll pmulq=x*y;\n    //先找最大公约数d，得到两个数的因子之一为d\n    ll d=x;\n    d=d*d;//两个数相乘，乘积的因子为d*d\n    if(pmulq%d!=0){\n        cout<<0;\n        return 0;\n    }\n    pmulq/=d;\n    //去除这个因子之后，则为两数其他因子的乘积\n    //因此分成两部分因子的乘积，只需要枚举pmulq中的互质的两个因子即可\n    int ans=0;\n    for(int i=1;i*i<=pmulq;i++){\n        if(pmulq%i==0&&egcd(i,pmulq/i)==1){\n            ans++;\n            if(i*i!=pmulq)ans++;\n        }\n    }\n    cout<<ans;\n}",
        "path": "02/2.2-P1029.md"
      }
    ],
    "files": [
      "02/2.2-P1029.md"
    ]
  },
  "2.3/LC 2614": {
    "note": "## 思路\n\n主要考察质数的快速判断方法，一种经典的方法是因子具有成对的特性，一个小于等于 $\\sqrt{x}$ 的x的因子一定有对应的大于等于 $\\sqrt{x}$ 的因子，因此枚举时间下降到 $\\sqrt{x}$",
    "complexity": "## 复杂度\n\n设矩阵边长为 $n$，两条对角线上的最大值为 $M$。每条对角线各遍历 $n$ 个数，判断一个数 $x$ 是否为质数，最多试除到 $\\lfloor\\sqrt{x}\\rfloor$。因此最坏时间复杂度为 $O(n\\sqrt{M})$。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\n    bool isprime(int x){//O(sqrt(x))时间复杂度判断指数，适合判断函数使用比较少的情况\n        if(x==1)return false;//注意特判\n        for(int i=2;i*i<=x;i++){\n            if(x%i==0)return false;\n        }\n        return true;\n    }\npublic:\n    int diagonalPrime(vector<vector<int>>& nums) {\n        int n=nums.size();\n        int ans=0;\n        for(int i=0;i<n;i++){\n            if(isprime(nums[i][i]))ans=max(ans,nums[i][i]);\n        }\n        for(int i=0;i<n;i++){\n            if(isprime(nums[i][n-i-1]))ans=max(ans,nums[i][n-i-1]);\n        }\n        return ans;\n    }\n};",
        "path": "02/2.3-LC2614.md"
      }
    ],
    "files": [
      "02/2.3-LC2614.md"
    ]
  },
  "2.3/P5736": {
    "note": "## 思路\n\n1. 这题的数据范围不大，可以复用第一题的判定思想，直接遍历所有的 $a_i$ 进行单独的质数判定，不会超时\n\n2. 如果学有余力，可以学习**线性质数筛**的做法，可以在这种固定数据范围的情况下大幅降低时间复杂度\n\n思想，借助了唯一分解定理，即任意大于 $1$ 的正整数都能分解为有限个质数的乘积，用质数挑出合数。能够在 $O(N)$ 的时间复杂度下对质数进行判定\n\n在完成了 $1\\sim N$ 的数据判定之后，我们会得到 `vis` 数组，也即 $1\\sim N$ 每个数是否为质数的一个判定，之后只需要 $O(1)$ 判定所求数是否为质数即可\n\n#### 线性筛证明（学有余力可看，可以直接记忆模板）：\n\n设一合数 $C$（要筛掉）的最小质因数是 $p_1$，令 $B=C/p_1$（$C=B\\times p_1$），则 $B$ 的最小质因数不小于 $p_1$（否则 $C$ 也有这个更小因子）。那么当外层枚举到 $i=B$ 时，我们将会从小到大枚举各个质数；因为 $i=B$ 的最小质因数不小于 $p_1$，所以 $i$ 在质数枚举至 $p_1$ 之前一定不会 `break`，这回，$C$ 一定会被 $B\\times p_1$ 删去。\n\n核心：亲爱的 $B$ 的最小质因数必不小于 $p_1$。\n\n代码模板：\n\n```cpp\n    for(int i=2;i<=n;i++)\n    {\n        if(!vis[i])p[++cnt]=i;//非合数，则为质数\n        for(int j=1;i*p[j]<=n&&j<=cnt;j++)\n        {\n            vis[i*p[j]]=1;//i代表B,p[j]代表最小质因数\n            if(i%p[j]==0)break;//p[j] 是 i 的最小质因数，此时停止枚举\n            //原理为一个合数由一个最小质因子与另一个较大的数相乘得到\n            //若i为p[j]的倍数，则说明i的最小的质因数一定小于等于p[j],因此之后的质数p[j]不再是i*p[j]将要去筛除的合数的最小质因子\n            //这样一定能避免重复，因为由\"最小质因子x另一个数\"的形式唯一\n            //去掉 break 后，同一个合数可能被重复标记，无法保证线性时间\n        }\n    }\n```",
    "complexity": "## 复杂度\n\n设输入有 $n$ 个数，筛选上限为 $N$，本题代码取 $N=10^5$。\n\n逐个试除时，每个数最多试除到 $\\lfloor\\sqrt{a_i}\\rfloor$，最坏时间复杂度为 $O(n\\sqrt{N})$。\n\n代码使用线性筛。每个合数只会被它的最小质因数筛掉一次，预处理需要 $O(N)$ 时间。之后每个数查一次表，耗时 $O(1)$，总时间复杂度为 $O(N+n)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define maxn 100500\nusing namespace std;\nint n;\n\n//欧拉线性筛\nint N=100000;//范围可根据题目要求进行调节\nint p[maxn],idx=0;//p[1] 到 p[idx] 存储已找到的质数，idx 是质数个数\nint vis[maxn];//vis[i]=1代表是非质数（如合数和1），否则是质数\nvoid euler(void){//O(N)的时间内筛选所有的1~n内所有的质数\n    vis[1]=1;\n    for(int i=2;i<=N;i++)vis[i]=0;\n    for(int i=2;i<=N;i++){\n        if(!vis[i])p[++idx]=i;\n        for(int j=1;i*p[j]<=N&&j<=idx;j++){\n            vis[i*p[j]]=1;\n            if(i%p[j]==0)break;\n        }\n    }\n}\nint main(){\n    cin>>n;\n    euler();\n    while(n--){\n        int a;\n        cin>>a;\n        if(!vis[a])cout<<a<<\" \";//如果不是合数，则为质数，直接输出，不占多余空间\n    }\n}",
        "path": "02/2.3-P5736.md"
      }
    ],
    "files": [
      "02/2.3-P5736.md"
    ]
  },
  "2.4/LC 50": {
    "note": "## 思路\n\n为啥求 $a^b$ 可以加速？\n\n我们将 $b$ 换成二进制表示，假设 $b=5=(101)_2$\n\n那么\n\n$$\n\\begin{aligned}\n5 &= 1 \\times 4 + 0 \\times 2 + 1 \\times 1 \\\\\na^5 &= a^{(100)_2} \\cdot 1 \\cdot a^{(001)_2} \\\\\n    &= a^4 \\cdot a\n\\end{aligned}\n$$\n\n我们发现，如果能够直接按照这种二进制分解式的求解，可以快速算出对应的值\n\n我们发现，假设 $a=3$，那么 $a=3^{(001)_2}$\n\n第一次 $a\\gets a\\times a$，$a=3^{(010)_2}=3^2$\n\n第二次 $a\\gets a\\times a$，$a=3^{(100)_2}=3^4$，以此类推\n\n那么我们可以考虑使用循环模拟这种过程，当且仅当当前 $b$ 的对应的二进制位为 $1$ 时，我们乘上对应的 $a^{2^i}$（$i$ 从最低位的 $0$ 开始计数），否则乘上 $1$ 或者不做任何操作，进行下一次遍历。\n\nokok，我们接下来会发现，我们把一个 $O(b)$ 的操作时间复杂度降低成为了 $O(\\log b)$",
    "complexity": "## 复杂度\n\n指数为负数时，先取绝对值，最后再对结果取倒数。每轮循环将指数右移一位，处理一个二进制位。$b\\ne 0$ 时共循环 $\\lfloor\\log_2 |b|\\rfloor+1$ 次，时间复杂度为 $O(\\log(|b|+1))$。$b=0$ 时直接返回 $1$，耗时 $O(1)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "class Solution {\n    double qpow(double a,long long b){//quickpow，快速幂\n    int flag=0;\n    if(b<0)b=-b,flag=1;//注意b可能是负数,同时不能直接将a置位1/a,可能导致误差放大，可以考虑最后再求解倒数\n\n    //完整的求解快速幂的算法\n    //<--------------------------------------->\n    double res=1.0;\n        while(b){\n            if(b&1)res*=a;//位运算，b对应的二进制位是否为1\n            a=(a*a);//第m+1次循环a的权重一定需要对应的a^(1<<(m))\n            b>>=1;\n        }\n    //<--------------------------------------->\n    if(flag)res=(1.0/res);\n    return res;\n    }\npublic:\n    double myPow(double x, int n) {\n        return qpow(x,n);\n    }\n};",
        "path": "02/2.4-LC50.md"
      }
    ],
    "files": [
      "02/2.4-LC50.md"
    ]
  },
  "2.4/P1226": {
    "note": "## 思路\n\n注意很多时候指数运算都可能带模数，因此也需要学会 $a^b\\bmod p$\n\n其实就是每次运算时多一个模运算即可\n\n具体的证明如果同学学习了离散数学应该都会\n\n一个简单的证明：\n\n- 关于同余的性质：\n\n$$\nab \\equiv (a\\bmod p)(b\\bmod p) \\pmod p\n$$\n\n$$\n\\begin{aligned}\n&(ab)\\bmod p \\\\\n&= \\bigl((a\\bmod p)(b\\bmod p)\\bigr)\\bmod p\n\\end{aligned}\n$$",
    "complexity": "## 复杂度\n\n每轮循环把指数 $b$ 右移一位，最多进行两次乘法和两次取模。$b>0$ 时共循环 $\\lfloor\\log_2 b\\rfloor+1$ 次，时间复杂度为 $O(\\log(b+1))$。$b=0$ 时不进入循环，耗时 $O(1)$。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define ll long long\nusing namespace std;\nll qpow(ll a,ll b,ll p){\n    ll res=1;\n    while(b){\n        //不同以下：------------------<\n        if(b&1)res=(res*a)%p;\n        a=(a*a)%p;\n        //不同以上：------------------<\n        b>>=1;\n    }\n    return res;\n}\nll a,b,p;\nint main(){\n    cin>>a>>b>>p;\n    cout<<a<<\"^\"<<b<<\" mod \"<<p<<\"=\"<<qpow(a,b,p);\n}",
        "path": "02/2.4-P1226.md"
      }
    ],
    "files": [
      "02/2.4-P1226.md"
    ]
  },
  "2.5/LC 509": {
    "methods": [
      {
        "note": "## 思路\n\n朴素算法，模拟斐波那契数列递推公式，时间复杂度 $O(n)$\n\n$$\nF(0)=0,\\qquad F(1)=1\n$$\n\n$$\nF(n)=F(n-1)+F(n-2)\\;(n\\ge 2)\n$$",
        "complexity": "## 复杂度\n\n时间复杂度为 $O(n)$。从第 2 项递推到第 $n$ 项，每轮做一次加法，再更新前两项。$n\\le 1$ 时直接返回。",
        "code": [
          {
            "lang": "cpp",
            "text": "class Solution {\npublic:\n    int fib(int n) {\n        if(n<=1)return n;\n        int a=0,b=1;\n        for(int i=2;i<=n;i++){\n            int c=a+b;\n            a=b;\n            b=c;\n        }\n        return b;\n    }\n};",
            "path": "02/2.5-LC509_s1.md"
          }
        ],
        "files": [
          "02/2.5-LC509_s1.md"
        ],
        "title": "朴素递推"
      },
      {
        "note": "## 思路\n\n假设 $N$ 过大，例如 $10^{18}$，直接模拟显然不可行\n\n这道力扣题的 $n$ 最大只有 $30$，用第一种解法就够了。这里先拿同一个递推式练习，下一道 P1962 就会用到这么大的下标。\n\n接下来介绍矩阵快速幂这一知识点\n\n我们假设递推公式为\n\n$$\nF(n)=\\sum_{j=1}^{k} c_j F(n-j)\n$$\n\n这里的 $c_1,c_2,\\ldots,c_k$ 是固定的系数。比如斐波那契数列每一项都等于前两项之和，所以 $k=2$，两个系数都是 $1$。\n\n假设 $F(n)$ 依赖 $F(n-1)\\sim F(n-k)$，则我们写出向量\n\n$$\nx_n=\n\\begin{bmatrix}\nF(n)\\\\\nF(n-1)\\\\\n\\vdots\\\\\nF(n-k+1)\n\\end{bmatrix}\n$$\n\n为什么把这几项放在一起？要算下一项，只知道当前这一项还不够。拿斐波那契数列来说，已知相邻两项 $3$ 和 $2$，往前算一步，就得把它们更新成 $5$ 和 $3$。对应到第一种解法，正好是一次循环做的事。\n\n$$\n\\begin{bmatrix}3\\\\2\\end{bmatrix}\n\\longrightarrow\n\\begin{bmatrix}3+2\\\\3\\end{bmatrix}\n=\n\\begin{bmatrix}5\\\\3\\end{bmatrix}\n$$\n\n### 矩阵里的数怎么填？\n\n第一行要算出新的一项，就把递推式的系数填进去。第二行要把原来的第一项留下来，就用 $1$ 乘第一项、用 $0$ 乘第二项。\n\n$$\n\\begin{bmatrix}1&1\\\\1&0\\end{bmatrix}\n\\begin{bmatrix}3\\\\2\\end{bmatrix}\n=\n\\begin{bmatrix}1\\times3+1\\times2\\\\1\\times3+0\\times2\\end{bmatrix}\n$$\n\n推广到前 $k$ 项，第一行依次填 $c_1,\\ldots,c_k$。从第二行开始，每一行只负责把旧向量中的一项往下移一格，所以第 $i$ 行只在第 $i-1$ 列填 $1$，其余位置填 $0$。\n\n最终得到系数矩阵 $A$，只要这个右乘该矩阵，则右侧向量可以通过矩阵运算得到左侧向量\n\n这里把向量写成一列，放在矩阵的右边。按矩阵乘法的术语，是 $A$ 左乘列向量 $x_{n-1}$，顺序如下。\n\n$$\n\\underbrace{\\begin{bmatrix}F(n)\\\\F(n-1)\\end{bmatrix}}_{x_n}\n=\n\\underbrace{\\begin{bmatrix}1&1\\\\1&0\\end{bmatrix}}_{A}\n\\underbrace{\\begin{bmatrix}F(n-1)\\\\F(n-2)\\end{bmatrix}}_{x_{n-1}}\n$$\n\n### 为什么是矩阵的幂？\n\n每做一次递推，左边就多乘一个相同的 $A$。如果把初始状态编号为 $0$，从它出发连续做 $n$ 次递推，\n\n得到 $x_n=Ax_{n-1}=\\cdots=A^n x_0$\n\n矩阵乘法满足结合律，所以连续乘两次 $A$ 可以合成一次乘 $A^2$。把 $A^2$ 再平方一次，就能一次走四步。\n\n我们发现 $A^n$ 形式有些类似于快速幂能够求解的形式 $a^b$，是否可以将 $a$ 作为 $m\\times m$ 矩阵元素呢，答案是可以的\n\n因此我们原样保留快速幂的算法和源代码：\n\n```cpp\n    int res=1;//\n        while(b){\n            if(b&1)res*=a;//位运算，b对应的二进制位是否为1\n            a=(a*a);//第m+1次循环a的权重一定需要对应的a^(1<<(m))\n            b>>=1;\n        }\n```\n\n只不过将运算的元素 $a$ 换成系数矩阵 $A$，将原有的单位 $1$ 换成单位矩阵 $E$，乘法法则换成矩阵的乘法，我们就得到了矩阵快速幂：\n\n求解 $A^b$\n\n```cpp\n    struct matrix res=E;//单位矩阵\n        while(b){\n            if(b&1)res=matmul(res,A);//矩阵乘法封装成一个函数\n            A=matmul(A,A);\n            b>>=1;\n        }\n```\n\n单位矩阵 $E$ 的主对角线都是 $1$，其余位置都是 $0$。因为 $EA=AE=A$，它在矩阵乘法里就和普通乘法里的 $1$ 一样。下面的完整代码直接用变量 `E` 存放累乘结果。\n\n### 代码里为什么传入 n - 1？\n\n前面说的是从初始状态出发走几步。代码里用的是 $F(1)=1$ 和 $F(0)=0$，所以起点已经是 $x_1$。从第 $1$ 项走到第 $n$ 项，只需要走 $n-1$ 步。\n\n$$\n\\begin{bmatrix}F(n)\\\\F(n-1)\\end{bmatrix}\n=A^{n-1}\\begin{bmatrix}1\\\\0\\end{bmatrix}\n$$\n\n例如求 $F(5)$，先平方两次算出 $A^4$，再乘初始向量。\n\n$$\n\\begin{bmatrix}5&3\\\\3&2\\end{bmatrix}\n\\begin{bmatrix}1\\\\0\\end{bmatrix}\n=\\begin{bmatrix}5\\\\3\\end{bmatrix}\n$$\n\n只看第一行，答案就是 $5\\times1+3\\times0=5$。这也解释了代码最后为什么只取矩阵的第一行。$n=0$ 或 $n=1$ 时，直接返回初值。",
        "complexity": "## 复杂度\n\n每轮把指数右移一位，最多做两次矩阵乘法。本题的矩阵固定为 $2\\times2$，每次相乘耗时 $O(1)$，因此 $n\\ge 2$ 时的时间复杂度为 $O(\\log n)$。$n\\le 1$ 时耗时 $O(1)$。",
        "code": [
          {
            "lang": "cpp",
            "text": "struct matrix{\n    int mat[5][5];\n};\nclass Solution {\n    //矩阵乘法\n    struct matrix matmul(matrix a,matrix b){\n        matrix c;\n        memset(c.mat,0,sizeof(c.mat));\n        for(int i=0;i<2;i++)\n            for(int j=0;j<2;j++)\n                for(int k=0;k<2;k++){\n                    c.mat[i][j]+=a.mat[i][k]*b.mat[k][j];\n                }\n        return c;\n    }\n    //矩阵快速幂核心算法\n    struct matrix qpow(struct matrix a,int b){\n        struct matrix E;\n        memset(E.mat,0,sizeof(E.mat));\n        E.mat[0][0]=E.mat[1][1]=1;\n        while(b){\n            if(b&1)E=matmul(E,a);\n            a=matmul(a,a);\n            b>>=1;\n        }\n        return E;\n    }\npublic:\n    int fib(int n) {\n        if(n<=1)return n;\n        matrix A;\n        //初始化系数矩阵\n        A.mat[0][0]=A.mat[0][1]=A.mat[1][0]=1;\n        A.mat[1][1]=0;\n        A=qpow(A,n-1);\n\n        //模拟矩阵和向量的乘法，初始值分别为1和0，因为比较简单就没有用循环\n        int ans=A.mat[0][0]*1+A.mat[0][1]*0;\n        return ans;\n    }\n};",
            "path": "02/2.5-LC509_s2.md"
          }
        ],
        "files": [
          "02/2.5-LC509_s2.md"
        ],
        "title": "矩阵快速幂"
      }
    ]
  },
  "2.5/P1962": {
    "note": "## 思路\n\n只要会了矩阵快速幂，这种给定递推式的妥妥的模板题，灰常简单！\n\n这道题是对应的leetcode的翻版，具体的算法原理解析可以看看上一道题的解析，这道题主要注意一下随时取模以及开longlong保证容纳大数据就行\n\n$$\nA=\\begin{bmatrix}1&1\\\\1&0\\end{bmatrix},\n\\qquad p=10^9+7\n$$\n\n$$\nF(n)\\equiv (A^{n-1})_{1,1}\\pmod p\n$$\n\n这里的下标从 $1$ 开始，矩阵左上角的元素对应代码中的 `A.mat[0][0]`。",
    "complexity": "## 复杂度\n\n时间复杂度为 $O(\\log n)$。指数 $n-1$ 每轮右移一位，每轮最多做两次 $2\\times2$ 矩阵乘法，乘法和取模的次数都有固定上限。$n=1$ 时直接返回。",
    "code": [
      {
        "lang": "cpp",
        "text": "#include<bits/stdc++.h>\n#define ll unsigned long long\n#define MOD 1000000007\nusing namespace std;\nstruct matrix{\n    ll mat[5][5];\n};\nll n;\n//矩阵乘法\n//注意随时取模即可\nstruct matrix matmul(matrix a,matrix b){\n    matrix c;\n    memset(c.mat,0,sizeof(c.mat));\n    for(int i=0;i<2;i++)\n        for(int j=0;j<2;j++)\n            for(int k=0;k<2;k++){\n                c.mat[i][j]=(c.mat[i][j]+(a.mat[i][k]*b.mat[k][j])%MOD)%MOD;\n            }\n    return c;\n}\n//矩阵快速幂核心算法\n//注意随时开longlong\nstruct matrix qpow(struct matrix a,ll b){\n    struct matrix E;\n    memset(E.mat,0,sizeof(E.mat));\n    E.mat[0][0]=E.mat[1][1]=1;\n    while(b){\n        if(b&1)E=matmul(E,a);\n        a=matmul(a,a);\n        b>>=1;\n    }\n    return E;\n}\nll solve(){\n    if(n<=1)return n;\n    matrix A;\n    //初始化系数矩阵\n    A.mat[0][0]=A.mat[0][1]=A.mat[1][0]=1;\n    A.mat[1][1]=0;\n    A=qpow(A,n-1);\n    ll ans=(A.mat[0][0]*1+A.mat[0][1]*0)%MOD;\n    return ans;\n}\nint main(){\n    cin>>n;\n    cout<<solve();\n}",
        "path": "02/2.5-P1962.md"
      }
    ],
    "files": [
      "02/2.5-P1962.md"
    ]
  }
};
const guidesBySection = {
  "0.2": {
    "intro": "同样是 2.5，题目要求保留三位小数时就要输出 `2.500`。本节练习如何保留计算中的小数部分，并按要求输出。",
    "concepts": [
      [
        "浮点除法",
        "两个整数相除会舍去小数部分。求平均值时，让至少一个操作数是浮点数，例如用 `double` 存总量。"
      ],
      [
        "固定小数位数",
        "`fixed` 配合 `setprecision(3)` 会保留三位小数，不足时补零。用 `printf` 时，对应的格式是 `%.3f`。"
      ]
    ],
    "tags": {
      "P5706": [
        "浮点除法",
        "保留三位小数",
        "分行输出"
      ]
    }
  },
  "0.3": {
    "intro": "读入一行文字时，空格可能是内容的一部分。先保留整行，再按题目要求判断哪些字符需要计数。",
    "concepts": [
      [
        "整行读取",
        "`cin >> s` 读到空格就会停下。`getline(cin, s)` 会保留行内空格，读走行末的换行符，但不把它存入字符串。"
      ],
      [
        "字符筛选",
        "逐个检查字符是否落在 `A` 到 `Z`、`a` 到 `z` 或 `0` 到 `9` 的范围内，只统计符合条件的字符。"
      ]
    ],
    "tags": {
      "P5015": [
        "getline 整行读取",
        "字母与数字判定"
      ]
    }
  },
  "1.1": {
    "intro": "枚举前先选好要遍历的对象。直接枚举可能的答案，或只枚举能决定其他数的那一个数，都能减少重复尝试。",
    "concepts": [
      [
        "缩小枚举范围",
        "三位偶数只有 450 个。从 100 开始按偶数递增，既排除了前导零，也不会重复生成同一个数。"
      ],
      [
        "数位计数",
        "用数组记录每个数字能用几次，再检查候选数的各位。例如拼出 122，输入中至少需要两个 2。"
      ],
      [
        "比例与整除",
        "知道比例和第一个数，就能推算另外两个数。可以先约分，也可以先乘再判断能否整除，避免整数除法提前截断。"
      ]
    ],
    "tags": {
      "LC 2094": [
        "枚举三位偶数",
        "数位频次"
      ],
      "P1618": [
        "比例推算",
        "整除判断",
        "数字去重"
      ]
    }
  },
  "1.2": {
    "intro": "模拟就是把题目中的规则逐步写成程序。先估算要处理多少个对象、每个对象要做多少次操作，再判断直接模拟是否够快。",
    "concepts": [
      [
        "矩阵邻域",
        "用行、列偏移量表示周围八个方向。计算平均值时要算上中心格，越界的格子既不求和，也不计入分母。"
      ],
      [
        "逐位统计",
        "对正整数取余 `% 10` 得到个位，再用整数除法 `/ 10` 去掉个位。一个数中同一数字可能出现多次，例如 222 要计三次。"
      ],
      [
        "估算工作量",
        "每个像素最多检查九个格子，每个整数只需检查它的各位。把单次操作量乘以对象数量，就能估计总工作量。"
      ]
    ],
    "tags": {
      "LC 661": [
        "八方向遍历",
        "边界判断",
        "邻域平均值"
      ],
      "P1179": [
        "区间遍历",
        "十进制拆位",
        "出现次数"
      ]
    }
  },
  "1.3": {
    "intro": "日期题可以先把年月日换算成天数。求一年中的第几天，就从年初开始算。求星期几，就和一个已知星期的日期比较。",
    "concepts": [
      [
        "日期拆分与累加",
        "从 `YYYY-MM-DD` 中取出年、月、日。把当月之前的完整月份天数相加，再加上当天的日号。"
      ],
      [
        "闰年判断",
        "年份能被 400 整除，或能被 4 整除且不能被 100 整除，就是闰年。闰年二月有 29 天，因此从 3 月 1 日起，年内天数比平年同一天多 1。"
      ],
      [
        "星期循环",
        "两个日期相差整周时星期相同。日期差可能为负，C++ 中可用 `(d % 7 + 7) % 7` 将偏移量转到 0 到 6。"
      ]
    ],
    "tags": {
      "LC 1154": [
        "日期解析",
        "闰年判断",
        "年内天数"
      ],
      "U172045": [
        "基准日期",
        "跨年天数差",
        "对 7 取模"
      ]
    }
  },
  "1.4": {
    "intro": "进制转换可以拆成两步，先读出原数的值，再用目标进制写出来。两个步骤都可以单独练习。",
    "concepts": [
      [
        "按位累加",
        "从左往右读一个 $b$ 进制数。每读到一位，就把已有数值乘以 $b$ 再加上新的一位。例如七进制的 13 表示 $1\\times 7+3=10$。"
      ],
      [
        "除基取余",
        "对目标进制的基数反复做除法，余数从低位到高位依次产生，最后要反转顺序。"
      ],
      [
        "符号与数码",
        "零需要单独输出。负数先转换绝对值，再补负号。进制大于 10 时，用 `A`、`B` 等字母表示 10、11 等数值。"
      ]
    ],
    "tags": {
      "LC 504": [
        "除 7 取余",
        "零与负数"
      ],
      "P1143": [
        "按位累加",
        "进制转换",
        "字母数码映射"
      ]
    }
  },
  "2.1": {
    "intro": "二进制的每一位都对应一个 2 的幂。本节用异或消去成对的数，再用按位与找出一个数由哪些 2 的幂组成。",
    "concepts": [
      [
        "异或抵消",
        "两个相同的数异或得到 0，任何数与 0 异或都保持不变。异或可以交换顺序，所以成对的数即使不相邻也能抵消。"
      ],
      [
        "提取最低位的 1",
        "对正整数 `n`，`n & (-n)` 取出最右边的 1 所代表的值。例如 12 的二进制是 1100，取出的值是 4。"
      ],
      [
        "逐个消去 1",
        "`n & (n - 1)` 能清除最右边的 1。重复这个操作，就能只访问值为 1 的那些位。正整数只有一个二进制位为 1 时，它就是 2 的幂。"
      ]
    ],
    "tags": {
      "LC 136": [
        "异或抵消"
      ],
      "LC 231": [
        "正数判断",
        "提取最低位的 1"
      ],
      "P7071": [
        "二进制拆分",
        "提取与清除最低位的 1"
      ]
    }
  },
  "2.2": {
    "intro": "给定两个数可以求它们的最大公约数和最小公倍数。反过来，已知这两个结果，也能推算原来的数有哪些可能。",
    "concepts": [
      [
        "最大公约数",
        "两个正整数共有的最大因数叫作最大公约数。辗转相除时，用除数和余数替换原来的两个数，直到余数为 0，最后的除数就是答案。"
      ],
      [
        "最小公倍数",
        "两个正整数共有的最小正倍数叫作最小公倍数。把两数的乘积除以最大公约数，就能求出最小公倍数。例如 6 和 8 的最大公约数是 2，最小公倍数是 $6\\times 8\\div 2=24$。"
      ],
      [
        "互质因子对",
        "两个数同时除以它们的最大公约数后，剩下的两个数互质。枚举因子对时只需枚举较小的因子，统计有序数对时还要考虑交换顺序。"
      ]
    ],
    "tags": {
      "LC 2413": [
        "最小公倍数",
        "辗转相除法"
      ],
      "P1029": [
        "提取公因数",
        "互质因子对",
        "有序计数"
      ]
    }
  },
  "2.3": {
    "intro": "判断少量数字时，可以逐个试除。需要反复查询、数值上限又明确时，可以先把范围内的质数筛出来。",
    "concepts": [
      [
        "试除法",
        "质数是大于 1 且只有 1 和自身两个正因数的整数。若 $x$ 是合数，至少有一个因数在 $2$ 到 $\\sqrt{x}$ 之间。试除时要包含右端点，否则会漏掉 49 这样的完全平方数。"
      ],
      [
        "线性筛",
        "用每个合数的最小质因数把它筛掉，保证每个合数只被标记一次。预处理到上限 $N$ 需要 $O(N)$ 时间，之后每个数只需查一次表。"
      ]
    ],
    "tags": {
      "LC 2614": [
        "主副对角线",
        "试除法",
        "最大质数"
      ],
      "P5736": [
        "批量判断质数",
        "按原顺序输出",
        "线性筛（选学）"
      ]
    }
  },
  "2.4": {
    "intro": "计算 $3^5$ 时，先把 3 平方两次得到 $3^4$，再乘一次 3 即可。快速幂把这种重复利用中间结果的做法推广到任意非负整数指数。",
    "concepts": [
      [
        "指数的二进制分解",
        "例如 $5=(101)_2=4+1$，所以 $a^5=a^4\\cdot a$。指数的每个二进制位决定一个幂是否参与相乘。"
      ],
      [
        "重复平方",
        "每轮先检查指数的最低位。若为 1，就把当前底数乘进答案。随后把底数平方，指数右移一位，直到指数变为 0。循环次数取决于指数的二进制位数。"
      ],
      [
        "零与负指数",
        "非零数的零次幂为 1。负指数可以先按绝对值计算，再取倒数。对最小的 32 位整数取相反数前，先转成 `long long`。"
      ],
      [
        "乘法取模",
        "两个数相乘后取模，与分别取模后再相乘并取模，结果相同。因此累乘和平方两处都可以及时取模。"
      ]
    ],
    "tags": {
      "LC 50": [
        "快速幂",
        "负指数",
        "整数溢出"
      ],
      "P1226": [
        "快速幂",
        "乘法取模"
      ]
    }
  },
  "2.5": {
    "intro": "两道题都求斐波那契数列的第 $n$ 项。力扣的 $n$ 最大为 30，适合先练递推。洛谷的 $n$ 可以接近 $2^{63}$，需要把很多次递推合并起来计算。",
    "concepts": [
      [
        "滚动递推",
        "每个新值只依赖前两项。用两个变量保存它们，算出新值后同时更新这两个变量，就能继续往后推。"
      ],
      [
        "状态向量与转移矩阵",
        "把相邻两项写成一个列向量。矩阵第一行的两个 1 把它们相加，第二行的 1 和 0 保留原来的第一项。乘一次矩阵就完成一次递推。"
      ],
      [
        "矩阵快速幂",
        "沿用第 2.4 节的重复平方，把初始结果换成单位矩阵，乘法换成矩阵乘法。从第 1 项推到第 $n$ 项需要 $n-1$ 步，因此求的是 $A^{n-1}$。"
      ],
      [
        "取模与整数范围",
        "P1962 要求对 $10^9+7$ 取模。用 64 位整数保存指数和乘积，计算矩阵元素时每次乘法和累加后都取模。"
      ]
    ],
    "tags": {
      "LC 509": [
        "滚动递推",
        "构造转移矩阵",
        "初始状态"
      ],
      "P1962": [
        "矩阵快速幂",
        "乘加取模",
        "64 位整数"
      ]
    }
  }
};
