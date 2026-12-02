# 03. 市场风险导论、BSM 期权 Greeks 与交易员对冲

> **整理依据**：`Lecture 3: Introduction to Market Risk`、`Appendix: Option PnL Estimation with Greeks` 与教材 *Hull RMFI 5e* `Chapter 8: How Traders Manage Their Risks`  
> **配套刷题**：点击顶部「去刷本章对应题」进入 `ch03`

---

## 1. 市场风险导论与三大度量方法（Lecture 3）

- **市场风险（Market Risk）**：因**四大市场风险因子**（股票价格、利率、汇率、商品价格）变动而导致金融收益或损失的前景。
  - 课堂展示的典型历史风险实例：S&P 500、Nikkei 225（1990 年泡沫峰值后长达数十年的回撤与修复）、美国 10 年期国债收益率、**TED Spread（3 个月 LIBOR 与 3 个月 T-bill 利差，衡量银行间信用与流动性恐慌，在 2008 年危机飙升至 3% 以上）**、USD/JPY、USD/CNY、WTI 原油价格。
- **评估市场风险的三类基础方法**：
  1. **情景分析（Scenario Analysis）**：设定不同风险因子的路径，对组合重新全额估值（Full Revaluation）。
  2. **组合理论（CAPM）**：通过市场组合、$\beta$ 与 $\alpha$ 度量系统性与特质性风险。
  3. **敏感性分析（Sensitivity Analysis）**：基于组合对市场风险因子的局部一阶/二阶导数（即 **Greeks**）快速估算损益。

---

## 2. Black-Scholes-Merton（BSM）定价与期权希腊字母汇总（Appendix）

### 2.1 BSM 无套利对冲推导逻辑
- 标的资产几何布朗运动（风险中性下）：$\Delta S = r S \Delta t + \sigma S \Delta z$。
- 构建无风险对冲组合 $\Pi = -f + \frac{\partial f}{\partial S} S$（空头 1 份衍生品 + 多头 $\Delta$ 份股票），消去随机项 $\Delta z$，令组合收益等于无风险利率 $\Delta \Pi = r \Pi \Delta t$，导出 **BSM 偏微分方程**：
  $$\frac{\partial f}{\partial t} + r S \frac{\partial f}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 f}{\partial S^2} = r f$$
