window.UNITS_PART1 = [
  {
    id: "u1",
    num: 1,
    title: "Unit 1：极限与无穷小",
    subtitle: "等价无穷小 · 洛必达法则 · 有理化与通分 · 导数定义极限",
    subskills: ["等价无穷小", "洛必达法则", "有理化与通分", "导数定义极限"],
    lessons: [
      {
        title: "考点 1：等价无穷小替换（x → 0）",
        body: "当 $x \\to 0$ 时，乘除因子中的无穷小可直接替换为更简单的幂函数：$\\sin x \\sim x,\\ \\tan x \\sim x,\\ e^x-1 \\sim x,\\ \\ln(1+x) \\sim x,\\ 1-\\cos x \\sim \\frac{1}{2}x^2,\\ (1+x)^\\alpha-1 \\sim \\alpha x$。<strong>核心原则：乘除能换，加减不能直接换！</strong>",
        examples: [
          {
            stem: "【例1】求 $\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{(e^x-1)\\sin^2 x}$（24-25 A卷）",
            steps: "分子加减不能直接换，先提公因式变乘积：$\\tan x - \\sin x = \\tan x(1-\\cos x) \\sim x\\cdot\\frac{1}{2}x^2 = \\frac{1}{2}x^3$；分母 $(e^x-1)\\sin^2 x \\sim x\\cdot x^2 = x^3$。极限 $= \\frac{1}{2}$。"
          },
          {
            stem: "【例2】求 $\\lim_{x\\to 0}\\frac{\\ln(1+2x^2)}{1-\\cos 2x}$",
            steps: "分子 $\\ln(1+2x^2) \\sim 2x^2$，分母 $1-\\cos 2x \\sim \\frac{1}{2}(2x)^2 = 2x^2$。比值 $= 1$。"
          }
        ],
        pitfall: "看到 $\\tan x - \\sin x$ 千万别直接换成 $x - x = 0$！必须先提公因式或用洛必达。"
      },
      {
        title: "考点 2：洛必达法则与通分/有理化",
        body: "对于 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型，可对分子分母<strong>分别求导</strong>再求极限。遇到 $\\infty-\\infty$ 型（两分式相减）先<strong>通分</strong>；遇到根式相减 $\\sqrt{A}-\\sqrt{B}$ 先<strong>分子有理化</strong>。",
        examples: [
          {
            stem: "【例3】求 $\\lim_{x\\to 0}\\cot x\\left(\\frac{1}{\\sin 2x}-\\frac{1}{2x}\\right)$（25-26 A卷）",
            steps: "通分得 $\\lim_{x\\to 0}\\frac{\\cos x(2x-\\sin 2x)}{2x\\sin x\\sin 2x} = \\lim_{x\\to 0}\\frac{2x-\\sin 2x}{4x^3}$。用洛必达法则：$\\lim_{x\\to 0}\\frac{2-2\\cos 2x}{12x^2} = \\lim_{x\\to 0}\\frac{2x^2}{6x^2} = \\frac{1}{3}$。"
          }
        ],
        pitfall: "洛必达法则每次求导前都要确认当前还是 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型，否则不能继续求导！"
      },
      {
        title: "考点 3：导数定义凑极限（秒杀公式）",
        body: "若 $f(x)$ 在 $x_0$ 可导，则 $\\lim_{h\\to 0}\\frac{f(x_0+ah)-f(x_0+bh)}{h} = (a-b)f'(x_0)$。直接用括号内 $h$ 的<strong>系数差</strong>乘以 $f'(x_0)$ 即可。",
        examples: [
          {
            stem: "【例4】已知 $f'(0)=-2$，求 $\\lim_{h\\to 0}\\frac{f(-5h)-f(h)}{h}$（25-26 A卷）",
            steps: "直接套系数差公式：$(-5 - 1)f'(0) = -6 \\times (-2) = 12$。"
          }
        ],
        pitfall: "注意分母是 $h$ 还是 $2h$ 或 $-h$，如果分母是 $kh$，最终结果要再除以 $k$。"
      }
    ],
    assessment: [
      { id: "u1-a1", subskill: "等价无穷小", stem: "当 $x\\to 0$ 时，与 $x^3$ 等价的无穷小是（ ）。", options: ["A. $1-\\cos(x^3)$", "B. $\\sqrt{1+x^3}-1$", "C. $-\\ln(1-x^3)$", "D. $1-e^{x^3}$"], answerIndex: 2, sol: "$-\\ln(1-x^3) \\sim -(-x^3) = x^3$。选 C。" },
      { id: "u1-a2", subskill: "等价无穷小", stem: "$\\lim_{x\\to 0}\\frac{\\sin 3x}{\\tan 2x} = $（ ）。", options: ["A. $1$", "B. $\\frac{3}{2}$", "C. $\\frac{2}{3}$", "D. $0$"], answerIndex: 1, sol: "$\\sin 3x\\sim 3x,\\ \\tan 2x\\sim 2x$，比值为 $\\frac{3}{2}$。选 B。" },
      { id: "u1-a3", subskill: "等价无穷小", stem: "$\\lim_{x\\to 0}\\frac{1-\\cos x}{x\\sin x} = $（ ）。", options: ["A. $\\frac{1}{2}$", "B. $1$", "C. $2$", "D. $0$"], answerIndex: 0, sol: "分子 $\\sim\\frac{1}{2}x^2$，分母 $\\sim x^2$，比值 $\\frac{1}{2}$。选 A。" },
      { id: "u1-a4", subskill: "洛必达法则", stem: "$\\lim_{x\\to 0}\\frac{e^x - 1 - x}{x^2} = $（ ）。", options: ["A. $0$", "B. $1$", "C. $\\frac{1}{2}$", "D. $2$"], answerIndex: 2, sol: "洛必达一次得 $\\lim_{x\\to 0}\\frac{e^x-1}{2x} = \\frac{1}{2}$。选 C。" },
      { id: "u1-a5", subskill: "洛必达法则", stem: "$\\lim_{x\\to +\\infty}\\frac{\\ln x}{x} = $（ ）。", options: ["A. $+\\infty$", "B. $1$", "C. $0$", "D. 不存在"], answerIndex: 2, sol: "洛必达得 $\\lim_{x\\to+\\infty}\\frac{1/x}{1}=0$。选 C。" },
      { id: "u1-a6", subskill: "有理化与通分", stem: "$\\lim_{x\\to 1}\\frac{\\sqrt{5x-4}-\\sqrt{x}}{2(x-1)} = $（ ）。", options: ["A. $0$", "B. $\\frac{1}{2}$", "C. $1$", "D. $2$"], answerIndex: 2, sol: "有理化得 $\\frac{4(x-1)}{2(x-1)(\\sqrt{5x-4}+\\sqrt{x})}\\to\\frac{4}{4}=1$。选 C。" },
      { id: "u1-a7", subskill: "有理化与通分", stem: "$\\lim_{x\\to 0}\\left(\\frac{1}{\\ln(1+x)}-\\frac{1}{x}\\right) = $（ ）。", options: ["A. $0$", "B. $\\frac{1}{2}$", "C. $1$", "D. $-\\frac{1}{2}$"], answerIndex: 1, sol: "通分后化为 $\\lim_{x\\to 0}\\frac{x-\\ln(1+x)}{x^2} = \\frac{1}{2}$。选 B。" },
      { id: "u1-a8", subskill: "有理化与通分", stem: "$\\lim_{x\\to \\infty}\\left(1+\\frac{2}{x}\\right)^{3x} = $（ ）。", options: ["A. $e^2$", "B. $e^3$", "C. $e^6$", "D. $1$"], answerIndex: 2, sol: "$\\lim(1+\\frac{2}{x})^{\\frac{x}{2}\\cdot 6} = e^6$。选 C。" },
      { id: "u1-a9", subskill: "导数定义极限", stem: "已知 $f'(0)=-2$，则 $\\lim_{h\\to 0}\\frac{f(-5h)-f(h)}{h} = $（ ）。", options: ["A. $-12$", "B. $12$", "C. $8$", "D. $-8$"], answerIndex: 1, sol: "$(-5-1)f'(0) = -6\\times(-2)=12$。选 B。" },
      { id: "u1-a10", subskill: "导数定义极限", stem: "设 $f(x)$ 以 $3$ 为周期且 $f'(-1)=1$，则 $\\lim_{h\\to 0}\\frac{h}{f(2-3h)-f(2)} = $（ ）。", options: ["A. $-3$", "B. $3$", "C. $-\\frac{1}{3}$", "D. $\\frac{1}{3}$"], answerIndex: 2, sol: "$f'(2)=f'(-1)=1$，分母除以 $h$ 得 $-3f'(2)=-3$，取倒数得 $-\\frac{1}{3}$。选 C。" }
    ],
    practice: [
      { id: "u1-p1", subskill: "等价无穷小", badge: "24-25 A卷 #11", title: "提公因式变乘积替换", stem: "求 $\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{(e^x-1)\\sin^2 x}$。", hint: "分子提 $\\tan x$ 变成 $\\tan x(1-\\cos x)$。", sol: ["分母 $\\sim x^3$，分子 $\\sim x\\cdot\\frac{1}{2}x^2=\\frac{1}{2}x^3$，极限 $=\\frac{1}{2}$。"] },
      { id: "u1-p2", subskill: "等价无穷小", badge: "高频加练", title: "复合无穷小替换", stem: "求 $\\lim_{x\\to 0}\\frac{\\sqrt{1+x^2}-1}{1-\\cos 2x}$。", hint: "利用 $(1+u)^{1/2}-1\\sim\\frac{1}{2}u$。", sol: ["分子 $\\sim\\frac{1}{2}x^2$，分母 $\\sim 2x^2$，极限 $=\\frac{1}{4}$。"] },
      { id: "u1-p3", subskill: "等价无穷小", badge: "高频加练", title: "指数与对数等价替换", stem: "求 $\\lim_{x\\to 0}\\frac{e^{\\sin x}-1}{\\ln(1+3x)}$。", hint: "$e^u-1\\sim u$，$\\sin x\\sim x$。", sol: ["分子 $\\sim\\sin x\\sim x$，分母 $\\sim 3x$，极限 $=\\frac{1}{3}$。"] },
      { id: "u1-p4", subskill: "等价无穷小", badge: "高频加练", title: "常见三阶无穷小", stem: "求 $\\lim_{x\\to 0}\\frac{x-\\sin x}{x\\ln(1+x^2)}$。", hint: "记牢 $x-\\sin x\\sim\\frac{1}{6}x^3$（或用一次洛必达）。", sol: ["分子 $\\sim\\frac{1}{6}x^3$，分母 $\\sim x^3$，极限 $=\\frac{1}{6}$。"] },
      { id: "u1-p5", subskill: "等价无穷小", badge: "高频加练", title: "含反三角等价替换", stem: "求 $\\lim_{x\\to 0}\\frac{\\arctan 2x \\cdot \\arcsin 3x}{e^{x^2}-1}$。", hint: "$\\arctan u\\sim u,\\ \\arcsin u\\sim u,\\ e^u-1\\sim u$。", sol: ["分子 $\\sim 2x\\cdot 3x = 6x^2$，分母 $\\sim x^2$，极限 $= 6$。"] },
      { id: "u1-p6", subskill: "洛必达法则", badge: "25-26 A卷 #11", title: "三角通分 + 洛必达", stem: "求 $\\lim_{x\\to 0}\\cot x\\left(\\frac{1}{\\sin 2x}-\\frac{1}{2x}\\right)$。", hint: "通分并替换分母为 $4x^3$。", sol: ["通分得 $\\lim_{x\\to 0}\\frac{2x-\\sin 2x}{4x^3}=\\lim_{x\\to 0}\\frac{2-2\\cos 2x}{12x^2}=\\frac{1}{3}$。"] },
      { id: "u1-p7", subskill: "洛必达法则", badge: "高频加练", title: "幂指型 1^∞ 取对数", stem: "求 $\\lim_{x\\to 0}(1+\\sin x)^{\\frac{2}{x}}$。", hint: "写成 $e^{\\lim\\frac{2\\ln(1+\\sin x)}{x}}$。", sol: ["指数极限 $\\lim_{x\\to 0}\\frac{2\\sin x}{x}=2$，故极限 $=e^2$。"] },
      { id: "u1-p8", subskill: "洛必达法则", badge: "高频加练", title: "0·∞ 型化分式", stem: "求 $\\lim_{x\\to 0^+} x\\ln x$。", hint: "改写为 $\\frac{\\ln x}{1/x}$ 再用洛必达。", sol: ["$\\lim_{x\\to 0^+}\\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+}(-x) = 0$。"] },
      { id: "u1-p9", subskill: "洛必达法则", badge: "高频加练", title: "∞^0 型极限", stem: "求 $\\lim_{x\\to +\\infty} x^{\\frac{1}{x}}$。", hint: "取对数化成 $\\frac{\\ln x}{x}$。", sol: ["$\\lim_{x\\to+\\infty}\\frac{\\ln x}{x}=0$，故原极限 $= e^0 = 1$。"] },
      { id: "u1-p10", subskill: "洛必达法则", badge: "高频加练", title: "变上限积分型洛必达", stem: "求 $\\lim_{x\\to 0}\\frac{\\int_0^x \\sin t^2\\,\\mathrm{d}t}{x^3}$。", hint: "分子用变上限求导公式求导。", sol: ["洛必达一次得 $\\lim_{x\\to 0}\\frac{\\sin x^2}{3x^2} = \\frac{1}{3}$。"] },
      { id: "u1-p11", subskill: "有理化与通分", badge: "23-24 A卷 #11(1)", title: "根式差 + 三角差", stem: "求 $\\lim_{x\\to 0}\\frac{\\sqrt{3+\\tan x}-\\sqrt{3+\\sin x}}{x^3}$。", hint: "有理化后凑 $\\tan x - \\sin x$。", sol: ["有理化得 $\\frac{1}{2\\sqrt{3}}\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{x^3}=\\frac{1}{4\\sqrt{3}}=\\frac{\\sqrt{3}}{12}$。"] },
      { id: "u1-p12", subskill: "有理化与通分", badge: "23-24 A卷 #11(2)", title: "对数与幂函数通分", stem: "求 $\\lim_{x\\to 0}\\left(\\frac{1}{\\ln(1+x)}-\\frac{1}{x}\\right)$。", hint: "通分后分母等价成 $x^2$。", sol: ["$\\lim_{x\\to 0}\\frac{x-\\ln(1+x)}{x^2} = \\lim_{x\\to 0}\\frac{1-1/(1+x)}{2x} = \\frac{1}{2}$。"] },
      { id: "u1-p13", subskill: "有理化与通分", badge: "高频加练", title: "无穷远根式相减", stem: "求 $\\lim_{x\\to +\\infty}(\\sqrt{x^2+3x} - x)$。", hint: "分子有理化后上下同除 $x$。", sol: ["$=\\lim_{x\\to+\\infty}\\frac{3x}{\\sqrt{x^2+3x}+x} = \\frac{3}{2}$。"] },
      { id: "u1-p14", subskill: "有理化与通分", badge: "高频加练", title: "抓大头有理分式极限", stem: "求 $\\lim_{x\\to\\infty}\\frac{3x^3-2x+1}{6x^3+5x^2-7}$。", hint: "分子分母同除以最高次 $x^3$。", sol: ["最高次系数比 $\\frac{3}{6} = \\frac{1}{2}$。"] },
      { id: "u1-p15", subskill: "有理化与通分", badge: "高频加练", title: "多项式差极限反求参数", stem: "已知 $\\lim_{x\\to\\infty}\\left(\\frac{x^2+1}{x+1}-ax-b\\right)=0$，求 $a,b$。", hint: "通分后分子最高次和次高次系数必须为 $0$。", sol: ["通分分子为 $(1-a)x^2 - (a+b)x + (1-b)$，令 $1-a=0,\\ a+b=0$，得 $a=1, b=-1$。"] },
      { id: "u1-p16", subskill: "导数定义极限", badge: "高频加练", title: "双向增量导数极限", stem: "设 $f'(x_0)=3$，求 $\\lim_{\\Delta x\\to 0}\\frac{f(x_0+2\\Delta x)-f(x_0-3\\Delta x)}{\\Delta x}$。", hint: "系数差 $(2 - (-3))f'(x_0)$。", sol: ["$(2+3)\\times 3 = 15$。"] },
      { id: "u1-p17", subskill: "导数定义极限", badge: "高频加练", title: "含分母系数的导数极限", stem: "设 $f'(1)=4$，求 $\\lim_{x\\to 1}\\frac{f(x)-f(1)}{x^2-1}$。", hint: "拆成 $\\frac{f(x)-f(1)}{x-1}\\cdot\\frac{1}{x+1}$。", sol: ["$f'(1)\\cdot\\frac{1}{2} = 2$。"] },
      { id: "u1-p18", subskill: "导数定义极限", badge: "高频加练", title: "利用导数定义求 f'(0)", stem: "设 $f(x)=x(x-1)(x-2)\\cdots(x-10)$，求 $f'(0)$。", hint: "直接用定义 $\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x}$ 秒杀！", sol: ["$f(0)=0$，$f'(0)=\\lim_{x\\to 0}(x-1)(x-2)\\cdots(x-10)=(-1)^{10}\\cdot 10! = 10!$。"] },
      { id: "u1-p19", subskill: "导数定义极限", badge: "高频加练", title: "抽象函数连续与可导极限", stem: "设 $f(0)=0$ 且 $\\lim_{x\\to 0}\\frac{f(x)}{x}=2$，求 $f'(0)$。", hint: "对照 $f'(0)=\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0}$。", sol: ["由定义直接得 $f'(0)=2$。"] },
      { id: "u1-p20", subskill: "导数定义极限", badge: "24-25 A卷 #10", title: "麦克劳林展开（极限好帮手）", stem: "写出 $f(x)=e^x$ 的带佩亚诺余项的 $n$ 阶麦克劳林公式。", hint: "$e^x = \\sum_{k=0}^n \\frac{x^k}{k!} + o(x^n)$。", sol: ["$1 + x + \\frac{x^2}{2!} + \\cdots + \\frac{x^n}{n!} + o(x^n)$。"] }
    ]
  },
  {
    id: "u2",
    num: 2,
    title: "Unit 2：连续性与间断点",
    subtitle: "连续求参 · 间断点分类 · 连续与可导 · 零点定理",
    subskills: ["连续求参", "间断点分类", "连续与可导", "零点定理"],
    lessons: [
      {
        title: "考点 1：函数在某点连续的充要条件",
        body: "$f(x)$ 在 $x_0$ 连续 $\\iff \\lim_{x\\to x_0^-}f(x) = \\lim_{x\\to x_0^+}f(x) = f(x_0)$。常考题型：给一个分段函数，求未知常数 $a$ 使函数连续。",
        examples: [
          {
            stem: "【例1】$f(x)=\\begin{cases} \\frac{g(x)-\\cos x}{x}, & x\\ne 0 \\\\ a, & x=0 \\end{cases}$，$g(0)=1,g'(0)=2$，求 $a$（23-24 A卷）",
            steps: "令 $a=\\lim_{x\\to 0}\\frac{g(x)-\\cos x}{x}$，用洛必达得 $a=\\lim_{x\\to 0}(g'(x)+\\sin x)=2$。"
          }
        ],
        pitfall: "分段函数在分界点处一定要算左极限、右极限，看两者是否都等于该点函数值。"
      },
      {
        title: "考点 2：间断点的寻找与分类",
        body: "① 找无定义点（分母为 $0$）或分段点；② 算左右极限：左右极限都存在且相等 $\\to$ <strong>第一类可去</strong>；存在但不等 $\\to$ <strong>第一类跳跃</strong>；至少一个为 $\\infty$ $\\to$ <strong>第二类无穷</strong>。",
        examples: [
          {
            stem: "【例2】写出 $f(x)=\\frac{x^2-4}{x^2-5x+6}$ 的间断点并判断类型（24-25 A卷）",
            steps: "分母 $(x-2)(x-3)=0$ 得 $x=2,3$。$\\lim_{x\\to 2}f(x)=-4$（可去间断点）；$\\lim_{x\\to 3}f(x)=\\infty$（无穷间断点）。"
          }
        ],
        pitfall: "分子分母能约分的点（如 $x-2$）千万别漏掉！虽然约掉了，但原函数在 $x=2$ 处依然无定义，是可去间断点。"
      },
      {
        title: "考点 3：连续与可导的关系 & 零点定理",
        body: "<strong>可导一定连续，连续不一定可导</strong>（如 $y=|x|$ 在 $x=0$ 连续但不可导）。闭区间零点定理：若 $f(x)$ 在 $[a,b]$ 连续且 $f(a)f(b)<0$，则至少存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$。",
        examples: [
          {
            stem: "【例3】证明方程 $x^5 - 3x - 1 = 0$ 在 $(1,2)$ 内至少有一个实根。",
            steps: "设 $f(x)=x^5-3x-1$，在 $[1,2]$ 连续，$f(1)=-3<0,\\ f(2)=25>0$，由零点定理在 $(1,2)$ 内至少有一个根。"
          }
        ],
        pitfall: "判断分段点是否可导，不能直接求导代入，必须用导数定义算左导数和右导数！"
      }
    ],
    assessment: [
      { id: "u2-a1", subskill: "连续求参", stem: "设 $f(x)=\\begin{cases} \\frac{\\sin 2x}{x}, & x\\ne 0 \\\\ a, & x=0 \\end{cases}$ 在 $x=0$ 连续，则 $a=$（ ）。", options: ["A. $0$", "B. $1$", "C. $2$", "D. $\\frac{1}{2}$"], answerIndex: 2, sol: "$a=\\lim_{x\\to 0}\\frac{\\sin 2x}{x}=2$。选 C。" },
      { id: "u2-a2", subskill: "连续求参", stem: "设 $f(x)=\\begin{cases} x+1, & x\\le 0 \\\\ e^x+k, & x>0 \\end{cases}$ 处处连续，则 $k=$（ ）。", options: ["A. $0$", "B. $1$", "C. $-1$", "D. $2$"], answerIndex: 0, sol: "左极限 $1$，右极限 $1+k$，令相等得 $k=0$。选 A。" },
      { id: "u2-a3", subskill: "间断点分类", stem: "设 $f(x)=\\frac{e^x-a}{x(x-1)}$，若 $x=1$ 是可去间断点，则 $a=$（ ）。", options: ["A. $1$", "B. $e$", "C. $0$", "D. $-e$"], answerIndex: 1, sol: "$x=1$ 时分母为 $0$，分子须为 $0$：$e^1-a=0\\implies a=e$。选 B。" },
      { id: "u2-a4", subskill: "间断点分类", stem: "$x=0$ 是函数 $f(x)=\\frac{|x|}{x}$ 的（ ）。", options: ["A. 连续点", "B. 可去间断点", "C. 跳跃间断点", "D. 无穷间断点"], answerIndex: 2, sol: "左极限 $-1$，右极限 $+1$，存在但不相等，为跳跃间断点。选 C。" },
      { id: "u2-a5", subskill: "间断点分类", stem: "函数 $f(x)=\\frac{x-1}{x^2-1}$ 的间断点类型是（ ）。", options: ["A. $x=1$ 可去，$x=-1$ 无穷", "B. 都是可去", "C. 都是无穷", "D. $x=1$ 跳跃，$x=-1$ 无穷"], answerIndex: 0, sol: "$x=1$ 极限为 $\\frac{1}{2}$（可去），$x=-1$ 极限为 $\\infty$（无穷）。选 A。" },
      { id: "u2-a6", subskill: "连续与可导", stem: "函数 $y=|x|$ 在 $x=0$ 处（ ）。", options: ["A. 连续且不可导", "B. 连续且可导", "C. 不连续且不可导", "D. 不连续但可导"], answerIndex: 0, sol: "在 $x=0$ 连续但左右导数不相等。选 A。" },
      { id: "u2-a7", subskill: "连续与可导", stem: "设 $f(x)=\\begin{cases} \\frac{1}{2}x^2, & x<1 \\\\ x, & x\\ge 1 \\end{cases}$，则 $f(x)$ 在 $x=1$ 处（ ）。", options: ["A. 左右导数都存在", "B. 左存在右不存在", "C. 左不存在右存在", "D. 都不存在"], answerIndex: 2, sol: "在 $x=1$ 不连续故左导数 $\\infty$，右导数为 $1$。选 C。" },
      { id: "u2-a8", subskill: "连续与可导", stem: "若 $f(x)$ 在 $\\mathbb{R}$ 连续且 $f(x)\\ne 0$，$\\varphi(x)$ 有间断点，则必有间断点的是（ ）。", options: ["A. $\\varphi(f(x))$", "B. $(f(x))^2$", "C. $f(\\varphi(x))$", "D. $\\frac{\\varphi(x)}{f(x)}$"], answerIndex: 3, sol: "若 $\\varphi/f$ 连续则 $\\varphi=(\\varphi/f)\\cdot f$ 必连续，矛盾！选 D。" },
      { id: "u2-a9", subskill: "零点定理", stem: "方程 $x^3+x-1=0$ 在下列哪个区间内必有实根（ ）。", options: ["A. $(-1,0)$", "B. $(0,1)$", "C. $(1,2)$", "D. $(2,3)$"], answerIndex: 1, sol: "$f(0)=-1<0,\\ f(1)=1>0$，由零点定理在 $(0,1)$ 有根。选 B。" },
      { id: "u2-a10", subskill: "零点定理", stem: "设 $f(x)$ 在 $[a,b]$ 连续，$f(a)<0<f(b)$，则（ ）。", options: ["A. $f(x)$ 在 $(a,b)$ 必单调增", "B. $f(x)=0$ 在 $(a,b)$ 只有一根", "C. $f(x)=0$ 在 $(a,b)$ 至少有一根", "D. $f'(x)=0$ 必有解"], answerIndex: 2, sol: "零点定理只保证至少有一个零点。选 C。" }
    ],
    practice: [
      { id: "u2-p1", subskill: "连续求参", badge: "23-24 A卷 #2", title: "洛必达求连续参数", stem: "设 $f(x)=\\begin{cases} \\frac{g(x)-\\cos x}{x}, & x\\ne 0 \\\\ a, & x=0 \\end{cases}$，$g(0)=1,g'(0)=2$，求使 $f$ 在 $0$ 连续的 $a$。", hint: "令 $a=\\lim_{x\\to 0}\\frac{g(x)-\\cos x}{x}$。", sol: ["洛必达一次得 $g'(0)+\\sin 0 = 2$。"] },
      { id: "u2-p2", subskill: "连续求参", badge: "高频加练", title: "分段函数连续性", stem: "已知 $f(x)=\\begin{cases} \\frac{e^{2x}-1}{x}, & x>0 \\\\ a+\\cos x, & x\\le 0 \\end{cases}$ 在 $x=0$ 连续，求 $a$。", hint: "左右极限相等。", sol: ["右极限 $=2$，左极限 $=a+1$，故 $a=1$。"] },
      { id: "u2-p3", subskill: "连续求参", badge: "高频加练", title: "双参数分段连续", stem: "设 $f(x)=\\begin{cases} x^2+a, & x<1 \\\\ 3, & x=1 \\\\ bx+1, & x>1 \\end{cases}$ 在 $x=1$ 连续，求 $a,b$。", hint: "左极限=右极限=函数值 3。", sol: ["$1+a=3,\\ b+1=3 \\implies a=2, b=2$。"] },
      { id: "u2-p4", subskill: "连续求参", badge: "高频加练", title: "补充定义使连续", stem: "函数 $f(x)=\\frac{\\ln(1+3x)}{\\sin 2x}$ 在 $x=0$ 补充定义 $f(0)=$ 多少时连续？", hint: "求极限 $\\lim_{x\\to 0}f(x)$。", sol: ["$\\lim_{x\\to 0}\\frac{3x}{2x} = \\frac{3}{2}$。"] },
      { id: "u2-p5", subskill: "连续求参", badge: "高频加练", title: "连续性反求极限常数", stem: "若 $f(x)=\\begin{cases} \\frac{\\sin ax}{x}, & x\\ne 0 \\\\ 5, & x=0 \\end{cases}$ 连续，求 $a$。", hint: "右式极限等于 $a$。", sol: ["$a=5$。"] },
      { id: "u2-p6", subskill: "间断点分类", badge: "24-25 A卷 #12", title: "分式间断点大题", stem: "写出 $f(x)=\\frac{x^2-4}{x^2-5x+6}$ 的间断点并判断类型。", hint: "分解分母为 $(x-2)(x-3)$。", sol: ["$x=2$ 可去间断点（极限 $-4$）；$x=3$ 无穷间断点（极限 $\\infty$）。"] },
      { id: "u2-p7", subskill: "间断点分类", badge: "23-24 A卷 #3", title: "由可去间断点定参数", stem: "若 $x=1$ 是 $f(x)=\\frac{e^x-a}{x(x-1)}$ 的可去间断点，求 $a$。", hint: "分子在 $x=1$ 必须为 $0$。", sol: ["$e^1-a=0 \\implies a=e$。"] },
      { id: "u2-p8", subskill: "间断点分类", badge: "高频加练", title: "含 e^(1/x) 间断点", stem: "求 $f(x)=e^{\\frac{1}{x}}$ 在 $x=0$ 处的间断点类型。", hint: "分别求 $x\\to 0^+$ 和 $x\\to 0^-$。", sol: ["$x\\to 0^+$ 时趋于 $+\\infty$，$x\\to 0^-$ 时趋于 $0$，为第二类无穷间断点。"] },
      { id: "u2-p9", subskill: "间断点分类", badge: "高频加练", title: "含 arctan(1/x) 间断点", stem: "求 $f(x)=\\arctan\\frac{1}{x}$ 在 $x=0$ 处的间断点类型。", hint: "回忆 $\\arctan(\\pm\\infty)=\\pm\\frac{\\pi}{2}$。", sol: ["左极限 $-\\frac{\\pi}{2}$，右极限 $+\\frac{\\pi}{2}$，为第一类跳跃间断点。"] },
      { id: "u2-p10", subskill: "间断点分类", badge: "高频加练", title: "震荡间断点识别", stem: "求 $f(x)=\\sin\\frac{1}{x}$ 在 $x=0$ 处的间断点类型。", hint: "$x\\to 0$ 时值在 $[-1,1]$ 之间无限次震荡。", sol: ["第二类振荡间断点。"] },
      { id: "u2-p11", subskill: "连续与可导", badge: "24-25 A卷 #3", title: "分段左右导数", stem: "判断 $f(x)=\\begin{cases} \\frac{1}{2}x^2, & x<1 \\\\ x, & x\\ge 1 \\end{cases}$ 在 $x=1$ 处的左右导数。", hint: "先看连不连续！", sol: ["左极限 $\\frac{1}{2}\\ne f(1)=1$，左导数不存在；右导数为 $1$。"] },
      { id: "u2-p12", subskill: "连续与可导", badge: "高频加练", title: "分段函数在分界点可导求参", stem: "设 $f(x)=\\begin{cases} x^2, & x\\le 1 \\\\ ax+b, & x>1 \\end{cases}$ 在 $x=1$ 处可导，求 $a,b$。", hint: "既要连续（$1=a+b$），又要左右导数相等（$2=a$）。", sol: ["由连续得 $a+b=1$；由左导数 $2$ 等于右导数 $a$ 得 $a=2, b=-1$。"] },
      { id: "u2-p13", subskill: "连续与可导", badge: "高频加练", title: "绝对值乘积的可导性", stem: "判断 $f(x)=x|x|$ 在 $x=0$ 处是否可导。", hint: "用导数定义 $\\lim_{x\\to 0}\\frac{x|x|-0}{x}$。", sol: ["$\\lim_{x\\to 0}|x|=0$，左右导数均为 $0$，故可导且 $f'(0)=0$！"] },
      { id: "u2-p14", subskill: "连续与可导", badge: "高频加练", title: "高阶乘积的可导性", stem: "讨论 $f(x)=(x-1)|x^2-1|$ 在 $x=1$ 和 $x=-1$ 的可导性。", hint: "看 $(x-1)$ 是否出现两次变成 $(x-1)^2$。", sol: ["$x=1$ 处含 $(x-1)^2$ 因子，可导；$x=-1$ 处只含一次 $(x+1)$，不可导。"] },
      { id: "u2-p15", subskill: "连续与可导", badge: "高频加练", title: "震荡函数乘以 x^2 的可导性", stem: "判断 $f(x)=\\begin{cases} x^2\\sin\\frac{1}{x}, & x\\ne 0 \\\\ 0, & x=0 \\end{cases}$ 在 $x=0$ 处是否可导。", hint: "用定义算 $\\lim_{x\\to 0} x\\sin\\frac{1}{x}$。", sol: ["无穷小乘有界函数 $=0$，故在 $x=0$ 可导且 $f'(0)=0$。"] },
      { id: "u2-p16", subskill: "零点定理", badge: "高频加练", title: "证明方程根的存在性", stem: "证明 $x\\cdot 2^x = 1$ 在 $(0,1)$ 内至少有一实根。", hint: "移项构造函数 $f(x)=x\\cdot 2^x - 1$。", sol: ["$f(0)=-1<0,\\ f(1)=1>0$，由零点定理在 $(0,1)$ 内至少有一根。"] },
      { id: "u2-p17", subskill: "零点定理", badge: "高频加练", title: "证明存在不动点", stem: "设 $f(x)$ 在 $[0,1]$ 连续且 $0\\le f(x)\\le 1$，证明至少存在 $\\xi\\in[0,1]$ 使 $f(\\xi)=\\xi$。", hint: "构造 $F(x)=f(x)-x$，验证端点符号。", sol: ["若 $f(0)=0$ 或 $f(1)=1$ 结论成立；否则 $F(0)=f(0)>0,\\ F(1)=f(1)-1<0$，由零点定理得证。"] },
      { id: "u2-p18", subskill: "零点定理", badge: "高频加练", title: "介值定理基础应用", stem: "设 $f\\in C[a,b]$，证明至少存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\frac{f(a)+2f(b)}{3}$。", hint: "利用介值定理，介于最小值与最大值之间即可。", sol: ["$\\frac{f(a)+2f(b)}{3}$ 介于 $f(a)$ 与 $f(b)$ 之间，由闭区间连续函数介值定理得证。"] },
      { id: "u2-p19", subskill: "零点定理", badge: "高频加练", title: "唯一实根证明", stem: "证明 $x^3 + 3x - 1 = 0$ 有且仅有一个实根。", hint: "零点定理证存在性，求导 $f'(x)>0$ 证唯一性。", sol: ["$f(0)=-1<0, f(1)=3>0$ 证至少一根；又 $f'(x)=3x^2+3>0$ 严格递增，故至多一根。"] },
      { id: "u2-p20", subskill: "零点定理", badge: "高频加练", title: "区间对称零点存在", stem: "设 $f\\in C[0,2]$ 且 $f(0)=f(2)$，证至少存在 $\\xi\\in[0,1]$ 使 $f(\\xi)=f(\\xi+1)$。", hint: "构造 $F(x)=f(x)-f(x+1)$ 在 $[0,1]$ 上考察 $F(0)$ 和 $F(1)$。", sol: ["$F(0)=f(0)-f(1)$，$F(1)=f(1)-f(2)=f(1)-f(0)=-F(0)$，若不为 $0$ 则异号，由零点定理得证。"] }
    ]
  },
  {
    id: "u3",
    num: 3,
    title: "Unit 3：导数计算、参数方程与曲率",
    subtitle: "复合/隐函数求导 · 参数方程求导 · 高阶导数 · 切线法线与曲率",
    subskills: ["复合与隐函数求导", "参数方程求导", "高阶导数", "切法线与曲率"],
    lessons: [
      {
        title: "考点 1：参数方程求导与二阶导模板",
        body: "对于 $\\begin{cases} x=x(t) \\\\ y=y(t) \\end{cases}$：一阶导 $\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}$；二阶导 $\\frac{d^2y}{dx^2}=\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)\\cdot\\frac{1}{x'(t)}$。",
        examples: [
          {
            stem: "【例1】$\\begin{cases} x=2\\cos t \\\\ y=5\\sin t \\end{cases}$，求 $\\frac{d^2y}{dx^2}$（24-25 A卷）",
            steps: "$\\frac{dy}{dx}=\\frac{5\\cos t}{-2\\sin t}=-\\frac{5}{2}\\cot t$；二阶导 $=\\frac{-\\frac{5}{2}(-\\csc^2 t)}{-2\\sin t}=-\\frac{5}{4\\sin^3 t}$。"
          }
        ],
        pitfall: "二阶导数分子对 $t$ 求导完后，<strong>一定记得再除以 $x'(t)$</strong>！"
      },
      {
        title: "考点 2：高阶导数与曲率公式",
        body: "① 分式高阶导数公式：$\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^n n!}{(x+a)^{n+1}}$；② 曲率公式：$K = \\frac{|y''|}{(1+y'^2)^{3/2}}$。",
        examples: [
          {
            stem: "【例2】求曲线 $y=e^x\\sin x$ 在 $(0,0)$ 处的曲率（25-26 A卷）",
            steps: "$y'=e^x(\\sin x+\\cos x)\\implies y'(0)=1$；$y''=2e^x\\cos x\\implies y''(0)=2$。代入得 $K=\\frac{2}{(1+1)^{3/2}}=\\frac{\\sqrt{2}}{2}$。"
          }
        ],
        pitfall: "曲率分母是 $(1+y'^2)$ 的 $\\frac{3}{2}$ 次方，不是 $2$ 次方！"
      }
    ],
    assessment: [
      { id: "u3-a1", subskill: "复合与隐函数求导", stem: "设 $y=f^2(\\sin x)$，则 $\\mathrm{d}y=$（ ）。", options: ["A. $2f(\\sin x)f'(\\sin x)\\mathrm{d}x$", "B. $2f(\\sin x)f'(\\sin x)\\cos x\\,\\mathrm{d}x$", "C. $f^2(\\sin x)\\cos x\\mathrm{d}x$", "D. $2f'(\\sin x)\\cos x\\mathrm{d}x$"], answerIndex: 1, sol: "链式求导乘以 $\\cos x$。选 B。" },
      { id: "u3-a2", subskill: "复合与隐函数求导", stem: "设 $y=\\ln(\\cos x)$，则 $y'=$（ ）。", options: ["A. $\\tan x$", "B. $-\\tan x$", "C. $\\cot x$", "D. $-\\cot x$"], answerIndex: 1, sol: "$\\frac{-\\sin x}{\\cos x} = -\\tan x$。选 B。" },
      { id: "u3-a3", subskill: "复合与隐函数求导", stem: "由 $e^y + xy - e = 0$ 确定隐函数 $y(x)$，则 $y'(0)=$（ ）。", options: ["A. $0$", "B. $-\\frac{1}{e}$", "C. $\\frac{1}{e}$", "D. $-1$"], answerIndex: 1, sol: "$x=0$ 时 $y=1$；求导得 $e^y y'+y+xy'=0\\implies e y'(0)+1=0\\implies y'(0)=-\\frac{1}{e}$。选 B。" },
      { id: "u3-a4", subskill: "参数方程求导", stem: "已知 $\\begin{cases} x=t^2+1 \\\\ y=t^3 \\end{cases}$，则 $t=1$ 时 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=$（ ）。", options: ["A. $\\frac{3}{2}$", "B. $\\frac{2}{3}$", "C. $3$", "D. $2$"], answerIndex: 0, sol: "$\\frac{3t^2}{2t}=\\frac{3}{2}t$，代入 $t=1$ 得 $\\frac{3}{2}$。选 A。" },
      { id: "u3-a5", subskill: "参数方程求导", stem: "已知 $\\begin{cases} x=\\cos(2t)+4t \\\\ y=\\ln(2+t) \\end{cases}$，则 $\\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{t=0}=$（ ）。", options: ["A. $\\frac{1}{4}$", "B. $\\frac{1}{8}$", "C. $\\frac{1}{2}$", "D. $1$"], answerIndex: 1, sol: "$\\frac{1/(2+0)}{4-2\\sin 0}=\\frac{1}{8}$。选 B。" },
      { id: "u3-a6", subskill: "高阶导数", stem: "设 $y=\\frac{1}{x+10}$，则 $y^{(n)}=$（ ）。", options: ["A. $\\frac{(-1)^n n!}{(x+10)^{n+1}}$", "B. $\\frac{n!}{(x+10)^{n+1}}$", "C. $\\frac{(-1)^{n-1} n!}{(x+10)^n}$", "D. $\\frac{(-1)^n}{(x+10)^{n+1}}$"], answerIndex: 0, sol: "套公式 $\\frac{(-1)^n n!}{(x+10)^{n+1}}$。选 A。" },
      { id: "u3-a7", subskill: "高阶导数", stem: "设 $y=e^{2x}$，则 $y^{(5)}=$（ ）。", options: ["A. $2e^{2x}$", "B. $16e^{2x}$", "C. $32e^{2x}$", "D. $10e^{2x}$"], answerIndex: 2, sol: "$2^5 e^{2x} = 32e^{2x}$。选 C。" },
      { id: "u3-a8", subskill: "切法线与曲率", stem: "曲线 $y=e^x+2x$ 在点 $(0,1)$ 处的法线斜率为（ ）。", options: ["A. $3$", "B. $-3$", "C. $\\frac{1}{3}$", "D. $-\\frac{1}{3}$"], answerIndex: 3, sol: "$y'(0)=3$，法线斜率为 $-\\frac{1}{3}$。选 D。" },
      { id: "u3-a9", subskill: "切法线与曲率", stem: "抛物线 $y=x^2-4x+3$ 在其顶点处的曲率为（ ）。", options: ["A. $1$", "B. $2$", "C. $\\frac{1}{2}$", "D. $4$"], answerIndex: 1, sol: "顶点 $x=2$ 处 $y'=0,\\ y''=2$，故 $K=\\frac{2}{(1+0)^{3/2}}=2$。选 B。" },
      { id: "u3-a10", subskill: "切法线与曲率", stem: "曲线 $y=e^x\\sin x$ 在 $(0,0)$ 点处的曲率为（ ）。", options: ["A. $\\frac{\\sqrt{2}}{2}$", "B. $\\sqrt{2}$", "C. $2$", "D. $1$"], answerIndex: 0, sol: "$y'(0)=1,y''(0)=2\\implies K=\\frac{2}{2\\sqrt{2}}=\\frac{\\sqrt{2}}{2}$。选 A。" }
    ],
    practice: [
      { id: "u3-p1", subskill: "复合与隐函数求导", badge: "高频加练", title: "对数求导法（幂指函数）", stem: "求 $y = x^{\\sin x}\\ (x>0)$ 的导数 $y'$。", hint: "两边取自然对数 $\\ln y = \\sin x \\ln x$ 再求导。", sol: ["$\\frac{y'}{y} = \\cos x\\ln x + \\frac{\\sin x}{x} \\implies y' = x^{\\sin x}(\\cos x\\ln x + \\frac{\\sin x}{x})$。"] },
      { id: "u3-p2", subskill: "复合与隐函数求导", badge: "高频加练", title: "隐函数求二阶导", stem: "已知 $y = x + \\ln y$，求 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。", hint: "先求 $y' = \\frac{y}{y-1}$，再求导并把 $y'$ 代回。", sol: ["$y'=1+\\frac{y'}{y}\\implies y'=\\frac{y}{y-1}$；再求导得 $y''=\\frac{y'(y-1)-y y'}{(y-1)^2} = \\frac{-y}{(y-1)^3}$。"] },
      { id: "u3-p3", subskill: "复合与隐函数求导", badge: "高频加练", title: "反三角复合求导", stem: "求 $y = \\arctan\\sqrt{x^2-1}$ 的导数。", hint: "记住 $(\\arctan u)'=\\frac{u'}{1+u^2}$。", sol: ["$y' = \\frac{1}{1+(x^2-1)}\\cdot\\frac{x}{\\sqrt{x^2-1}} = \\frac{1}{x\\sqrt{x^2-1}}$。"] },
      { id: "u3-p4", subskill: "复合与隐函数求导", badge: "高频加练", title: "连乘函数对数求导", stem: "求 $y = \\sqrt{\\frac{(x-1)(x-2)}{x-3}}$ 的导数。", hint: "先取 $\\ln y = \\frac{1}{2}[\\ln(x-1)+\\ln(x-2)-\\ln(x-3)]$。", sol: ["$y' = \\frac{1}{2}y\\left(\\frac{1}{x-1}+\\frac{1}{x-2}-\\frac{1}{x-3}\\right)$。"] },
      { id: "u3-p5", subskill: "复合与隐函数求导", badge: "高频加练", title: "反函数求导", stem: "已知 $y=x+e^x$，求其反函数 $x=f(y)$ 在 $y=1$ 处的导数 $\\left.\\frac{\\mathrm{d}x}{\\mathrm{d}y}\\right|_{y=1}$。", hint: "$y=1$ 对应 $x=0$，反函数导数等于原函数导数的倒数。", sol: ["$y'(0)=1+e^0=2$，故反函数导数为 $\\frac{1}{2}$。"] },
      { id: "u3-p6", subskill: "参数方程求导", badge: "24-25 A卷 #13", title: "参数方程二阶导", stem: "求 $\\begin{cases} x=2\\cos t \\\\ y=5\\sin t \\end{cases}$ 的二阶导数 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。", hint: "套模板再除以 $x'(t)=-2\\sin t$。", sol: ["$\\frac{dy}{dx}=-\\frac{5}{2}\\cot t$；$\\frac{d^2y}{dx^2}=-\\frac{5}{4\\sin^3 t}$。"] },
      { id: "u3-p7", subskill: "参数方程求导", badge: "25-26 A卷 #13", title: "参数方程在 t=0 导数值", stem: "求 $\\begin{cases} x=\\cos(2t)+4t \\\\ y=\\ln(2+t) \\end{cases}$ 在 $t=0$ 处的一二阶导。", hint: "$x'(0)=4, y'(0)=\\frac{1}{2}$。", sol: ["$\\left.\\frac{dy}{dx}\\right|_{t=0}=\\frac{1}{8}$，$\left.\\frac{d^2y}{dx^2}\\right|_{t=0}=\\frac{1}{64}$。"] },
      { id: "u3-p8", subskill: "参数方程求导", badge: "高频加练", title: "摆线求一二阶导", stem: "求摆线 $\\begin{cases} x=a(t-\\sin t) \\\\ y=a(1-\\cos t) \\end{cases}$ 的 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 和 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。", hint: "用半角公式化简 $\\frac{\\sin t}{1-\\cos t}=\\cot\\frac{t}{2}$。", sol: ["$\\frac{dy}{dx}=\\cot\\frac{t}{2}$；$\\frac{d^2y}{dx^2} = \\frac{-\\frac{1}{2}\\csc^2\\frac{t}{2}}{a(1-\\cos t)} = -\\frac{1}{4a\\sin^4\\frac{t}{2}}$。"] },
      { id: "u3-p9", subskill: "参数方程求导", badge: "高频加练", title: "指数参数方程二阶导", stem: "求 $\\begin{cases} x=e^t\\cos t \\\\ y=e^t\\sin t \\end{cases}$ 在 $t=0$ 处的 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。", hint: "$x'(t)=e^t(\\cos t-\\sin t),\\ y'(t)=e^t(\\sin t+\\cos t)$。", sol: ["$\\frac{dy}{dx}=\\frac{\\sin t+\\cos t}{\\cos t-\\sin t}$，$t=0$ 时 $y'_t$ 导数为 $2$，$x'(0)=1$，故二阶导 $=2$。"] },
      { id: "u3-p10", subskill: "参数方程求导", badge: "高频加练", title: "多项式参数方程二阶导", stem: "求 $\\begin{cases} x=t^2+2t \\\\ y=t^3-3t \\end{cases}$ 在 $t=1$ 处的二阶导数。", hint: "$x'(t)=2t+2$。", sol: ["$\\frac{dy}{dx}=\\frac{3t^2-3}{2(t+1)}=\\frac{3}{2}(t-1)$，再对 $t$ 求导除以 $2(t+1)$ 得 $\\frac{3}{4(t+1)}$，$t=1$ 时为 $\\frac{3}{8}$。"] },
      { id: "u3-p11", subskill: "高阶导数", badge: "25-26 A卷 #12", title: "分式 n 阶导数", stem: "设 $y=\\frac{1}{x+10}$，求 $y^{(n)}$。", hint: "找前 3 阶规律。", sol: ["$y^{(n)} = \\frac{(-1)^n n!}{(x+10)^{n+1}}$。"] },
      { id: "u3-p12", subskill: "高阶导数", badge: "高频加练", title: "三角函数 n 阶导数", stem: "求 $y=\\sin 2x$ 的 $n$ 阶导数 $y^{(n)}$。", hint: "每次求导相位加 $\\frac{\\pi}{2}$ 并乘以 $2$。", sol: ["$y^{(n)} = 2^n\\sin\\left(2x + \\frac{n\\pi}{2}\\right)$。"] },
      { id: "u3-p13", subskill: "高阶导数", badge: "高频加练", title: "对数函数 n 阶导数", stem: "求 $y=\\ln(1+x)$ 的 $n$ 阶导数。", hint: "$y'=\\frac{1}{1+x}$，用分式的 $(n-1)$ 阶导数！", sol: ["$y^{(n)} = \\frac{(-1)^{n-1}(n-1)!}{(1+x)^n}$。"] },
      { id: "u3-p14", subskill: "高阶导数", badge: "高频加练", title: "莱布尼茨公式求高阶导", stem: "设 $y=x^2 e^{2x}$，求 $y^{(10)}$。", hint: "莱布尼茨公式中 $x^2$ 求导超过 2 阶就全为 $0$，只需算 3 项！", sol: ["$C_{10}^0 x^2 (2^{10}e^{2x}) + C_{10}^1 (2x)(2^9 e^{2x}) + C_{10}^2 (2)(2^8 e^{2x}) = 2^{10}e^{2x}(x^2+10x+\\frac{45}{2})$。"] },
      { id: "u3-p15", subskill: "高阶导数", badge: "高频加练", title: "拆项求分式 n 阶导", stem: "求 $y=\\frac{1}{x^2-1}$ 的 $n$ 阶导数。", hint: "先裂项成 $\\frac{1}{2}(\\frac{1}{x-1}-\\frac{1}{x+1})$！", sol: ["$y^{(n)} = \\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]$。"] },
      { id: "u3-p16", subskill: "切法线与曲率", badge: "23-24 A卷 #14", title: "参数方程切线与法线", stem: "求 $\\begin{cases} x=\\cos t+\\cos^2 t \\\\ y=1+\\sin t \\end{cases}$ 在 $t=\\frac{\\pi}{4}$ 处的切线与法线方程。", hint: "先算点坐标与斜率 $k=1-\\sqrt{2}$。", sol: ["切线：$y-\\frac{2+\\sqrt{2}}{2}=(1-\\sqrt{2})(x-\\frac{1+\\sqrt{2}}{2})$；法线斜率 $1+\\sqrt{2}$。"] },
      { id: "u3-p17", subskill: "切法线与曲率", badge: "高频加练", title: "隐函数求切线方程", stem: "求椭圆 $x^2+2y^2=3$ 在点 $(1,1)$ 处的切线方程。", hint: "两边求导 $2x+4yy'=0$。", sol: ["代入 $(1,1)$ 得 $y'=-\\frac{1}{2}$，切线：$y-1=-\\frac{1}{2}(x-1)$，即 $x+2y-3=0$。"] },
      { id: "u3-p18", subskill: "切法线与曲率", badge: "高频加练", title: "公切线问题", stem: "求曲线 $y=\\ln x$ 上切线平行于直线 $y=x+1$ 的点。", hint: "切线斜率等于 $1$。", sol: ["$y'=\\frac{1}{x}=1 \\implies x=1$，点为 $(1,0)$。"] },
      { id: "u3-p19", subskill: "切法线与曲率", badge: "23-24 A卷 #9", title: "抛物线顶点曲率", stem: "求抛物线 $y=x^2-4x+3$ 在其顶点处的曲率。", hint: "顶点处 $y'=0$。", sol: ["$y'=2x-4=0\\implies x=2$，$y''=2$，$K=2$。"] },
      { id: "u3-p20", subskill: "切法线与曲率", badge: "高频加练", title: "对数曲线最大曲率", stem: "求曲线 $y=\\ln x$ 在点 $(1,0)$ 处的曲率及曲率半径。", hint: "$R=\\frac{1}{K}$。", sol: ["$y'(1)=1,\\ y''(1)=-1$，$K=\\frac{1}{2\\sqrt{2}}=\\frac{\\sqrt{2}}{4}$，曲率半径 $R=2\\sqrt{2}$。"] }
    ]
  }
];
