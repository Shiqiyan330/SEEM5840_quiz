# 09. 场外衍生品监管、保证金、CCP 与净额结算

> **整理依据**：教材 *Hull RMFI 5e* `Chapter 17: Regulation of OTC Derivatives Market`（Slides 1–21）  
> **配套刷题**：点击顶部「去刷本章对应题」进入 `ch09`

---

## 1. 保证金机制与抵押品折扣（Slides 2–4）

- **变动保证金（Variation Margin, VM）**：反映衍生品头寸每日市价变动（Mark-to-Market）的保证金。若 A 与 B 的未平仓合约对 A 的价值当天上升 `X`，则 B 必须向 A 补充价值 `X` 的合格抵押品。
- **初始保证金（Initial Margin, IM）**：即使存在每日变动保证金，如果 B 发生违约，A 仍可能因为以下两项摩擦遭受损失，因此必须额外收取 **IM** 作为缓冲：
  1. 违约发生时，B 的最新变动保证金往往尚未及时补足（存在追缴/平仓时间窗口风险）；
  2. A 在市场中寻找替代交易（Replace transactions）时会承受**买卖价差（Bid-offer spreads）**损失。
- **抵押品折扣（Haircuts）**：现金保证金通常支付利息（不同于期货的每日无负债现金结算）；若以国债等非现金证券作为抵押品，需按证券市场价值扣除一定百分比的 **Haircut** 作为抵押品估值，以防范抵押品自身价格下跌。

---

## 2. 双边清算 vs 中央对手方（CCP）清算（Slides 5–11）

```mermaid
flowchart LR
    subgraph Bil["双边清算 Bilateral Clearing"]
        B1["交易方之间两两签协议\n网状连接 N(N-1)/2 条关系"]
        B2["ISDA Master Agreement + CSA\n含提前终止条款 & Netting"]
    end
    subgraph Cen["中央清算 Central Clearing (CCP)"]
        C1["Company A ──(5% / LIBOR)──> CCP ──(5% / LIBOR)──> Company B"]
        C2["星形拓扑：CCP 充当买方的卖方、卖方的买方"]
    end
```

### 2.1 中央清算（Central Clearing）与 CCP 违约损失瀑布（Slides 6–9）
- **运作方式**：CCP 介入交易双方之间充当共同对手方，同时向会员收取 **初始保证金（IM，大致覆盖 99% 置信度下 5 天价格变动）** 与 **变动保证金（VM）**。
- **全球三大代表性 CCP**：**SwapClear**（伦敦 LCH Clearnet）、**Clearport**（芝加哥 CME Group）、**ICE Clear Credit**（洲际交易所 ICE）。
- **CCP 违约损失承担顺序（Default Waterfall，Slide 9 — 必背四层）**：
  1. **违约会员的初始保证金**（Initial margin of defaulting member）
  2. **违约会员的违约基金出资**（Default fund contributions of defaulting member）
  3. **其他非违约会员的违约基金出资**（Default fund contributions of other members）
  4. **CCP / 交易所清算所的自有权益资本**（Equity of CCP/Exchange Clearing House）

### 2.2 双边清算（Bilateral Clearing）与净额结算（Netting）（Slides 10–11）
- **法律框架**：通常受 **ISDA 主协议（Master Agreement）** 管辖，内含 **信用支持附件（Credit Support Annex, CSA）** 约定抵押品安排。
- **提前终止条款（Early Termination）**：不受常规破产自动冻结规则限制——守约方有权保留对方已缴纳的抵押品直至覆盖所欠金额；守约方索赔额基于**中间市场价值（Mid-market values）加上半个买卖价差（Half the bid-offer spread）**来反映平仓替换成本。
- **净额结算（Netting）**：ISDA 主协议与 CCP 共同具备的核心风控机制——在违约清算或保证金计算时，将双方名下**所有合约合并视作单一净交易**，从而大幅降低初始保证金与信用风险敞口。

---

## 3. 后危机时代 OTC 衍生品监管改革（Slides 12–16）

### 3.1 标准化（Cleared）vs 非标准化（Uncleared）监管对比总表

| 监管维度 | 标准化合约（如 Plain Vanilla IRS、Index CDS） | 非标准化合约（Uncleared 双边清算交易） |
| :--- | :--- | :--- |
| **交易场所** | 必须在电子交易平台（Electronic platforms）成交 | 双边议价成交 |
| **清算机制** | 必须通过 **CCP** 集中清算 | 双边清算（不经 CCP） |
| **交易报告** | 全部 OTC 交易必须向**中央交易数据库（Central Trade Repository）**报告 | 同左，均需向中央交易数据库报告 |
| **保证金要求** | 向 CCP 缴纳 **VM + IM** | 金融机构间也必须强制缴纳 **VM + IM**（2016–2020 分阶段实施） |
| **IM 覆盖标准** | 约 **5 天**价格变动、**99%** 置信度 | **压力市场条件下 10 天价格变动、99% 置信度** |
| **IM 存放方式** | 存放在 CCP | **VM 在交易双方间直接划转；IM 必须存放在独立第三方托管机构（Third party）** |

### 3.2 非清算交易初始保证金计算与流动性压力（Slides 15–16）
- **两种计算标准**：
  1. **巴塞尔委员会 Grid 法**：按名义本金的一定百分比计提 IM（**不允许净额抵消 No netting**，资本效率低）。
  2. **ISDA 标准初始保证金模型（SIMM）**：基于模型构建法（Model-building approach），统一处理 **Delta 与 Gamma 风险**，允许风险因子内净额抵消。
- **抵押品流动性压力**：强制全行业缴纳 IM（且通常必须为现金或高评级政府债券）大幅推高全市场对优质抵押品的需求，容易引发流动性紧缩压力。

---

## 4. 深度思辨：CCP 会不会反而降低净额结算收益？（Slides 17–21）

### 4.1 3 个交易商 $\times$ 2 类产品反例（Slide 18）
- **理论直觉**：CCP 整合了多边交易，把不同对手方的标准合约集中净额抵消，看似必然降低敞口。
- **反例局限**：因为**标准化合约（经 CCP 清算）与非标准化合约（双边清算）不能相互净额抵消**，原本在同一对手方名下可以跨产品正负抵消的头寸被强行拆开！
- **Slide 18 数值结果**：
  - 全双边净额下，平均总敞口为 `(0 + 100 + 20) / 3 = 40`。
  - 拆分出 CCP 清算后，各交易商对其他交易商及 CCP 的总敞口反而飙升至 **`110`**（即使剔除对 CCP 本身的敞口，均值仍有 **`70 > 40`**）！因此，引入 CCP 后全市场净额抵消的总体收益**完全可能不升反降**。

### 4.2 抵押品再质押（Rehypothecation）、市场趋同与 TBTF（Slides 19–21）
- **再质押（Rehypothecation）**：指把某对手方交给你方的抵押品，转手用于满足另一对手方向你方提出的抵押品要求。**新监管规则严格限制了再质押行为**（尤其第三方托管的 IM 不得再质押）。
- **市场趋同（Convergence）**：在交易电子化、中央清算化与保证金强制化之后，**OTC 市场与交易所场内衍生品市场的边界正迅速趋同**。
- **CCP 与“大而不能倒（Too-Big-To-Fail, TBTF）”**：有人批评 CCP 成为系统性风险高度集中的**新一代 TBTF 机构**；但支持者认为 **CCP 结构透明、业务单一（不做自营借贷），比大型商业/投资银行更容易监管**，风险向 CCP 集中反而让金融体系更安全。
