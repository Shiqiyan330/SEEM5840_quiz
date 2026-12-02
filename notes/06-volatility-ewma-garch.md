# 06. 波动率建模：肥尾、EWMA、GARCH(1,1) 与极大似然估计

> **整理依据**：教材 *John C. Hull, Risk Management and Financial Institutions (5e)* `Chapter 10: Volatility`（Slides 1–36）  
> **配套刷题**：点击顶部「去刷本章对应题」进入 `ch06`

---

## 1. 波动率定义、年化换算与市场肥尾特征（Slides 2–9）

### 1.1 基本定义
- 设 $S_i$ 为第 $i$ 天末的资产价格，日波动率（Daily Volatility）定义为**对数收益率** $u_i = \ln(S_i / S_{i-1})$ 的标准差。
- **交易日惯例**：计算波动率时通常忽略休市日（非交易日），年化换算采用 **$\mathbf{252}$ 个交易日**：
  $$\sigma_{\text{annual}} = \sigma_{\text{daily}} \times \sqrt{252}$$
- **方差率（Variance Rate）**：波动率的平方 $\sigma^2$。
- **隐含波动率（Implied Volatility）与 VIX**：在期权定价输入变量中唯一无法直接观测的是波动率，因此可由市场期权价格反推；**VIX 指数**即为 S&P 500 期权隐含波动率的代表（2008 年危机曾飙升至 80 以上）。

### 1.2 金融资产的“尖峰肥尾”与幂律（Power Law，Slides 5–9）

| 变动幅度（标准差倍数） | 真实汇率数据占比（%） | 正态分布理论占比（%） |
| :---: | :---: | :---: |
| $> 1\,\text{SD}$ | `23.32%` | `31.73%` |
| $> 2\,\text{SD}$ | `4.67%` | `4.55%` |
| $> 3\,\text{SD}$ | **`1.30%`** | `0.27%` |
| $> 4\,\text{SD}$ | **`0.49%`** | `0.01%` |
| $> 5\,\text{SD}$ | **`0.24%`** | `0.00%` |
| $> 6\,\text{SD}$ | **`0.13%`** | `0.00%` |

- **超额峰度（Excess Kurtosis）**：真实金融收益率**比正态分布更尖（小幅变动更多）且尾部更厚（极端大变动显著更多）**。
- **幂律（Power Law）**：对许多市场变量，尾部超越概率服从：
  $$\operatorname{Prob}(v > x) = K x^{-\alpha} \implies \ln\operatorname{Prob}(v > x) = \ln K - \alpha \ln x$$
  因此 $\ln\operatorname{Prob}(v > x)$ 对 $\ln x$ 的双对数（Log-Log）散点图近似为一条斜率为 $-\alpha$ 的直线（在 Ch. 13 极值理论中 $\alpha = 1/\xi$）。

---

## 2. 方差估计简化、ARCH(m)、EWMA 与 GARCH(1,1)（Slides 10–21）

### 2.1 标准估计与风险管理三项常规简化（Slides 10–11）
- **标准样本方差**：$\sigma_n^2 = \frac{1}{m-1}\sum_{i=1}^{m}(u_{n-i} - \bar{u})^2$，其中 $u_i = \ln(S_i/S_{i-1})$。
- **风险管理三大简化**：
  1. 用简单百分比变动 $u_i = (S_i - S_{i-1})/S_{i-1}$ 代替对数收益率；
  2. 假设期望日均收益 $\bar{u} = 0$；
  3. 将分母 $m - 1$ 替换为 $m$，得到简化的无偏/极大似然形式：$\sigma_n^2 = \dfrac{1}{m}\sum_{i=1}^{m} u_{n-i}^2$。

### 2.2 加权方案对比总表（Slides 12–21）

| 模型名称 | 方差递推 / 加权公式 | 权重约束 | 核心特征与参数含义 |
| :--- | :--- | :--- | :--- |
| **一般加权模型** | $\sigma_n^2 = \sum_{i=1}^{m}\alpha_i u_{n-i}^2$ | $\sum \alpha_i = 1$ | 近期观测赋予更高权重，避免旧异常值“突然掉出窗口”造成鬼影效应 |
| **ARCH($m$)** | $\sigma_n^2 = \gamma V_L + \sum_{i=1}^{m}\alpha_i u_{n-i}^2$ | $\gamma + \sum \alpha_i = 1$ | 引入**长期平均方差率 $V_L$** 作为均值回归锚点 |
| **EWMA**<br>*(指数加权移动平均)* | $\sigma_n^2 = \lambda \sigma_{n-1}^2 + (1-\lambda)u_{n-1}^2$ | $\lambda \in (0,1)$<br>实务常用 **$\lambda = 0.94$** | 权重以 $\lambda$ 呈指数衰减；**只需存储上一期方差与最新收益率**，计算极简但**无均值回归** |
| **GARCH(1,1)** | $\sigma_n^2 = \gamma V_L + \alpha u_{n-1}^2 + \beta \sigma_{n-1}^2$<br>或 $\sigma_n^2 = \omega + \alpha u_{n-1}^2 + \beta \sigma_{n-1}^2$ | $\gamma + \alpha + \beta = 1$<br>$\omega = \gamma V_L$ | 同时包含**最新冲击（$u_{n-1}^2$）**、**记忆项（$\sigma_{n-1}^2$）**与**长期方差回归（$V_L = \dfrac{\omega}{1-\alpha-\beta}$）**；平稳性要求 $\alpha + \beta < 1$ |

