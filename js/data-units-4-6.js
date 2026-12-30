window.UNITS_PART2 = [
  {
    id: "u4",
    num: 4,
    title: "Unit 4：导数应用（单调/极值/凹凸/渐近线）",
    subtitle: "单调与极值 · 最值应用 · 凹凸与拐点 · 曲线渐近线",
    subskills: ["单调与极值", "最值应用", "凹凸与拐点", "曲线渐近线"],
    lessons: [
      {
        title: "考点 1：一阶导数与单调性/极值",
        body: "① 求定义域；② 算 $y'$，找<strong>驻点</strong>（$y'=0$）和<strong>不可导点</strong>；③ 划分区间判 $y'$ 正负（$y'>0$ 增，$y'<0$ 减）；④ 左增右减为极大值，左减右增为极小值。",
        examples: [
          {
            stem: "【例1】求 $y=x^5-5x$ 的单调区间与极值点（25-26 A卷）",
            steps: "$y'=5(x^2+1)(x-1)(x+1)$，驻点 $x=\\pm 1$。$(-\\infty,-1),(1,+\\infty)$ 递增，$(-1,1)$ 递减；极大值点 $x=-1$，极小值点 $x=1$。"
          }
        ],
        pitfall: "不可导点（如 $x=0$ 对 $y=|x|$）也可能是极值点！找分界点时别漏掉分母为 $0$ 或无定义点。"
      },
      {
        title: "考点 2：二阶导数与凹凸/拐点",
        body: "① 算 $y''$，找 $y''=0$ 或不存在的点；② 判 $y''$ 正负（$y''>0$ 凹，$y''<0$ 凸）；③ 左右凹凸性改变的点是拐点，<strong>拐点必须写成坐标 $(x_0, y_0)$</strong>！",
        examples: [
          {
            stem: "【例2】求 $y=x^4-2x^3-12x^2+20$ 的凹凸区间与拐点（23-24 A卷）",
            steps: "$y''=12(x-2)(x+1)=0\\implies x=-1,2$。凹区间 $(-\\infty,-1],[2,+\\infty)$，凸区间 $[-1,2]$；拐点 $(-1,11),(2,-28)$。"
          }
        ],
        pitfall: "极值点通常写 $x=x_0$，而拐点必须写二维坐标 $(x_0, y_0)$！"
      },
      {
        title: "考点 3：三类渐近线求法",
        body: "① <strong>垂直渐近线</strong>：分母为 $0$ 且极限为 $\\infty$ 的直线 $x=a$；② <strong>水平渐近线</strong>：$\\lim_{x\\to\\infty}f(x)=b$ 则 $y=b$；③ <strong>斜渐近线</strong>：$k=\\lim_{x\\to\\infty}\\frac{f(x)}{x}$，$b=\\lim_{x\\to\\infty}[f(x)-kx]$，则 $y=kx+b$。",
        examples: [
          {
            stem: "【例3】求 $y=x-\\frac{1}{x}\\ln x$ 的斜渐近线（23-24 A卷）",
            steps: "$k=\\lim_{x\\to+\\infty}(1-\\frac{\\ln x}{x^2})=1$，$b=\\lim_{x\\to+\\infty}(-\\frac{\\ln x}{x})=0$，故斜渐近线为 $y=x$。"
          }
        ],
        pitfall: "如果存在水平渐近线（即 $k=0$），在同一侧（$+\\infty$ 或 $-\\infty$）就不会再有斜渐近线。"
      }
    ],
    assessment: [
      { id: "u4-a1", subskill: "单调与极值", stem: "函数 $y=x^3-3x$ 的极小值点是（ ）。", options: ["A. $x=-1$", "B. $x=1$", "C. $x=0$", "D. $x=3$"], answerIndex: 1, sol: "$y'=3(x^2-1)$，$x=1$ 左负右正，为极小值点。选 B。" },
      { id: "u4-a2", subskill: "单调与极值", stem: "函数 $y=x e^{-x}$ 的单调递增区间是（ ）。", options: ["A. $(-\\infty, 1)$", "B. $(1, +\\infty)$", "C. $(-\\infty, 0)$", "D. $(0, +\\infty)$"], answerIndex: 0, sol: "$y'=(1-x)e^{-x}>0 \\implies x<1$。选 A。" },
      { id: "u4-a3", subskill: "单调与极值", stem: "若 $f'(x_0)=0$ 且 $f''(x_0)<0$，则 $x_0$ 是 $f(x)$ 的（ ）。", options: ["A. 极小值点", "B. 极大值点", "C. 拐点", "D. 无法确定"], answerIndex: 1, sol: "二阶导数判别法：$f''(x_0)<0$ 为极大值点。选 B。" },
      { id: "u4-a4", subskill: "最值应用", stem: "函数 $y=x^2-2x+3$ 在 $[0,3]$ 上的最大值是（ ）。", options: ["A. $2$", "B. $3$", "C. $6$", "D. $5$"], answerIndex: 2, sol: "比较 $y(0)=3, y(1)=2, y(3)=6$，最大为 $6$。选 C。" },
      { id: "u4-a5", subskill: "最值应用", stem: "把长为 $L$ 的铁丝围成矩形，最大面积是（ ）。", options: ["A. $\\frac{L^2}{4}$", "B. $\\frac{L^2}{8}$", "C. $\\frac{L^2}{16}$", "D. $\\frac{L^2}{2}$"], answerIndex: 2, sol: "正方形面积最大，边长 $\\frac{L}{4}$，面积 $\\frac{L^2}{16}$。选 C。" },
      { id: "u4-a6", subskill: "凹凸与拐点", stem: "曲线 $y=x^3+3x^2+x+1$ 的拐点为（ ）。", options: ["A. $(1,6)$", "B. $(-1,2)$", "C. $(-1,0)$", "D. $(0,1)$"], answerIndex: 1, sol: "$y''=6x+6=0\\implies x=-1,\\ y(-1)=2$。选 B。" },
      { id: "u4-a7", subskill: "凹凸与拐点", stem: "曲线 $y=e^{-x^2}$ 的凹区间（$y''>0$）条件是（ ）。", options: ["A. $|x|>\\frac{\\sqrt{2}}{2}$", "B. $|x|<\\frac{\\sqrt{2}}{2}$", "C. $x>0$", "D. $x<0$"], answerIndex: 0, sol: "$y''=2e^{-x^2}(2x^2-1)>0 \\implies |x|>\\frac{\\sqrt{2}}{2}$。选 A。" },
      { id: "u4-a8", subskill: "凹凸与拐点", stem: "若 $(x_0, f(x_0))$ 是曲线的拐点且二阶导连续，则必有（ ）。", options: ["A. $f'(x_0)=0$", "B. $f''(x_0)=0$", "C. $f(x_0)=0$", "D. $f'''(x_0)=0$"], answerIndex: 1, sol: "二阶可导的拐点处必有 $f''(x_0)=0$。选 B。" },
      { id: "u4-a9", subskill: "曲线渐近线", stem: "曲线 $y=x-\\frac{1}{x}\\ln x$ 的斜渐近线为（ ）。", options: ["A. $y=x$", "B. $y=x+1$", "C. $y=x-1$", "D. 无斜渐近线"], answerIndex: 0, sol: "$k=1,\\ b=0$，斜渐近线 $y=x$。选 A。" },
      { id: "u4-a10", subskill: "曲线渐近线", stem: "曲线 $y=\\frac{x^2+1}{x-1}$ 的渐近线条数为（ ）。", options: ["A. $0$", "B. $1$", "C. $2$", "D. $3$"], answerIndex: 2, sol: "垂直渐近线 $x=1$，斜渐近线 $y=x+1$，共 2 条。选 C。" }
    ],
    practice: [
      { id: "u4-p1", subskill: "单调与极值", badge: "25-26 A卷 #14", title: "多项式单调与极值", stem: "求 $y=x^5-5x$ 的单调区间与极值点。", hint: "$y'=5(x^2+1)(x^2-1)$。", sol: ["增：$(-\\infty,-1),(1,+\\infty)$；减：$(-1,1)$；极值点 $x=\\pm 1$。"] },
      { id: "u4-p2", subskill: "单调与极值", badge: "高频加练", title: "含对数单调与极值", stem: "求 $f(x)=x - \\ln(1+x)$ 的单调区间与极值。", hint: "定义域 $x>-1$，$f'(x)=\\frac{x}{1+x}$。", sol: ["$(-1,0)$ 递减，$(0,+\\infty)$ 递增；极小值 $f(0)=0$。"] },
      { id: "u4-p3", subskill: "单调与极值", badge: "高频加练", title: "分式函数极值", stem: "求 $y=\\frac{x}{x^2+1}$ 的单调区间与极值。", hint: "$y'=\\frac{1-x^2}{(x^2+1)^2}$。", sol: ["减：$(-\\infty,-1),(1,+\\infty)$；增：$(-1,1)$；极小 $-\\frac{1}{2}$，极大 $\\frac{1}{2}$。"] },
      { id: "u4-p4", subskill: "单调与极值", badge: "高频加练", title: "含不可导点的极值", stem: "求 $y=(x^2-1)^{\\frac{2}{3}}$ 的极值。", hint: "$x=\\pm 1$ 是导数不存在点，也要检查左右符号！", sol: ["$y'=\\frac{4x}{3(x^2-1)^{1/3}}$，$x=0$ 极大值 $1$，$x=\\pm 1$ 极小值 $0$。"] },
      { id: "u4-p5", subskill: "单调与极值", badge: "高频加练", title: "三角函数单调与极值", stem: "求 $y=x+2\\cos x$ 在 $[0,2\\pi]$ 上的极值点。", hint: "$y'=1-2\\sin x=0$。", sol: ["$\\sin x=\\frac{1}{2}\\implies x=\\frac{\\pi}{6}$（极大），$x=\\frac{5\\pi}{6}$（极小）。"] },
      { id: "u4-p6", subskill: "最值应用", badge: "高频加练", title: "闭区间最值", stem: "求 $f(x)=2x^3-3x^2-12x+1$ 在 $[-2,4]$ 上的最值。", hint: "比较驻点 $x=-1,2$ 与端点 $x=-2,4$ 的函数值。", sol: ["$f(-2)=-3,f(-1)=8,f(2)=-19,f(4)=33$；最大 $33$，最小 $-19$。"] },
      { id: "u4-p7", subskill: "最值应用", badge: "高频加练", title: "无盖长方体最大容积", stem: "边长为 $a$ 的正方形铁皮四角剪去边长 $x$ 的小正方形折成无盖盒，何时容积最大？", hint: "$V(x)=x(a-2x)^2$，$x\\in(0,\\frac{a}{2})$。", sol: ["$V'(x)=(a-2x)(a-6x)=0\\implies x=\\frac{a}{6}$ 时最大容积 $\\frac{2}{27}a^3$。"] },
      { id: "u4-p8", subskill: "最值应用", badge: "高频加练", title: "圆柱表面积最小", stem: "容积为 $V$ 的圆柱形有盖铁桶，底面半径 $r$ 与高 $h$ 之比为何时用料最省？", hint: "$S=2\\pi r^2 + \\frac{2V}{r}$ 求导。", sol: ["$S'=4\\pi r - \\frac{2V}{r^2}=0\\implies V=2\\pi r^3 \\implies h=2r$（高等于直径）。"] },
      { id: "u4-p9", subskill: "最值应用", badge: "高频加练", title: "抛物线上最近点", stem: "求抛物线 $y=x^2$ 上距离点 $(0,2)$ 最近的点。", hint: "最小化距离平方 $D=x^2+(x^2-2)^2$。", sol: ["$D'=2x+4x(x^2-2)=2x(2x^2-3)=0\\implies x=\\pm\\sqrt{\\frac{3}{2}}$，最近点 $(\\pm\\frac{\\sqrt{6}}{2},\\frac{3}{2})$。"] },
      { id: "u4-p10", subskill: "最值应用", badge: "高频加练", title: "函数最小值求参数", stem: "已知 $f(x)=x^2-2ax+1$ 在 $[0,2]$ 上最小值为 $-3$，求 $a$。", hint: "分对称轴 $x=a$ 在左侧、中间、右侧讨论。", sol: ["当 $a\\in[0,2]$ 时 $f(a)=1-a^2=-3\\implies a=2$；若 $a>2$ 则 $f(2)=5-4a=-3\\implies a=2$。故 $a=2$。"] },
      { id: "u4-p11", subskill: "凹凸与拐点", badge: "23-24 A卷 #15", title: "四次多项式凹凸与拐点", stem: "求 $y=x^4-2x^3-12x^2+20$ 的凹凸区间与拐点。", hint: "$y''=12(x-2)(x+1)$。", sol: ["凹：$(-\\infty,-1],[2,+\\infty)$；凸：$[-1,2]$；拐点 $(-1,11),(2,-28)$。"] },
      { id: "u4-p12", subskill: "凹凸与拐点", badge: "24-25 A卷 #19", title: "含绝对值分式单调与凹凸", stem: "求 $f(x)=\\frac{x|x|}{1+x}$ 的单调区间及凹凸区间。", hint: "分 $x>0$ 和 $x\\le 0\\ (x\\ne -1)$ 讨论。", sol: ["增：$(-2,-1),(-1,+\\infty)$；减：$(-\\infty,-2)$；凹：$(-\\infty,-1),(0,+\\infty)$；凸：$(-1,0)$。"] },
      { id: "u4-p13", subskill: "凹凸与拐点", badge: "高频加练", title: "根式与多项式乘积拐点", stem: "求 $y=x\\sqrt[3]{x}$ 的凹凸区间与拐点。", hint: "$y=x^{4/3}$，$y''=\\frac{4}{9}x^{-2/3}$。", sol: ["$x\\ne 0$ 时 $y''>0$，故在 $(-\\infty,+\\infty)$ 上恒凹，无拐点！"] },
      { id: "u4-p14", subskill: "凹凸与拐点", badge: "高频加练", title: "对数曲线凹凸性", stem: "求 $y=\\ln(1+x^2)$ 的凹凸区间与拐点。", hint: "$y''=\\frac{2(1-x^2)}{(1+x^2)^2}$。", sol: ["凸：$(-\\infty,-1],[1,+\\infty)$；凹：$[-1,1]$；拐点 $(\\pm 1,\\ln 2)$。"] },
      { id: "u4-p15", subskill: "凹凸与拐点", badge: "高频加练", title: "确定参数使点为拐点", stem: "已知 $(1,3)$ 是 $y=ax^3+bx^2$ 的拐点，求 $a,b$。", hint: "$y(1)=3$ 且 $y''(1)=0$。", sol: ["$a+b=3,\\ 6a+2b=0 \\implies a=-\\frac{3}{2},\\ b=\\frac{9}{2}$。"] },
      { id: "u4-p16", subskill: "曲线渐近线", badge: "23-24 A卷 #6", title: "斜渐近线", stem: "求 $y=x-\\frac{1}{x}\\ln x$ 的斜渐近线。", hint: "算 $k=\\lim\\frac{y}{x}$ 与 $b=\\lim(y-kx)$。", sol: ["$k=1, b=0$，斜渐近线为 $y=x$。"] },
      { id: "u4-p17", subskill: "曲线渐近线", badge: "高频加练", title: "有理分式全部渐近线", stem: "求 $y=\\frac{x^3}{x^2-1}$ 的所有渐近线。", hint: "先找垂直渐近线，再算斜渐近线。", sol: ["垂直：$x=1, x=-1$；斜渐近线：$y=x$。"] },
      { id: "u4-p18", subskill: "曲线渐近线", badge: "高频加练", title: "含指数函数水平渐近线", stem: "求 $y=\\frac{e^x}{1+e^x}$ 的水平渐近线。", hint: "注意 $x\\to +\\infty$ 和 $x\\to -\\infty$ 极限不同！", sol: ["$x\\to +\\infty$ 得 $y=1$；$x\\to -\\infty$ 得 $y=0$，共两条水平渐近线。"] },
      { id: "u4-p19", subskill: "曲线渐近线", badge: "高频加练", title: "根式斜渐近线", stem: "求 $y=\\sqrt{x^2+2x}$ 在 $x\\to +\\infty$ 时的斜渐近线。", hint: "$k=1$，$b=\\lim_{x\\to+\\infty}(\\sqrt{x^2+2x}-x)$。", sol: ["$k=1,\\ b=1$，斜渐近线 $y=x+1$。"] },
      { id: "u4-p20", subskill: "曲线渐近线", badge: "高频加练", title: "arctan 渐近线", stem: "求 $y=x\\arctan x$ 在 $x\\to +\\infty$ 时的斜渐近线。", hint: "$k=\\frac{\\pi}{2}$，$b=\\lim_{x\\to+\\infty}x(\\arctan x - \\frac{\\pi}{2})$。", sol: ["$k=\\frac{\\pi}{2}$，$b=\\lim_{x\\to+\\infty}\\frac{-\\arctan(1/x)}{1/x}=-1$，故 $y=\\frac{\\pi}{2}x-1$。"] }
    ]
  },
  {
    id: "u5",
    num: 5,
    title: "Unit 5：不定积分（基本公式、凑微分与换元）",
    subtitle: "原函数概念 · 第一类换元（凑微分） · 根号与指数换元 · 有理分式裂项",
    subskills: ["原函数与概念", "第一类凑微分", "根号与指数换元", "有理分式裂项"],
    lessons: [
      {
        title: "考点 1：第一类换元法（凑微分）",
        body: "核心公式：$\\mathrm{d}[u(x)] = u'(x)\\,\\mathrm{d}x$。看到被积函数里既有内部函数 $u(x)$ 又有它的导数 $u'(x)$ 时，就把 $u'(x)\\mathrm{d}x$ 打包成 $\\mathrm{d}u$，直接套基本积分公式。",
        examples: [
          {
            stem: "【例1】求 $\\int \\frac{\\sqrt{\\ln(x+\\sqrt{1+x^2})+5}}{\\sqrt{1+x^2}}\\,\\mathrm{d}x$（课堂例18）",
            steps: "因为 $[\\ln(x+\\sqrt{1+x^2})+5]' = \\frac{1}{\\sqrt{1+x^2}}$，令 $u=\\ln(x+\\sqrt{1+x^2})+5$，原式 $=\\int u^{1/2}\\mathrm{d}u = \\frac{2}{3}u^{3/2}+C$。"
          }
        ],
        pitfall: "凑微分时如果差一个常数倍数（如 $\\mathrm{d}(2x)=2\\mathrm{d}x$），别忘了在积分号外面乘以倒数 $\\frac{1}{2}$！"
      },
      {
        title: "考点 2：第二类换元（去根号/去指数）与裂项",
        body: "① 看到 $\\sqrt{ax+b}$、$e^x$，直接设它等于 $t$，反解 $x$ 和 $\\mathrm{d}x$ 全部替换；② 看到分母是二次三项式（可分解为 $(x+a)(x+b)$），直接<strong>裂项</strong>拆成 $\\frac{A}{x+a}+\\frac{B}{x+b}$。",
        examples: [
          {
            stem: "【例2】求 $\\int \\frac{1}{x^2+3x+2}\\,\\mathrm{d}x$（25-26 A卷）",
            steps: "分母 $=(x+1)(x+2)$，裂项为 $\\frac{1}{x+1}-\\frac{1}{x+2}$，积分得 $\\ln|\\frac{x+1}{x+2}|+C$。"
          },
          {
            stem: "【例3】求 $\\int \\frac{\\mathrm{d}x}{(x+7)\\sqrt{x-2}}$（23-24 A卷）",
            steps: "令 $t=\\sqrt{x-2}$，则 $x=t^2+2,\\ \\mathrm{d}x=2t\\,\\mathrm{d}t$，原式 $=2\\int \\frac{\\mathrm{d}t}{9+t^2} = \\frac{2}{3}\\arctan\\frac{\\sqrt{x-2}}{3}+C$。"
          }
        ],
        pitfall: "不定积分换元后，<strong>最后一步必须把 $t$ 回代成 $x$</strong>，且别忘了加 $+C$！"
      }
    ],
    assessment: [
      { id: "u5-a1", subskill: "原函数与概念", stem: "若 $G'(x)=g(x)$，则 $\\int \\mathrm{d}G(x) = $（ ）。", options: ["A. $g(x)$", "B. $G(x)$", "C. $g(x)+C$", "D. $G(x)+C$"], answerIndex: 3, sol: "积分与微分互逆，加常数 $C$。选 D。" },
      { id: "u5-a2", subskill: "原函数与概念", stem: "已知 $f(x)$ 是连续的奇函数，则 $f(x)$ 的原函数一定是（ ）。", options: ["A. 奇函数", "B. 偶函数", "C. 非奇非偶", "D. 周期函数"], answerIndex: 1, sol: "连续奇函数的所有原函数均为偶函数。选 B。" },
      { id: "u5-a3", subskill: "第一类凑微分", stem: "$\\int 2x e^{x^2}\\,\\mathrm{d}x = $（ ）。", options: ["A. $e^{x^2}+C$", "B. $2e^{x^2}+C$", "C. $\\frac{1}{2}e^{x^2}+C$", "D. $x^2 e^{x^2}+C$"], answerIndex: 0, sol: "$2x\\mathrm{d}x=\\mathrm{d}(x^2)$，积分得 $e^{x^2}+C$。选 A。" },
      { id: "u5-a4", subskill: "第一类凑微分", stem: "$\\int \\frac{\\cos x}{1+\\sin^2 x}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\ln(1+\\sin^2 x)+C$", "B. $\\arctan(\\sin x)+C$", "C. $\\arcsin(\\sin x)+C$", "D. $-\\arctan(\\cos x)+C$"], answerIndex: 1, sol: "凑 $\\mathrm{d}(\\sin x)$ 套 $\\arctan$。选 B。" },
      { id: "u5-a5", subskill: "第一类凑微分", stem: "$\\int \\tan x\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\sec^2 x+C$", "B. $\\ln|\\cos x|+C$", "C. $-\\ln|\\cos x|+C$", "D. $\\ln|\\sin x|+C$"], answerIndex: 2, sol: "$\\int\\frac{\\sin x}{\\cos x}dx = -\\int\\frac{\\mathrm{d}(\\cos x)}{\\cos x} = -\\ln|\\cos x|+C$。选 C。" },
      { id: "u5-a6", subskill: "根号与指数换元", stem: "求 $\\int \\frac{\\mathrm{d}x}{1+\\sqrt{x}}$ 时，最合适的代换是（ ）。", options: ["A. $t=x^2$", "B. $t=\\sqrt{x}$", "C. $t=\\ln x$", "D. $t=1/x$"], answerIndex: 1, sol: "令 $t=\\sqrt{x}$ 去根号，则 $x=t^2,\\ \\mathrm{d}x=2t\\,\\mathrm{d}t$。选 B。" },
      { id: "u5-a7", subskill: "根号与指数换元", stem: "$\\int \\frac{e^x}{1+e^{2x}}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\ln(1+e^{2x})+C$", "B. $\\arctan(e^x)+C$", "C. $\\frac{1}{2}\\ln(1+e^{2x})+C$", "D. $e^x\\arctan(e^x)+C$"], answerIndex: 1, sol: "凑 $\\mathrm{d}(e^x)$ 得 $\\arctan(e^x)+C$。选 B。" },
      { id: "u5-a8", subskill: "有理分式裂项", stem: "$\\int \\frac{1}{x^2-1}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\ln|x^2-1|+C$", "B. $\\frac{1}{2}\\ln\\left|\\frac{x-1}{x+1}\\right|+C$", "C. $\\arctan x+C$", "D. $\\ln\\left|\\frac{x-1}{x+1}\\right|+C$"], answerIndex: 1, sol: "裂项 $\\frac{1}{2}(\\frac{1}{x-1}-\\frac{1}{x+1})$。选 B。" },
      { id: "u5-a9", subskill: "有理分式裂项", stem: "$\\int \\frac{1}{x(x+1)}\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\ln\\left|\\frac{x}{x+1}\\right|+C$", "B. $\\ln\\left|\\frac{x+1}{x}\\right|+C$", "C. $\\ln|x(x+1)|+C$", "D. $\\frac{1}{x}+C$"], answerIndex: 0, sol: "拆成 $\\frac{1}{x}-\\frac{1}{x+1}$，积分得 $\\ln|\\frac{x}{x+1}|+C$。选 A。" },
      { id: "u5-a10", subskill: "有理分式裂项", stem: "对 $\\int \\frac{x^2}{x+1}\\,\\mathrm{d}x$ 积分，第一步最好先（ ）。", options: ["A. 分部积分", "B. 拆分子 $x^2=(x^2-1)+1$ 化假分式为多项式加真分式", "C. 令 $x=\\tan t$", "D. 凑 $\\mathrm{d}(x^3)$"], answerIndex: 1, sol: "分子次数大于等于分母次数时，先多项式除法/拆分子降次！选 B。" }
    ],
    practice: [
      { id: "u5-p1", subskill: "原函数与概念", badge: "课堂例24", title: "绝对值分段积分", stem: "求 $\\int |x-1|\\,\\mathrm{d}x$。", hint: "在 $x=1$ 处令左右常数相等。", sol: ["$\\frac{1}{2}(x-1)|x-1|+C$。"] },
      { id: "u5-p2", subskill: "原函数与概念", badge: "课堂例25", title: "原函数方程", stem: "设 $F(x)$ 为 $f(x)$ 原函数，$F(0)=1$，$x\\ge 0$ 时 $f(x)F(x)=\\sin^2 2x,\\ F(x)\\ge 0$，求 $f(x)$。", hint: "$\\frac{1}{2}[F^2(x)]'=\\sin^2 2x$。", sol: ["$f(x)=\\frac{\\sin^2 2x}{\\sqrt{x-\\frac{1}{4}\\sin 4x+1}}$。"] },
      { id: "u5-p3", subskill: "原函数与概念", badge: "高频加练", title: "导数求原函数", stem: "已知曲线过点 $(1,2)$ 且任一点切线斜率为 $2x+1$，求曲线方程。", hint: "$y=\\int (2x+1)\\mathrm{d}x$ 再代 $(1,2)$。", sol: ["$y=x^2+x+C$，代入得 $C=0$，故 $y=x^2+x$。"] },
      { id: "u5-p4", subskill: "原函数与概念", badge: "高频加练", title: "符号函数原函数", stem: "求 $\\int \\frac{\\mathrm{d}}{\\mathrm{d}x}(x e^{-x^2})\\,\\mathrm{d}x$。", hint: "先求导再积分等于自身 $+C$。", sol: ["$x e^{-x^2} + C$。"] },
      { id: "u5-p5", subskill: "原函数与概念", badge: "高频加练", title: "利用导数验证原函数", stem: "求 $\\int \\frac{x^2}{x^2+1}\\,\\mathrm{d}x$。", hint: "分子写成 $(x^2+1)-1$。", sol: ["$\\int(1-\\frac{1}{x^2+1})\\mathrm{d}x = x - \\arctan x + C$。"] },
      { id: "u5-p6", subskill: "第一类凑微分", badge: "课堂例17", title: "指数比值凑微分", stem: "求 $\\int \\frac{2^x 3^x}{9^x+4^x}\\,\\mathrm{d}x$。", hint: "上下同除 $4^x$。", sol: ["$\\frac{1}{\\ln(3/2)}\\arctan(\\frac{3}{2})^x + C$。"] },
      { id: "u5-p7", subskill: "第一类凑微分", badge: "课堂例18", title: "对数根号凑微分", stem: "求 $\\int \\frac{\\sqrt{\\ln(x+\\sqrt{1+x^2})+5}}{\\sqrt{1+x^2}}\\,\\mathrm{d}x$。", hint: "凑 $\\mathrm{d}[\\ln(x+\\sqrt{1+x^2})+5]$。", sol: ["$\\frac{2}{3}[\\ln(x+\\sqrt{1+x^2})+5]^{\\frac{3}{2}}+C$。"] },
      { id: "u5-p8", subskill: "第一类凑微分", badge: "高频加练", title: "反三角导数凑微分", stem: "求 $\\int \\frac{\\arcsin x}{\\sqrt{1-x^2}}\\,\\mathrm{d}x$。", hint: "$\\frac{1}{\\sqrt{1-x^2}}\\mathrm{d}x = \\mathrm{d}(\\arcsin x)$。", sol: ["$\\frac{1}{2}(\\arcsin x)^2 + C$。"] },
      { id: "u5-p9", subskill: "第一类凑微分", badge: "高频加练", title: "对数倒数凑微分", stem: "求 $\\int \\frac{1}{x\\ln x}\\,\\mathrm{d}x$。", hint: "$\\frac{1}{x}\\mathrm{d}x = \\mathrm{d}(\\ln x)$。", sol: ["$\\ln|\\ln x| + C$。"] },
      { id: "u5-p10", subskill: "第一类凑微分", badge: "高频加练", title: "三角幂次凑微分", stem: "求 $\\int \\sin^3 x \\cos x\\,\\mathrm{d}x$。", hint: "$\\cos x\\,\\mathrm{d}x = \\mathrm{d}(\\sin x)$。", sol: ["$\\frac{1}{4}\\sin^4 x + C$。"] },
      { id: "u5-p11", subskill: "根号与指数换元", badge: "23-24 A卷 #12(1)", title: "分式根号换元", stem: "求 $\\int \\frac{\\mathrm{d}x}{(x+7)\\sqrt{x-2}}$。", hint: "令 $t=\\sqrt{x-2}$。", sol: ["$\\frac{2}{3}\\arctan\\frac{\\sqrt{x-2}}{3}+C$。"] },
      { id: "u5-p12", subskill: "根号与指数换元", badge: "24-25 A卷 #15", title: "指数换元", stem: "求 $\\int \\frac{1}{1+2e^x}\\,\\mathrm{d}x$。", hint: "令 $t=e^x$ 化为裂项。", sol: ["$x - \\ln(1+2e^x)+C$。"] },
      { id: "u5-p13", subskill: "根号与指数换元", badge: "课堂例26", title: "多重指数最小公倍数换元", stem: "求 $\\int \\frac{\\mathrm{d}x}{1+e^{x/2}+e^{x/3}+e^{x/6}}$。", hint: "令 $t=e^{x/6}$。", sol: ["$x - 3\\ln(1+e^{x/6}) - \\frac{3}{2}\\ln(1+e^{x/3}) - 3\\arctan(e^{x/6})+C$。"] },
      { id: "u5-p14", subskill: "根号与指数换元", badge: "高频加练", title: "三角代换去根号", stem: "求 $\\int \\frac{\\mathrm{d}x}{x^2\\sqrt{4-x^2}}$。", hint: "令 $x=2\\sin t$。", sol: ["$-\\frac{\\sqrt{4-x^2}}{4x} + C$。"] },
      { id: "u5-p15", subskill: "根号与指数换元", badge: "高频加练", title: "根号相加换元", stem: "求 $\\int \\frac{\\mathrm{d}x}{\\sqrt{x}+\\sqrt[3]{x}}$。", hint: "令 $t=\\sqrt[6]{x}$，$x=t^6,\\ \\mathrm{d}x=6t^5\\mathrm{d}t$。", sol: ["$6\\left(\\frac{t^3}{3}-\\frac{t^2}{2}+t-\\ln|t+1|\\right)+C$（$t=x^{1/6}$）。"] },
      { id: "u5-p16", subskill: "有理分式裂项", badge: "25-26 A卷 #15", title: "标准二次分母裂项", stem: "求 $\\int \\frac{1}{x^2+3x+2}\\,\\mathrm{d}x$。", hint: "分母分解为 $(x+1)(x+2)$。", sol: ["$\\ln\\left|\\frac{x+1}{x+2}\\right|+C$。"] },
      { id: "u5-p17", subskill: "有理分式裂项", badge: "高频加练", title: "含一次分子的裂项", stem: "求 $\\int \\frac{2x+3}{x^2+x-2}\\,\\mathrm{d}x$。", hint: "分母 $(x-1)(x+2)$，设 $\\frac{A}{x-1}+\\frac{B}{x+2}$。", sol: ["$A=\\frac{5}{3}, B=\\frac{1}{3}$，积分 $\\frac{5}{3}\\ln|x-1|+\\frac{1}{3}\\ln|x+2|+C$。"] },
      { id: "u5-p18", subskill: "有理分式裂项", badge: "高频加练", title: "重根分式拆项", stem: "求 $\\int \\frac{x}{(x+1)^2}\\,\\mathrm{d}x$。", hint: "分子写成 $(x+1)-1$。", sol: ["$\\ln|x+1| + \\frac{1}{x+1} + C$。"] },
      { id: "u5-p19", subskill: "有理分式裂项", badge: "高频加练", title: "配方型有理积分", stem: "求 $\\int \\frac{1}{x^2+4x+8}\\,\\mathrm{d}x$。", hint: "分母配方为 $(x+2)^2 + 2^2$。", sol: ["$\\frac{1}{2}\\arctan\\frac{x+2}{2}+C$。"] },
      { id: "u5-p20", subskill: "有理分式裂项", badge: "高频加练", title: "假分式多项式除法", stem: "求 $\\int \\frac{x^3}{x+1}\\,\\mathrm{d}x$。", hint: "拆分子 $x^3+1-1$。", sol: ["$\\frac{x^3}{3}-\\frac{x^2}{2}+x-\\ln|x+1|+C$。"] }
    ]
  },
  {
    id: "u6",
    num: 6,
    title: "Unit 6：不定积分进阶（分部积分与三角有理式）",
    subtitle: "一次分部积分 · 多次与抵消分部 · 三角有理式 · 递推与技巧代换",
    subskills: ["一次分部积分", "多次与抵消分部", "三角有理式", "递推与技巧代换"],
    lessons: [
      {
        title: "考点 1：分部积分“反对幂指三”慢动作",
        body: "公式：$\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u$。口诀：<strong>反（反三角）> 对（$\ln x$）> 幂（$x^n$）> 三（$\\sin,\\cos$）> 指（$e^x$）</strong>。排在前面的留作 $u$（求导），排在后面的和 $\\mathrm{d}x$ 一起先积分成 $v$。",
        examples: [
          {
            stem: "【例1】求 $\\int x e^x\\,\\mathrm{d}x$",
            steps: "幂在指前，故 $u=x,\\ v=e^x$：$\\int x\\,\\mathrm{d}(e^x) = x e^x - \\int e^x\\,\\mathrm{d}x = x e^x - e^x + C$。"
          },
          {
            stem: "【例2】求 $\\int \\frac{\\ln x}{(x+3)^2}\\,\\mathrm{d}x$（23-24 A卷）",
            steps: "对在幂前，把 $(x+3)^{-2}\\mathrm{d}x = -\\mathrm{d}(\\frac{1}{x+3})$：$-\\frac{\\ln x}{x+3} + \\int \\frac{1}{x(x+3)}\\mathrm{d}x = -\\frac{\\ln x}{x+3} + \\frac{1}{3}\\ln|\\frac{x}{x+3}|+C$。"
          }
        ],
        pitfall: "遇到单独的 $\\ln x$ 或 $\\arctan x$ 求积分，把它看成 $(\\ln x)\\cdot 1$，让 $v=x$！"
      },
      {
        title: "考点 2：三角分式凑 sin/cos 与拆项",
        body: "看到孤零零的 $\\sin x$ 在分母（如 $\\frac{1}{(2+\\cos x)\\sin x}$），上下同乘 $\\sin x$，把分母变成 $(2+\\cos x)(1-\\cos^2 x)$，分子的 $\\sin x\\,\\mathrm{d}x$ 凑成 $-\\mathrm{d}(\\cos x)$！",
        examples: [
          {
            stem: "【例3】求 $\\int \\frac{3\\cos x-\\sin x}{\\cos x+\\sin x}\\,\\mathrm{d}x$（课堂例27）",
            steps: "设分子 $= A(\\cos x+\\sin x) + B(\\cos x-\\sin x)$，解得 $A=1,B=2$，原式 $=x + 2\\ln|\\cos x+\\sin x|+C$。"
          }
        ],
        pitfall: "如果 $\\cos x$ 孤零零在分母，则上下同乘 $\\cos x$ 凑 $\\mathrm{d}(\\sin x)$！"
      }
    ],
    assessment: [
      { id: "u6-a1", subskill: "一次分部积分", stem: "$\\int x e^x\\,\\mathrm{d}x = $（ ）。", options: ["A. $x e^x + e^x + C$", "B. $(x-1)e^x + C$", "C. $x e^x + C$", "D. $(1-x)e^x + C$"], answerIndex: 1, sol: "$x e^x - \\int e^x\\mathrm{d}x = (x-1)e^x+C$。选 B。" },
      { id: "u6-a2", subskill: "一次分部积分", stem: "$\\int \\ln x\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\frac{1}{x}+C$", "B. $x\\ln x + x + C$", "C. $x\\ln x - x + C$", "D. $\\frac{1}{2}(\\ln x)^2+C$"], answerIndex: 2, sol: "$x\\ln x - \\int x\\cdot\\frac{1}{x}\\mathrm{d}x = x\\ln x - x + C$。选 C。" },
      { id: "u6-a3", subskill: "一次分部积分", stem: "求 $\\int x\\cos x\\,\\mathrm{d}x$ 时，应将（ ）凑入微分。", options: ["A. $x$", "B. $\\cos x$", "C. $x\\cos x$", "D. 都可以"], answerIndex: 1, sol: "幂在三前，$u=x$，把 $\\cos x\\mathrm{d}x=\\mathrm{d}(\\sin x)$。选 B。" },
      { id: "u6-a4", subskill: "多次与抵消分部", stem: "求 $\\int (x^3-x+2)e^{2x}\\,\\mathrm{d}x$ 需要做几次分部积分（ ）。", options: ["A. 1次", "B. 2次", "C. 3次", "D. 4次"], answerIndex: 2, sol: "多项式为 3 次，需做 3 次分部积分降成常数。选 C。" },
      { id: "u6-a5", subskill: "多次与抵消分部", stem: "$\\int \\frac{x+\\sin x}{1+\\cos x}\\,\\mathrm{d}x = $（ ）。", options: ["A. $x\\tan\\frac{x}{2}+C$", "B. $x\\cot\\frac{x}{2}+C$", "C. $\\tan\\frac{x}{2}+C$", "D. $x\\sin x+C$"], answerIndex: 0, sol: "课堂例19：半角拆项后分部抵消得 $x\\tan\\frac{x}{2}+C$。选 A。" },
      { id: "u6-a6", subskill: "三角有理式", stem: "$\\int \\cos^2 x\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\frac{1}{3}\\cos^3 x+C$", "B. $\\frac{x}{2}+\\frac{\\sin 2x}{4}+C$", "C. $\\frac{x}{2}-\\frac{\\sin 2x}{4}+C$", "D. $\\sin x\\cos x+C$"], answerIndex: 1, sol: "降幂公式 $\\frac{1+\\cos 2x}{2}$。选 B。" },
      { id: "u6-a7", subskill: "三角有理式", stem: "计算 $\\int \\frac{1}{(2+\\cos x)\\sin x}\\,\\mathrm{d}x$ 的标准做法是（ ）。", options: ["A. 分子分母同乘 $\\sin x$，令 $u=\\cos x$", "B. 分部积分", "C. 令 $u=\\sin x$", "D. 分子分母同乘 $\\cos x$"], answerIndex: 0, sol: "凑 $\\sin x\\,\\mathrm{d}x = -\\mathrm{d}(\\cos x)$。选 A。" },
      { id: "u6-a8", subskill: "三角有理式", stem: "$\\int \\csc x\\,\\mathrm{d}x = $（ ）。", options: ["A. $\\ln|\\sec x+\\tan x|+C$", "B. $\\ln|\\csc x-\\cot x|+C$", "C. $-\\cot x+C$", "D. $\\ln|\\sin x|+C$"], answerIndex: 1, sol: "基本积分公式。选 B。" },
      { id: "u6-a9", subskill: "递推与技巧代换", stem: "设 $I_n=\\int \\tan^n x\\,\\mathrm{d}x$，则 $I_n = \\frac{\\tan^{n-1}x}{n-1} - $（ ）。", options: ["A. $I_{n-1}$", "B. $I_{n-2}$", "C. $I_{n+2}$", "D. $2I_{n-2}$"], answerIndex: 1, sol: "利用 $\\tan^2 x=\\sec^2 x-1$ 得 $I_n=\\frac{\\tan^{n-1}x}{n-1}-I_{n-2}$。选 B。" },
      { id: "u6-a10", subskill: "递推与技巧代换", stem: "$\\int \\frac{3\\cos x-\\sin x}{\\cos x+\\sin x}\\,\\mathrm{d}x = $（ ）。", options: ["A. $x+2\\ln|\\cos x+\\sin x|+C$", "B. $3x+\\ln|\\cos x+\\sin x|+C$", "C. $2x+\\ln|\\cos x+\\sin x|+C$", "D. $x-2\\ln|\\cos x+\\sin x|+C$"], answerIndex: 0, sol: "待定系数 $A=1, B=2$。选 A。" }
    ],
    practice: [
      { id: "u6-p1", subskill: "一次分部积分", badge: "高频加练", title: "x sin x 入门分部", stem: "求 $\\int x\\sin x\\,\\mathrm{d}x$。", hint: "$\\sin x\\,\\mathrm{d}x = -\\mathrm{d}(\\cos x)$。", sol: ["$-x\\cos x + \\sin x + C$。"] },
      { id: "u6-p2", subskill: "一次分部积分", badge: "高频加练", title: "x ln x 分部积分", stem: "求 $\\int x\\ln x\\,\\mathrm{d}x$。", hint: "对在幂前，$u=\\ln x,\\ v=\\frac{1}{2}x^2$。", sol: ["$\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C$。"] },
      { id: "u6-p3", subskill: "一次分部积分", badge: "高频加练", title: "arctan x 分部积分", stem: "求 $\\int \\arctan x\\,\\mathrm{d}x$。", hint: "令 $u=\\arctan x,\\ v=x$。", sol: ["$x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$。"] },
      { id: "u6-p4", subskill: "一次分部积分", badge: "23-24 A卷 #12(2)", title: "对数分式分部 + 裂项", stem: "求 $\\int \\frac{\\ln x}{(x+3)^2}\\,\\mathrm{d}x$。", hint: "把 $(x+3)^{-2}\\mathrm{d}x$ 凑成 $-\\mathrm{d}(\\frac{1}{x+3})$。", sol: ["$-\\frac{\\ln x}{x+3} + \\frac{1}{3}\\ln\\left|\\frac{x}{x+3}\\right| + C$。"] },
      { id: "u6-p5", subskill: "一次分部积分", badge: "课堂例21", title: "arctan(e^x)/e^x", stem: "求 $\\int \\frac{\\arctan e^x}{e^x}\\,\\mathrm{d}x$。", hint: "把 $e^{-x}\\mathrm{d}x = -\\mathrm{d}(e^{-x})$。", sol: ["$-e^{-x}\\arctan e^x + x - \\frac{1}{2}\\ln(1+e^{2x}) + C$。"] },
      { id: "u6-p6", subskill: "多次与抵消分部", badge: "24-25 A卷 #14", title: "二次分部积分", stem: "求 $\\int (x^2+1)\\cos x\\,\\mathrm{d}x$。", hint: "拆成 $\\int x^2\\cos x\\mathrm{d}x + \\sin x$。", sol: ["$x^2\\sin x + 2x\\cos x - \\sin x + C$。"] },
      { id: "u6-p7", subskill: "多次与抵消分部", badge: "课堂例22", title: "三次分部积分", stem: "求 $\\int (x^3-x+2)e^{2x}\\,\\mathrm{d}x$。", hint: "连续把 $e^{2x}$ 凑进微分。", sol: ["$e^{2x}(\\frac{1}{2}x^3-\\frac{3}{4}x^2+\\frac{1}{4}x+\\frac{7}{8})+C$。"] },
      { id: "u6-p8", subskill: "多次与抵消分部", badge: "高频加练", title: "循环型分部积分", stem: "求 $\\int e^x \\sin x\\,\\mathrm{d}x$。", hint: "做两次分部后右端重新出现 $\\int e^x\\sin x\\mathrm{d}x$，移项合并！", sol: ["$\\frac{1}{2}e^x(\\sin x - \\cos x) + C$。"] },
      { id: "u6-p9", subskill: "多次与抵消分部", badge: "课堂例19", title: "半角拆项抵消", stem: "求 $\\int \\frac{x+\\sin x}{1+\\cos x}\\,\\mathrm{d}x$。", hint: "对第一项分部，第二项直接抵消。", sol: ["$x\\tan\\frac{x}{2} + C$。"] },
      { id: "u6-p10", subskill: "多次与抵消分部", badge: "高频加练", title: "e^x 复合抵消型", stem: "求 $\\int e^x\\left(\\frac{1}{x}-\\frac{1}{x^2}\\right)\\mathrm{d}x$。", hint: "只对 $\\int \\frac{e^x}{x}\\mathrm{d}x$ 分部，或者注意 $(\\frac{e^x}{x})'$！", sol: ["$\\frac{e^x}{x} + C$。"] },
      { id: "u6-p11", subskill: "三角有理式", badge: "25-26 A卷 #16", title: "二倍角三角有理式", stem: "求 $\\int \\frac{1}{\\sin(2x)+2\\sin x}\\,\\mathrm{d}x$。", hint: "化为 $\\frac{1}{2}\\int\\frac{\\mathrm{d}x}{\\sin x(1+\\cos x)}$，同乘 $\\sin x$。", sol: ["$\\frac{1}{4}\\ln|\\csc x-\\cot x| + \\frac{1}{4(1+\\cos x)} + C$。"] },
      { id: "u6-p12", subskill: "三角有理式", badge: "课堂例28", title: "含 cos x 因子三角分式", stem: "求 $\\int \\frac{1}{(2+\\cos x)\\sin x}\\,\\mathrm{d}x$。", hint: "上下同乘 $\\sin x$ 令 $u=\\cos x$。", sol: ["$\\frac{1}{6}\\ln(1-\\cos x)-\\frac{1}{2}\\ln(1+\\cos x)+\\frac{1}{3}\\ln(2+\\cos x)+C$。"] },
      { id: "u6-p13", subskill: "三角有理式", badge: "课堂例27", title: "三角分子待定系数", stem: "求 $\\int \\frac{3\\cos x-\\sin x}{\\cos x+\\sin x}\\,\\mathrm{d}x$。", hint: "分子写成 $A(\\text{分母})+B(\\text{分母}')$。", sol: ["$x+2\\ln|\\cos x+\\sin x|+C$。"] },
      { id: "u6-p14", subskill: "三角有理式", badge: "高频加练", title: "万能公式代换入门", stem: "求 $\\int \\frac{1}{1+\\sin x}\\,\\mathrm{d}x$。", hint: "上下同乘 $1-\\sin x$ 拆开，比万能公式更快！", sol: ["$\\int(\\sec^2 x - \\sec x\\tan x)\\mathrm{d}x = \\tan x - \\sec x + C$。"] },
      { id: "u6-p15", subskill: "三角有理式", badge: "高频加练", title: "奇数次幂三角积分", stem: "求 $\\int \\sin^3 x\\,\\mathrm{d}x$。", hint: "拆出一个 $\\sin x$ 凑 $-\\mathrm{d}(\\cos x)$。", sol: ["$-\\cos x + \\frac{1}{3}\\cos^3 x + C$。"] },
      { id: "u6-p16", subskill: "递推与技巧代换", badge: "课堂例23", title: "正切递推公式", stem: "证明 $I_n=\\int\\tan^n x\\,\\mathrm{d}x = \\frac{\\tan^{n-1}x}{n-1}-I_{n-2}\\ (n\\ge 2)$。", hint: "$\\tan^2 x = \\sec^2 x - 1$。", sol: ["拆成 $\\int\\tan^{n-2}x\\,\\mathrm{d}(\\tan x) - \\int\\tan^{n-2}x\\,\\mathrm{d}x$ 即证。"] },
      { id: "u6-p17", subskill: "递推与技巧代换", badge: "课堂例29", title: "正弦乘积倒数", stem: "求 $\\int \\frac{\\mathrm{d}x}{\\sin(x+a)\\sin(x+b)}\\ (a-b\\ne k\\pi)$。", hint: "分子乘 $\\frac{\\sin[(x+a)-(x+b)]}{\\sin(a-b)}$。", sol: ["$\\frac{1}{\\sin(a-b)}\\ln\\left|\\frac{\\sin(x+b)}{\\sin(x+a)}\\right|+C$。"] },
      { id: "u6-p18", subskill: "递推与技巧代换", badge: "课堂例30", title: "分式根号凑比值", stem: "求 $\\int \\frac{\\mathrm{d}x}{\\sqrt[n]{(x-a)^{n+1}(x-b)^{n-1}}}$。", hint: "凑 $\\mathrm{d}\\left(\\frac{x-b}{x-a}\\right) = \\frac{b-a}{(x-a)^2}\\mathrm{d}x$。", sol: ["$\\frac{n}{b-a}\\sqrt[n]{\\frac{x-b}{x-a}} + C$。"] },
      { id: "u6-p19", subskill: "递推与技巧代换", badge: "课堂例20", title: "隐函数代换", stem: "设 $y(x-y)^2=x$，求 $\\int \\frac{1}{x-3y}\\,\\mathrm{d}x$。", hint: "令 $t=x-y$ 反解 $x,y$。", sol: ["$\\frac{1}{2}\\ln|(x-y)^2-1|+C$。"] },
      { id: "u6-p20", subskill: "递推与技巧代换", badge: "高频加练", title: "sec x 原函数", stem: "求 $\\int \\sec x\\,\\mathrm{d}x$。", hint: "上下同乘 $\\sec x + \\tan x$。", sol: ["$\\ln|\\sec x + \\tan x| + C$。"] }
    ]
  }
];