- 无股息欧式看涨/看跌期权定价公式：
  $$c = S_0 N(d_1) - K e^{-rT} N(d_2), \qquad p = K e^{-rT} N(-d_2) - S_0 N(-d_1)$$
  $$d_1 = \frac{\ln(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}, \qquad d_2 = d_1 - \sigma\sqrt{T}$$

### 2.2 期权价值分解与 BSM Greeks 公式总表
- **期权价格 = 内在价值（Intrinsic Value）+ 时间价值（Time Value）**：时间价值在**平值（At-the-Money, ATM）**时达到最大；深度实值看涨期权的走势几乎等同于直接持有标的股票（$\Delta \to 1$）。

| 希腊字母 | 数学定义 | Call（看涨期权）解析式 | Put（看跌期权）解析式 | 多头头寸符号特征 |
| :--- | :--- | :--- | :--- | :--- |
| **Delta ($\Delta$)** | $\dfrac{\partial V}{\partial S}$ | $N(d_1) > 0$ | $-N(-d_1) = N(d_1) - 1 < 0$ | Long Call `(+)`，Long Put `(-)` |
| **Gamma ($\Gamma$)** | $\dfrac{\partial^2 V}{\partial S^2}$ | $\dfrac{N'(d_1)}{S \sigma \sqrt{T-t}} > 0$ | $\dfrac{N'(d_1)}{S \sigma \sqrt{T-t}} > 0$ | **Long Call/Put 均为正**；Short 均为负 |
| **Vega ($\nu$)** | $\dfrac{\partial V}{\partial \sigma}$ | $S N'(d_1)\sqrt{T-t} > 0$ | $S N'(d_1)\sqrt{T-t} > 0$ | **Long Call/Put 均为正**；Short 均为负 |
| **Theta ($\Theta$)** | $\dfrac{\partial V}{\partial t}$ | $-\dfrac{S N'(d_1)\sigma}{2\sqrt{T-t}} - r K e^{-r(T-t)} N(d_2)$ | $-\dfrac{S N'(d_1)\sigma}{2\sqrt{T-t}} + r K e^{-r(T-t)} N(-d_2)$ | 通常为**负**（时间流逝吞噬时间价值） |
| **Rho ($\rho$)** | $\dfrac{\partial V}{\partial r}$ | $K(T-t)e^{-r(T-t)}N(d_2) > 0$ | $-K(T-t)e^{-r(T-t)}N(-d_2) < 0$ | Call 为正，Put 为负 |

> [!TIP]
> **Greeks 极值规律（Appendix & Ch. 8）**：
> - **Gamma 与 Vega** 均在**平值（ATM）**附近最大；临近到期时，ATM 期权的 **Gamma 急剧冲高**、**Theta 绝对值急剧变大**（时间衰减加速），而 **Vega** 随剩余期限 $T-t$ 缩短而变小（长期期权对隐含波动率变化更敏感）。

---

## 3. Delta 对冲：线性 vs 非线性产品与动态再平衡（Ch. 8 Slides 2–10）

- **Delta 定义**：组合价值对标的资产价格的一阶偏导 $\Delta = \frac{\partial P}{\partial S}$。
  - 例（Slide 3）：黄金价格上升 `USD 0.1` 导致黄金组合价值下降 `USD 100` $\implies$ $\Delta = -100 / 0.1 = \mathbf{-1000}$，买入 `1,000 盎司`黄金即可实现 **Delta 中性（Delta-neutral）**。
- **线性产品 vs 非线性产品**：
  - **线性产品**（现货、远期、期货、互换）：$\Delta$ 恒定，采用 **“对冲后即忘（Hedge and Forget）”** 策略即可。
  - **非线性产品**（期权、奇异期权）：$\Delta$ 随标的资产价格 $S$ 和时间 $t$ 不断变化，必须**动态再平衡（Dynamic Rebalancing）**以维持 Delta 中性。
- **银行动态 Delta 对冲成本直觉（Tables 8.2 & 8.3）**：
  - 银行以 `USD 300,000` 卖出 `100,000 股`看涨期权（BSM 理论价 `USD 240,000`，初始 $\Delta = 0.522$，故先买入 `52,200 股`对冲）。
  - 随着股价上涨，期权 $\Delta$ 增大，银行必须继续**高买**；股价下跌，期权 $\Delta$ 减小，银行必须**低卖**——即 **“低卖高买（Sell low, buy high）”**。
  - **核心结论**：所有动态再平衡累计产生的对冲交易成本，在期望上恰好等于期权的 BSM 理论价值 `USD 240,000`，从而帮助银行锁定 `USD 60,000` 的初始超额定价利润。

---

## 4. Gamma、Dollar Gamma、Theta 与波动率套利损益（Appendix & Ch. 8）

### 4.1 泰勒展开与正/负 Gamma 曲率图像（Ch. 8 Slides 11–18）
对组合价值 $P(S, t)$ 做泰勒展开（Equation 8.1）：
$$\Delta P = \Delta \cdot \Delta S + \Theta \cdot \Delta t + \frac{1}{2}\Gamma (\Delta S)^2 + \cdots$$

当组合**保持 Delta 中性（$\Delta = 0$）**时（Equation 8.2）：
$$\Delta P \approx \Theta\,\Delta t + \frac{1}{2}\Gamma(\Delta S)^2$$

- **正 Gamma（Long Option）**：损益曲线呈**向上弯曲的微笑/凸形（Convex）**——无论标的大涨还是大跌，期权价值均跑赢线性 Delta 等价头寸（大涨赚得多、大跌亏得少），但作为代价，通常 $\Theta < 0$（横盘流血）。
- **负 Gamma（Short Option）**：损益曲线呈**向下弯曲的倒 U 形（Concave）**——标的价格剧烈单边或双向跳动都会造成加速亏损，但横盘时每日收取正向 $\Theta$ 收益。

### 4.2 Dollar Delta、Dollar Gamma 与“Gamma PnL vs Theta Cost”公式（Appendix）

> [!IMPORTANT]
> **交易台高频实务公式（Appendix Slides）**：
> - **Dollar Delta（$\$ \Delta$）**：Delta 对冲所需的标的现值头寸，$\$ \Delta = \Delta \times S$。
> - **Dollar Gamma（$\$ \Gamma$）**：标的变动 `1%` 时 Dollar Delta 的变化（按 `100%` 缩放约定），$\$ \Gamma = \dfrac{\Gamma S^2}{100}$。
> - **仅考虑 Gamma 的离散对冲损益**（平均 Delta 近似法 $\Delta_{\text{Avg}} = \Delta_0 + \frac{1}{2}\Gamma_0\,\mathrm{d}S$）：
>   $$\text{Gamma PnL} = \frac{1}{2}\Gamma\,(\mathrm{d}S)^2 = 50\,\$\Gamma\, R^2 \qquad \left(R = \frac{\mathrm{d}S}{S}\right)$$
> - **计入 Theta 的真实单步 PnL**（假设 $r = 0$，由 BSM 方程得 $\Theta = -\frac{1}{2}\sigma^2 S^2 \Gamma$）：
>   $$\text{Total PnL} = \frac{1}{2}\Gamma S^2 \left( R^2 - \sigma^2 \Delta t \right) = 50\,\$\Gamma \left( R^2 - \sigma^2 \Delta t \right)$$
> - **核心交易直觉**：买期权做 Delta 对冲，本质上是在交易 **已实现波动率（Realized Volatility，$R^2/\Delta t$）与隐含波动率（Implied Volatility，$\sigma^2$）之差**！只要市场实际波动超过隐含波动率，正 Gamma 收益就足以覆盖 Theta 时间衰减成本。

---

## 5. 多维希腊字母协同管理与对冲实务（Ch. 8 Slides 19–23）

### 5.1 调节 Delta、Gamma、Vega 的工具分工
- **调节 $\Delta$**：只需买卖**标的资产或期货**（因为标的资产本身的 $\Gamma = 0$、$\nu = 0$，不改变组合的 Gamma 和 Vega）。
- **调节 $\Gamma$ 和 $\nu$**：**必须交易期权或其他非线性衍生品**。
  - 若要同时实现 **Delta + Gamma + Vega 三中性**：需先联立两个二元一次方程组，用**两种不同的交易期权**把组合的 $\Gamma$ 和 $\nu$ 同时消零，最后再用**标的资产**把剩余的总 $\Delta$ 调零（这正是 **Assignment 1 Q2 & Q3** 的标准解法！）。

### 5.2 静态复制（Static Options Replication）与交易室习惯
- **实务习惯**：交易员通常**至少每天一次**将组合恢复为 Delta 中性；当市场提供合适价格机会时，再顺便改善 Gamma 与 Vega（并严守风控设定的 Gamma/Vega 限额）；组合规模越大，对冲摊薄交易成本的效率越高（规模经济）。
- **静态期权复制（Static Options Replication）**：用一篮子静态的**普通香草期权（Vanilla Options）**去匹配某只**奇异期权（Exotic Option）**在关键边界上的价值；依据偏微分方程唯一性原理，只要边界值匹配，边界内部所有点的价值也随之匹配。相比需要持续交易的**动态复制（Dynamic Replication）**，静态复制能大幅降低频繁调仓与流动性冲击成本。