- **GARCH(1,1) 数值示例（Slides 18–19）**：设 $\sigma_n^2 = 0.000002 + 0.13 u_{n-1}^2 + 0.86 \sigma_{n-1}^2$：
  - 长期方差 $V_L = \dfrac{0.000002}{1 - 0.13 - 0.86} = \mathbf{0.0002}$，长期日波动率 $= \sqrt{0.0002} \approx \mathbf{1.414\%}$（Slide 记为 `1.4%`）。
  - 若当前波动率估值 $\sigma_{n-1} = 1.6\%$（$\sigma_{n-1}^2 = 0.000256$），最新日收益率 $u_{n-1} = 1\%$（$u_{n-1}^2 = 0.0001$），则：
    $$\sigma_n^2 = 0.000002 + 0.13(0.0001) + 0.86(0.000256) = 0.00023516 \implies \sigma_n = \mathbf{1.53\%}$$
    *(注：Slide 19 印刷为 `0.00023336`，实际算术精确值为 `0.00023516`，开方均约 `1.53%`。)*
- **非对称拓展（Slide 21）**：如 GJR-GARCH / EGARCH 允许 $u_{n-1}^2$ 的权重取决于 $u_{n-1}$ 的正负（**杠杆效应**：市场下跌对波动率的冲击往往大于等幅上涨）。

---

## 3. 极大似然估计（MLE）、方差目标法与模型检验（Slides 22–31）

### 3.1 极大似然估计（Maximum Likelihood Estimation）
- **核心思想**：选择一组模型参数，使**历史样本观测序列出现的联合概率（似然函数）最大化**。
- **正态假设下的对数似然目标函数**（假设 $u_i \sim \mathcal{N}(0, v_i)$，其中 $v_i = \sigma_i^2$）：
  $$\max \prod_{i=1}^{m} \frac{1}{\sqrt{2\pi v_i}} \exp\left(-\frac{u_i^2}{2 v_i}\right) \iff \boxed{\max \sum_{i=1}^{m} \left[ -\ln(v_i) - \frac{u_i^2}{v_i} \right]}$$
- **Excel Solver 实操要点（Slides 26–29）**：
  1. 给定初始参数（EWMA 设 $\lambda$，GARCH 设 $\omega, \alpha, \beta$）；
  2. 逐日递推计算方差序列 $v_i$ 与逐日对数似然贡献 $-\ln(v_i) - u_i^2/v_i$；
  3. 用 Excel Solver 最大化总和，并将各参数缩放至**同一数量级（same order of magnitude）**并尝试不同初值以防陷入局部最优。
  - **S&P 500 拟合结果（Figure 10.5）**：$\omega = 0.0000013465$，$\alpha = 0.083394$，$\beta = 0.910116$（$\alpha+\beta = 0.99351$）。

### 3.2 方差目标法（Variance Targeting）与 Ljung-Box 检验
- **方差目标法（Slide 30）**：直接令长期平均方差 $V_L$ 等于**样本方差**（从而锁定 $\omega = (1 - \alpha - \beta)V_L$），只需用 MLE 优化 $\alpha$ 与 $\beta$ 两个参数，大幅提升数值稳定性。
- **Ljung-Box 自相关检验（Slide 31）**：用于检验波动率模型是否充分吸收了**波动率聚集效应（Volatility Clustering）**——比较原始平方收益率 $u_i^2$ 的自相关性与标准化平方收益率 $u_i^2 / \sigma_i^2$ 的自相关性；若模型足够好，$u_i^2/\sigma_i^2$ 应基本消除自相关。

---

## 4. 预测未来波动率与期限结构调整（Slides 32–36）

### 4.1 远期方差均值回归公式（Equation 10.14）
对于平稳 GARCH(1,1)（$\alpha + \beta < 1$），站在第 $n$ 天预测 $k$ 天后的期望方差率：
$$E\left[\sigma_{n+k}^2\right] = V_L + (\alpha + \beta)^k \left(\sigma_n^2 - V_L\right)$$
- 当 $\sigma_n^2 > V_L$ 时，期望方差随 $k$ 指数衰减回落至 $V_L$；当 $\sigma_n^2 < V_L$ 时，随 $k$ 向上回升至 $V_L$。

### 4.2 期权寿命 $T$ 天内的平均年化波动率（Equation 10.15）
令连续均值回归速率 $a = \ln\!\left(\dfrac{1}{\alpha+\beta}\right) = -\ln(\alpha+\beta)$，对 $[0, T]$ 积分平均后年化，得到期限为 $T$ 个交易日的期权预期年化波动率：
$$\sigma(T) = \sqrt{252 \left( V_L + \frac{1 - e^{-aT}}{aT}\Big[V(0) - V_L\Big] \right)}$$

### 4.3 波动率期限结构与 Vega 联动调整（Slides 35–36）
- 当瞬时波动率 $V(0)^{1/2} = \sigma(0)$ 发生微小变化 $\Delta \sigma(0)$ 时，$T$ 天期权的平均年化波动率仅变动：
  $$\Delta \sigma(T) \approx \frac{1 - e^{-aT}}{aT}\,\frac{\sigma(0)}{\sigma(T)}\,\Delta \sigma(0)$$
- **实务启示（Table 10.7）**：计算不同到期日组合的 **Vega** 时，**长期限波动率的平移幅度应显著小于短期限波动率**（例如瞬时波动率跳升 `1%` 时，10 天期波动率上升 `0.97%`，而 500 天期仅上升 `0.33%`）。
