# 01. 风险管理导论、商业银行（SVB 案例）与投资银行

> **整理依据**：`Lecture 1: Introduction`（Part 1: What is Risk? / Financial Market、Part 2: Commercial Banks、Part 3: Investment Banks）  
> **配套刷题**：点击顶部「去刷本章对应题」进入 `ch01`

---

## 1. 风险定义与金融风险分类（Slides 3–4）

- **风险（Risk）**：发生非预期后果（通常是负面后果）的可能性；在**金融风险（Financial Risk）**中，负面后果直接体现为**财务损失（Financial Losses）**。
- **风险管理（Risk Management）**：一门与“不利结果发生的可能性”共存并对其加以识别、度量与控制的学科，核心目标有二：
  1. **避免系统性风险（Avoid systemic risk）**
  2. **提升股东价值（Increase shareholders' value）**

| 风险大类 | 具体风险类型 | 核心定义与触发机制 |
| :--- | :--- | :--- |
| **金融风险** | **信用风险（Credit risk）** | 对手方未按约定支付本息或履行合约义务（not receiving promised payment） |
| **金融风险** | **市场风险（Market risk）** | 因股票、利率、汇率、商品等市场价格波动导致的损失 |
| **金融风险** | **操作风险（Operational risk）** | 业务运营中的流程失误、系统故障、欺诈等事件造成的损失 |
| **金融风险** | **流动性风险（Liquidity risk）** | 因缺乏融资渠道（funding liquidity）或资产难以按公允价变现而无法履约 |
| **金融风险** | **模型风险（Model risk）** | 因模型本身的局限性或错误使用模型而做出不当决策 |
| **金融风险** | **声誉风险（Reputational risk）** | 公司因声誉受损而导致的价值贬损 |
| **非金融风险** | **Cyber / Regulatory / Conduct risk** | 网络安全风险、监管合规风险、行为不当风险等 |

> [!TIP]
> **课堂案例辨析（Slide 8）**：假设今天 ABC 公司股价为 `USD 100`，Bank A 向 Bank B 买入一份 3 个月后以 `USD 100` 购买 100 股 ABC 的股票远期合约。Bank A 面临哪两类核心风险？
> 1. **市场风险**：3 个月后若 ABC 股价跌破 `USD 100`（如跌至 `USD 70`），Bank A 仍必须以 `USD 100` 买入，产生市值亏损。
> 2. **信用风险（对手方风险）**：若 3 个月后 ABC 股价涨至 `USD 130`，合约对 Bank A 有正价值，但 Bank B 可能违约不交割股票。

---

## 2. 风险管理流程、控制策略与量化风险管理（QRM）（Slides 5–10）

### 2.1 三步闭环与五类控制策略

```mermaid
flowchart LR
    I["1. Identify 识别\n• Source of the risk\n• 风险清单 / 财务报表分析 / 情景分析"] --> M["2. Measure 度量\n• Gauge the impact\n• 定量指标 + 定性专家打分"]
    M --> C["3. Manage 控制\n• Set control\n• 规避 / 降低 / 分散 / 转移 / 补偿"]
```

五大**风险控制策略（Risk Control Strategies）**：
1. **风险规避（Risk Avoidance）**：主动放弃或限制高风险业务，从源头消除特定风险。
2. **风险降低（Risk Reduction）**：优化业务流程、强化内控与监督，降低风险发生概率或损失程度。
3. **风险分散（Risk Diversification）**：通过多元化资产组合、业务布局与客户结构避免集中度过高，利用大数定律降低整体风险。
4. **风险转移（Risk Transfer）**：购买商业保险、签订表外对冲合约（hedging contracts）等将风险转移给外部机构。
5. **风险补偿（Risk Compensation）**：提前计提风险准备金或通过提高产品定价来覆盖预期风险成本。

### 2.2 量化风险管理（QRM）的三大难题与局限性
- **QRM 本质**：用数学语言（概率论与统计学）对随机性（randomness）建模，核心围绕**分布建模（相关性与方差）**，应对三大挑战：
  1. **极端事件（Extreme events）**
  2. **相依性与集中度（Interdependence and concentration）**
  3. **尺度问题（Problem of scale）**
- **关键提醒（Slide 10）**：*QRM is not the ultimate answer to risk management!* 优秀的风险管理者还必须具备：**全局视野（Big picture）**、**分析思维（Being analytical）**、**对市场实务的深刻理解（Market practice）**与**良好的沟通能力（Communication skill）**。

---

## 3. 金融市场架构与商业银行运作（Slides 11–23）

```mermaid
flowchart LR
    CS["资金供给方\nCapital Supplier"] -->|"Cash"| FM["金融市场\nFinancial Market"]
    FM -->|"Securities"| CS
    FM -->|"Cash"| CD["资金需求方\nCapital Demander"]
    CD -->|"Securities"| FM
    CS -->|"Cash"| FI["金融中介\nFinancial Intermediaries"]
    FI -->|"Securities"| CS
    FI -->|"Cash"| CD
    CD -->|"Securities"| FI
    FM <-->|"Cash and Securities"| FI
```

### 3.1 商业银行核心业务与分类（Slides 14–19）
- **核心职能**：吸收公众存款（Deposit）与发放贷款及垫款（Loans and advances）；服务零售客户（存款、个贷、信用卡、按揭、财富管理）与公司客户（现金管理、票据贴现、定期项目贷款等）。
- **2025 年全球银行排名（Asia Banker）**：前四位均为中国国有大行（工商银行、农业银行、建设银行、中国银行），第 5 位为摩根大通（JPMorgan Chase，ROE 高达 `17.4%`）。
- **中国银行体系分类**：国有大型商业银行（54% 利润份额）、政策性银行（国开行 CDB、进出口银行 CEIB、农发行 ADBC）、股份制商业银行（21%）、城商行（13%）、农村金融机构（11%）、民营银行（1%）、外资银行（1%）。

