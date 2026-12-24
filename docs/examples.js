// 入门对照使用两道题各自的提交格式。
const comparison = [
`class Solution {
public:
    int sum(int num1, int num2) {
        return num1 + num2;
    }
};`,
`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << '\\n';
    return 0;
}`
];

const templates = {
  "单组输入": comparison[1],
  "T 组输入": `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t, a, b;
    if (!(cin >> t)) return 0;
    while (t-- > 0 && cin >> a >> b) {
        cout << a + b << '\\n';
    }
    return 0;
}`,
  "读到 EOF": `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    while (cin >> a >> b) {
        cout << a + b << '\\n';
    }
    return 0;
}`,
  "整行读取": `#include <iostream>
#include <string>
using namespace std;

int main() {
    // 输入从第一行开始，保留空格
    string s;
    while (getline(cin, s)) {
        cout << s << '\\n';
    }
    return 0;
}`,
  "保留三位小数": `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double x;
    if (cin >> x) {
        cout << fixed << setprecision(3)
             << x << '\\n';
    }
    return 0;
}`
};
