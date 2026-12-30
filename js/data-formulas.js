window.FORMULA_SECTIONS = [
  {
    title: "1. 常用等价无穷小（x → 0）",
    items: [
      "$\\sin x \\sim x,\\quad \\tan x \\sim x,\\quad \\arcsin x \\sim x,\\quad \\arctan x \\sim x$",
      "$e^x - 1 \\sim x,\\quad \\ln(1+x) \\sim x,\\quad a^x - 1 \\sim x\\ln a$",
      "$1 - \\cos x \\sim \\frac{1}{2}x^2$",
      "$(1+x)^\\alpha - 1 \\sim \\alpha x$（如 $\\sqrt{1+x}-1 \\sim \\frac{1}{2}x$）",
      "$x - \\sin x \\sim \\frac{1}{6}x^3,\\quad \\tan x - x \\sim \\frac{1}{3}x^3$"
    ]
  },
  {
    title: "2. 基本导数与微分高频公式",
    items: [
      "$(x^\\alpha)' = \\alpha x^{\\alpha-1},\\quad (\\ln x)' = \\frac{1}{x},\\quad (a^x)' = a^x\\ln a$",
      "$(\\tan x)' = \\sec^2 x,\\quad (\\cot x)' = -\\csc^2 x$",
      "$(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)' = \\frac{1}{1+x^2}$",
      "$\\left[\\ln(x+\\sqrt{1+x^2})\\right]' = \\frac{1}{\\sqrt{1+x^2}}$",
      "参数方程二阶导：$\\frac{d^2 y}{dx^2} = \\frac{d}{dt}\\left(\\frac{y'_t}{x'_t}\\right) \\cdot \\frac{1}{x'_t}$"
    ]
  },
  {
    title: "3. 不定积分必背基本公式",
    items: [
      "$\\int x^\\alpha dx = \\frac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne -1),\\quad \\int \\frac{1}{x}dx = \\ln|x|+C$",
      "$\\int e^x dx = e^x + C,\\quad \\int a^x dx = \\frac{a^x}{\\ln a} + C$",
      "$\\int \\sin x dx = -\\cos x + C,\\quad \\int \\cos x dx = \\sin x + C$",
      "$\\int \\sec^2 x dx = \\tan x + C,\\quad \\int \\csc x dx = \\ln|\\csc x - \\cot x| + C$",
      "$\\int \\frac{1}{a^2+x^2}dx = \\frac{1}{a}\\arctan\\frac{x}{a} + C,\\quad \\int \\frac{1}{\\sqrt{a^2-x^2}}dx = \\arcsin\\frac{x}{a}+C$",
      "分部积分：$\\int u\\,dv = uv - \\int v\\,du$（口诀：反、对、幂、三、指）"
    ]
  },
  {
    title: "4. 定积分性质、变上限与几何应用",
    items: [
      "对称性：在 $[-a,a]$ 上，奇函数积分为 $0$，偶函数为 $2\\int_0^a f(x)dx$",
      "变上限求导：$\\left(\\int_{\\alpha(x)}^{\\beta(x)} f(t)dt\\right)' = f(\\beta(x))\\beta'(x) - f(\\alpha(x))\\alpha'(x)$",
      "平面图形面积：$S = \\int_a^b |f(x)-g(x)|dx$（上减下）",
      "绕 $x$ 轴旋转体体积：$V_x = \\pi\\int_a^b y^2 dx$",
      "绕 $y$ 轴旋转体体积：$V_y = \\pi\\int_c^d x^2 dy$ 或 $2\\pi\\int_a^b x|y|dx$",
      "弧长公式：$s = \\int_a^b \\sqrt{1+(y')^2}\\,dx$；曲率：$K = \\frac{|y''|}{(1+y'^2)^{3/2}}$"
    ]
  },
  {
    title: "5. 二阶常系数线性微分方程模板",
    items: [
      "齐次方程 $y''+py'+qy=0$，特征方程 $r^2+pr+q=0$：",
      "• 两不等实根 $r_1 \\ne r_2$：$y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$",
      "• 重根 $r_1 = r_2 = r$：$y = (C_1 + C_2 x)e^{rx}$",
      "• 共轭复根 $\\alpha \\pm i\\beta$：$y = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$",
      "非齐次 $y''+py'+qy = P_m(x)e^{\\lambda x}$，特解设法：$y^* = x^k Q_m(x)e^{\\lambda x}$（$k$ 为 $\\lambda$ 作为特征根的重数：$0, 1, 2$）"
    ]
  }
];
