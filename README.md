# SEEM5840 Quantitative Risk Management 知识库与苏格拉底刷题系统

> CUHK · SEEM5840 · 2026-27 Semester 1 · 离线交互式复习与题库系统（基于 FINA6122 架构构建）

---

## 📋 课程与考务总览

| 项目 | 详情 |
| --- | --- |
| **课程名称** | SEEM5840 Quantitative Risk Management (3 Units) |
| **任课教师** | Dr. Qi Li (`liqi@se.cuhk.edu.hk`, `qili@cuhk.edu.hk`) |
| **助教 (TA)** | Zhang Nanyi (`1155249004@link.cuhk.edu.hk`) |
| **上课时间/地点** | Saturdays 9:30 AM – 12:15 PM · LT7, Yasumoto International Academic Park |
| **考核构成** | Assignments **20%** + Project **30%** + Final Exam **50%** |
| **期末考试** | **2026-12-19**（Final Exam） |
| **核心教材** | John C. Hull, *Risk Management and Financial Institutions*, 5th Edition (Wiley)；Swaps 参考 *Options, Futures, and Other Derivatives*, 10e Ch. 7 |
| **辅助参考** | Steve L. Allen, *Financial Risk Management: A Practitioner's Guide to Managing Market and Credit Risk*, 2e |

---

## 🚀 快速开始

1. **直接刷题 / 阅读笔记**：在本地浏览器双击打开 `quiz_system.html`（或部署到 GitHub Pages 后访问 `index.html`）。系统离线内置全部讲义笔记（`notes_data.js`）与苏格拉底题库（`quiz_data.js`），无需本地服务器。
2. **增量更新题库与笔记**：在编辑 `notes/*.md` 或 `question_bank/*.json` 后，运行合并与同步脚本：
   ```bash
   python merge_questions.py --rebuild
   ```
   脚本会自动校验全部题库字段并同步生成 `quiz_database.json`、`quiz_data.js` 与 `notes_data.js`。

---

## 📚 知识库笔记导航 (`notes/`)

| 编号 | 文件 | 核心内容与对应资料 | 对应题库 |
| --- | --- | --- | --- |
| **01** | `notes/01-intro-and-financial-institutions.md` | 风险分类、QRM 框架、商业银行资产负债表、SVB 流动性/HTM 危机、AC/FVOCI/FVTPL、Broker vs Dealer、投行业务（Lec 1） | `ch01` (12 题) |
| **02** | `notes/02-market-dynamics-fx-and-money-market.md` | OTC vs ETD、外汇报价/点差/交叉汇率、Outright/NDF/FX Swap/Forward Points、Carry Trade 与 2015 SNB 瑞郎事件、货币市场工具（T-bills/CP/BA/SOFR/Repo/SHIBOR/Fixing Repo）与 2008 MMF Breaking the Buck（Lec 2） | `ch02` (14 题) |
| **03** | `notes/03-market-risk-and-option-greeks.md` | 市场风险因子、BSM PDE、五大 Greeks 公式与对冲直觉、动态对冲与模型误差、Dollar Gamma 与 `50 * $Gamma * R^2`、Static Options Replication（Lec 3 + Appendix + Hull Ch. 8） | `ch03` (15 题) |
| **04** | `notes/04-interest-rate-risk-and-pca.md` | 货币时间价值与复利换算、Spot/Par/Forward Rates、债券五大定理、Duration/PVBP/免疫/Convexity、Bootstrap 与插值、Roll-down、Flattener vs Steepener、Key Rates、USD Swap PCA 三主成分分解（Lec 4） | `ch04` (16 题) |
| **05** | `notes/05-swaps.md` | Vanilla IRS 估值（双债券法 & FRA 法）、Citi/Apple/Intel 案例、比较优势理论及两大现实质疑、Ex 7.1–7.4 核算、货币互换、CDS 与其他奇异互换（Hull OFOD Ch. 7） | `ch05` (14 题) |
| **06** | `notes/06-volatility-ewma-garch.md` | 日/年波动率 `sqrt(252)` 换算、VIX、肥尾与 Power Law、EWMA 递归、GARCH(1,1) 与均值回归、MLE 似然估计与 Variance Targeting、Ljung-Box 自相关检验、Eq 10.14/10.15 期限结构预测与 Vega 调整（Hull RMFI Ch. 10） | `ch06` (14 题) |
| **07** | `notes/07-var-es-and-coherent-measures.md` | VaR 单因子与双因子计算（含 Lec 5 Slide 11 typo 勘误）、Expected Shortfall (ES)、一致性风险度量四大公理与 VaR 次可加性反例、Spectral Risk Measures、平方根法则与一阶自相关修正、Marginal/Incremental/Component VaR、回测检验（Lec 5） | `ch07` (16 题) |
| **08** | `notes/08-historical-sim-evt-and-var-methods.md` | 历史模拟法（4 种指数：等权/标准误/EWMA/Hull-White 波动率缩放）、Bootstrap、Delta-Gamma + Cornish-Fisher 展开、极值理论 EVT（GPD 与 VaR/ES 解析式）、VaR 的 5 大局限与数据质量事故（Hull RMFI Ch. 13 + Lec 8） | `ch08` (14 题) |
| **09** | `notes/09-otc-derivatives-regulation.md` | Variation Margin / Initial Margin / Haircuts、双边 ISDA+CSA vs CCP 中央清算、违约瀑布（Default Waterfall）、清算 vs 未清算监管规则（BCBS-IOSCO）、Grid 法 vs ISDA SIMM、3-Dealer 双边与多边净额结算悖论、Rehypothecation（Hull RMFI Ch. 17） | `ch09` (12 题) |
| **10** | `notes/10-assignments-solutions.md` | **Assignment 1 (Q1–Q11) 全解析** + **Assignment 2 解析题 (Q1–Q13) 全精解**与 `.xls` 依赖题（Q4/Q5/Q7/Q8/Q11/Q12）Excel/Solver 实操模板 | `hw01` (18 题) |

