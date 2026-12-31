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
    title: "4. 平面图形面积、旋转体体积与弧长",
    items: [
      "<strong>面积（直角坐标）</strong>：上下型 $S = \\int_a^b [f(x)-g(x)]\\,dx$（上减下）；左右型 $S = \\int_c^d [\\varphi(y)-\\psi(y)]\\,dy$（右减左）",
      "<strong>面积（极坐标）</strong>：$S = \\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,d\\theta$",
      "<strong>体积（绕 $x$ 轴）</strong>：$V_x = \\pi\\int_a^b [f^2(x)-g^2(x)]\\,dx$（圆盘法/切片法）",
      "<strong>体积（绕 $y$ 轴）</strong>：柱壳法 $V_y = 2\\pi\\int_a^b x|f(x)-g(x)|\\,dx$；切片法 $V_y = \\pi\\int_c^d [\\varphi^2(y)-\\psi^2(y)]\\,dy$",
      "<strong>弧长（直角坐标）</strong>：$s = \\int_a^b \\sqrt{1+(y')^2}\\,dx$",
      "<strong>弧长（参数方程）</strong>：$s = \\int_\\alpha^\\beta \\sqrt{x'^2(t)+y'^2(t)}\\,dt$",
      "<strong>弧长（极坐标）</strong>：$s = \\int_\\alpha^\\beta \\sqrt{r^2(\\theta)+r'^2(\\theta)}\\,d\\theta$",
      "<strong>旋转曲面侧面积（绕 $x$ 轴）</strong>：$S_{\\text{侧}} = 2\\pi\\int_a^b |f(x)|\\sqrt{1+f'^2(x)}\\,dx$；曲率 $K = \\frac{|y''|}{(1+y'^2)^{3/2}}$"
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
  },
  {
    title: "6. 必背特殊曲线方程与面积结论",
    items: [
      "<strong>圆</strong>：$x^2+y^2=a^2$（极坐标 $r=2a\\cos\\theta$ 面积为 $\\pi a^2$）",
      "<strong>摆线</strong>：$x=a(t-\\sin t),\\ y=a(1-\\cos t)$（一拱 $0\\le t\\le 2\\pi$ 弧长 $8a$，面积 $3\\pi a^2$）",
      "<strong>星形线</strong>：$x^{2/3}+y^{2/3}=a^{2/3}$（参数 $x=a\\cos^3 t,\\ y=a\\sin^3 t$，全长 $6a$）",
      "<strong>心形线</strong>：$r=a(1+\\cos\\theta)$（全长 $8a$，面积 $\\frac{3}{2}\\pi a^2$）",
      "<strong>双纽线</strong>：$r^2=a^2\\cos 2\\theta$（总面积 $a^2$）"
    ]
  },
  {
    title: "7. 考场几何应用助记口诀",
    items: [
      "<strong>面积</strong>：上下减、左右减，极坐标前面别忘 $\\frac{1}{2}$；",
      "<strong>体积</strong>：绕 $x$ 轴 $\\pi y^2$，绕 $y$ 轴柱壳 $2\\pi x y$（或者反解用 $\\pi x^2 dy$）；",
      "<strong>弧长</strong>：勾股微元开根号 $\\sqrt{(dx)^2+(dy)^2}$；",
      "<strong>旋转曲面面积</strong>：周长乘弧长微元（$2\\pi y\\,ds$），注意和体积区分！"
    ]
  }
];
