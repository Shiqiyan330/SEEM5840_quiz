# 08. 历史模拟法、极值理论（EVT）与 VaR 方法论对比

> **整理依据**：教材 *Hull RMFI 5e* `Chapter 13: Historical Simulation and Extreme Value Theory`（Slides 1–25）与 `Lecture 8: VaR Methodologies`（Slides 1–12）  
> **配套刷题**：点击顶部「去刷本章对应题」进入 `ch08`

---

## 1. 历史模拟法（Historical Simulation, HS）基础与四指数实例（Ch. 13 Slides 1–9）

### 1.1 场景生成规则：百分比变动 vs 实际变动（Slides 2–4）
设使用过去 $n$ 天历史数据（今天为第 $n$ 天），$v_i$ 为某风险因子在第 $i$ 天的值，第 $i$ 个历史情景预测明日（第 $n+1$ 天）的值为：
- **比例/百分比变动**（适用于股价、指数、汇率等非负价格变量）：
  $$v_{n+1}^{(i)} = v_n \cdot \frac{v_i}{v_{i-1}}$$
- **实际绝对变动**（适用于**利率、信用利差、波动率**等可能接近零甚至为负的变量）：
  $$v_{n+1}^{(i)} = v_n + (v_i - v_{i-1})$$

### 1.2 四指数全球股票组合标准结果（2008-09-25，总投资 `USD 10M`，Tables 13.1–13.4）
- 投资权重：DJIA `4,000k`、FTSE 100 `3,000k`、CAC 40 `1,000k`、Nikkei 225 `2,000k`，取最近 `500` 天情景。
- 将 `500` 个情景损失从大到小排序（最坏前 5 依次为 `477.841`, `345.435`, `282.204`, `277.041`, `253.385`，单位 `$000s`）：
  - **1 日 99% VaR**：取第 5 差损失 $= \mathbf{253,385\text{ USD}}$。
  - **1 日 99% ES**：前 4 差损失均值 $= (477,841 + 345,435 + 282,204 + 277,041)/4 = \mathbf{345,630\text{ USD}}$。
- **Stressed VaR 与 Stressed ES（Slide 9）**：不再取“最近 $n$ 天”，而是特意选取**历史上对当前组合特别恶劣的一段危机时期**（如 2008 年雷曼危机窗口）来生成情景。

---

## 2. 历史模拟法精度估计与三大改进方法（Ch. 13 Slides 10–19）

### 2.1 分位数估计的标准误（Standard Error，Slides 10–11）
若从 $n$ 个观测样本中估计第 $q$ 分位数 $x$，其抽样标准误为：
$$\text{SE}(x) = \frac{1}{f(x)}\sqrt{\frac{q(1-q)}{n}}$$
其中 $f(x)$ 为用平滑近似分布估计的在分位点 $x$ 处的概率密度。
- **Example 13.1**：$n=500$，$q=0.01$，用 $\mathcal{N}(0, 10^2)$ 近似密度，1% 分位 `23.26` 处密度 $f(23.26) = 0.0027 \implies \text{SE} = \frac{1}{0.0027}\sqrt{\frac{0.01\times 0.99}{500}} = \mathbf{1.67\text{ M}}$。

### 2.2 改进一：时间指数加权（Weighting of Observations，Slides 12–13）
- 越近的历史情景赋予越高权重，按 $\lambda$（如 **$\lambda = 0.995$**）随时间回溯指数衰减（权重归一化后总和为 1）。
- 将所有情景按**损失从最坏到最好**排序，从最坏情景开始**累加权重**直到达到目标尾概率（`0.01`）。
  - Table 13.5 结果：第 3 差情景（#349 损失 `282.204k`）时累计权重达 `0.01027 > 0.01` $\implies$ **99% VaR 升至 `282,204 USD`**；**99% ES** 为加权尾均值 **`400,914 USD`**（对近期市场剧烈波动反应显著加快）。

### 2.3 改进二：波动率缩放（Volatility Scaling，Slides 14–17）
- **单因子波动率缩放（Hull-White 方法，Slides 14–16）**：用 EWMA/GARCH 跟踪每个市场变量每日波动率，若当前预测波动率 $\sigma_{n+1}$ 是历史第 $i$ 天波动率 $\sigma_i$ 的 $\beta = \sigma_{n+1}/\sigma_i$ 倍，则把第 $i$ 天的日变动放大/缩小 $\beta$ 倍：
  $$v_{n+1}^{(i)} = v_n\,\frac{v_{i-1} + (v_i - v_{i-1})\,\sigma_{n+1}/\sigma_i}{v_{i-1}}$$
  在 2008 年 9 月高波动环境下，该方法能迅速产生**超越历史单日极值的模拟损失**（Table 13.7：**99% VaR = `602,968 USD`**，**99% ES = `786,855 USD`**）。
- **组合层简化波动率缩放（Slide 17）**：直接对已生成的标准 HS 组合损失序列用 EWMA 估算组合波动率比率 $\beta_P$，将第 $i$ 天总损失直接乘以 $\beta_P$（得到 **VaR = `627,916 USD`**、**ES = `777,545 USD`**）。

### 2.4 置信区间自助法（Bootstrap）与 Delta-Gamma 加速（Slides 18–19）
- **Bootstrap 法**：对 `500` 个历史日变动进行**有放回抽样**（重复 1,000 组各 500 天的样本，共 50 万次抽样），每组算一个 VaR，进而得到 VaR 的 `95%` 经验置信区间。
- **Delta-Gamma 快速近似**：为避免对含大量期权的组合逐日全额重估（Full Revaluation）带来过高算力消耗，可用二阶近似代替全估值：
  $$\Delta P \approx \sum_{i=1}^{n}\delta_i \Delta S_i + \frac{1}{2}\sum_{i=1}^{n}\sum_{j=1}^{n}\gamma_{ij}\Delta S_i \Delta S_j$$