> **待补充章节**：课程大纲中的 Weeks 9–11（Credit Risk / Credit Derivatives / Counterparty Credit Risk）讲义暂未提供，后续拿到课件后可按相同格式补充 `notes/11-...md` 与对应 `question_bank/`。

---

## 🎯 苏格拉底题库统计 (`question_bank/` · 共 145 题)

| 题库文件 | 章节 ID | 题量 | 覆盖重点 |
| --- | --- | --- | --- |
| `ch01-intro-banks.json` | `ch01` | 12 | 银行资产负债表、SVB 案例、会计计量分类、Broker/Dealer、投行职能 |
| `ch02-fx-money-market.json` | `ch02` | 14 | 外汇点差与交叉汇率、远期点数与 NDF/FX Swap、Carry Trade、货币市场与 Repo |
| `ch03-option-greeks.json` | `ch03` | 15 | Greeks 符号与对冲、BSM PDE 平衡、Dollar Gamma 近似 PnL、静态期权复制 |
| `ch04-interest-rate-pca.json` | `ch04` | 16 | 利率转换、五大债券定理、久期与凸度、Bootstrap、Roll-down、PCA 三主成分 |
| `ch05-swaps.json` | `ch05` | 14 | IRS 现金流、比较优势、双债券/FRA 定价、货币互换、CDS |
| `ch06-volatility-garch.json` | `ch06` | 14 | 隐含与实现波动率、EWMA/GARCH(1,1)、MLE 与 Variance Targeting、期限结构 |
| `ch07-var-es.json` | `ch07` | 16 | VaR 与 ES 计算、四大公理与次可加性、自相关修正、风险分解与回测 |
| `ch08-hs-evt-methods.json` | `ch08` | 14 | 历史模拟法四种扩展、Delta-Gamma-Normal、EVT GPD 参数与尾部公式、数据事故 |
| `ch09-otc-regulation.json` | `ch09` | 12 | VM/IM、CCP 违约瀑布、Grid vs SIMM、多边净额结算、再质押风险 |
| `hw01-hw02.json` | `hw01` | 18 | Assignment 1 & 2 高频计算题、易错边界条件与作业陷阱复盘 |

---

## 🛠️ 仓库目录结构

```text
SEEM5840/
├── README.md                  # 本总览文件
├── index.html                 # 跳转入口（适配 GitHub Pages）
├── quiz_system.html           # 离线单文件笔记阅读 + 苏格拉底交互刷题系统
├── merge_questions.py         # 题库校验、合并与 notes_data.js / quiz_data.js 生成器
├── quiz_database.json         # 合并后的完整 JSON 题库（由脚本自动生成）
├── quiz_data.js               # 离线题库 JS 包（由脚本自动生成）
├── notes_data.js              # 离线笔记 JS 包（由脚本自动生成）
├── push_to_github.bat         # 一键推送脚本
├── notes/                     # 10 份 Markdown 精读笔记
└── question_bank/             # 10 份苏格拉底式 JSON 题库（共 145 题）
```
