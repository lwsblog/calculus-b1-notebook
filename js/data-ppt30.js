window.PPT30_PROBLEMS = [
  {
    id: "ppt-24",
    group: "不定积分：基础概念与凑微分",
    title: "例24：绝对值分段积分",
    tag: "期末高频",
    stem: "求 $\\int |x-1|\\,\\mathrm{d}x$。",
    prereq: "原函数必须处处连续：分段积分后，必须在分段点 $x=1$ 处令左右函数值相等以合并常数。",
    hint: "分 $x\\ge 1$ 和 $x<1$ 两段求积分，再在 $x=1$ 处拼接 $C_1 = C_2$。",
    sol: [
      "1. 去绝对值：$|x-1|=\\begin{cases} x-1, & x\\ge 1 \\\\ 1-x, & x<1 \\end{cases}$。",
      "2. 当 $x\\ge 1$ 时，原函数为 $\\frac{1}{2}(x-1)^2 + C_1$；当 $x<1$ 时，原函数为 $-\\frac{1}{2}(x-1)^2 + C_2$。",
      "3. 由 $x=1$ 处连续得 $0+C_1 = 0+C_2 \\implies C_1=C_2=C$。",
      "4. 合写为 $\\frac{1}{2}(x-1)|x-1| + C$。"
    ],
    warn: "切勿保留两个独立常数 $C_1, C_2$！"
  },
  {
    id: "ppt-25",
    group: "不定积分：基础概念与凑微分",
    title: "例25：原函数方程与凑微分",
    tag: "期末高频",
    stem: "设 $F(x)$ 为 $f(x)$ 的原函数，且 $F(0)=1$，当 $x\\ge 0$ 时有 $f(x)F(x)=\\sin^2 2x$，$F(x)\\ge 0$，求 $f(x)$。",
    prereq: "$F'(x)=f(x)$；$[F^2(x)]'=2F(x)F'(x)$；$\\sin^2 2x = \\frac{1-\\cos 4x}{2}$。",
    hint: "把 $f(x)$ 换成 $F'(x)$，左边变成 $\\frac{1}{2}[F^2(x)]'$，两边积分再用 $F(0)=1$ 定常数。",
    sol: [
      "1. $\\frac{1}{2}[F^2(x)]' = \\frac{1-\\cos 4x}{2} \\implies [F^2(x)]' = 1-\\cos 4x$。",
      "2. 积分得 $F^2(x) = x - \\frac{1}{4}\\sin 4x + C$，代入 $F(0)=1$ 得 $C=1$。",
      "3. 因 $F(x)\\ge 0$，$F(x)=\\sqrt{x-\\frac{1}{4}\\sin 4x + 1}$。",
      "4. 故 $f(x) = \\frac{\\sin^2 2x}{\\sqrt{x-\\frac{1}{4}\\sin 4x + 1}}\\quad (x\\ge 0)$。"
    ]
  },
  {
    id: "ppt-17",
    group: "不定积分：基础概念与凑微分",
    title: "例17：指数型有理式凑微分",
    tag: "期末高频",
    stem: "求 $\\int \\frac{2^x 3^x}{9^x + 4^x}\\,\\mathrm{d}x$。",
    prereq: "$\\int \\frac{1}{1+u^2}du = \\arctan u + C$。",
    hint: "分子分母同除以 $4^x$，全部化为 $(\\frac{3}{2})^x$ 的函数。",
    sol: [
      "1. 同除 $4^x$：$\\int \\frac{(3/2)^x}{(3/2)^{2x}+1}\\,\\mathrm{d}x$。",
      "2. 凑微分 $\\mathrm{d}[(3/2)^x] = (3/2)^x\\ln(3/2)\\,\\mathrm{d}x$：",
      "   $= \\frac{1}{\\ln(3/2)}\\arctan\\left(\\frac{3}{2}\\right)^x + C$。"
    ]
  },
  {
    id: "ppt-18",
    group: "不定积分：基础概念与凑微分",
    title: "例18：高频导数公式凑微分",
    tag: "期末高频",
    stem: "求 $\\int \\frac{\\sqrt{\\ln(x+\\sqrt{1+x^2})+5}}{\\sqrt{1+x^2}}\\,\\mathrm{d}x$。",
    prereq: "$\\left[\\ln(x+\\sqrt{1+x^2})\\right]' = \\frac{1}{\\sqrt{1+x^2}}$。",
    hint: "令 $u = \\ln(x+\\sqrt{1+x^2})+5$，则 $\\mathrm{d}u = \\frac{1}{\\sqrt{1+x^2}}\\mathrm{d}x$。",
    sol: [
      "1. 原式 $= \\int \\sqrt{u}\\,\\mathrm{d}u = \\frac{2}{3}u^{\\frac{3}{2}} + C$。",
      "2. 回代得 $\\frac{2}{3}\\left[\\ln(x+\\sqrt{1+x^2})+5\\right]^{\\frac{3}{2}} + C$。"
    ]
  },
  {
    id: "ppt-27",
    group: "不定积分：基础概念与凑微分",
    title: "例27：三角分式待定系数拆项",
    tag: "期末高频",
    stem: "求 $\\int \\frac{3\\cos x - \\sin x}{\\cos x + \\sin x}\\,\\mathrm{d}x$。",
    prereq: "$\\int \\frac{f'(x)}{f(x)}dx = \\ln|f(x)| + C$。",
    hint: "设分子 $= A(\\cos x+\\sin x) + B(\\cos x-\\sin x)$。",
    sol: [
      "1. 对比系数得 $A+B=3,\\ A-B=-1 \\implies A=1,\\ B=2$。",
      "2. 原式 $= \\int 1\\,\\mathrm{d}x + 2\\int \\frac{\\mathrm{d}(\\cos x+\\sin x)}{\\cos x+\\sin x} = x + 2\\ln|\\cos x+\\sin x| + C$。"
    ]
  },
  {
    id: "ppt-22",
    group: "不定积分：分部积分与递推",
    title: "例22：多项式 × 指数（连续分部）",
    tag: "期末高频",
    stem: "求 $\\int (x^3 - x + 2)e^{2x}\\,\\mathrm{d}x$。",
    prereq: "口诀“反对幂指三”：幂在前、指在后，把 $e^{2x}$ 凑入微分连续分部 3 次。",
    hint: "每次把 $e^{2x}\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}(e^{2x})$，多项式求导降次。",
    sol: [
      "1. 连续分部得：$\\frac{1}{2}(x^3-x+2)e^{2x} - \\frac{1}{4}(3x^2-1)e^{2x} + \\frac{1}{8}(6x)e^{2x} - \\frac{1}{16}(6)e^{2x} + C$。",
      "2. 合并同类项：$= e^{2x}\\left(\\frac{1}{2}x^3 - \\frac{3}{4}x^2 + \\frac{1}{4}x + \\frac{7}{8}\\right) + C$。"
    ]
  },
  {
    id: "ppt-21",
    group: "不定积分：分部积分与递推",
    title: "例21：反三角 × 指数",
    tag: "期末高频",
    stem: "求 $\\int \\frac{\\arctan e^x}{e^x}\\,\\mathrm{d}x$。",
    prereq: "反三角优先当 $u$；$e^{-x}\\mathrm{d}x = -\\mathrm{d}(e^{-x})$。",
    hint: "分部积分消去 $\\arctan e^x$ 后，剩下 $\\int \\frac{1}{1+e^{2x}}\\mathrm{d}x$ 上下同乘 $e^{-2x}$ 凑微分。",
    sol: [
      "1. $-\\int \\arctan e^x\\,\\mathrm{d}(e^{-x}) = -e^{-x}\\arctan e^x + \\int \\frac{1}{1+e^{2x}}\\,\\mathrm{d}x$。",
      "2. $\\int \\frac{e^{-2x}}{e^{-2x}+1}\\mathrm{d}x = -\\frac{1}{2}\\ln(1+e^{-2x}) + C = x - \\frac{1}{2}\\ln(1+e^{2x}) + C$。",
      "3. 合并得 $-e^{-x}\\arctan e^x + x - \\frac{1}{2}\\ln(1+e^{2x}) + C$。"
    ]
  },
  {
    id: "ppt-19",
    group: "不定积分：分部积分与递推",
    title: "例19：半角化简 + 分部抵消",
    tag: "期末高频",
    stem: "求 $\\int \\frac{x+\\sin x}{1+\\cos x}\\,\\mathrm{d}x$。",
    prereq: "$1+\\cos x = 2\\cos^2\\frac{x}{2}$，$\\sin x = 2\\sin\\frac{x}{2}\\cos\\frac{x}{2}$。",
    hint: "拆成两项后，只对第一项做分部积分，余项会自动和后一项抵消！",
    sol: [
      "1. 原式 $= \\int \\frac{x}{2\\cos^2\\frac{x}{2}}\\,\\mathrm{d}x + \\int \\tan\\frac{x}{2}\\,\\mathrm{d}x$。",
      "2. 前项 $= \\int x\\,\\mathrm{d}(\\tan\\frac{x}{2}) = x\\tan\\frac{x}{2} - \\int \\tan\\frac{x}{2}\\,\\mathrm{d}x$。",
      "3. 两项相加抵消后得 $x\\tan\\frac{x}{2} + C$。"
    ]
  },
  {
    id: "ppt-23",
    group: "不定积分：分部积分与递推",
    title: "例23：正切高次幂递推公式",
    tag: "技巧题",
    stem: "证明 $I_n = \\int \\tan^n x\\,\\mathrm{d}x = \\frac{\\tan^{n-1}x}{n-1} - I_{n-2}\\ (n\\ge 2)$。",
    prereq: "$\\tan^2 x = \\sec^2 x - 1$，$\\mathrm{d}(\\tan x) = \\sec^2 x\\,\\mathrm{d}x$。",
    hint: "拆出 $\\tan^2 x$ 替换为 $\\sec^2 x - 1$。",
    sol: [
      "1. $I_n = \\int \\tan^{n-2}x(\\sec^2 x - 1)\\mathrm{d}x = \\int \\tan^{n-2}x\\,\\mathrm{d}(\\tan x) - \\int \\tan^{n-2}x\\,\\mathrm{d}x$。",
      "2. 即 $I_n = \\frac{\\tan^{n-1}x}{n-1} - I_{n-2}$。"
    ]
  },
  {
    id: "ppt-26",
    group: "不定积分：换元与三角有理式",
    title: "例26：多重分数指数换元",
    tag: "期末高频",
    stem: "求 $\\int \\frac{\\mathrm{d}x}{1 + e^{\\frac{x}{2}} + e^{\\frac{x}{3}} + e^{\\frac{x}{6}}}$。",
    prereq: "取分母 $2,3,6$ 最小公倍数 $6$，令 $t = e^{\\frac{x}{6}}$。",
    hint: "换元后分母因式分解为 $t(1+t)(1+t^2)$，再部分分式拆项。",
    sol: [
      "1. 令 $t=e^{\\frac{x}{6}}$，$\\mathrm{d}x=\\frac{6}{t}\\mathrm{d}t$，原式 $= 6\\int \\frac{\\mathrm{d}t}{t(1+t)(1+t^2)}$。",
      "2. 裂项：$\\frac{1}{t(1+t)(1+t^2)} = \\frac{1}{t} - \\frac{1}{2(1+t)} - \\frac{t+1}{2(1+t^2)}$。",
      "3. 积分回代：$x - 3\\ln(1+e^{\\frac{x}{6}}) - \\frac{3}{2}\\ln(1+e^{\\frac{x}{3}}) - 3\\arctan(e^{\\frac{x}{6}}) + C$。"
    ]
  },
  {
    id: "ppt-28",
    group: "不定积分：换元与三角有理式",
    title: "例28：三角有理式积分",
    tag: "期末高频",
    stem: "求 $\\int \\frac{1}{(2+\\cos x)\\sin x}\\,\\mathrm{d}x$。",
    prereq: "分子分母同乘 $\\sin x$，令 $u = \\cos x$。",
    hint: "化成 $-\\int \\frac{\\mathrm{d}u}{(2+u)(1-u)(1+u)}$ 再裂项。",
    sol: [
      "1. $-\\int \\frac{\\mathrm{d}u}{(2+u)(1-u)(1+u)} = -\\int\\left(\\frac{1}{6(1-u)} + \\frac{1}{2(1+u)} - \\frac{1}{3(2+u)}\\right)\\mathrm{d}u$。",
      "2. $= \\frac{1}{6}\\ln(1-\\cos x) - \\frac{1}{2}\\ln(1+\\cos x) + \\frac{1}{3}\\ln(2+\\cos x) + C$。"
    ]
  },
  {
    id: "ppt-29",
    group: "不定积分：换元与三角有理式",
    title: "例29：正弦乘积倒数积分",
    tag: "技巧题",
    stem: "求 $I = \\int \\frac{\\mathrm{d}x}{\\sin(x+a)\\sin(x+b)}\\ (a-b\\ne k\\pi)$。",
    prereq: "$\\sin[(x+a)-(x+b)] = \\sin(x+a)\\cos(x+b)-\\cos(x+a)\\sin(x+b)$。",
    hint: "分子写成 $\\frac{\\sin[(x+a)-(x+b)]}{\\sin(a-b)}$ 拆成两个 $\\cot$。",
    sol: [
      "1. $I = \\frac{1}{\\sin(a-b)}\\int [\\cot(x+b) - \\cot(x+a)]\\,\\mathrm{d}x$。",
      "2. $= \\frac{1}{\\sin(a-b)}\\ln\\left|\\frac{\\sin(x+b)}{\\sin(x+a)}\\right| + C$。"
    ]
  },
  {
    id: "ppt-30",
    group: "不定积分：换元与三角有理式",
    title: "例30：分式根号凑比值代换",
    tag: "拔高拓展",
    stem: "求 $I = \\int \\frac{\\mathrm{d}x}{\\sqrt[n]{(x-a)^{n+1}(x-b)^{n-1}}}$（$n$ 为自然数，$a\\ne b$）。",
    prereq: "把分母拆成 $(x-a)^2 \\left(\\frac{x-b}{x-a}\\right)^{\\frac{n-1}{n}}$。",
    hint: "利用 $\\mathrm{d}\\left(\\frac{x-b}{x-a}\\right) = \\frac{b-a}{(x-a)^2}\\mathrm{d}x$ 直接凑微分！",
    sol: [
      "1. 令 $u = \\frac{x-b}{x-a}$，则 $\\frac{\\mathrm{d}x}{(x-a)^2} = \\frac{1}{b-a}\\mathrm{d}u$。",
      "2. $I = \\frac{1}{b-a}\\int u^{-\\frac{n-1}{n}}\\,\\mathrm{d}u = \\frac{n}{b-a}\\sqrt[n]{\\frac{x-b}{x-a}} + C$。"
    ]
  },
  {
    id: "ppt-20",
    group: "不定积分：换元与三角有理式",
    title: "例20：隐函数参数代换",
    tag: "拔高拓展",
    stem: "设 $y(x-y)^2 = x$，求积分 $\\int \\frac{1}{x-3y}\\,\\mathrm{d}x$。",
    prereq: "将重复出现的组合 $t=x-y$ 设为新变量，反解出 $x(t)$ 与 $y(t)$。",
    hint: "$x = \\frac{t^3}{t^2-1},\\ y = \\frac{t}{t^2-1}$，算完 $\\mathrm{d}x$ 代入后可大幅约分。",
    sol: [
      "1. 设 $t=x-y$，得 $x=\\frac{t^3}{t^2-1},\\ y=\\frac{t}{t^2-1}$，$x-3y=\\frac{t(t^2-3)}{t^2-1}$。",
      "2. $\\mathrm{d}x = \\frac{t^2(t^2-3)}{(t^2-1)^2}\\mathrm{d}t$，代入约分得 $\\int \\frac{t}{t^2-1}\\mathrm{d}t = \\frac{1}{2}\\ln|t^2-1| + C$。",
      "3. 回代得 $\\frac{1}{2}\\ln|(x-y)^2 - 1| + C$。"
    ]
  },
  // --- 定积分篇 例1-16 ---
  {
    id: "ppt-2",
    group: "定积分：定义、计算与对称性",
    title: "例2：夹逼准则 + 定积分定义",
    tag: "拔高拓展",
    stem: "求 $I = \\lim_{n\\to\\infty}\\left[\\frac{\\sin\\frac{\\pi}{n}}{n+1} + \\frac{\\sin\\frac{2\\pi}{n}}{n+\\frac{1}{2}} + \\cdots + \\frac{\\sin\\frac{n\\pi}{n}}{n+\\frac{1}{n}}\\right]$。",
    prereq: "定积分定义 $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n f(\\frac{k}{n}) = \\int_0^1 f(x)dx$。",
    hint: "把分母全放大成 $n+1$、全缩小成 $n$，再用夹逼准则。",
    sol: [
      "1. $\\frac{1}{n+1}\\sum_{k=1}^n\\sin\\frac{k\\pi}{n} \\le I_n \\le \\frac{1}{n}\\sum_{k=1}^n\\sin\\frac{k\\pi}{n}$。",
      "2. 两端极限均为 $\\int_0^1 \\sin(\\pi x)\\mathrm{d}x = \\frac{2}{\\pi}$，故 $I = \\frac{2}{\\pi}$。"
    ]
  },
  {
    id: "ppt-9",
    group: "定积分：定义、计算与对称性",
    title: "例9：定积分换元去根号（必换限）",
    tag: "期末高频",
    stem: "求 $\\int_0^{\\ln 2} \\sqrt{1-e^{-2x}}\\,\\mathrm{d}x$。",
    prereq: "定积分换元必须更换上下限。",
    hint: "令 $t = \\sqrt{1-e^{-2x}}$，$x=0\\to t=0$，$x=\\ln 2\\to t=\\frac{\\sqrt{3}}{2}$。",
    sol: [
      "1. $\\mathrm{d}x = \\frac{t}{1-t^2}\\mathrm{d}t$，原式 $= \\int_0^{\\frac{\\sqrt{3}}{2}} \\frac{t^2}{1-t^2}\\mathrm{d}t$。",
      "2. 拆项积分：$\\left[-t + \\frac{1}{2}\\ln\\frac{1+t}{1-t}\\right]_0^{\\frac{\\sqrt{3}}{2}} = -\\frac{\\sqrt{3}}{2} + \\ln(2+\\sqrt{3})$。"
    ]
  },
  {
    id: "ppt-10",
    group: "定积分：定义、计算与对称性",
    title: "例10：平移换元凑奇函数对称性",
    tag: "期末高频",
    stem: "选常数 $c$，使 $\\int_a^b (x+c)\\cos^{99}(x+c)\\,\\mathrm{d}x = 0$。",
    prereq: "对称区间上奇函数积分为 $0$。",
    hint: "令 $t=x+c$，令区间 $[a+c, b+c]$ 关于原点对称。",
    sol: [
      "1. 原式 $= \\int_{a+c}^{b+c} t\\cos^{99}t\\,\\mathrm{d}t$，被积函数为奇函数。",
      "2. 令 $(a+c)+(b+c)=0 \\implies c = -\\frac{a+b}{2}$。"
    ]
  },
  {
    id: "ppt-11",
    group: "定积分：定义、计算与对称性",
    title: "例11：变上限积分参与分部积分",
    tag: "期末高频",
    stem: "设 $f(x)=\\int_0^x e^{-y^2+2y}\\,\\mathrm{d}y$，求 $\\int_0^1 (x-1)^2 f(x)\\,\\mathrm{d}x$。",
    prereq: "$f'(x) = e^{-x^2+2x}$，通过分部积分把 $f(x)$ 求导消去积分号。",
    hint: "凑 $\\frac{1}{3}\\mathrm{d}(x-1)^3$ 做分部积分。",
    sol: [
      "1. 原式 $= \\frac{1}{3}[(x-1)^3 f(x)]_0^1 - \\frac{1}{3}\\int_0^1 (x-1)^3 e^{1-(x-1)^2}\\mathrm{d}x$（边界项为 $0$）。",
      "2. 令 $u=(x-1)^2$，得 $\\frac{e}{6}\\int_0^1 u e^{-u}\\mathrm{d}u = \\frac{e-2}{6}$。"
    ]
  },
  {
    id: "ppt-12",
    group: "定积分：定义、计算与对称性",
    title: "例12：切线几何信息 + 连续分部积分",
    tag: "期末高频",
    stem: "曲线 $y=f(x)$，$(3,2)$ 为拐点，$l_1, l_2$ 分别是 $(0,0)$ 与 $(3,2)$ 处切线且交于 $(2,4)$，求 $\\int_0^3 (x^2+x)f'''(x)\\,\\mathrm{d}x$。",
    prereq: "从切线斜率读 $f'(0), f'(3)$，拐点读 $f''(3)=0$。",
    hint: "得出 $f(0)=0, f'(0)=2, f(3)=2, f'(3)=-2, f''(3)=0$ 后连续分部 3 次。",
    sol: [
      "1. $[(x^2+x)f''(x)]_0^3 - [(2x+1)f'(x)]_0^3 + [2f(x)]_0^3$。",
      "2. $= (0-0) - (7\\times(-2) - 2) + (4-0) = 20$。"
    ]
  },
  {
    id: "ppt-7",
    group: "定积分：变上限与积分方程",
    title: "例7：变上限积分化微分方程",
    tag: "期末高频",
    stem: "求可微函数 $f(x)$ 使 $f^2(x) = \\int_0^x f(t)\\frac{\\sin t}{2+\\cos t}\\,\\mathrm{d}t$。",
    prereq: "两边求导 + 代 $x=0$ 定初值。",
    hint: "求导得 $2f(x)f'(x) = f(x)\\frac{\\sin x}{2+\\cos x}$，注意讨论 $f(x)=0$。",
    sol: [
      "1. $f(0)=0$；若 $f(x)\\equiv 0$ 成立。",
      "2. 若 $f(x)\\ne 0$，则 $f'(x)=\\frac{\\sin x}{2(2+\\cos x)} \\implies f(x) = \\frac{1}{2}\\ln\\frac{3}{2+\\cos x}$。"
    ]
  },
  {
    id: "ppt-8",
    group: "定积分：变上限与积分方程",
    title: "例8：多项式积分方程",
    tag: "技巧题",
    stem: "求多项式 $f(x)$ 使 $\\int_0^1 f(xt)\\,\\mathrm{d}t + \\int_0^x f(t-1)\\,\\mathrm{d}t = x^3 + 2x$。",
    prereq: "多项式方程直接比次数 + 待定系数。",
    hint: "右边 3 次故 $f(x)$ 为 2 次多项式 $ax^2+bx+c$。",
    sol: [
      "1. 设 $f(x)=ax^2+bx+c$，代入对比高次项得 $a=3, b=4, c=0$。",
      "2. 注：按 $a=3,b=4,c=0$ 一次项系数为 $1$，与原课件右侧 $2x$ 略有笔误（原题右侧应为 $x^3+x$）。"
    ]
  },
  {
    id: "ppt-6",
    group: "定积分：变上限与积分方程",
    title: "例6：双变量积分方程",
    tag: "拔高拓展",
    stem: "$f(x)$ 在 $x>0$ 连续，$f(1)=3$，$\\int_1^{xy}f(t)dt = x\\int_1^y f(t)dt + y\\int_1^x f(t)dt$，求 $f(x)$。",
    prereq: "固定一个变量求导，再代入特殊值 $1$ 消元。",
    hint: "先对 $x$ 求导，令 $x=1$，再对 $y$ 求导。",
    sol: [
      "1. 对 $x$ 求导：$y f(xy) = \\int_1^y f(t)dt + y f(x)$。",
      "2. 令 $x=1$：$y f(y) = \\int_1^y f(t)dt + 3y$。",
      "3. 对 $y$ 求导：$f(y)+yf'(y) = f(y)+3 \\implies f'(y)=\\frac{3}{y} \\implies f(x)=3\\ln x+3$。"
    ]
  },
  {
    id: "ppt-13",
    group: "定积分：变上限与积分方程",
    title: "例13：变上下限求导证恒等式",
    tag: "期末高频",
    stem: "证明 $\\int_0^{\\sin^2 x}\\arcsin\\sqrt{t}\\,\\mathrm{d}t + \\int_0^{\\cos^2 x}\\arccos\\sqrt{t}\\,\\mathrm{d}t = \\frac{\\pi}{4}\\ (0<x<\\frac{\\pi}{2})$。",
    prereq: "证恒等式：$F'(x)=0$ + 代特殊值。",
    hint: "直接求导发现导数恒为 $0$，再代入 $x=\\frac{\\pi}{4}$。",
    sol: [
      "1. $F'(x) = x\\sin 2x - x\\sin 2x = 0$。",
      "2. $F(\\frac{\\pi}{4}) = \\int_0^{1/2}(\\arcsin\\sqrt{t}+\\arccos\\sqrt{t})\\mathrm{d}t = \\int_0^{1/2}\\frac{\\pi}{2}\\mathrm{d}t = \\frac{\\pi}{4}$。"
    ]
  },
  {
    id: "ppt-1",
    group: "定积分：不等式与中值定理",
    title: "例1：积分放缩 + 夹逼求极限",
    tag: "期末高频",
    stem: "求 $\\lim_{n\\to\\infty}\\int_0^1 \\frac{x^n e^x}{1+e^x}\\,\\mathrm{d}x$。",
    prereq: "积分保号性。",
    hint: "利用 $0 < \\frac{e^x}{1+e^x} < 1$ 把积分放大成 $\\int_0^1 x^n\\mathrm{d}x$。",
    sol: [
      "1. $0 \\le \\int_0^1 \\frac{x^n e^x}{1+e^x}\\mathrm{d}x \\le \\int_0^1 x^n\\mathrm{d}x = \\frac{1}{n+1} \\to 0$。",
      "2. 由夹逼准则，极限为 $0$。"
    ]
  },
  {
    id: "ppt-3",
    group: "定积分：不等式与中值定理",
    title: "例3：被积函数放缩证不等式",
    tag: "期末高频",
    stem: "证明 $\\frac{1}{2} \\le \\int_0^1 \\frac{1}{\\sqrt{4-x^2+x^3}}\\,\\mathrm{d}x \\le \\frac{\\pi}{6}$。",
    prereq: "在 $[0,1]$ 上 $0 \\le x^3 \\le x^2$。",
    hint: "放缩掉 $+x^3$ 得到上下界 $\\frac{1}{2}$ 和 $\\frac{1}{\\sqrt{4-x^2}}$。",
    sol: [
      "1. $4-x^2 \\le 4-x^2+x^3 \\le 4 \\implies \\frac{1}{2} \\le \\frac{1}{\\sqrt{4-x^2+x^3}} \\le \\frac{1}{\\sqrt{4-x^2}}$。",
      "2. 在 $[0,1]$ 上积分即得 $\\frac{1}{2} \\le I \\le \\arcsin\\frac{x}{2}\\Big|_0^1 = \\frac{\\pi}{6}$。"
    ]
  },
  {
    id: "ppt-4",
    group: "定积分：不等式与中值定理",
    title: "例4：定积分估值定理",
    tag: "期末高频",
    stem: "证明 $\\frac{2}{\\sqrt[4]{e}} \\le \\int_0^2 e^{x^2-x}\\,\\mathrm{d}x \\le 2e^2$。",
    prereq: "估值定理：$m(b-a) \\le \\int_a^b f(x)dx \\le M(b-a)$。",
    hint: "求 $x^2-x$ 在 $[0,2]$ 上的最值：最小 $-\\frac{1}{4}$，最大 $2$。",
    sol: [
      "1. $x^2-x = (x-\\frac{1}{2})^2 - \\frac{1}{4} \\in [-\\frac{1}{4}, 2]$。",
      "2. 由估值定理，$2e^{-1/4} \\le \\int_0^2 e^{x^2-x}\\mathrm{d}x \\le 2e^2$。"
    ]
  },
  {
    id: "ppt-5",
    group: "定积分：不等式与中值定理",
    title: "例5：单调函数积分不等式",
    tag: "拔高拓展",
    stem: "$f(x)$ 在 $[0,1]$ 单调递减连续，$q\\in[0,1]$，证 $\\int_0^q f(x)\\,\\mathrm{d}x \\ge q\\int_0^1 f(x)\\,\\mathrm{d}x$。",
    prereq: "区间可加性 $\\int_0^1 = \\int_0^q + \\int_q^1$。",
    hint: "移项变成 $(1-q)\\int_0^q f(x)dx \\ge q\\int_q^1 f(x)dx$，用 $f(q)$ 放缩。",
    sol: [
      "1. $[0,q]$ 上 $f(x)\\ge f(q) \\implies \\int_0^q f(x)dx \\ge q f(q)$。",
      "2. $[q,1]$ 上 $f(x)\\le f(q) \\implies \\int_q^1 f(x)dx \\le (1-q)f(q)$。",
      "3. 两式分别乘 $(1-q)$ 和 $q$ 即得 $(1-q)\\int_0^q f(x)dx \\ge q(1-q)f(q) \\ge q\\int_q^1 f(x)dx$。"
    ]
  },
  {
    id: "ppt-14",
    group: "定积分：不等式与中值定理",
    title: "例14：推广的积分第一中值定理",
    tag: "拔高拓展",
    stem: "设 $f,g\\in C[a,b]$ 且 $g(x)\\ne 0$，证 $\\exists\\xi\\in(a,b)$ 使 $\\frac{\\int_a^b f(x)\\mathrm{d}x}{\\int_a^b g(x)\\mathrm{d}x} = \\frac{f(\\xi)}{g(\\xi)}$。",
    prereq: "柯西中值定理。",
    hint: "构造 $F(x)=\\int_a^x f(t)dt$ 和 $G(x)=\\int_a^x g(t)dt$。",
    sol: [
      "1. $F(a)=G(a)=0$，且 $G'(x)=g(x)\\ne 0$。",
      "2. 由柯西中值定理，存在 $\\xi\\in(a,b)$ 使 $\\frac{F(b)-F(a)}{G(b)-G(a)} = \\frac{F'(\\xi)}{G'(\\xi)} = \\frac{f(\\xi)}{g(\\xi)}$。"
    ]
  },
  {
    id: "ppt-15",
    group: "定积分：不等式与中值定理",
    title: "例15：积分柯西-施瓦茨不等式",
    tag: "拔高拓展",
    stem: "设 $f(x)\\in C[a,b]$ 且 $f(x)>0$，证 $\\int_a^b f(x)\\mathrm{d}x \\int_a^b \\frac{\\mathrm{d}x}{f(x)} \\ge (b-a)^2$。",
    prereq: "构造非负二次函数用判别式 $\\Delta \\le 0$。",
    hint: "构造 $\\varphi(t) = \\int_a^b \\left(t\\sqrt{f(x)} - \\frac{1}{\\sqrt{f(x)}}\\right)^2\\mathrm{d}x \\ge 0$。",
    sol: [
      "1. 展开得 $t^2\\int_a^b f(x)dx - 2(b-a)t + \\int_a^b\\frac{dx}{f(x)} \\ge 0$。",
      "2. 由 $\\Delta = 4(b-a)^2 - 4\\int_a^b f(x)dx\\int_a^b\\frac{dx}{f(x)} \\le 0$ 即证。"
    ]
  },
  {
    id: "ppt-16",
    group: "定积分：不等式与中值定理",
    title: "例16：压轴中值定理综合证明",
    tag: "拔高拓展",
    stem: "$f\\in C[a,b]$，$(a,b)$ 内 $f'(x)>0$，$\\lim_{x\\to a^+}\\frac{f(2x-a)}{x-a}$ 存在。证：(1) $(a,b)$ 内 $f(x)>0$；(2) $\\exists\\xi\\in(a,b)$ 使 $\\frac{b^2-a^2}{\\int_a^b f(x)dx}=\\frac{2\\xi}{f(\\xi)}$；(3) $\\exists\\eta\\ne\\xi$ 使 $f'(\\eta)(b^2-a^2)=\\frac{2\\xi}{\\xi-a}\\int_a^b f(x)dx$。",
    prereq: "极限推 $f(a)=0$ + 柯西中值定理 + 拉格朗日中值定理。",
    hint: "(2) 对 $x^2$ 与 $\\int_a^x f(t)dt$ 用柯西中值定理；(3) 对 $f(x)$ 在 $[a,\\xi]$ 用拉格朗日。",
    sol: [
      "(1) 分母 $\\to 0$ 且极限存在 $\\implies f(a)=0$，由 $f'(x)>0$ 单调递增得 $(a,b)$ 内 $f(x)>0$。",
      "(2) 对 $F(x)=x^2, G(x)=\\int_a^x f(t)dt$ 在 $[a,b]$ 用柯西中值定理即得。",
      "(3) 对 $f(x)$ 在 $[a,\\xi]$ 用拉格朗日中值定理得 $f(\\xi)=f'(\\eta)(\\xi-a)\\ (\\eta\\in(a,\\xi))$，代入 (2) 即证。"
    ]
  }
];