---

## 3. 极值理论（Extreme Value Theory, EVT）（Ch. 13 Slides 20–25）

- **核心定理（Gnedenko 定理 / POT 阈值超额法）**：对于广泛分布的右尾（研究左尾时取 $-x$ 转化为右尾），只要选定足够高的阈值 $u$，条件超额分布 $v - u \mid v > u$ 趋近于**广义帕累托分布（GPD）**：
  $$G_{\xi,\beta}(y) = 1 - \left[1 + \frac{\xi}{\beta} y\right]^{-1/\xi}$$
  其中 $\xi$ 为**形状参数（Shape）**、$\beta > 0$ 为**尺度参数（Scale）**。
- **参数 MLE 估计（Equation 13.7）**：将大于 $u$ 的 $n_u$ 个观测按降序排列，最大化对数似然：
  $$\max_{\xi,\beta} \sum_{i=1}^{n_u} \ln\left[\frac{1}{\beta}\left(1 + \frac{\xi(v_i - u)}{\beta}\right)^{-1/\xi - 1}\right]$$
- **尾部概率与幂律的等价性（Slide 24）**：
  $$\operatorname{Prob}(v > x) = \frac{n_u}{n}\left[1 + \xi\frac{x - u}{\beta}\right]^{-1/\xi}$$
  当 $u = \beta/\xi$ 时直接化简为幂律 $\operatorname{Prob}(v > x) = K x^{-\alpha}$，其中 $\mathbf{\alpha = 1/\xi}$——这解释了为何金融肥尾普遍服从幂律。
- **EVT 的 VaR 与 ES 封闭解（置信水平 $q$，Slide 25）**：
  $$\boxed{\text{VaR} = u + \frac{\beta}{\xi}\left\{\left[\frac{n}{n_u}(1 - q)\right]^{-\xi} - 1\right\}}, \qquad \boxed{\text{ES} = \frac{\text{VaR} + \beta - \xi u}{1 - \xi}}$$

---

## 4. VaR 方法论对比、常见陷阱与数据完整性（Lecture 8 Slides 1–12）

### 4.1 VaR 模型五大潜在故障源（Lecture 8 Slide 2）
1. 理论健全性不足（Theoretical soundness）
2. 数据完整性缺失（Data integrity）
3. 模型假设失效（Assumption failure）
4. 模型表现随时间退化（Performance deteriorating through time）
5. 底层 IT/风控基础设施薄弱（Poor infrastructure）

### 4.2 参数法 vs 历史模拟法全面对比（Lecture 8 Slides 3–8）

| 维度 | 参数法（Parametric Approach） | 历史模拟法（Historical Simulation） |
| :--- | :--- | :--- |
| **核心优势** | 1. 充分利用分布信息，统计效力强；<br>2. 通常有解析封闭公式，计算极快 | 1. 直观易懂、易于向管理层汇报；<br>2. 天然内嵌真实方差-协方差与非线性结构；<br>3. 无需对 PnL 分布做参数假设，兼容任意复杂头寸；<br>4. 易改造引入时间权重/波动率缩放 |
| **核心劣势** | 1. 高度依赖假定的密度函数（如正态分布会低估肥尾）；<br>2. 扩展至 Delta-Gamma 非线性高阶模型困难 | 1. **完全依赖历史数据集**（对近期突发事件反应迟钝，样本期波动率主导估值，无法生成历史未见的极端值）；<br>2. **样本长度两难**（太短不够稳健，太长历史相关性存疑，且新金融工具缺乏历史数据） |

### 4.3 债券 VaR 两种参数路径（Lecture 8 Slides 4–6）
1. **Approach 1（方差-协方差 Delta-Normal 法）**：计算修正久期/PV01 与收益率日波动率，套用 $\text{VaR}_{99\%} = \text{PV01} \times \sigma_y \times N^{-1}(0.99)$。**误差来源**：忽略债券**凸性（线性误差）**、假设收益率曲线平坦及利率正态分布；久期越长，线性近似误差越大（Slide 5 显示 30 年期低息债在大波动下误差急剧放大）。
2. **Approach 2（模拟全值重估法）**：假设收益率冲击 $\varepsilon_i \sim \mathcal{N}(0, \sigma^2)$，逐一用精确现金流折现公式重估 $\Delta P_i$ 再取 99% 分位——**消除了久期凸性近似误差**，但仍受限于“收益率曲线仅平行上下移动”与“正态分布”两个假设。

### 4.4 历史模拟法的理论检验清单与数据治理（Lecture 8 Slides 9–12）
- **五项理论自查**：数据是否平稳？情景生成用相对变动还是绝对变动？历史事件是否被等权处理？时间窗口是否足够长？PnL 重估是否稳健？
- **三大数据完整性隐患**：数据源可靠性、**非同步交易时间差（Nonsynchronous data**，如同一资产在不同时区交易所报价）、**数据错误或缺失**（陈旧数据 Stale data、单位/正负号/币种人为错误）。
- **缺失数据修补两招**：① 沿用前一交易日数据（Fill in previous day's data）；② 通过市场/基准因子 **$\beta$ 回归**估算变动。
- **三大常见假设批判**：收益率零均值假设（长期趋势资产会偏误）、$\sqrt{T}$ 缩放假设（破坏于自相关与波动率聚集）、正态分布假设（低估肥尾）。