### 3.2 银行资产负债表、利润表与高杠杆脆弱性（Slides 20–23）

以课堂简化银行资产负债表（总资产 = 100）为例：

| 科目 | 保守结构（2025） | 激进结构（高杠杆） |
| :--- | :---: | :---: |
| **资产（Assets）** | Cash 5 + Securities 10 + Loans 80 + Fixed 5 = **100** | 同左 = **100** |
| **负债与权益** | Deposits 90 + Subord Debt 5 + **Equity 5** = **100** | Deposits 94 + Subord Debt 5 + **Equity 1** = **100** |

- **正常年份（2025 利润表）**：净利息收入 `3.00` - 贷款损失拨备 `0.80` + 非息收入 `0.90` - 非息支出 `2.50` = 税前营业利润 `0.60`（保守结构下 $\text{ROE} = 0.60 / 5 = 12\%$）。
- **压力情景（2026）**：若贷款损失拨备由 `0.80` 飙升至 `4.00`，税前营业利润变为 `3.00 - 4.00 + 0.90 - 2.50 = -2.60`：
  - 在保守结构（Equity = `5`）下，权益降至 `2.40`，银行仍可存活；
  - 在激进结构（Equity = `1`）下，`-2.60` 的亏损**直接击穿全部股本（资不抵债）**，引发破产。

---

## 4. 硅谷银行（SVB）倒闭案例与债券会计分类（Slides 24–34）

### 4.1 SVB 商业模式与危机演化路径
1. **客户高度集中（Client Niche）**：主要服务早期科技与生命科学初创企业及 VC/PE 基金（未投保大额对公存款占比高达 **94%**，同业 LBOs 均值仅 **41%**）。
2. **低利率期的存款激增与期限错配**：2018–2021 年总资产从 `56.9B` 暴涨至 `211.3B`（39% CAGR），大量资金未发放贷款，而是配置到长期美国国债和机构 MBS（证券占总资产 **55%** vs 同业 **25%**；且其中 **78%** 归入持有至到期 `HTM`）。
3. **快速加息与流动性挤兑**：2022–2023 年美联储激进加息导致债券估值大幅浮亏，同时 VC 融资遇冷使初创客户加速提现；SVB 被迫抛售 AFS 证券**实现巨额亏损**，引发市场恐慌与两天内超 **1,400 亿美元** 存款外流，最终倒闭。

### 4.2 商业银行债券投资的三大财务会计分类（Slides 30–32）

> [!IMPORTANT]
> **高频考点**：假设银行买入面值 1,000 万元、年付息 30 万元的债券，年内利率上升使其公允价值跌至 960 万元（浮亏 40 万元），三类会计处理对**资产负债表**与**利润表**的影响截然不同：

| 会计分类 | 持有目的 | 资产负债表计量 | 利润表影响（本例） | 净资产 / 资本充足率影响 |
| :--- | :--- | :--- | :--- | :--- |
| **AC（摊余成本）**<br>*Amortised Cost / HTM* | 仅以收取合同现金流为目的（持有至到期） | **1,000 万**（按摊余成本，隐藏估值跌价风险） | 仅确认利息收入 **+30 万**（最稳定） | 无直接影响（直到被迫卖出才一次性确认巨亏） |
| **FVOCI（以公允价值计量且其变动计入其他综合收益）**<br>*AFS* | 兼顾收取现金流与出售（双目标） | **960 万**（反映真实市价） | 仅确认利息收入 **+30 万**（不直接冲击当期利润） | **直接减少净资产 40 万**（通过 OCI 削弱资本基础与资本充足率） |
| **FVTPL（以公允价值计量且其变动计入当期损益）**<br>*Trading* | 主要用于交易赚取价差 | **960 万**（反映真实市价） | 利息 `+30 万` - 公允价值变动损失 `40 万` = **净亏损 10 万** | 通过当期净利润下降间接减少留存收益与净资产 |

- **利润波动性排序**：$\text{FVTPL} > \text{FVOCI} > \text{AC}$。
- **净资产直接冲击**：FVOCI 直接计入 OCI 影响净资产，AC（未出售前）不反映市价下跌，FVTPL 通过当期损益表传导。

---

## 5. 证券市场与现代投资银行（Slides 35–45）

- **市场二分法**：
  - **货币市场（Money Market）**（期限 $\le 1$ 年短期证券） vs **资本市场（Capital Market）**（股票、债券等长期证券）。
  - **一级市场（Primary Market）**（新证券发行融资） vs **二级市场（Secondary Market）**（存量证券交易，提供**流动性**与**连续定价机制**）。
  - **交易所市场（Exchanges）** vs **场外市场（OTC Market，无交易所监管的双边交易）**。
- **经纪商市场（Broker）vs 做市商市场（Dealer）**：
  - **Broker（经纪商）**：**代客撮合**（on behalf of others），买卖双方直接成交，收取佣金。
  - **Dealer（做市商）**：**自营盘接盘报价**（on their own behalf），用自有资金提供买卖双边报价，赚取买卖价差并承担库存风险。
- **现代投行三大业务板块**：
  1. **企业融资与并购咨询（Corporate Finance / Advisory）**：M&A、战略/财务重组、国有资产私有化咨询。
  2. **债务市场（Debt Markets / FICC）**：外汇、政府债、债务资本市场（DCM 承销）、公司债、信用衍生品、常规衍生品（Flow Derivatives）及结构化衍生品（Structured Derivatives）的研究、销售与交易。
  3. **股票市场（Equity Markets）**：股权资本市场（ECM 承销与银团发行）、现金股票（Cash Equities）、股票衍生品（Equity Derivatives）。
