window.UNITS_PART3 = [
  {
    id: "u7",
    num: 7,
    title: "Unit 7：定积分、变上限与反常积分",
    subtitle: "对称性与分段 · 定积分换元换限 · 变上限积分 · 反常积分与和式极限",
    subskills: ["对称性与分段", "定积分换元", "变上限积分", "反常积分与极限"],
    lessons: [
      {
        title: "考点 1：定积分对称性与换元必换限",
        body: "① 在 $[-a,a]$ 上，奇函数积分为 $0$，偶函数为 $2\\int_0^a f(x)\\mathrm{d}x$；② 遇到 $\\sqrt{1-\\sin 2x}$ 化为 $|\\sin x-\\cos x|$ 分段；③ 定积分换元时<strong>一定要换上下限</strong>，不用回代原变量。",
        examples: [
          {
            stem: "【例1】求 $\\int_0^2 x\\sqrt{2x-x^2}\\,\\mathrm{d}x$（25-26 A卷）",
            steps: "配方 $2x-x^2=1-(x-1)^2$，令 $x-1=\\sin t$（$t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$）：$\\int_{-\\pi/2}^{\\pi/2}(\\sin t+1)\\cos^2 t\\,\\mathrm{d}t = 0 + 2\\int_0^{\\pi/2}\\cos^2 t\\,\\mathrm{d}t = \\frac{\\pi}{2}$。"
          }
        ],
        pitfall: "定积分换元后如果忘了换上下限，直接代原来的 $x$ 上下限必错！"
      },
      {
        title: "考点 2：变上限积分求导与反常积分",
        body: "① $\\left(\\int_{\\alpha(x)}^{\\beta(x)} f(t)\\mathrm{d}t\\right)' = f(\\beta(x))\\beta'(x) - f(\\alpha(x))\\alpha'(x)$；② 无穷限反常积分 $\\int_a^{+\\infty} f(x)\\mathrm{d}x = \\lim_{b\\to+\\infty}[F(b)-F(a)]$。",
        examples: [
          {
            stem: "【例2】$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_0^{x^3}\\cos(t^2+1)\\,\\mathrm{d}t$（24-25 A卷）",
            steps: "把 $x^3$ 代入 $t$ 并乘以 $(x^3)'=3x^2$，得 $3x^2\\cos(x^6+1)$。"
          }
        ],
        pitfall: "当积分变量和求导变量都在被积函数里（如 $\\int_0^x (x-u)f(u)\\mathrm{d}u$），必须先拆成 $x\\int_0^x f(u)\\mathrm{d}u - \\int_0^x u f(u)\\mathrm{d}u$ 再求导！"
      }
    ],
    assessment: [
      { id: "u7-a1", subskill: "对称性与分段", stem: "$\\int_{-1}^1 (x^4 + \\sin^3 x)\\,\\mathrm{d}x = $（ ）。", options: ["A. $0$", "B. $\\frac{1}{5}$", "C. $\\frac{2}{5}$", "D. $2$"], answerIndex: 2, sol: "奇函数 $\\sin^3 x$ 积分为 $0$，偶函数 $x^4$ 得 $2\\cdot\\frac{1}{5}=\\frac{2}{5}$。选 C。" },
      { id: "u7-a2", subskill: "对称性与分段", stem: "$\\int_{-2}^2 x\\sqrt{4-x^2}\\,\\mathrm{d}x = $（ ）。", options: ["A. $0$", "B. $2\\pi$", "C. $4\\pi$", "D. $\\frac{8}{3}$"], answerIndex: 0, sol: "对称区间上的奇函数定积分为 $0$。选 A。" },
      { id: "u7-a3", subskill: "定积分换元", stem: "$\\int_0^2 \\sqrt{4-x^2}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\frac{\\pi}{2}$", "B. $\\pi$", "C. $2\\pi$", "D. $4\\pi$"], answerIndex: 1, sol: "几何意义是半径为 $2$ 的四分之一圆面积：$\\frac{1}{4}\\pi\\cdot 2^2 = \\pi$。选 B。" },
      { id: "u7-a4", subskill: "定积分换元", stem: "计算 $\\int_0^1 \\sqrt{1-x^2}\\,\\mathrm{d}x$ 时令 $x=\\sin t$，新上下限为（ ）。", options: ["A. $0$ 到 $1$", "B. $0$ 到 $\\frac{\\pi}{2}$", "C. $-\\frac{\\pi}{2}$ 到 $\\frac{\\pi}{2}$", "D. $0$ 到 $\\pi$"], answerIndex: 1, sol: "$x=0\\to t=0,\\ x=1\\to t=\\frac{\\pi}{2}$。选 B。" },
      { id: "u7-a5", subskill: "变上限积分", stem: "$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_0^{x^3}\\cos(t^2+1)\\,\\mathrm{d}t = $（ ）。", options: ["A. $\\cos(x^6+1)$", "B. $3x^2\\cos(x^6+1)$", "C. $3x^2\\cos(x^3+1)$", "D. $\\sin(x^6+1)$"], answerIndex: 1, sol: "代入上限乘以上限导数 $3x^2$。选 B。" },
      { id: "u7-a6", subskill: "变上限积分", stem: "设 $F(x)=\\int_{x}^{x^2} e^{-t^2}\\,\\mathrm{d}t$，则 $F'(x)=$（ ）。", options: ["A. $2x e^{-x^4}-e^{-x^2}$", "B. $e^{-x^4}-e^{-x^2}$", "C. $2x e^{-x^4}$", "D. $-e^{-x^2}$"], answerIndex: 0, sol: "$f(x^2)(x^2)' - f(x)(x)'$。选 A。" },
      { id: "u7-a7", subskill: "反常积分与极限", stem: "$\\int_{-\\infty}^{+\\infty}\\frac{1}{x^2+2x+2}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\frac{\\pi}{2}$", "B. $\\pi$", "C. $2\\pi$", "D. 发散"], answerIndex: 1, sol: "$\\arctan(x+1)\\Big|_{-\\infty}^{+\\infty}=\\pi$。选 B。" },
      { id: "u7-a8", subskill: "反常积分与极限", stem: "$\\int_0^{+\\infty} x e^{-x}\\,\\mathrm{d}x = $（ ）。", options: ["A. $1$", "B. $2$", "C. $3$", "D. 发散"], answerIndex: 0, sol: "分部积分得 $[-xe^{-x}-e^{-x}]_0^{+\\infty}=1$。选 A。" },
      { id: "u7-a9", subskill: "反常积分与极限", stem: "$\\lim_{n\\to\\infty}\\left(\\frac{1}{\\sqrt{n^2+1}}+\\cdots+\\frac{1}{\\sqrt{n^2+n^2}}\\right)$ 等于（ ）。", options: ["A. $\\int_0^1\\frac{1}{\\sqrt{x^2+1}}\\mathrm{d}x$", "B. $\\int_0^1\\frac{1}{x^2+1}\\mathrm{d}x$", "C. $\\int_0^1\\frac{x}{x^2+1}\\mathrm{d}x$", "D. $\\int_0^1\\frac{x}{\\sqrt{x^2+1}}\\mathrm{d}x$"], answerIndex: 0, sol: "提 $\\frac{1}{n}$ 化定积分。选 A。" },
      { id: "u7-a10", subskill: "反常积分与极限", stem: "反常积分 $\\int_1^{+\\infty}\\frac{1}{x^p}\\,\\mathrm{d}x$ 收敛的充要条件是（ ）。", options: ["A. $p>0$", "B. $p\\ge 1$", "C. $p>1$", "D. $p<1$"], answerIndex: 2, sol: "p-积分在 $+\\infty$ 处收敛条件为 $p>1$。选 C。" }
    ],
    practice: [
      { id: "u7-p1", subskill: "对称性与分段", badge: "23-24 A卷 #16", title: "三角去绝对值定积分", stem: "求 $\\int_0^{\\frac{\\pi}{2}}\\sqrt{1-\\sin 2x}\\,\\mathrm{d}x$。", hint: "化为 $|\\sin x-\\cos x|$ 在 $\\frac{\\pi}{4}$ 拆开。", sol: ["$2(\\sqrt{2}-1)$。"] },
      { id: "u7-p2", subskill: "对称性与分段", badge: "24-25 A卷 #17", title: "换元 + 分段定积分", stem: "设 $f(x)=\\begin{cases}1+x^2,&x<0\\\\ e^{-x},&x\\ge 0\\end{cases}$，求 $\\int_1^3 f(x-2)\\,\\mathrm{d}x$。", hint: "令 $t=x-2$ 变成 $\\int_{-1}^1 f(t)\\mathrm{d}t$。", sol: ["$\\frac{7}{3}-e^{-1}$。"] },
      { id: "u7-p3", subskill: "对称性与分段", badge: "高频加练", title: "对称区间复杂奇偶拆项", stem: "求 $\\int_{-1}^1 \\left(x^3\\cos x + \\frac{x^2}{1+x^2}\\right)\\mathrm{d}x$。", hint: "$x^3\\cos x$ 为奇函数积分为 $0$。", sol: ["$2\\int_0^1(1-\\frac{1}{1+x^2})\\mathrm{d}x = 2 - \\frac{\\pi}{2}$。"] },
      { id: "u7-p4", subskill: "对称性与分段", badge: "高频加练", title: "绝对值定积分", stem: "求 $\\int_0^2 |x^2-1|\\,\\mathrm{d}x$。", hint: "在 $x=1$ 拆成两段。", sol: ["$\\int_0^1(1-x^2)\\mathrm{d}x + \\int_1^2(x^2-1)\\mathrm{d}x = \\frac{2}{3}+\\frac{4}{3}=2$。"] },
      { id: "u7-p5", subskill: "对称性与分段", badge: "高频加练", title: "区间对称公式", stem: "求 $\\int_0^{\\frac{\\pi}{2}}\\frac{\\sin x}{\\sin x+\\cos x}\\,\\mathrm{d}x$。", hint: "令 $t=\\frac{\\pi}{2}-x$ 得两积分相等，相加等于 $\\int_0^{\\pi/2}1\\,\\mathrm{d}x$！", sol: ["$I = \\frac{\\pi}{4}$。"] },
      { id: "u7-p6", subskill: "定积分换元", badge: "25-26 A卷 #17", title: "配方三角换元", stem: "求 $\\int_0^2 x\\sqrt{2x-x^2}\\,\\mathrm{d}x$。", hint: "令 $x-1=\\sin t$。", sol: ["$\\frac{\\pi}{2}$。"] },
      { id: "u7-p7", subskill: "定积分换元", badge: "24-25 A卷 #16", title: "三角提公因式凑微分", stem: "求 $\\int_0^{\\frac{\\pi}{2}}\\sqrt{\\sin^3 x-\\sin^5 x}\\,\\mathrm{d}x$。", hint: "化为 $\\int_0^{\\pi/2}\\sin^{3/2}x\\,\\mathrm{d}(\\sin x)$。", sol: ["$\\frac{2}{5}$。"] },
      { id: "u7-p8", subskill: "定积分换元", badge: "课堂例9", title: "指数根号定积分", stem: "求 $\\int_0^{\\ln 2}\\sqrt{1-e^{-2x}}\\,\\mathrm{d}x$。", hint: "令 $t=\\sqrt{1-e^{-2x}}$ 换限。", sol: ["$-\\frac{\\sqrt{3}}{2}+\\ln(2+\\sqrt{3})$。"] },
      { id: "u7-p9", subskill: "定积分换元", badge: "高频加练", title: "定积分分部积分", stem: "求 $\\int_1^e x\\ln x\\,\\mathrm{d}x$。", hint: "凑 $\\mathrm{d}(\\frac{1}{2}x^2)$ 分部。", sol: ["$\\left.\\frac{x^2}{2}\\ln x\\right|_1^e - \\int_1^e\\frac{x}{2}\\mathrm{d}x = \\frac{e^2+1}{4}$。"] },
      { id: "u7-p10", subskill: "定积分换元", badge: "高频加练", title: "Wallis 点火公式", stem: "求 $\\int_0^{\\frac{\\pi}{2}}\\sin^4 x\\,\\mathrm{d}x$。", hint: "套点火公式 $\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}$。", sol: ["$\\frac{3\\pi}{16}$。"] },
      { id: "u7-p11", subskill: "变上限积分", badge: "25-26 A卷 #18", title: "变上限积分方程", stem: "设 $f(x)$ 不恒为零可导，$\\int_0^{f(x)}t\\,\\mathrm{d}t = \\int_0^x f(t)\\frac{\\cos t-\\sin t}{\\cos t+\\sin t}\\,\\mathrm{d}t$，求 $f(x)$。", hint: "求导约去 $f(x)$ 再积分。", sol: ["$f(x)=\\ln|\\sin x+\\cos x|$。"] },
      { id: "u7-p12", subskill: "变上限积分", badge: "23-24 A卷 #13", title: "变上限隐函数二阶导", stem: "求由 $\\int_0^y e^u\\,\\mathrm{d}u - \\int_0^{x^2}\\sin u\\,\\mathrm{d}u=0$ 确定的隐函数二阶导 $y''$。", hint: "先求一次导得 $e^y y' - 2x\\sin x^2 = 0$，再求导。", sol: ["$y'' = \\frac{2\\sin x^2+4x^2\\cos x^2}{e^y} - \\frac{4x^2\\sin^2 x^2}{e^{2y}}$。"] },
      { id: "u7-p13", subskill: "变上限积分", badge: "课堂例11", title: "变上限参与分部积分", stem: "设 $f(x)=\\int_0^x e^{-y^2+2y}\\mathrm{d}y$，求 $\\int_0^1(x-1)^2 f(x)\\mathrm{d}x$。", hint: "凑 $\\frac{1}{3}\\mathrm{d}(x-1)^3$ 分部。", sol: ["$\\frac{e-2}{6}$。"] },
      { id: "u7-p14", subskill: "变上限积分", badge: "课堂例12", title: "图形斜率 + 连续分部", stem: "曲线 $(3,2)$ 为拐点，$(0,0)$ 与 $(3,2)$ 切线交于 $(2,4)$，求 $\\int_0^3(x^2+x)f'''(x)\\mathrm{d}x$。", hint: "读出 $f(0),f'(0),f(3),f'(3),f''(3)$ 连续分部。", sol: ["$20$。"] },
      { id: "u7-p15", subskill: "变上限积分", badge: "课堂例13", title: "变上限求导证恒等式", stem: "证 $\\int_0^{\\sin^2 x}\\arcsin\\sqrt{t}\\mathrm{d}t + \\int_0^{\\cos^2 x}\\arccos\\sqrt{t}\\mathrm{d}t = \\frac{\\pi}{4}$。", hint: "求导证为 $0$，代 $x=\\frac{\\pi}{4}$。", sol: ["$F'(x)=0,\\ F(\\frac{\\pi}{4})=\\frac{\\pi}{4}$。"] },
      { id: "u7-p16", subskill: "反常积分与极限", badge: "23-24 A卷 #10", title: "半圆面积和式极限", stem: "求 $\\lim_{n\\to\\infty}\\frac{1}{n^2}\\sum_{k=0}^n\\sqrt{n^2-k^2}$。", hint: "化为 $\\int_0^1\\sqrt{1-x^2}\\mathrm{d}x$。", sol: ["$\\frac{\\pi}{4}$。"] },
      { id: "u7-p17", subskill: "反常积分与极限", badge: "课堂例2", title: "夹逼 + 定积分定义", stem: "求 $\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac{\\sin(k\\pi/n)}{n+1/k}$。", hint: "分母放缩到 $n$ 和 $n+1$。", sol: ["$\\int_0^1\\sin(\\pi x)\\mathrm{d}x = \\frac{2}{\\pi}$。"] },
      { id: "u7-p18", subskill: "反常积分与极限", badge: "高频加练", title: "无穷限反常积分计算", stem: "计算 $\\int_0^{+\\infty}\\frac{\\mathrm{d}x}{(1+x)\\sqrt{x}}$。", hint: "令 $t=\\sqrt{x}$。", sol: ["$2\\int_0^{+\\infty}\\frac{\\mathrm{d}t}{1+t^2} = 2\\cdot\\frac{\\pi}{2} = \\pi$。"] },
      { id: "u7-p19", subskill: "反常积分与极限", badge: "高频加练", title: "无界函数瑕积分", stem: "计算 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}$。", hint: "$x=1$ 是瑕点，直接用 $\\arcsin x$ 求极限。", sol: ["$\\arcsin 1 - \\arcsin 0 = \\frac{\\pi}{2}$。"] },
      { id: "u7-p20", subskill: "反常积分与极限", badge: "高频加练", title: "幂指数反常积分", stem: "计算 $\\int_0^{+\\infty} x^2 e^{-x}\\,\\mathrm{d}x$。", hint: "分部积分两次（或 $\\Gamma(3)=2!$）。", sol: ["$2$。"] }
    ]
  },
  {
    id: "u8",
    num: 8,
    title: "Unit 8：定积分几何应用（面积、体积、弧长）",
    subtitle: "平面图形面积 · 绕 x 轴旋转体积 · 绕 y 轴旋转体积 · 弧长与综合极值",
    subskills: ["平面图形面积", "绕x轴体积", "绕y轴体积", "弧长与极值"],
    lessons: [
      {
        title: "考点 1：平面图形面积 3 步走",
        body: "① 联立边界曲线求交点确定积分限 $[a,b]$；② 判断上下位置（草图或代中点值）；③ 计算 $S = \\int_a^b (y_{\\text{上}} - y_{\\text{下}})\\,\\mathrm{d}x$（若左右边界更简单，也可用 $\\int_c^d (x_{\\text{右}}-x_{\\text{左}})\\,\\mathrm{d}y$）。",
        examples: [
          {
            stem: "【例1】求 $y=1-x^2$ 与 $y=\\frac{1}{2}x+\\frac{1}{2}$ 围成的面积（25-26 A卷）",
            steps: "交点 $x=-1$ 与 $x=\\frac{1}{2}$，抛物线在上：$S=\\int_{-1}^{1/2}[(1-x^2)-(\\frac{1}{2}x+\\frac{1}{2})]\\mathrm{d}x = \\frac{9}{16}$。"
          }
        ],
        pitfall: "多条曲线围成时一定要检查区间内有没有交叉，交叉了要分段用“上减下”！"
      },
      {
        title: "考点 2：旋转体体积 & 弧长 & 旋转曲面面积",
        body: "① <strong>绕 $x$ 轴</strong>：$V_x = \\pi\\int_a^b [y_{\\text{外}}^2 - y_{\\text{内}}^2]\\,\\mathrm{d}x$；② <strong>绕 $y$ 轴</strong>：柱壳法 $V_y = 2\\pi\\int_a^b x|y_{\\text{上}}-y_{\\text{下}}|\\,\\mathrm{d}x$；③ <strong>弧长</strong>：直角 $s=\\int_a^b\\sqrt{1+y'^2}\\,\\mathrm{d}x$，参数 $s=\\int_\\alpha^\\beta\\sqrt{x'^2+y'^2}\\,\\mathrm{d}t$，极坐标 $s=\\int_\\alpha^\\beta\\sqrt{r^2+r'^2}\\,\\mathrm{d}\\theta$；④ <strong>旋转曲面侧面积</strong>：$S_{\\text{侧}}=2\\pi\\int_a^b |f(x)|\\sqrt{1+f'^2(x)}\\,\\mathrm{d}x$。",
        examples: [
          {
            stem: "【例2】$y=2x^2,\\ x=2,\\ y=0$ 围成图形绕 $y$ 轴旋转体积（24-25 A卷）",
            steps: "柱壳法：$V_y = 2\\pi\\int_0^2 x\\cdot (2x^2)\\,\\mathrm{d}x = \\pi x^4\\Big|_0^2 = 16\\pi$。"
          }
        ],
        pitfall: "绕 $x$ 轴体积公式是 $\\pi\\int y^2 dx$，旋转曲面侧面积是 $2\\pi\\int |y|\\sqrt{1+y'^2}dx$（周长乘弧长），千万别混！"
      },
      {
        title: "考点 3：极坐标面积 & 必背特殊曲线 & 助记口诀",
        body: "• <strong>极坐标面积</strong>：$S = \\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,\\mathrm{d}\\theta$。<br>• <strong>必背特殊曲线</strong>：摆线 $x=a(t-\\sin t),y=a(1-\\cos t)$（一拱弧长 $8a$）；星形线 $x=a\\cos^3 t,y=a\\sin^3 t$（全长 $6a$）；心形线 $r=a(1+\\cos\\theta)$（面积 $\\frac{3}{2}\\pi a^2$）；双纽线 $r^2=a^2\\cos 2\\theta$（面积 $a^2$）；圆 $r=2a\\cos\\theta$（面积 $\\pi a^2$）。",
        examples: [
          {
            stem: "【例3】求心形线 $r=a(1+\\cos\\theta)$ 所围成的面积",
            steps: "由对称性 $S = 2\\cdot\\frac{1}{2}\\int_0^\\pi a^2(1+\\cos\\theta)^2\\,\\mathrm{d}\\theta = a^2\\int_0^\\pi(1+2\\cos\\theta+\\frac{1+\\cos 2\\theta}{2})\\,\\mathrm{d}\\theta = \\frac{3}{2}\\pi a^2$。"
          }
        ],
        pitfall: "口诀：面积上下/左右减，极坐标前面有 $\\frac{1}{2}$；绕 $x$ 轴 $\\pi y^2$，绕 $y$ 轴 $2\\pi x y$；弧长勾股开根号；侧面积周长乘弧长！"
      }
    ],
    assessment: [
      { id: "u8-a1", subskill: "平面图形面积", stem: "由 $y=x^2$ 与 $y=x$ 所围图形的面积为（ ）。", options: ["A. $\\frac{1}{2}$", "B. $\\frac{1}{3}$", "C. $\\frac{1}{6}$", "D. $\\frac{1}{12}$"], answerIndex: 2, sol: "$\\int_0^1(x-x^2)\\mathrm{d}x = \\frac{1}{2}-\\frac{1}{3}=\\frac{1}{6}$。选 C。" },
      { id: "u8-a2", subskill: "平面图形面积", stem: "由 $y=\\sin x\\ (0\\le x\\le\\pi)$ 与 $x$ 轴围成的面积为（ ）。", options: ["A. $0$", "B. $1$", "C. $2$", "D. $\\pi$"], answerIndex: 2, sol: "$\\int_0^\\pi\\sin x\\,\\mathrm{d}x = 2$。选 C。" },
      { id: "u8-a3", subskill: "平面图形面积", stem: "求 $y=1-x^2$ 与 $y=\\frac{1}{2}x+\\frac{1}{2}$ 交点的横坐标为（ ）。", options: ["A. $-1, 1$", "B. $-1, \\frac{1}{2}$", "C. $0, 1$", "D. $-\\frac{1}{2}, 1$"], answerIndex: 1, sol: "$2x^2+x-1=0\\implies x=-1, \\frac{1}{2}$。选 B。" },
      { id: "u8-a4", subskill: "绕x轴体积", stem: "由 $y=\\sqrt{x},\\ x=1,\\ y=0$ 围成图形绕 $x$ 轴旋转的体积为（ ）。", options: ["A. $\\frac{\\pi}{2}$", "B. $\\pi$", "C. $\\frac{\\pi}{3}$", "D. $2\\pi$"], answerIndex: 0, sol: "$\\pi\\int_0^1(\\sqrt{x})^2\\mathrm{d}x = \\frac{\\pi}{2}$。选 A。" },
      { id: "u8-a5", subskill: "绕x轴体积", stem: "半径为 $R$ 的球体体积可由半圆 $y=\\sqrt{R^2-x^2}$ 绕 $x$ 轴旋转得到，积分式为（ ）。", options: ["A. $\\pi\\int_{-R}^R(R^2-x^2)\\mathrm{d}x$", "B. $2\\pi\\int_{-R}^R\\sqrt{R^2-x^2}\\mathrm{d}x$", "C. $\\pi\\int_0^R(R^2-x^2)\\mathrm{d}x$", "D. $\\int_{-R}^R(R^2-x^2)\\mathrm{d}x$"], answerIndex: 0, sol: "绕 $x$ 轴 $V=\\pi\\int y^2\\mathrm{d}x$。选 A。" },
      { id: "u8-a6", subskill: "绕y轴体积", stem: "由 $y=2x^2,\\ x=2,\\ y=0$ 围成图形绕 $y$ 轴旋转的体积为（ ）。", options: ["A. $8\\pi$", "B. $16\\pi$", "C. $32\\pi$", "D. $\\frac{16}{3}\\pi$"], answerIndex: 1, sol: "$2\\pi\\int_0^2 x(2x^2)\\mathrm{d}x = 16\\pi$。选 B。" },
      { id: "u8-a7", subskill: "绕y轴体积", stem: "由 $y=x^2,\\ x=1,\\ y=0$ 围成图形绕 $y$ 轴旋转的体积为（ ）。", options: ["A. $\\frac{\\pi}{5}$", "B. $\\frac{\\pi}{2}$", "C. $\\pi$", "D. $\\frac{2\\pi}{3}$"], answerIndex: 1, sol: "柱壳法 $2\\pi\\int_0^1 x\\cdot x^2\\mathrm{d}x = \\frac{\\pi}{2}$。选 B。" },
      { id: "u8-a8", subskill: "弧长与极值", stem: "曲线 $y=4x^{\\frac{3}{2}}\\ (0\\le x\\le 1)$ 的弧长为（ ）。", options: ["A. $\\frac{37\\sqrt{37}-1}{54}$", "B. $\\frac{37\\sqrt{37}+1}{54}$", "C. $\\frac{37\\sqrt{37}-1}{27}$", "D. $\\frac{\\sqrt{37}-1}{54}$"], answerIndex: 0, sol: "$\\int_0^1\\sqrt{1+36x}\\mathrm{d}x = \\frac{37\\sqrt{37}-1}{54}$。选 A。" },
      { id: "u8-a9", subskill: "弧长与极值", stem: "曲线 $y=f(x)\\ (a\\le x\\le b)$ 的弧长公式是（ ）。", options: ["A. $\\int_a^b\\sqrt{1+y'^2}\\mathrm{d}x$", "B. $\\int_a^b(1+y'^2)\\mathrm{d}x$", "C. $\\pi\\int_a^b\\sqrt{1+y'^2}\\mathrm{d}x$", "D. $\\int_a^b\\sqrt{y^2+y'^2}\\mathrm{d}x$"], answerIndex: 0, sol: "标准弧长公式。选 A。" },
      { id: "u8-a10", subskill: "弧长与极值", stem: "过原点作 $y=e^x$ 的切线，切点横坐标为（ ）。", options: ["A. $0$", "B. $1$", "C. $e$", "D. $-1$"], answerIndex: 1, sol: "$-e^{x_0}=-x_0 e^{x_0}\\implies x_0=1$。选 B。" }
    ],
    practice: [
      { id: "u8-p1", subskill: "平面图形面积", badge: "25-26 A卷 #19", title: "抛物线与直线面积", stem: "求 $y=1-x^2$ 与 $y=\\frac{1}{2}x+\\frac{1}{2}$ 围成的面积。", hint: "区间 $[-1,\\frac{1}{2}]$。", sol: ["$\\frac{9}{16}$。"] },
      { id: "u8-p2", subskill: "平面图形面积", badge: "23-24 A卷 #20", title: "切线与曲线围成面积", stem: "过原点作 $y=e^x$ 切线，求切线与 $y=e^x$ 及 $y$ 轴围成的面积。", hint: "切线 $y=ex$。", sol: ["$\\int_0^1(e^x-ex)\\mathrm{d}x = \\frac{e}{2}-1$。"] },
      { id: "u8-p3", subskill: "平面图形面积", badge: "高频加练", title: "两条抛物线围成面积", stem: "求 $y=x^2$ 与 $y=2-x^2$ 围成的面积。", hint: "交点 $x=\\pm 1$。", sol: ["$2\\int_0^1(2-2x^2)\\mathrm{d}x = \\frac{8}{3}$。"] },
      { id: "u8-p4", subskill: "平面图形面积", badge: "高频加练", title: "对 y 积分算面积", stem: "求 $y^2=2x$ 与直线 $y=x-4$ 围成的面积。", hint: "以 $y$ 为积分变量，交点 $y=-2, 4$。", sol: ["$\\int_{-2}^4(y+4-\\frac{y^2}{2})\\mathrm{d}y = 18$。"] },
      { id: "u8-p5", subskill: "平面图形面积", badge: "高频加练", title: "正余弦围成面积", stem: "求 $y=\\sin x,\\ y=\\cos x$ 与 $x=0,\\ x=\\frac{\\pi}{2}$ 围成的面积。", hint: "在 $\\frac{\\pi}{4}$ 处交点分段。", sol: ["$2\\int_0^{\\pi/4}(\\cos x-\\sin x)\\mathrm{d}x = 2(\\sqrt{2}-1)$。"] },
      { id: "u8-p6", subskill: "绕x轴体积", badge: "高频加练", title: "椭圆绕 x 轴旋转体积", stem: "求椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 绕 $x$ 轴旋转的椭球体积。", hint: "$V_x = 2\\pi\\int_0^a b^2(1-\\frac{x^2}{a^2})\\mathrm{d}x$。", sol: ["$\\frac{4}{3}\\pi a b^2$。"] },
      { id: "u8-p7", subskill: "绕x轴体积", badge: "高频加练", title: "两曲线夹心绕 x 轴体积", stem: "求 $y=x^2$ 与 $y=x$ 围成图形绕 $x$ 轴旋转的体积。", hint: "$\\pi\\int_0^1(x^2 - x^4)\\mathrm{d}x$。", sol: ["$\\frac{2\\pi}{15}$。"] },
      { id: "u8-p8", subskill: "绕x轴体积", badge: "高频加练", title: "三角曲线绕 x 轴体积", stem: "求 $y=\\sin x\\ (0\\le x\\le\\pi)$ 与 $x$ 轴围成图形绕 $x$ 轴旋转的体积。", hint: "降幂 $\\sin^2 x = \\frac{1-\\cos 2x}{2}$。", sol: ["$\\pi\\int_0^\\pi\\sin^2 x\\,\\mathrm{d}x = \\frac{\\pi^2}{2}$。"] },
      { id: "u8-p9", subskill: "绕x轴体积", badge: "高频加练", title: "双曲线区域绕 x 轴体积", stem: "求 $xy=1,\\ x=1,\\ x=2,\\ y=0$ 围成图形绕 $x$ 轴旋转的体积。", hint: "$\\pi\\int_1^2\\frac{1}{x^2}\\mathrm{d}x$。", sol: ["$\\frac{\\pi}{2}$。"] },
      { id: "u8-p10", subskill: "绕x轴体积", badge: "高频加练", title: "绕平行于 x 轴的直线旋转", stem: "求 $y=x^2$ 与 $y=1$ 围成图形绕直线 $y=1$ 旋转的体积。", hint: "半径为 $(1-x^2)$。", sol: ["$\\pi\\int_{-1}^1(1-x^2)^2\\mathrm{d}x = \\frac{16\\pi}{15}$。"] },
      { id: "u8-p11", subskill: "绕y轴体积", badge: "24-25 A卷 #18", title: "抛物线绕 y 轴体积", stem: "求 $y=2x^2,\\ x=2,\\ y=0$ 围成的面积及绕 $y$ 轴旋转体积。", hint: "柱壳法 $2\\pi\\int_0^2 x(2x^2)\\mathrm{d}x$。", sol: ["面积 $\\frac{16}{3}$，体积 $16\\pi$。"] },
      { id: "u8-p12", subskill: "绕y轴体积", badge: "高频加练", title: "两曲线夹心绕 y 轴体积", stem: "求 $y=x^2$ 与 $y=x$ 围成图形绕 $y$ 轴旋转的体积。", hint: "柱壳法 $2\\pi\\int_0^1 x(x-x^2)\\mathrm{d}x$。", sol: ["$\\frac{\\pi}{6}$。"] },
      { id: "u8-p13", subskill: "绕y轴体积", badge: "高频加练", title: "正弦拱绕 y 轴体积", stem: "求 $y=\\sin x\\ (0\\le x\\le\\pi)$ 与 $x$ 轴围成图形绕 $y$ 轴旋转的体积。", hint: "柱壳法 $2\\pi\\int_0^\\pi x\\sin x\\,\\mathrm{d}x$，分部积分。", sol: ["$2\\pi^2$。"] },
      { id: "u8-p14", subskill: "绕y轴体积", badge: "高频加练", title: "指数区域绕 y 轴体积", stem: "求 $y=e^{-x},\\ x=0,\\ x=1,\\ y=0$ 围成图形绕 $y$ 轴旋转的体积。", hint: "柱壳法 $2\\pi\\int_0^1 x e^{-x}\\mathrm{d}x$。", sol: ["$2\\pi(1-\\frac{2}{e})$。"] },
      { id: "u8-p15", subskill: "绕y轴体积", badge: "高频加练", title: "圆盘环绕 y 轴（环面）", stem: "求 $x=\\sqrt{4-y^2}\\ (y\\ge 0)$ 与 $y$ 轴围成图形绕 $y$ 轴旋转的体积。", hint: "半球体积 $\\pi\\int_0^2(4-y^2)\\mathrm{d}y$。", sol: ["$\\frac{16\\pi}{3}$。"] },
      { id: "u8-p16", subskill: "弧长与极值", badge: "25-26 A卷 #8", title: "幂函数弧长", stem: "求 $y=4x^{3/2}\\ (0\\le x\\le 1)$ 的弧长。", hint: "$1+(y')^2 = 1+36x$。", sol: ["$\\frac{37\\sqrt{37}-1}{54}$。"] },
      { id: "u8-p17", subskill: "弧长与极值", badge: "23-24 A卷 #19", title: "定面积下旋转体积最小", stem: "抛物线 $y=3ax^2+2bx$ 在 $[0,1]$ 与 $x=1,y=0$ 围成面积为 $1$，求使绕 $x$ 轴体积最小的 $a,b$。", hint: "$a+b=1$，把 $V$ 写成 $a$ 的函数求导。", sol: ["$a=-\\frac{5}{4},\\ b=\\frac{9}{4}$。"] },
      { id: "u8-p18", subskill: "弧长与极值", badge: "高频加练", title: "对数与幂组合弧长", stem: "求 $y=\\frac{1}{2}x^2 - \\frac{1}{4}\\ln x$ 在 $[1,e]$ 上的弧长。", hint: "$1+(y')^2$ 刚好能配成 $(x+\\frac{1}{4x})^2$！", sol: ["$\\int_1^e(x+\\frac{1}{4x})\\mathrm{d}x = \\frac{e^2-1}{2}+\\frac{1}{4}$。"] },
      { id: "u8-p19", subskill: "弧长与极值", badge: "高频加练", title: "摆线一拱弧长", stem: "求摆线 $\\begin{cases} x=a(t-\\sin t) \\\\ y=a(1-\\cos t) \\end{cases}\\ (0\\le t\\le 2\\pi)$ 的弧长。", hint: "参数弧长 $\\int_0^{2\\pi}\\sqrt{x'^2+y'^2}\\mathrm{d}t = 2a\\int_0^{2\\pi}\\sin\\frac{t}{2}\\mathrm{d}t$。", sol: ["$8a$。"] },
      { id: "u8-p20", subskill: "弧长与极值", badge: "高频加练", title: "悬链线弧长", stem: "求 $y=\\frac{e^x+e^{-x}}{2}$ 在 $[0,1]$ 上的弧长。", hint: "$1+(y')^2 = (\\frac{e^x+e^{-x}}{2})^2$。", sol: ["$\\frac{e - e^{-1}}{2}$。"] }
    ]
  },
  {
    id: "u9",
    num: 9,
    title: "Unit 9：常微分方程",
    subtitle: "一阶分离与线性 · 可降阶二阶 · 二阶常系数齐次 · 二阶常系数非齐次",
    subskills: ["一阶分离与线性", "可降阶二阶", "二阶常系数齐次", "二阶常系数非齐次"],
    lessons: [
      {
        title: "考点 1：一阶方程公式与识别",
        body: "① <strong>可分离变量</strong>：$g(y)\\mathrm{d}y = f(x)\\mathrm{d}x$ 直接两边积分；② <strong>一阶线性</strong>：$y'+P(x)y=Q(x)$，通解公式 $y=e^{-\\int P\\mathrm{d}x}\\left(\\int Q e^{\\int P\\mathrm{d}x}\\mathrm{d}x+C\\right)$。",
        examples: [
          {
            stem: "【例1】判断 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}=\\frac{2\\ln y-3x}{y}$ 的类型（24-25 A卷）",
            steps: "移项写成 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}+\\frac{3}{y}x = \\frac{2\\ln y}{y}$，是以 $y$ 为自变量的一阶线性方程！"
          }
        ],
        pitfall: "一阶线性方程中如果 $y$ 的形式很难解，试着把 $x$ 和 $y$ 对调，写成 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}+P(y)x=Q(y)$！"
      },
      {
        title: "考点 2：二阶常系数齐次 & 非齐次（必拿分模板）",
        body: "特征方程 $r^2+pr+q=0$：① 不等实根 $C_1 e^{r_1 x}+C_2 e^{r_2 x}$；② 重根 $(C_1+C_2 x)e^{rx}$；③ 复根 $\\alpha\\pm i\\beta$ 为 $e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。非齐次右端为 $P_m(x)e^{\\lambda x}$ 时，设特解 $y^*=x^k Q_m(x)e^{\\lambda x}$（$k$ 为 $\\lambda$ 是特征根的重数）。",
        examples: [
          {
            stem: "【例2】求 $y''-y'-12y = x e^{-2x}$ 的通解（25-26 A卷）",
            steps: "特征根 $-3,4$，齐次通解 $C_1 e^{-3x}+C_2 e^{4x}$；$-2$ 不是根，设 $y^*=(ax+b)e^{-2x}$ 代入解得 $a=-\\frac{1}{6},b=\\frac{5}{36}$。"
          }
        ],
        pitfall: "遇到初始条件 $y(0), y'(0)$ 时，必须先求出“齐次通解 + 特解”的完整通解，<strong>最后再代入初值定 $C_1, C_2$</strong>！"
      }
    ],
    assessment: [
      { id: "u9-a1", subskill: "一阶分离与线性", stem: "方程 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}=\\frac{2\\ln y-3x}{y}$ 是（ ）。", options: ["A. 可分离变量方程", "B. 一阶线性方程", "C. 齐次方程", "D. 伯努利方程"], answerIndex: 1, sol: "$\\frac{dx}{dy}+\\frac{3}{y}x=\\frac{2\\ln y}{y}$ 为一阶线性方程。选 B。" },
      { id: "u9-a2", subskill: "一阶分离与线性", stem: "微分方程 $y'=2xy$ 的通解是（ ）。", options: ["A. $y=C e^{x^2}$", "B. $y=e^{x^2}+C$", "C. $y=C e^{2x}$", "D. $y=x^2+C$"], answerIndex: 0, sol: "$\\frac{\\mathrm{d}y}{y}=2x\\mathrm{d}x\\implies\\ln|y|=x^2+c\\implies y=C e^{x^2}$。选 A。" },
      { id: "u9-a3", subskill: "可降阶二阶", stem: "微分方程 $xy''+3y'=0$ 的通解是（ ）。", options: ["A. $C_1 x^2+C_2$", "B. $\\frac{C_1}{x^2}+C_2$", "C. $C_1 x+C_2$", "D. $\\frac{C_1}{x}+C_2$"], answerIndex: 1, sol: "令 $p=y'$ 解得 $y'=\\frac{C}{x^3}$，积分得 $\\frac{C_1}{x^2}+C_2$。选 B。" },
      { id: "u9-a4", subskill: "可降阶二阶", stem: "求解缺 $y$ 的二阶方程 $y''=f(x,y')$ 时，标准代换是（ ）。", options: ["A. $p=y'$，$y''=p'$", "B. $p=y'$，$y''=p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$", "C. $y=e^{rx}$", "D. $u=y/x$"], answerIndex: 0, sol: "缺 $y$ 令 $p=y'(x)$，$y''=p'(x)$。选 A。" },
      { id: "u9-a5", subskill: "二阶常系数齐次", stem: "$y''-2y'+y=0$ 的通解是（ ）。", options: ["A. $C_1 e^x+C_2 e^{-x}$", "B. $(C_1+C_2 x)e^x$", "C. $C_1\\cos x+C_2\\sin x$", "D. $C_1 e^x+C_2$"], answerIndex: 1, sol: "重根 $r_1=r_2=1$，通解 $(C_1+C_2 x)e^x$。选 B。" },
      { id: "u9-a6", subskill: "二阶常系数齐次", stem: "$y''+4y=0$ 的通解是（ ）。", options: ["A. $C_1 e^{2x}+C_2 e^{-2x}$", "B. $C_1\\cos 2x+C_2\\sin 2x$", "C. $(C_1+C_2 x)e^{2x}$", "D. $C_1\\cos 4x+C_2\\sin 4x$"], answerIndex: 1, sol: "复根 $r=\\pm 2i$。选 B。" },
      { id: "u9-a7", subskill: "二阶常系数非齐次", stem: "已知 $y_1=x$ 是 $y''+y=x$ 特解，$y_2=\\frac{1}{2}e^x$ 是 $y''+y=e^x$ 特解，则 $y''+y=x+e^x$ 的通解是（ ）。", options: ["A. $C_1\\cos x+C_2\\sin x+x+\\frac{1}{2}e^x$", "B. $C_1 e^x+C_2 e^{-x}+x+\\frac{1}{2}e^x$", "C. $C_1 x+C_2+\\frac{1}{2}e^x$", "D. $x+\\frac{1}{2}e^x$"], answerIndex: 0, sol: "齐次通解加两个特解之和。选 A。" },
      { id: "u9-a8", subskill: "二阶常系数非齐次", stem: "求 $y''-y=e^x$ 的特解 $y^*$ 应设为（ ）。", options: ["A. $A e^x$", "B. $A x e^x$", "C. $A x^2 e^x$", "D. $Ax+B$"], answerIndex: 1, sol: "$r=\\pm 1$，$\\lambda=1$ 是单根，故乘一个 $x$：$y^*=Ax e^x$。选 B。" },
      { id: "u9-a9", subskill: "二阶常系数非齐次", stem: "求 $y''-y=4x$ 的特解 $y^*$ 应设为（ ）。", options: ["A. $ax$", "B. $ax+b$", "C. $x(ax+b)$", "D. $a e^x$"], answerIndex: 1, sol: "$\\lambda=0$ 不是特征根，设一次多项式 $ax+b$。选 B。" },
      { id: "u9-a10", subskill: "二阶常系数非齐次", stem: "求 $y''-y'-12y=xe^{-2x}$ 的特解 $y^*$ 应设为（ ）。", options: ["A. $ae^{-2x}$", "B. $(ax+b)e^{-2x}$", "C. $x(ax+b)e^{-2x}$", "D. $(ax+b)e^{2x}$"], answerIndex: 1, sol: "特征根 $-3,4$，$-2$ 不是根，设 $(ax+b)e^{-2x}$。选 B。" }
    ],
    practice: [
      { id: "u9-p1", subskill: "一阶分离与线性", badge: "23-24 A卷 #17", title: "一阶方程求通解", stem: "求 $(y-x)\\frac{\\mathrm{d}y}{\\mathrm{d}x}-y=0$ 的通解。", hint: "凑全微分 $y\\,\\mathrm{d}y - \\mathrm{d}(xy)=0$，或改写为 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}+\\frac{x}{y}=1$。", sol: ["$\\frac{1}{2}y^2 - xy = C$。"] },
      { id: "u9-p2", subskill: "一阶分离与线性", badge: "高频加练", title: "一阶线性公式套用", stem: "求 $y'+\\frac{1}{x}y=\\frac{\\sin x}{x}$ 的通解。", hint: "直接看出 $(xy)'=\\sin x$，或套一阶线性公式。", sol: ["$xy = -\\cos x + C \\implies y = \\frac{C-\\cos x}{x}$。"] },
      { id: "u9-p3", subskill: "一阶分离与线性", badge: "高频加练", title: "可分离变量初值问题", stem: "求 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=e^{x-y}$ 满足 $y(0)=0$ 的特解。", hint: "$e^y\\mathrm{d}y = e^x\\mathrm{d}x$。", sol: ["$e^y=e^x+C$，代入得 $C=0$，故 $y=x$。"] },
      { id: "u9-p4", subskill: "一阶分离与线性", badge: "高频加练", title: "齐次方程代换", stem: "求 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{y}{x}+\\tan\\frac{y}{x}$ 的通解。", hint: "令 $u=\\frac{y}{x}$，则 $y'=u+xu'$。", sol: ["$x u'=\\tan u \\implies \\sin\\frac{y}{x}=Cx$。"] },
      { id: "u9-p5", subskill: "一阶分离与线性", badge: "高频加练", title: "标准一阶线性特解", stem: "求 $y'+y=e^{-x}$ 满足 $y(0)=1$ 的特解。", hint: "套公式 $e^{-x}(\\int 1\\,\\mathrm{d}x + C)$。", sol: ["$y=(x+1)e^{-x}$。"] },
      { id: "u9-p6", subskill: "可降阶二阶", badge: "高频加练", title: "直接积分二次", stem: "求 $y''=\\cos x + 2x$ 的通解。", hint: "连续积分两次加 $C_1 x+C_2$。", sol: ["$y=-\\cos x + \\frac{1}{3}x^3 + C_1 x + C_2$。"] },
      { id: "u9-p7", subskill: "可降阶二阶", badge: "高频加练", title: "缺 y 型可降阶方程", stem: "求 $y''+y'=x$ 的通解。", hint: "令 $p=y'$ 化成一阶线性 $p'+p=x$。", sol: ["$p=C_1 e^{-x}+x-1$，再积分得 $y=-C_1 e^{-x}+\\frac{1}{2}x^2-x+C_2$。"] },
      { id: "u9-p8", subskill: "可降阶二阶", badge: "高频加练", title: "缺 x 型可降阶方程", stem: "求 $y y'' - y'^2 = 0$ 的通解。", hint: "令 $p=y',\\ y''=p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$。", sol: ["$\\frac{\\mathrm{d}p}{p}=\\frac{\\mathrm{d}y}{y}\\implies y'=C_1 y \\implies y=C_2 e^{C_1 x}$。"] },
      { id: "u9-p9", subskill: "可降阶二阶", badge: "高频加练", title: "缺 y 型初值问题", stem: "求 $(1+x^2)y''=2xy'$ 满足 $y(0)=1, y'(0)=3$ 的特解。", hint: "$\\frac{p'}{p}=\\frac{2x}{1+x^2}$。", sol: ["$y'=3(1+x^2)\\implies y=x^3+3x+1$。"] },
      { id: "u9-p10", subskill: "可降阶二阶", badge: "高频加练", title: "三阶直接降阶", stem: "求 $y'''=e^{2x}$ 的通解。", hint: "连积三次。", sol: ["$y=\\frac{1}{8}e^{2x}+C_1 x^2+C_2 x+C_3$。"] },
      { id: "u9-p11", subskill: "二阶常系数齐次", badge: "高频加练", title: "两不等实根", stem: "求 $y''-5y'+6y=0$ 的通解。", hint: "$r^2-5r+6=0$。", sol: ["$y=C_1 e^{2x}+C_2 e^{3x}$。"] },
      { id: "u9-p12", subskill: "二阶常系数齐次", badge: "高频加练", title: "重根齐次通解", stem: "求 $y''+4y'+4y=0$ 满足 $y(0)=1, y'(0)=0$ 的特解。", hint: "重根 $r=-2$，通解 $(C_1+C_2 x)e^{-2x}$。", sol: ["$y=(1+2x)e^{-2x}$。"] },
      { id: "u9-p13", subskill: "二阶常系数齐次", badge: "高频加练", title: "共轭复根通解", stem: "求 $y''-2y'+5y=0$ 的通解。", hint: "特征根 $1\\pm 2i$。", sol: ["$y=e^x(C_1\\cos 2x + C_2\\sin 2x)$。"] },
      { id: "u9-p14", subskill: "二阶常系数齐次", badge: "高频加练", title: "含零根齐次方程", stem: "求 $y''+3y'=0$ 的通解。", hint: "$r=0,-3$。", sol: ["$y=C_1+C_2 e^{-3x}$。"] },
      { id: "u9-p15", subskill: "二阶常系数齐次", badge: "高频加练", title: "简谐振动初值", stem: "求 $y''+9y=0$ 满足 $y(0)=2, y'(0)=3$ 的特解。", hint: "通解 $C_1\\cos 3x+C_2\\sin 3x$。", sol: ["$y=2\\cos 3x + \\sin 3x$。"] },
      { id: "u9-p16", subskill: "二阶常系数非齐次", badge: "24-25 A卷 #20", title: "一次多项式右端特解", stem: "求 $y''-y=4x$ 满足 $y(0)=1, y'(0)=0$ 的特解。", hint: "设 $y^*=ax+b$。", sol: ["$y=\\frac{5}{2}e^x-\\frac{3}{2}e^{-x}-4x$。"] },
      { id: "u9-p17", subskill: "二阶常系数非齐次", badge: "25-26 A卷 #20", title: "多项式乘指数右端", stem: "求 $y''-y'-12y=x e^{-2x}$ 的通解。", hint: "设 $y^*=(ax+b)e^{-2x}$。", sol: ["$y=C_1 e^{-3x}+C_2 e^{4x}+e^{-2x}(-\\frac{1}{6}x+\\frac{5}{36})$。"] },
      { id: "u9-p18", subskill: "二阶常系数非齐次", badge: "23-24 A卷 #18", title: "积分方程转二阶常系数", stem: "已知 $f(x)=e^x-\\int_x^0(x-u)f(u)\\mathrm{d}u$，求 $f(x)$。", hint: "求导两次得 $f''-f=e^x$，$f(0)=1,f'(0)=1$。", sol: ["$f(x)=\\frac{3}{4}e^x+\\frac{1}{4}e^{-x}+\\frac{1}{2}x e^x$。"] },
      { id: "u9-p19", subskill: "二阶常系数非齐次", badge: "高频加练", title: "重根共振型特解", stem: "求 $y''-2y'+y=e^x$ 的通解。", hint: "$\\lambda=1$ 是二重特征根，设 $y^*=A x^2 e^x$！", sol: ["$y=(C_1+C_2 x)e^x + \\frac{1}{2}x^2 e^x$。"] },
      { id: "u9-p20", subskill: "二阶常系数非齐次", badge: "高频加练", title: "三角函数右端非齐次", stem: "求 $y''+y=\\cos 2x$ 的通解。", hint: "设 $y^*=A\\cos 2x+B\\sin 2x$。", sol: ["$y=C_1\\cos x+C_2\\sin x - \\frac{1}{3}\\cos 2x$。"] }
    ]
  },
  {
    id: "u10",
    num: 10,
    title: "Unit 10：中值定理与综合证明",
    subtitle: "罗尔定理辅助函数 · 拉格朗日与柯西 · 导数证不等式 · 积分与数列证明",
    subskills: ["罗尔辅助函数", "拉格朗日与柯西", "导数证不等式", "积分与数列证明"],
    lessons: [
      {
        title: "考点 1：三大微分中值定理速判",
        body: "• <strong>罗尔定理</strong>：端点相等 $F(a)=F(b) \\implies F'(\\xi)=0$。常用构造：$f'+f=0\\to e^x f(x)$；$xf'+f=0\\to x f(x)$。<br>• <strong>拉格朗日</strong>：出现 $f(b)-f(a)$ 或单调性证明 $\\implies f(b)-f(a)=f'(\\xi)(b-a)$。<br>• <strong>柯西中值</strong>：出现两函数比值 $\\frac{f(b)-f(a)}{g(b)-g(a)} = \\frac{f'(\\xi)}{g'(\\xi)}$。",
        examples: [
          {
            stem: "【例1】$f(c)=f(d)=1$，证 $\\exists\\xi,\\eta\\in(c,d)$ 使 $e^{\\eta-\\xi}(f(\\eta)+f'(\\eta))=1$（24-25 A卷）",
            steps: "看到 $f+f'$ 就构造 $F(x)=e^x f(x)$！分别对 $F(x)$ 和 $G(x)=e^x$ 在 $[c,d]$ 用拉格朗日，两式相等即证。"
          }
        ],
        pitfall: "证明题哪怕后面推不出来，先把“设辅助函数 + 验证闭区间连续开区间可导”写上去，就能稳拿前 2-3 分步骤分！"
      }
    ],
    assessment: [
      { id: "u10-a1", subskill: "罗尔辅助函数", stem: "要证存在 $\\xi$ 使 $f'(\\xi)+f(\\xi)=0$，常构造的辅助函数是（ ）。", options: ["A. $e^x f(x)$", "B. $e^{-x}f(x)$", "C. $x f(x)$", "D. $f^2(x)$"], answerIndex: 0, sol: "$(e^x f(x))'=e^x(f'(x)+f(x))$。选 A。" },
      { id: "u10-a2", subskill: "罗尔辅助函数", stem: "要证存在 $\\xi$ 使 $\\xi f'(\\xi)+f(\\xi)=0$，应构造辅助函数（ ）。", options: ["A. $e^x f(x)$", "B. $x f(x)$", "C. $\\frac{f(x)}{x}$", "D. $x^2 f(x)$"], answerIndex: 1, sol: "$(x f(x))' = x f'(x)+f(x)$。选 B。" },
      { id: "u10-a3", subskill: "罗尔辅助函数", stem: "要证存在 $\\xi$ 使 $\\xi f'(\\xi)-f(\\xi)=0$，应构造辅助函数（ ）。", options: ["A. $x f(x)$", "B. $\\frac{f(x)}{x}$", "C. $e^x f(x)$", "D. $\\ln(f(x))$"], answerIndex: 1, sol: "$\\left(\\frac{f(x)}{x}\\right)'=\\frac{xf'(x)-f(x)}{x^2}$。选 B。" },
      { id: "u10-a4", subskill: "拉格朗日与柯西", stem: "对 $f(x)=\\ln x$ 在 $[a,b]\\ (0<a<b)$ 上用拉格朗日中值定理可得 $\\ln b-\\ln a = $（ ）。", options: ["A. $\\frac{b-a}{\\xi}$", "B. $\\xi(b-a)$", "C. $\\frac{1}{\\xi}$", "D. $\\frac{b-a}{\\xi^2}$"], answerIndex: 0, sol: "$(\\ln x)'=\\frac{1}{x}$。选 A。" },
      { id: "u10-a5", subskill: "拉格朗日与柯西", stem: "下列不能应用罗尔定理的函数（在 $[-1,1]$ 上）是（ ）。", options: ["A. $f(x)=x^2$", "B. $f(x)=\\cos x$", "C. $f(x)=|x|$", "D. $f(x)=x^4-x^2$"], answerIndex: 2, sol: "$|x|$ 在 $x=0$ 处不可导，不满足开区间可导条件。选 C。" },
      { id: "u10-a6", subskill: "导数证不等式", stem: "当 $x>0$ 时，$\\ln(1+x) < x$ 成立的原因是 $f(x)=x-\\ln(1+x)$ 满足（ ）。", options: ["A. $f(0)=0$ 且 $f'(x)>0$", "B. $f(0)=0$ 且 $f'(x)<0$", "C. $f'(x)=0$", "D. $f''(x)<0$"], answerIndex: 0, sol: "$f'(x)=\\frac{x}{1+x}>0$ 递增且 $f(0)=0$。选 A。" },
      { id: "u10-a7", subskill: "导数证不等式", stem: "当 $x\\in(0,\\frac{\\pi}{2})$ 时，恒有（ ）。", options: ["A. $\\sin x > x$", "B. $\\sin x < x < \\tan x$", "C. $\\tan x < x$", "D. $\\cos x > 1$"], answerIndex: 1, sol: "经典三角不等式 $\\sin x < x < \\tan x$。选 B。" },
      { id: "u10-a8", subskill: "积分与数列证明", stem: "估计定积分 $\\int_0^2 e^{x^2-x}\\mathrm{d}x$ 上下界最直接的工具是（ ）。", options: ["A. 估值定理", "B. 罗尔定理", "C. 分部积分", "D. 洛必达法则"], answerIndex: 0, sol: "$m(b-a)\\le\\int_a^b f(x)\\mathrm{d}x\\le M(b-a)$。选 A。" },
      { id: "u10-a9", subskill: "积分与数列证明", stem: "数列 $a_{n+1}=\\frac{\\pi}{2}+\\frac{1}{2}\\cos a_n$ 的极限若存在，必满足方程（ ）。", options: ["A. $L=\\frac{\\pi}{2}+\\frac{1}{2}\\cos L$", "B. $L=0$", "C. $L=\\pi$", "D. $\\cos L=1$"], answerIndex: 0, sol: "两边取极限 $L=\\frac{\\pi}{2}+\\frac{1}{2}\\cos L$，解得 $L=\\frac{\\pi}{2}$。选 A。" },
      { id: "u10-a10", subskill: "积分与数列证明", stem: "单调有界准则说明：单调递增且（ ）的数列必有极限。", options: ["A. 有下界", "B. 有上界", "C. 非负", "D. 递减"], answerIndex: 1, sol: "单调递增有上界必收敛。选 B。" }
    ],
    practice: [
      { id: "u10-p1", subskill: "罗尔辅助函数", badge: "24-25 A卷 #22", title: "e^x f(x) 中值定理", stem: "设 $f\\in C[c,d]$，$(c,d)$ 可导且 $f(c)=f(d)=1$。证：(a) $\\exists\\tau,f'(\\tau)=0$；(b) $\\exists\\xi,\\eta, e^{\\eta-\\xi}(f(\\eta)+f'(\\eta))=1$。", hint: "对 $e^x f(x)$ 和 $e^x$ 用拉格朗日。", sol: ["(a) 罗尔定理；(b) $\\frac{e^d-e^c}{d-c}=e^\\eta(f(\\eta)+f'(\\eta))=e^\\xi$。"] },
      { id: "u10-p2", subskill: "罗尔辅助函数", badge: "高频加练", title: "多项式导数零点", stem: "设 $f(x)=(x-1)(x-2)(x-3)$，证明 $f'(x)=0$ 在 $(1,3)$ 内有两个不同实根。", hint: "在 $[1,2]$ 和 $[2,3]$ 上分别用罗尔定理。", sol: ["在 $(1,2)$ 和 $(2,3)$ 内各有一根。"] },
      { id: "u10-p3", subskill: "罗尔辅助函数", badge: "高频加练", title: "导数加一倍原函数", stem: "设 $f\\in C[0,1]$ 可导，$f(0)=0,f(1)=1$，证 $\\exists\\xi\\in(0,1)$ 使 $f'(\\xi)+2\\xi f(\\xi)=2\\xi$？提示：先考虑 $f'(\\xi)+f(\\xi)=0$ 变形。", hint: "把结论改写为 $[e^{x^2}(f(x)-1)]'=0$。", sol: ["构造 $F(x)=e^{x^2}(f(x)-1)$？若 $f(0)=0,f(1)=1$ 则端点不等，标准题为 $f(1)=0$ 证 $f'(\\xi)+2\\xi f(\\xi)=0$，即 $(e^{x^2}f(x))'=0$。"] },
      { id: "u10-p4", subskill: "罗尔辅助函数", badge: "高频加练", title: "积分零点转罗尔", stem: "设 $f\\in C[0,1]$ 可导且 $\\int_0^1 f(x)\\mathrm{d}x = 0$，证 $\\exists\\xi\\in(0,1)$ 使 $f(\\xi)=0$（进而 $F(x)=\\int_0^x f(t)\\mathrm{d}t$ 满足罗尔）。", hint: "构造 $F(x)=\\int_0^x f(t)\\mathrm{d}t$，$F(0)=F(1)=0$。", sol: ["由罗尔定理 $\\exists\\xi\\in(0,1), F'(\\xi)=f(\\xi)=0$。"] },
      { id: "u10-p5", subskill: "罗尔辅助函数", badge: "高频加练", title: "二次构造罗尔", stem: "设 $f(0)=f(1)=f(2)=0$ 且二阶可导，证 $\\exists\\xi\\in(0,2)$ 使 $f''(\\xi)=0$。", hint: "先在 $[0,1],[1,2]$ 用两次罗尔得 $f'(\\eta_1)=f'(\\eta_2)=0$，再用一次罗尔。", sol: ["在 $[\\eta_1,\\eta_2]$ 再用罗尔即得 $f''(\\xi)=0$。"] },
      { id: "u10-p6", subskill: "拉格朗日与柯西", badge: "23-24 A卷 #22", title: "零点定理 + 拉格朗日", stem: "设 $f\\in C[0,1]$ 可导，$f(0)=0,f(1)=1$。证：(1) $\\exists\\xi, f(\\xi)=1-\\xi$；(2) $\\exists\\eta_1\\ne\\eta_2, f'(\\eta_1)f'(\\eta_2)=1$。", hint: "先零点定理，再分段拉格朗日相乘。", sol: ["$1-\\xi=f'(\\eta_1)\\xi,\\ \\xi=f'(\\eta_2)(1-\\xi)$ 相乘得证。"] },
      { id: "u10-p7", subskill: "拉格朗日与柯西", badge: "课堂例14", title: "推广积分中值定理", stem: "证 $\\exists\\xi\\in(a,b)$ 使 $\\frac{\\int_a^b f(x)\\mathrm{d}x}{\\int_a^b g(x)\\mathrm{d}x}=\\frac{f(\\xi)}{g(\\xi)}$（$g\\ne 0$）。", hint: "对变上限积分用柯西中值定理。", sol: ["$F(x)=\\int_a^x f(t)\\mathrm{d}t,\\ G(x)=\\int_a^x g(t)\\mathrm{d}t$ 套柯西中值定理。"] },
      { id: "u10-p8", subskill: "拉格朗日与柯西", badge: "课堂例16", title: "双中值定理综合压轴", stem: "已知 $f'(x)>0$ 且 $\\lim_{x\\to a^+}\\frac{f(2x-a)}{x-a}$ 存在，证 (1)$f(x)>0$；(2)$\\frac{b^2-a^2}{\\int_a^b f(x)\\mathrm{d}x}=\\frac{2\\xi}{f(\\xi)}$；(3)$f'(\\eta)(b^2-a^2)=\\frac{2\\xi}{\\xi-a}\\int_a^b f(x)\\mathrm{d}x$。", hint: "柯西中值出 $\\xi$，拉格朗日出 $\\eta$。", sol: ["$f(a)=0$；对 $x^2$ 与 $\\int_a^x f(t)\\mathrm{d}t$ 用柯西；对 $f$ 在 $[a,\\xi]$ 用拉格朗日。"] },
      { id: "u10-p9", subskill: "拉格朗日与柯西", badge: "高频加练", title: "拉格朗日证对数不等式", stem: "证明当 $0<a<b$ 时，$\\frac{b-a}{b} < \\ln\\frac{b}{a} < \\frac{b-a}{a}$。", hint: "对 $\\ln x$ 在 $[a,b]$ 用拉格朗日中值定理。", sol: ["$\\ln b-\\ln a = \\frac{b-a}{\\xi}$，由 $a<\\xi<b$ 即得。"] },
      { id: "u10-p10", subskill: "拉格朗日与柯西", badge: "高频加练", title: "有界导数推一致连续/界", stem: "设 $|f'(x)|\\le M$，证 $|f(x)-f(y)|\\le M|x-y|$。", hint: "直接用拉格朗日中值定理。", sol: ["$|f(x)-f(y)|=|f'(\\xi)||x-y|\\le M|x-y|$。"] },
      { id: "u10-p11", subskill: "导数证不等式", badge: "24-25 A卷 #21", title: "对称移项构造单调函数", stem: "证当 $e<c<d<e^2$ 时，$\\ln^2 d - \\ln^2 c > \\frac{4}{e^2}(d-c)$。", hint: "令 $f(x)=\\ln^2 x - \\frac{4}{e^2}x$。", sol: ["$f''(x)<0\\implies f'(x)>f'(e^2)=0\\implies f(d)>f(c)$。"] },
      { id: "u10-p12", subskill: "导数证不等式", badge: "23-24 A卷 #21", title: "高阶求导证三角不等式", stem: "证当 $x\\in(0,\\frac{\\pi}{2})$ 时，$\\frac{\\tan x}{x}>\\frac{x}{\\sin x}$。", hint: "令 $f(x)=\\tan x\\sin x - x^2$ 求二阶导。", sol: ["$f''(x)>0\\implies f'(x)>0\\implies f(x)>0$。"] },
      { id: "u10-p13", subskill: "导数证不等式", badge: "高频加练", title: "经典 e^x 不等式", stem: "证明对一切实数 $x$，都有 $e^x \\ge 1+x$。", hint: "令 $f(x)=e^x-1-x$ 求极小值。", sol: ["$f'(x)=e^x-1$ 在 $x=0$ 取最小值 $f(0)=0$，故 $f(x)\\ge 0$。"] },
      { id: "u10-p14", subskill: "导数证不等式", badge: "高频加练", title: "x > sin x 证明", stem: "证明当 $x>0$ 时，$\\sin x < x$。", hint: "令 $f(x)=x-\\sin x$。", sol: ["$f'(x)=1-\\cos x\\ge 0$ 且 $f(0)=0$，在 $x>0$ 严格大于 $0$。"] },
      { id: "u10-p15", subskill: "导数证不等式", badge: "高频加练", title: "幂指数大小比较", stem: "比较 $e^\\pi$ 与 $\\pi^e$ 的大小。", hint: "取对数比较 $\\frac{\\ln x}{x}$ 的单调性！", sol: ["$f(x)=\\frac{\\ln x}{x}$ 在 $(e,+\\infty)$ 递减，故 $\\frac{\\ln\\pi}{\\pi}<\\frac{\\ln e}{e}\\implies e\\ln\\pi<\\pi\\implies\\pi^e<e^\\pi$。"] },
      { id: "u10-p16", subskill: "积分与数列证明", badge: "25-26 A卷 #22", title: "压缩映射证数列极限", stem: "设 $a_{n+1}=\\frac{\\pi}{2}+\\frac{1}{2}\\cos a_n,\\ a_1=\\pi$，证数列收敛并求极限。", hint: "证 $|a_{n+1}-\\frac{\\pi}{2}|\\le\\frac{1}{2}|a_n-\\frac{\\pi}{2}|$。", sol: ["递推夹逼得 $\\lim_{n\\to\\infty}a_n=\\frac{\\pi}{2}$。"] },
      { id: "u10-p17", subskill: "积分与数列证明", badge: "25-26 A卷 #21", title: "导数有界估计积分误差", stem: "设 $|f'(x)|\\le M$，$a<\\xi_1<c<\\xi_2<b$，证 $|f(\\xi_1)(c-a)+f(\\xi_2)(b-c)-\\int_a^b f(x)\\mathrm{d}x|\\le M(b-a)\\max\\{c-a,b-c\\}$。", hint: "把积分拆成 $\\int_a^c+\\int_c^b$ 并分别用积分中值定理和拉格朗日。", sol: ["拆两段用积分中值定理出 $\\eta_1,\\eta_2$，再用拉格朗日绝对值放大即证。"] },
      { id: "u10-p18", subskill: "积分与数列证明", badge: "课堂例3", title: "区间放缩证积分不等式", stem: "证 $\\frac{1}{2}\\le\\int_0^1\\frac{1}{\\sqrt{4-x^2+x^3}}\\mathrm{d}x\\le\\frac{\\pi}{6}$。", hint: "在 $[0,1]$ 上 $0\\le x^3\\le x^2$。", sol: ["$4-x^2\\le 4-x^2+x^3\\le 4$，取倒数开方积分即证。"] },
      { id: "u10-p19", subskill: "积分与数列证明", badge: "课堂例4", title: "估值定理不等式", stem: "证 $\\frac{2}{\\sqrt[4]{e}}\\le\\int_0^2 e^{x^2-x}\\mathrm{d}x\\le 2e^2$。", hint: "求 $x^2-x$ 在 $[0,2]$ 最值。", sol: ["$x^2-x\\in[-\\frac{1}{4},2]$，乘区间长度 $2$ 即证。"] },
      { id: "u10-p20", subskill: "积分与数列证明", badge: "课堂例15", title: "积分柯西-施瓦茨不等式", stem: "设 $f\\in C[a,b],\\ f(x)>0$，证 $\\int_a^b f(x)\\mathrm{d}x\\int_a^b\\frac{\\mathrm{d}x}{f(x)}\\ge(b-a)^2$。", hint: "构造 $\\varphi(t)=\\int_a^b(t\\sqrt{f}-\\frac{1}{\\sqrt{f}})^2\\mathrm{d}x\\ge 0$。", sol: ["判别式 $\\Delta\\le 0$ 即证。"] }
    ]
  }
];
