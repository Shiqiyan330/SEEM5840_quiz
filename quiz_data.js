// 自动生成，请勿手改：编辑 quiz_database.json 后运行 python merge_questions.py
window.QUIZ_DATA = {
  "schemaVersion": 3,
  "title": "SEEM5840 Quantitative Risk Management 苏格拉底刷题题库",
  "chapters": [
    {
      "id": "ch01",
      "title": "01. 风险导论、商业银行与投行"
    },
    {
      "id": "ch02",
      "title": "02. 外汇市场、套息交易与货币市场"
    },
    {
      "id": "ch03",
      "title": "03. 市场风险、期权 Greeks 与对冲"
    },
    {
      "id": "ch04",
      "title": "04. 利率风险、久期凸性与 PCA"
    },
    {
      "id": "ch05",
      "title": "05. 利率互换、货币互换与 CDS"
    },
    {
      "id": "ch06",
      "title": "06. 波动率、EWMA、GARCH 与 MLE"
    },
    {
      "id": "ch07",
      "title": "07. VaR、ES、一致性度量与回测"
    },
    {
      "id": "ch08",
      "title": "08. 历史模拟、EVT 与 VaR 方法论"
    },
    {
      "id": "ch09",
      "title": "09. OTC 衍生品监管、保证金与 CCP"
    },
    {
      "id": "hw01",
      "title": "HW. Assignment 1 & 2 核心题型精练"
    }
  ],
  "questions": [
    {
      "id": "ch01-001",
      "chapter": "ch01",
      "type": "single",
      "question": "某金融机构因错误使用了未考虑肥尾特征的正态 VaR 模型，导致在市场剧烈波动下做出错误仓位决策并蒙受亏损。按照 Lecture 1 的风险分类，该决策失误本身主要归属于哪类金融风险？",
      "options": [
        "信用风险（Credit risk）",
        "模型风险（Model risk）",
        "流动性风险（Liquidity risk）",
        "声誉风险（Reputational risk）"
      ],
      "answer": [
        1
      ],
      "hint": "题干强调的根源是“模型本身的局限性或错误使用模型导致不当决策”。Lecture 1 把它单列为哪一类？",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 3 明确定义：Model risk（模型风险）是指“因模型的局限性（model limitations）或错误使用模型而做出不当决策”的风险。\n\n【陷阱拆解】\n- 市场价格波动本身是 Market risk，但因“误用模型/忽略模型前提”引发的决策失误属于 Model risk。\n\n【再想一步】如果银行员工在后台操作时把卖出方向输成了买入方向，这又属于哪类风险？（答案：Operational risk 操作风险）",
      "difficulty": "easy",
      "tags": [
        "风险分类",
        "模型风险"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §1"
    },
    {
      "id": "ch01-002",
      "chapter": "ch01",
      "type": "multi",
      "question": "今天 ABC 公司股价为 USD 100，Bank A 向 Bank B 买入一份 3 个月后以 USD 100 购买 100 股 ABC 的股票远期合约。3 个月内 Bank A 面临的核心金融风险有哪些？",
      "options": [
        "市场风险：若到期时 ABC 股价跌至 USD 70，Bank A 仍须以 USD 100 买入而亏损",
        "信用风险：若到期时 ABC 股价涨至 USD 130，Bank B 可能违约拒绝交割股票",
        "因为该远期是场外双边合约且目前价格等于即期价，Bank A 在到期前没有任何市场风险",
        "因为 Bank A 是买方而非卖方，Bank A 绝不会承受信用风险"
      ],
      "answer": [
        0,
        1
      ],
      "hint": "试想到期时股票大跌和大涨两种极端情景：大跌时谁亏？大涨时谁有动机违约？",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 8 经典案例：\n- 选项 A 正确：远期锁定买价为 USD 100，若市价下跌，多头承担价格下行的市场风险。\n- 选项 B 正确：若市价大幅高于 USD 100，合约对 Bank A 为正值、对 Bank B 为负值，Bank B 存在违约不履约的对手方信用风险。\n- 选项 C、D 错误：远期合约无论方向如何，均同时承载价格波动风险与当合约处于实值状态时的对手方信用风险。\n\n【再想一步】如何降低 Bank B 在合约处于浮亏时的违约动机？（提示：第 9 章的变动保证金 Variation Margin）",
      "difficulty": "medium",
      "tags": [
        "远期合约风险",
        "市场风险",
        "信用风险"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §1"
    },
    {
      "id": "ch01-003",
      "chapter": "ch01",
      "type": "single",
      "question": "某银行主动退出了高风险的次级按揭贷款业务线以彻底消除相关敞口。这种做法属于五大风险控制策略中的哪一种？",
      "options": [
        "风险降低（Risk Reduction）",
        "风险分散（Risk Diversification）",
        "风险规避（Risk Avoidance）",
        "风险转移（Risk Transfer）"
      ],
      "answer": [
        2
      ],
      "hint": "注意关键词：“主动放弃或限制高风险业务，从源头彻底消除”。这与“保留业务但买保险”或“优化流程”有何不同？",
      "explanation": "【苏格拉底解析】\n- Risk Avoidance（风险规避）指主动放弃或限制高风险业务活动，从源头消除特定风险。\n- Risk Reduction 是保留业务但通过内控/流程优化减轻损失；Risk Diversification 是分散集中度；Risk Transfer 是通过保险或衍生品对冲转嫁风险；Risk Compensation 是计提拨备或风险定价补偿。\n\n【再想一步】为什么银行不可能对所有业务都采取 Risk Avoidance？",
      "difficulty": "easy",
      "tags": [
        "风险控制策略",
        "风险规避"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §2.1"
    },
    {
      "id": "ch01-004",
      "chapter": "ch01",
      "type": "tf",
      "question": "判断：量化风险管理（QRM）只要数学模型足够复杂精密，就可以成为风险管理的终极答案，无需依赖管理者对市场实务的理解或沟通能力。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "回想 Lecture 1 Slide 10“A reminder!”的红字标题以及好风险管理者的四大素质。",
      "explanation": "【苏格拉底解析】\n错误！Lecture 1 Slide 10 明确强调：“QRM is not the ultimate answer to risk management!” 优秀的风险管理者还必须具备全局视野（Big picture）、分析能力、对市场实务的深刻理解（Market practice）以及良好的沟通能力（Communication skill）。\n\n【再想一步】为何“沟通能力”被放在与数学分析同等重要的位置？因为风险量化结果必须向非技术背景的高管和监管层清晰传达。",
      "difficulty": "easy",
      "tags": [
        "QRM局限性",
        "风险治理"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §2.2"
    },
    {
      "id": "ch01-005",
      "chapter": "ch01",
      "type": "single",
      "question": "在课堂商业银行简化资产负债表案例中，总资产为 100。正常年份净利息收入 3.00、非息收入 0.90、非息支出 2.50。若来年贷款损失拨备从 0.80 恶化至 4.00，下列哪种资本结构会直接破产（资不抵债）？",
      "options": [
        "存款 90 + 次级债 5 + 股本（Equity）5",
        "存款 94 + 次级债 5 + 股本（Equity）1",
        "存款 85 + 次级债 5 + 股本（Equity）10",
        "三者均不会破产，因为存款足以覆盖拨备"
      ],
      "answer": [
        1
      ],
      "hint": "先算出拨备恶化后的税前营业利润：3.00 - 4.00 + 0.90 - 2.50 = ？再对比哪种 Equity 小于该亏损额。",
      "explanation": "【苏格拉底解析】\n税前营业利润 = 3.00 - 4.00 + 0.90 - 2.50 = -2.60。\n- 当 Equity = 5 时，亏损 2.60 后仍剩 2.40 权益，银行存活；\n- 当激进结构仅有 Equity = 1 时，-2.60 的亏损直接击穿全部 1 单位股本，导致资不抵债而倒闭。\n\n【陷阱拆解】存款是银行的负债而非吸收亏损的缓冲垫；吸收资产减值损失的第一道防线是股本（Equity Capital）。\n\n【再想一步】巴塞尔协议为何强制规定银行必须满足最低核心一级资本充足率？",
      "difficulty": "medium",
      "tags": [
        "商业银行",
        "杠杆与资本充足"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §3.2"
    },
    {
      "id": "ch01-006",
      "chapter": "ch01",
      "type": "multi",
      "question": "【不定项辨析】关于硅谷银行（SVB）在 2023 年倒闭的结构性原因，下列描述正确的有：",
      "options": [
        "客户高度集中于科技初创企业与风投机构，未投保（Uninsured）存款占总存款比例高达 94%（远高于同业均值 41%）",
        "低利率期间存款暴增后，SVB 将大量资金配置于长期固定收益证券（占总资产 55%），且其中 78% 归类为持有至到期（HTM）",
        "美联储快速加息推高债券估值浮亏，叠加 VC 融资放缓引发客户抽贷/提款，迫使 SVB 抛售证券实现亏损并触发两天超 1,400 亿美元挤兑",
        "SVB 倒闭的主要原因是发放了大量高违约率的次级个人信用卡贷款导致坏账率飙升"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "对照 Lecture 1 Slide 34 Fed 报告中 SVBFG 与 LBOs 的同行对比表：SVB 资产端重在贷款还是重在证券？",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均准确还原了 SVB 危机链条：负债端高度集中且未投保大额存款占比 94% $\\to$ 资产端重仓长期美债/MBS（证券占总资产 55%，贷款仅 35%）且 78% 划入 HTM $\\to$ 激进加息导致久期浮亏与存款外流共振。\n- 选项 D 错误：SVB 资产质量在信用违约层面其实并不差（“low credit loss lending”），真正致命的是**利率风险（久期错配）+ 流动性风险（未投保客户集中挤兑）**。\n\n【再想一步】为何 78% 划入 HTM 会计分类在流动性危机来临时反而成为致命枷锁？",
      "difficulty": "medium",
      "tags": [
        "SVB案例",
        "利率风险",
        "流动性挤兑"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §4.1"
    },
    {
      "id": "ch01-007",
      "chapter": "ch01",
      "type": "single",
      "question": "假设银行年初以 1,000 万元买入一张每年付息 30 万元的债券，年内市场利率上升使其公允价值跌至 960 万元（浮亏 40 万元）。若该债券被分类为 FVOCI（以公允价值计量且其变动计入其他综合收益），年末财务报表会如何体现？",
      "options": [
        "资产负债表仍记为 1,000 万元，利润表确认 30 万元利息收入",
        "资产负债表记为 960 万元，利润表仅确认 30 万元利息收入，净资产因 OCI 减少而直接下降 40 万元",
        "资产负债表记为 960 万元，利润表确认 30 万利息减去 40 万跌价损失，净利润为 -10 万元",
        "资产负债表和利润表均不反映任何变化，直到债券到期"
      ],
      "answer": [
        1
      ],
      "hint": "逐一区分三大分类：哪个在 B/S 按市价、I/S 只记利息、同时直接把未实现跌价计入 OCI 削弱净资产？",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 31–32 对比：\n- **AC（摊余成本）**：B/S 记 1,000 万，I/S 记 +30 万利息，净资产暂不受浮亏直接冲击（选项 A）。\n- **FVOCI**：B/S 按公允价值记 960 万，I/S 仍只确认 +30 万利息，但 40 万公允价值下跌计入其他综合收益（OCI），**直接减少净资产 40 万**（选项 B 正确）。\n- **FVTPL**：B/S 记 960 万，I/S 直接计入 40 万跌价损失，使当期净利变动为 30 - 40 = -10 万（选项 C）。\n\n【再想一步】三类会计分类下，当期利润波动性从大到小如何排序？（答案：FVTPL > FVOCI > AC）",
      "difficulty": "medium",
      "tags": [
        "债券会计分类",
        "FVOCI",
        "银行报表"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §4.2"
    },
    {
      "id": "ch01-008",
      "chapter": "ch01",
      "type": "single",
      "question": "在三类债券投资会计分类中，按当期利润（Income Statement）波动性从高到低排列，正确的顺序是：",
      "options": [
        "AC > FVOCI > FVTPL",
        "FVOCI > FVTPL > AC",
        "FVTPL > FVOCI > AC",
        "FVTPL > AC = FVOCI（仅持有且未卖出前）"
      ],
      "answer": [
        2
      ],
      "hint": "请回忆 Lecture 1 Slide 31 右侧“Key Takeaways”框中的明确总结。",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 31 Key Takeaways 原文总结：\n- Profit volatility: FVTPL > FVOCI > AC（虽然在未卖出前 FVOCI 与 AC 的当期利息收入相同，但若涉及卖出或减值，FVOCI 的累计 OCI 变动会转出影响损益，整体利润波动性仍高于纯粹持有至到期的 AC）。\n- Net asset impact: FVOCI direct; AC/FVTPL indirect。\n\n【再想一步】如果监管机构把未实现损益也强制计入银行监管资本，哪类银行受加息冲击最大？",
      "difficulty": "easy",
      "tags": [
        "FVTPL",
        "FVOCI",
        "AC"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §4.2"
    },
    {
      "id": "ch01-009",
      "chapter": "ch01",
      "type": "single",
      "question": "在证券二级市场中，经纪商市场（Broker Market）与做市商市场（Dealer Market）的根本区别在于：",
      "options": [
        "Broker 只服务个人投资者，Dealer 只服务机构投资者",
        "Broker 代表客户撮合买卖双方直接成交（on behalf of others），而 Dealer 用自有资金作为交易对手方直接报价成交（on their own behalf）",
        "Broker 只交易股票，Dealer 只交易政府债券",
        "Broker 市场只在交易所存在，Dealer 市场只在银行柜台存在"
      ],
      "answer": [
        1
      ],
      "hint": "谁充当“中间接盘侠”并承担库存风险？谁只是“牵线搭桥赚佣金”？",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 38 原文：“A broker executes the trade on behalf of others while a dealer trades on their own behalf.” 做市商（Dealer / Market Maker）以自有账户报出买卖双边价格并承担库存头寸与价格波动风险；经纪商（Broker）仅负责将买方与卖方撮合在一起直接成交。\n\n【再想一步】投资银行中的 “Broker-Dealer” 为什么常同时具备两种身份？",
      "difficulty": "easy",
      "tags": [
        "Broker vs Dealer",
        "二级市场"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §5"
    },
    {
      "id": "ch01-010",
      "chapter": "ch01",
      "type": "multi",
      "question": "【不定项陷阱】关于现代投资银行（Modern Investment Banking）的业务部门划分，下列说法正确的有：",
      "options": [
        "企业融资与咨询（Corporate Finance / Advisory）涵盖并购重组（M&A）及政府国有资产私有化咨询",
        "债务市场（Debt Markets / FICC）通常包含外汇、政府债、公司债、信用衍生品以及常规/结构化衍生品业务",
        "股票市场（Equity Markets）既包括新股发行承销（ECM），也包括现金股票及股票衍生品的研究、销售与交易",
        "现代投资银行的核心利润完全来自于向零售储户吸收活期存款并发放个人按揭贷款"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "对比 Lecture 1 Part 2（商业银行）与 Part 3（投资银行） slides 41–43 的三大业务树。",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均与 Lecture 1 Slides 41–43 业务架构完全一致。\n- 选项 D 错误：向零售储户吸收存款并发放个人按揭贷款属于**商业银行（Commercial Banks）**的核心传统职能，而非投资银行。\n\n【再想一步】外汇（Foreign Exchange）在 Slide 42 的投行架构中归属于哪一大板块？（答案：Debt Markets）",
      "difficulty": "easy",
      "tags": [
        "现代投行",
        "业务架构"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §5"
    },
    {
      "id": "ch01-011",
      "chapter": "ch01",
      "type": "single",
      "question": "按照 Lecture 1 对中国商业银行体系与政策性银行的划分，以下哪家银行不属于“三大政策性银行”？",
      "options": [
        "国家开发银行（CDB）",
        "中国进出口银行（CEIB）",
        "中国农业发展银行（ADBC）",
        "中国农业银行（ABC）"
      ],
      "answer": [
        3
      ],
      "hint": "注意区分“中国农业银行”与“中国农业发展银行”！前者在 2025 全球银行资产排名中位居第几位？",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 17 指出，三大政策性银行（Policy Banks）分别为：国家开发银行（CDB）、中国进出口银行（CEIB）、中国农业发展银行（ADBC），旨在将政策性金融与商业性金融分离。\n而中国农业银行（Agricultural Bank of China）属于国有大型商业银行（2025 年全球总资产排名第 2）。\n\n【再想一步】根据 Slide 19 数据，2025 年中国银行业净利润占比最高的是哪一类机构？（答案：大型商业银行占 54%）",
      "difficulty": "easy",
      "tags": [
        "中国银行体系",
        "政策性银行"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §3.1"
    },
    {
      "id": "ch01-012",
      "chapter": "ch01",
      "type": "single",
      "question": "在量化风险管理（QRM）框架（Lecture 1 Slide 9）中，数学（概率论与统计学）主要通过“分布建模（相关性和方差）”来应对哪三大核心难题？",
      "options": [
        "极端事件、相依性与集中度、尺度问题",
        "客户投诉、税务筹划、会计准则变更",
        "汇率报价惯例、日计数惯例、交易时间差",
        "网点选址、柜员排班、IT 服务器采购"
      ],
      "answer": [
        0
      ],
      "hint": "回想 Slide 9 中 QRM 大括号指向的三个黄色方框。",
      "explanation": "【苏格拉底解析】\nLecture 1 Slide 9 结构图明确列出 QRM 应对的三大核心随机性问题：\n1. Extreme events（极端事件）；\n2. Interdependence and concentration（相依性与集中度）；\n3. Problem of scale（尺度问题）。\n三者共同指向核心方法论：Distribution – Modelling correlation and variance。\n\n【再想一步】本课程后续学习的 EVT（极值理论）、相关系数矩阵/PCA、时间平方根 √T 缩放分别对应这三大难题中的哪一个？",
      "difficulty": "medium",
      "tags": [
        "QRM",
        "三大难题"
      ],
      "source": "notes/01-intro-and-financial-institutions.md §2.2"
    },
    {
      "id": "ch02-001",
      "chapter": "ch02",
      "type": "single",
      "question": "某外汇做市商报出 EUR-USD 1.0819 / 1.0820。若一家对冲基金直接按做市商的买入价（Bid）向其卖出 1,000 万 EUR，做市商接盘后 EUR 兑 USD 贬值至 1.0800 时做市商平仓，该做市商在此次交易中损益如何？",
      "options": [
        "盈利 1,000 USD",
        "亏损 19,000 USD",
        "亏损 20,000 USD",
        "盈利 19,000 USD"
      ],
      "answer": [
        1
      ],
      "hint": "客户卖 EUR 给做市商 = 做市商以 1.0819 买入 1,000 万 EUR 并付出 10,819,000 USD；平仓时做市商只能以 1.0800 卖出 EUR 收回多少 USD？",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 15 原题：\n1. 做市商被动接盘：收到 1,000 万 EUR（多头），付出 10,000,000 × 1.0819 = 10,819,000 USD（空头）。\n2. 汇率跌至 1.0800 后对冲平仓：卖出 1,000 万 EUR 收回 10,800,000 USD。\n3. 净损益 = 10,800,000 - 10,819,000 = -19,000 USD（即亏损 19,000 USD）。\n\n【再想一步】如果做市商当初不想留敞口，应当如何在价格跌到 1.0800 之前转移风险？",
      "difficulty": "easy",
      "tags": [
        "做市商点差",
        "FX报价"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §2.2"
    },
    {
      "id": "ch02-002",
      "chapter": "ch02",
      "type": "single",
      "question": "已知市场双边报价：USD-CNY = 6.7448 / 6.7497，USD-JPY = 109.58 / 109.61。由此推算交叉汇率 CNY-JPY 的 Bid / Offer 报价应为：",
      "options": [
        "16.235 / 16.251",
        "16.247 / 16.239",
        "16.239 / 16.247",
        "739.10 / 739.83"
      ],
      "answer": [
        0
      ],
      "hint": "USD-CNY 与 USD-JPY 拥有相同的基准货币（USD）。买入 1 CNY 卖 JPY 需要先卖 CNY 买 USD（用 USD-CNY 的哪个价？）再卖 USD 买 JPY（用 USD-JPY 的哪个价？）。记住价差只会变宽不会变窄！",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 17 规则（Common Base Currency）：\n- CNY-JPY Bid = Bid(USD-JPY) / Offer(USD-CNY) = 109.58 / 6.7497 = 16.235\n- CNY-JPY Offer = Offer(USD-JPY) / Bid(USD-CNY) = 109.61 / 6.7448 = 16.251\n\n【陷阱拆解】若误用 Bid/Bid 和 Offer/Offer，会算出 16.247 / 16.239（出现 Bid > Offer 的倒挂荒谬结果！）。\n\n【再想一步】若已知 GBP-USD = 1.3158/1.3163 与 USD-JPY = 109.58/109.61（基准货币不同），该如何算 GBP-JPY 的 Bid 和 Offer？",
      "difficulty": "medium",
      "tags": [
        "交叉汇率",
        "Bid-Offer"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §2.3"
    },
    {
      "id": "ch02-003",
      "chapter": "ch02",
      "type": "single",
      "question": "已知 GBP-USD 即期汇率为 1.55（USD per GBP），1 年期（365 天）Eurodollar 利率为 2%（Actual/360），Euro Sterling 利率为 5%（Actual/365）。根据利率平价，1 年期 GBP-USD 远期汇率与远期点数（spot - forward）分别为：",
      "options": [
        "1.5955，贴水 0.0455",
        "1.5061，贴水 0.0439",
        "1.5500，0",
        "1.4820，贴水 0.0680"
      ],
      "answer": [
        1
      ],
      "hint": "持有高息货币 GBP 一年多赚约 3% 利息，无套利要求远期 GBP 必须相对 USD 升值还是贬值（贴水）？注意美元计息按 365/360！",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 19 原题：\n1. 1,000,000 USD 存一年得：1,000,000 × (1 + 0.02 × 365/360) = 1,020,277.78 USD。\n2. 换汇成 GBP：1,000,000 / 1.55 = 645,161.29 GBP，存一年得：645,161.29 × 1.05 = 677,419.35 GBP。\n3. 均衡远期汇率：1,020,277.78 / 677,419.35 = 1.5061。\n4. 远期贴水：1.55 - 1.5061 = 0.0439。\n\n【再想一步】高利率货币为什么在远期市场一定是贴水（Forward Discount）？",
      "difficulty": "medium",
      "tags": [
        "Forward Points",
        "利率平价"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §3"
    },
    {
      "id": "ch02-004",
      "chapter": "ch02",
      "type": "multi",
      "question": "关于无本金交割外汇远期（NDF）与外汇掉期（FX Swap），下列描述正确的有：",
      "options": [
        "NDF 在到期时双方全额交割两种货币的名义本金",
        "NDF 多用于存在资本管制、不可自由兑换的新兴市场货币，在 Fixing Date 比较约定远期价与即期定盘价后仅净额结算差额",
        "FX Swap 是在近端日按即期汇率交换两种货币，同时约定在远端日按远期汇率反向换回",
        "从资产负债表角度看，FX Swap 相当于借入一种货币同时贷出另一种货币，但具有表外融资（Off-balance sheet）的特点"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "hint": "“Non-Deliverable” 字面意思是什么？交割本金吗？",
      "explanation": "【苏格拉底解析】\n- 选项 A 错误、选项 B 正确：NDF（Non-Deliverable Forward）之所以“无本金交割”，正是因为新兴市场货币不可自由兑换，到期仅根据约定远期汇率与定盘日即期汇率之差进行净额现金结算。\n- 选项 C、D 正确：Lecture 2 Slide 21 明确指出 FX Swap 等价于一笔货币借入与另一笔货币贷出的组合，且作为表外工具（off-balance sheet）广泛用于银行与企业流动性管理。\n\n【再想一步】在 BIS 2025 年全球外汇市场日均 9.6 万亿美元成交量中，占比最高的工具是哪一个？（答案：FX Swaps，占 42%）",
      "difficulty": "medium",
      "tags": [
        "NDF",
        "FX Swap"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §3"
    },
    {
      "id": "ch02-005",
      "chapter": "ch02",
      "type": "single",
      "question": "投资者以 0.40% 年利率借入 1,000 万日元（JPY），按即期汇率 ¥120/USD 兑换为美元并以 5.00% 年利率投资 360 天。若 360 天后汇率意外升值至 ¥110/USD（日元大幅升值），该笔套息交易（Carry Trade）的净损益（以日元计）大约为：",
      "options": [
        "盈利 ¥460,000",
        "亏损约 ¥415,000",
        "盈利 ¥875,000",
        "盈亏平衡"
      ],
      "answer": [
        1
      ],
      "hint": "先算期末美元本息总额（83,333.33 × 1.05 = 87,500 USD），再按新汇率 ¥110/USD 换回多少日元？最后减去需归还的日元本息 ¥10,040,000。",
      "explanation": "【苏格拉底解析】\n- 若汇率维持 ¥120/USD（Slide 25 原例），换回 87,500 × 120 = ¥10,500,000，减去还款 ¥10,040,000，盈利 ¥460,000。\n- 一旦融资货币日元升值至 ¥110/USD，87,500 USD 仅能换回 87,500 × 110 = ¥9,625,000，扣除应付日元本息 ¥10,040,000，**净亏损 ¥415,000**！\n\n【陷阱拆解】套息交易绝非“无风险套利”，高息差极易被融资货币的突然大幅升值瞬间吞噬。\n\n【再想一步】除了汇率风险外，Slide 28 还列出了套息交易的哪五大固有风险？",
      "difficulty": "medium",
      "tags": [
        "Carry Trade",
        "汇率风险"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §4"
    },
    {
      "id": "ch02-006",
      "chapter": "ch02",
      "type": "multi",
      "question": "2015 年 1 月 15 日瑞士央行（SNB）突然取消 EUR/CHF = 1.20 汇率下限，引发全球市场剧烈震荡。关于该案例的因果逻辑与后续影响，正确的有：",
      "options": [
        "由于欧央行（ECB）即将推行 QE 导致欧元走弱，SNB 维持 1.20 下限需无限印钞购买外汇，资产负债表膨胀至接近瑞士 GDP 的 80%",
        "消息公布后 EUR/CHF 暴跌约 29%（瑞郎暴涨），迫使此前借入低息瑞郎做套息交易的投资者遭遇保证金追缴与踩踏平仓",
        "部分高杠杆散户账户出现“负余额（Negative Balance）”穿仓，导致 Alpari UK 破产、FXCM 出现巨大资本缺口",
        "该事件促使欧盟/英国监管收紧零售外汇杠杆上限（如 100x → 30x）并推动金融机构更加重视极端肥尾压力测试"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "逐条核对 Lecture 2 Slides 29–34：SNB 为何弃守？谁爆仓？监管和风险模型后来怎么改？",
      "explanation": "【苏格拉底解析】\n四项全对！SNB 弃守 1.20 下限是量化风险管理中“拥挤交易（Crowded Trade）+ 机制突变（Regime Shift）+ 流动性枯竭”的教科书级黑天鹅案例：\n- 宏观诱因：ECB QE 预期迫使 SNB 无止境购汇印瑞郎，外储高达 GDP 的 80%；\n- 市场冲击：EUR/CHF 暴跌 29%、瑞股 SMI 跌 9.87%、止损单失效引发负余额穿仓与经纪商倒闭/被救助；\n- 监管与风控反思：收紧散户杠杆并强制负余额保护，机构不再迷信正态 VaR，转向加强极端尾部压力测试。\n\n【再想一步】为什么连挂了“止损单（Stop-loss order）”的交易员在这个事件中依然发生了巨额穿仓？",
      "difficulty": "medium",
      "tags": [
        "SNB瑞郎黑天鹅",
        "拥挤交易",
        "流动性风险"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §4"
    },
    {
      "id": "ch02-007",
      "chapter": "ch02",
      "type": "single",
      "question": "一位同学说：“既然叫 Eurodollar（欧洲美元），那么交易双方必须都在欧洲境内完成这笔美元存贷款，且受欧洲央行直接监管。”这句话哪里错了？",
      "options": [
        "Eurodollar 必须在美国本土完成交割",
        "Eurodollar 专指欧元区银行发行的欧元计价债券",
        "Eurodollar 指在美国境外银行体系借贷的美元，交易地点不一定在欧洲，且不受发行国央行（美联储）的直接监管控制",
        "Eurodollar 的期限必须在 10 年以上"
      ],
      "answer": [
        2
      ],
      "hint": "回想 Lecture 2 Slides 36 与 45 对 Eurocurrency / Eurodollar 的明确澄清。",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 45 明确指出：“A dollar borrowed or lent outside the US is a Eurodollar (the transaction does not have to take place in Europe)”，例如在香港或新加坡银行体系借贷的美元同样是 Eurodollar，且不受美联储的直接监管控制（如存款准备金要求）。\n\n【再想一步】货币市场工具的期限一般有什么界定？（答案：通常 1 年及以下）",
      "difficulty": "easy",
      "tags": [
        "Eurodollar",
        "货币市场"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.1"
    },
    {
      "id": "ch02-008",
      "chapter": "ch02",
      "type": "single",
      "question": "在美国货币市场中，以下关于 FOMC 公开市场操作（OMO）、联邦基金市场（Fed Funds）与贴现窗口（Discount Window）的说法，错误的是：",
      "options": [
        "FOMC 制定利率目标并向纽约联储下达指令执行日常公开市场操作",
        "公开市场操作（OMO）主要通过回购协议（Repo）买卖国库券来调节银行体系流动性",
        "联邦基金市场是银行之间互相拆借超额准备金以满足最低准备金要求的隔夜市场",
        "贴现窗口是商业银行日常为了套利而随时向美联储无限量低息借钱的首选常规渠道"
      ],
      "answer": [
        3
      ],
      "hint": "Slide 39 最后一句话怎么形容贴现窗口的使用场景？（关键字：emergencies）",
      "explanation": "【苏格拉底解析】\nLecture 2 Slides 38–39：\n- 选项 A、B、C 均正确；\n- 选项 D 错误：贴现窗口（Discount Window）是缺现金银行向美联储求助的最后贷款人通道，**通常仅在没有其他融资来源的紧急情况下（in emergencies）才使用**，而非日常套利渠道。\n\n【再想一步】美联储通过公开市场操作“买入”国库券是在向银行体系注入流动性还是抽紧流动性？（答案：买入国债 = 放出美元现金 = 注入流动性）",
      "difficulty": "easy",
      "tags": [
        "FOMC",
        "Fed Funds",
        "Discount Window"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.1"
    },
    {
      "id": "ch02-009",
      "chapter": "ch02",
      "type": "single",
      "question": "某交易商买入一张面值为 USD 100,000、距离到期还有 40 天的美国国库券（T-bill），其贴现报价（Discount Rate）为 5.5%，按美国货币市场 Actual/360 惯例计算，该交易商今日实际支付的结算金额最接近：",
      "options": [
        "USD 99,397",
        "USD 99,389",
        "USD 94,500",
        "USD 99,450"
      ],
      "answer": [
        1
      ],
      "hint": "使用 Slide 42 贴现公式：Face Value × [1 - Discount Rate × (Days / 360)]。",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 42 原题：\n结算金额 = 100,000 × [1 - 0.055 × (40 / 360)] = 100,000 × (1 - 0.0061111) = 99,388.89 ≈ USD 99,389。\n\n【陷阱拆解】\n- 选项 A（99,397）是误用了 365 天做分母；\n- 选项 C（94,500）是忘记按 40/360 天数比例折算，直接扣掉了整年 5.5%。\n\n【再想一步】为什么 T-bill 的真实有效年化收益率总是高于它的贴现报价利率？（提示：贴现以面值 100 为分母，而收益率以实际支付本金 99.389 为分母）",
      "difficulty": "easy",
      "tags": [
        "T-bill",
        "贴现公式",
        "Actual/360"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.2"
    },
    {
      "id": "ch02-010",
      "chapter": "ch02",
      "type": "single",
      "question": "关于商业票据（CP）与银行承兑汇票（BA），以下表述准确的是：",
      "options": [
        "CP 是企业发行的有实物商品抵押的长期债券，期限通常为 5 年以上",
        "CP 是企业发行的无抵押短期票据，期限不超过 270 天（平均约 30 天），按贴现方式报价且收益高于国库券",
        "BA 没有底层贸易背景，纯属银行无抵押信用借款",
        "BA 不能在二级市场自由交易流通"
      ],
      "answer": [
        1
      ],
      "hint": "对照 Lecture 2 Slides 43–44：CP 有抵押吗？期限上限是多少天？BA 的抵押物是什么？",
      "explanation": "【苏格拉底解析】\n- CP（Commercial Paper）是企业发行的**无抵押（unsecured）**短期票据，期限小于 **270 天**（平均约 30 天），贴现报价，因含企业信用风险故收益率高于 T-bill。\n- BA（Banker's Acceptances）是与真实商业贸易挂钩、由银行承兑担保的票据，底层贸易货物作为抵押品，且可以在二级市场自由交易。\n\n【再想一步】为什么美国 CP 的发行期限普遍卡在 270 天以内？（背景知识：美国《1933 年证券法》豁免期限不超过 270 天商业票据的繁琐 SEC 注册流程）",
      "difficulty": "easy",
      "tags": [
        "Commercial Paper",
        "Banker's Acceptance"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.2"
    },
    {
      "id": "ch02-011",
      "chapter": "ch02",
      "type": "multi",
      "question": "在基准利率改革中，美元 LIBOR 已被 SOFR 取代。关于 LIBOR 与 SOFR 的本质区别，下列描述正确的有：",
      "options": [
        "LIBOR 是基于主要银行报价提交（Submissions）而非实际成交的利率，反映 AA 级银行无抵押同业借款成本",
        "美元 LIBOR 已于 2023 年 6 月底停止发布",
        "SOFR 基于美国国债抵押的隔夜回购实际成交利率的成交量加权中位数计算，属于近无风险担保利率",
        "SOFR 是由 18 家商业银行每天早晨主观报价加总平均形成的无抵押拆借利率"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "SOFR 的全称是 Secured Overnight Financing Rate。注意 “Secured” 与 “actual transactions” 两个关键词，另外注意别和 18 家银行报价的 SHIBOR 搞混！",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均符合 Lecture 2 Slides 46 & 48 内容。\n- 选项 D 错误：由 18 家商业银行报价形成无抵押拆借利率的是中国的 **SHIBOR**（Slide 54），而美国的 SOFR 是基于**国债抵押回购真实成交量加权中位数**（由纽约联储每日发布）。\n\n【再想一步】因为 SOFR 有国债抵押而 LIBOR 无抵押，两者之间通常存在怎样的利差关系？",
      "difficulty": "medium",
      "tags": [
        "LIBOR",
        "SOFR",
        "SHIBOR"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.3"
    },
    {
      "id": "ch02-012",
      "chapter": "ch02",
      "type": "single",
      "question": "在标准回购协议（Classical Repo）与买断式回购（Sell/Buy-back）的对比中，如果回购存续期间质押债券恰好派发了一笔利息（Coupon），两种架构下的通常处理方式分别是：",
      "options": [
        "两者均由融出资金方（Repo buyer）永久截留该笔票息",
        "在经典 Repo 中，该票息在支付日直接转付给原债券持有人（借钱方）；而在 Sell/Buy-back 中，该票息不单独转付（而是反映在远期买回价格调整中）",
        "在经典 Repo 中不单独支付，而在 Sell/Buy-back 中必须当天现金转给原持有人",
        "回购协议存续期间不允许任何附息债券作为抵押品"
      ],
      "answer": [
        1
      ],
      "hint": "对比 Lecture 2 Slide 50 与 Slide 53 的第三条要点！",
      "explanation": "【苏格拉底解析】\nLecture 2 Slides 50 & 53 明确对照：\n- Classical Repo：期间债券产生利息支付时，在支付日转回给原所有人（the original owner）。\n- Sell/Buy-backs：结构上为“现货卖出 + 独立远期买回协议”，利率不显性列示，期间利息**不单独转付**（而是隐含抵扣在远期回购价中）。\n\n【再想一步】Repo 交易中的 Haircut 受哪些因素影响？（提示：Slide 52——抵押品质量/特性与借钱方信用资质）",
      "difficulty": "medium",
      "tags": [
        "Repo",
        "Sell/Buy-back",
        "Haircut"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.4"
    },
    {
      "id": "ch02-013",
      "chapter": "ch02",
      "type": "single",
      "question": "中国银行间市场每日 9:30–11:30 a.m. 基于真实回购交易成交利率形成的重要定盘回购基准利率（Fixing Repo Rate）不包括：",
      "options": [
        "FR001（隔夜回购）",
        "FR007（7 天回购）",
        "FR014（14 天回购）",
        "FR365（1 年期回购）"
      ],
      "answer": [
        3
      ],
      "hint": "回忆 Lecture 2 Slide 55 中 Fixing Repo Rate 涵盖的三个核心期限（以及 FDR 对应期限）。",
      "explanation": "【苏格拉底解析】\nLecture 2 Slide 55 明确说明：中国银行间定盘回购利率基于 9:30–11:30 a.m. 回购交易，主要包括 **FR001（隔夜）**、**FR007（7 天）** 与 **FR014（14 天）**（以及存款类机构间的 FDR001/FDR007/FDR014），并不包含 FR365。\n\n【再想一步】SHIBOR 与 Fixing Repo Rate 最大的机制差异是什么？（提示：报价机制 vs 真实成交机制）",
      "difficulty": "easy",
      "tags": [
        "中国货币市场",
        "Fixing Repo"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §5.4"
    },
    {
      "id": "ch02-014",
      "chapter": "ch02",
      "type": "single",
      "question": "2008 年雷曼兄弟破产后，货币市场基金 Reserve Primary Fund 发生了标志性的“Breaking the Buck”事件。其核心触发机制与致命负反馈链条是：",
      "options": [
        "该基金持有 7.85 亿美元雷曼商业票据减记归零，触发机构投资者抢先按 $1 净值赎回 → 优质流动资产耗尽导致毒资产浓度飙升 → 被迫折价甩卖资产 → 净值跌破 $1 并冻结赎回",
        "该基金重仓买入 30 年期美国国债，因美联储激进加息导致国债违约而跌破 $1",
        "该基金因外汇套息交易中瑞郎升值 29% 导致保证金穿仓",
        "该基金只是出现暂时账面浮亏，没有任何投资者提出赎回请求"
      ],
      "answer": [
        0
      ],
      "hint": "回忆 Lecture 2 Slides 58–59 的 5 阶段正反馈循环图：先动优势（First-mover advantage）如何恶化留守投资者处境？",
      "explanation": "【苏格拉底解析】\nLecture 2 Slides 57–60 详细拆解了 2008 年货币基金挤兑潮：\n1. 雷曼（31:1 杠杆）破产使其发行的 7.85 亿美元 CP 价值归零；\n2. 先动机构按 $1 固定净值抢跑赎回（Phase 2），抽干高流动性资产，导致剩余资产中坏账占比急剧浓缩（Phase 3），迫使基金折价甩卖资产（Phase 4），最终净值跌破 $1（Breaking the Buck）并冻结赎回（Phase 5）；\n3. 进而引发超 4,980 亿美元资金从 Prime MMF 逃向政府货币基金，商业票据市场冻结。\n\n【再想一步】为什么固定净值（Stable $1 NAV）机制在危机中会放大挤兑的“先动优势”？",
      "difficulty": "medium",
      "tags": [
        "Breaking the Buck",
        "MMF挤兑",
        "雷曼兄弟"
      ],
      "source": "notes/02-market-dynamics-fx-and-money-market.md §6"
    },
    {
      "id": "ch03-001",
      "chapter": "ch03",
      "type": "single",
      "question": "在 Lecture 3 展示的宏观利率指标中，常被用来衡量银行间信用与流动性恐慌程度（并在 2008 年全球金融危机期间飙升至 3% 以上）的 TED Spread 是哪两个利率之差？",
      "options": [
        "10 年期美国国债收益率 - 2 年期美国国债收益率",
        "3 个月 LIBOR - 3 个月美国国库券（T-bill）收益率",
        "联邦基金有效利率 - 贴现窗口利率",
        "30 年期公司债收益率 - 10 年期互换利率"
      ],
      "answer": [
        1
      ],
      "hint": "TED 的英文缩写分别代表 Treasury bill 与 Eurodollar（即 LIBOR）！",
      "explanation": "【苏格拉底解析】\nLecture 3 Slide 6 标题明确指出：TED Spread = 3m LIBOR vs 3m Treasury Bill。前者代表银行间无抵押拆借利率（含银行信用风险），后者代表美国政府短期无风险利率，两者之差直观刻画了银行体系的信用与流动性压力。\n\n【再想一步】如今美元 LIBOR 已退场，衡量银行间信用利差的替代观察方式通常会看什么？",
      "difficulty": "easy",
      "tags": [
        "市场风险",
        "TED Spread"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §1"
    },
    {
      "id": "ch03-002",
      "chapter": "ch03",
      "type": "single",
      "question": "在 Black-Scholes-Merton（BSM）定价模型的无套利推导中，我们构造组合 Π = -1 份衍生品 + (∂f/∂S) 份标的股票。这一步构造的直接数学目的是什么？",
      "options": [
        "使组合的二阶导数 Gamma 恒等于零",
        "消去组合价值变动中对随机维纳过程增量 Δz 的依赖，使其在微小时间 Δt 内变为无风险组合",
        "让组合对无风险利率 r 的导数 Rho 等于 1",
        "保证期权在任何时候都处于平值（ATM）状态"
      ],
      "answer": [
        1
      ],
      "hint": "比较 Δf 中含 Δz 的项与 ΔS 中含 Δz 的项：为什么乘以 ∂f/∂S 后，ΔΠ 中不再含有 Δz？",
      "explanation": "【苏格拉底解析】\nAppendix Slide 2–3 推导：由伊藤引理，Δf 中的随机项为 (∂f/∂S)σSΔz，而 ΔS 中的随机项为 σSΔz。取头寸 -f + (∂f/∂S)S 后，随机项刚好抵消，从而 ΔΠ 在 Δt 内是确定性的，依据无套利原则其收益率必等于无风险利率 r，进而导出 BSM 偏微分方程。\n\n【再想一步】为什么一旦市场发生非连续的“跳跃”（Jump），这套基于 Δt 连续对冲消去随机项的 BSM 推导就会失效？",
      "difficulty": "medium",
      "tags": [
        "BSM推导",
        "无套利对冲"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §2.1"
    },
    {
      "id": "ch03-003",
      "chapter": "ch03",
      "type": "multi",
      "question": "【不定项辨析】关于欧式无股息看涨期权（Call）与看跌期权（Put）的 BSM Greeks 符号，下列哪些说法是正确的？",
      "options": [
        "买入看涨期权（Long Call）的 Delta 为正，买入看跌期权（Long Put）的 Delta 为负",
        "无论看涨还是看跌期权，只要是买入多头（Long），其 Gamma 均为正；卖出空头（Short）则 Gamma 均为负",
        "只要是买入多头（Long Call 或 Long Put），其 Vega 均为正",
        "对于无股息欧式看涨期权与看跌期权，两者的 Rho 均为正"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "回忆 Appendix 末尾的 BSM Greeks 汇总表：Call 和 Put 的 Gamma 与 Vega 公式完全一样吗？它们的 Rho 符号相同吗？",
      "explanation": "【苏格拉底解析】\n- 选项 A 正确：Call Delta = N(d₁) > 0；Put Delta = -N(-d₁) < 0。\n- 选项 B、C 正确：Call 与 Put 拥有完全相同的正值 Gamma = N'(d₁)/(Sσ√(T-t)) > 0 与正值 Vega = S N'(d₁)√(T-t) > 0；空头头寸符号取反。\n- 选项 D 错误：Call Rho = K(T-t)e^{-r(T-t)}N(d₂) > 0，但 Put Rho = -K(T-t)e^{-r(T-t)}N(-d₂) < 0（利率上升会压低执行价现值，从而抬高 Call 价值、压低 Put 价值）。\n\n【再想一步】为什么同到期日同执行价的欧式 Call 和 Put 具有完全相同的 Gamma 和 Vega？（提示：用买卖权平价公式 C - P = S - Ke^{-rT} 对 S 或 σ 求导！）",
      "difficulty": "medium",
      "tags": [
        "BSM Greeks",
        "符号辨析"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §2.2"
    },
    {
      "id": "ch03-004",
      "chapter": "ch03",
      "type": "single",
      "question": "一名交易员的黄金衍生品组合在黄金价格上升 USD 0.1 时，组合价值减少 USD 100。该组合的 Delta 是多少？为实现短期 Delta 中性（Delta-neutral），应当如何对冲？",
      "options": [
        "Delta = -100；买入 100 盎司黄金",
        "Delta = -1,000；买入 1,000 盎司黄金",
        "Delta = +1,000；卖出 1,000 盎司黄金",
        "Delta = -10；买入 10 盎司黄金"
      ],
      "answer": [
        1
      ],
      "hint": "Delta = ΔP / ΔS。算算 -100 除以 +0.1 等于多少？1 盎司现货黄金自身的 Delta 是 +1。",
      "explanation": "【苏格拉底解析】\nHull Ch. 8 Slide 3 原例：\nΔ = ∂P/∂S ≈ -100 / (+0.1) = -1,000。\n因为持有 1 盎司黄金现货的 Delta 为 +1，要抵消 -1,000 的组合 Delta，必须买入 1,000 盎司黄金。\n\n【再想一步】如果该组合中全是期权而非远期合约，买入 1,000 盎司黄金后能“对冲后即忘（Hedge and forget）”一直放到期吗？",
      "difficulty": "easy",
      "tags": [
        "Delta对冲",
        "Ch.8"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §3"
    },
    {
      "id": "ch03-005",
      "chapter": "ch03",
      "type": "single",
      "question": "一家银行以 300,000 美元卖出一份 100,000 股股票的欧式看涨期权（BSM 理论价值为 240,000 美元），并通过动态 Delta 对冲管理风险。关于银行在动态再平衡过程中交易行为与成本来源的描述，最准确的是：",
      "options": [
        "银行倾向于在股价下跌后加仓买入、股价上涨后减仓卖出，是一种“高卖低买”的套利",
        "银行倾向于在股价下跌后卖出股票、股价上涨后买入股票，是一种“低卖高买（sell low, buy high）”的过程，累计对冲成本期望上接近 240,000 美元",
        "只要初始买入 52,200 股股票，直到期权到期都无需再调整仓位",
        "动态对冲的累计成本恰好等于银行收到的 300,000 美元期权费"
      ],
      "answer": [
        1
      ],
      "hint": "想一想：银行处于空头期权（Short Call，负 Gamma）状态，股价上涨时多头 Call 的 Delta 变大还是变小？银行为了维持 Delta 中性必须买股票还是卖股票？",
      "explanation": "【苏格拉底解析】\nHull Ch. 8 Slides 5–10 原文：\n银行卖出看涨期权，随着股价上升，Call Delta 增大（银行空头负 Delta 扩大），不得不追高买入更多股票对冲；随着股价下跌，Call Delta 缩小，不得不低价卖出多余股票——这就是“sell low, buy high”的对冲成本来源。在整个周期内累计产生的对冲成本在期望上等于期权理论价值 USD 240,000，从而帮助银行锁定 USD 60,000 的定价溢价利润。\n\n【再想一步】如果银行不是卖出而是买入这只期权并做 Delta 中性对冲，它的调仓方向会变成什么？（答案：高卖低买！）",
      "difficulty": "medium",
      "tags": [
        "动态对冲",
        "Sell low buy high",
        "Ch.8"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §3"
    },
    {
      "id": "ch03-006",
      "chapter": "ch03",
      "type": "single",
      "question": "一个保持 Delta 中性（Δ = 0）的期权组合，如果其 Gamma 为负（Negative Gamma）且 Theta 为正（Positive Theta），该组合的盈亏特征最符合下列哪项描述？",
      "options": [
        "无论标的资产价格大涨还是大跌，组合都会获得超额正收益；市场横盘不动则持续亏钱",
        "只要标的资产价格保持平稳或窄幅震荡，组合每日赚取正向时间价值（Theta）；一旦标的出现大幅度上涨或下跌，负 Gamma 会带来加速亏损",
        "只有当标的资产大涨时才亏损，大跌时一定盈利",
        "组合价值对标的资产价格变动完全不敏感，无论波动多大都不会产生任何盈亏"
      ],
      "answer": [
        1
      ],
      "hint": "代入 Ch. 8 Equation 8.2 公式：ΔP ≈ Θ Δt + ½ Γ (ΔS)²，看看当 Γ < 0、Θ > 0 时，ΔS 很大和 ΔS = 0 分别对应什么结果。",
      "explanation": "【苏格拉底解析】\n由 ΔP ≈ ΘΔt + ½Γ(ΔS)²：\n- 当 ΔS ≈ 0（横盘窄幅震荡），ΘΔt > 0 为正收益；\n- 当 |ΔS| 很大（大涨或大跌），(ΔS)² > 0 乘以负 Γ 形成向下弯曲的倒 U 形凹曲线，造成显著负收益。\n这正是卖出期权做 Delta 对冲的典型风险收益画像。\n\n【再想一步】什么交易策略通常会主动构造“正 Gamma + 负 Theta”的头寸？（提示：做多波动率策略，如买入跨式组合 Straddle）",
      "difficulty": "medium",
      "tags": [
        "Negative Gamma",
        "Theta",
        "泰勒展开"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §4.1"
    },
    {
      "id": "ch03-007",
      "chapter": "ch03",
      "type": "single",
      "question": "某 Delta 中性组合当前仅考虑标的价格变动带来的 Gamma 损益（暂不计 Theta），已知该组合的 Dollar Gamma（$Γ = ΓS²/100）为 +4,000，若今日标的资产价格上涨 2%（R = 0.02），其 Gamma PnL 约为多少？",
      "options": [
        "+80",
        "+800",
        "+160",
        "+80,000"
      ],
      "answer": [
        0
      ],
      "hint": "小心单位！Appendix Slide 推导的公式是 Gamma p/l = 50 × $Γ × R²，这里的 R 是小数形式（如 2% 即 0.02）还是百分点？用 ½ Γ (dS)² = ½ (100 $Γ / S²) (R S)² 验算一下！",
      "explanation": "【苏格拉底解析】\nAppendix Slide 公式推导：\n因为 $Γ = ΓS²/100，所以 Γ = 100($Γ)/S²。\n代入 Gamma PnL = ½ Γ (dS)² = ½ × [100($Γ)/S²] × (R·S)² = 50 × $Γ × R²。\n这里 R = dS/S = 0.02（小数），R² = 0.0004。\nGamma PnL = 50 × 4,000 × 0.0004 = 200,000 × 0.0004 = +80。\n\n【陷阱拆解】若误把 R 当成“2”去平方，会错算出 50 × 4,000 × 4 = 800,000；记住 R = dS/S 是比例（小数），比如涨 1%（R = 0.01）时，50 × $Γ × 0.0001 = 0.005 × $Γ。\n\n【再想一步】如果同一天隐含波动率对应的时间损耗成本是 50 × $Γ × σ²Δt = 50，那么当天总净盈亏是多少？",
      "difficulty": "hard",
      "tags": [
        "Dollar Gamma",
        "Gamma PnL",
        "Appendix"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §4.2"
    },
    {
      "id": "ch03-008",
      "chapter": "ch03",
      "type": "single",
      "question": "假设无风险利率 r = 0，利用 BSM 方程把 Theta 替换为 -½σ²S²Γ 后，单步 Delta 对冲期权的损益可写成 PnL = ½ΓS²(R² - σ²Δt)。这一公式揭示了期权 Delta 对冲的本质是在交易什么？",
      "options": [
        "交易无风险利率与股息率之差",
        "交易市场标的资产“已实现方差（Realized Volatility²）”与期权定价中“隐含方差（Implied Volatility²）”之差",
        "交易不同到期日之间的远期汇率点差",
        "交易买方与卖方之间的信用评级差异"
      ],
      "answer": [
        1
      ],
      "hint": "仔细看括号里的两项：R² 是实际发生的价格变动平方（对应已实现方差 R²/Δt），而 σ²Δt 里的 σ 是期权里的哪个波动率？",
      "explanation": "【苏格拉底解析】\nAppendix Slide 核心洞察：在 Δt 时间步内，若持有多头正 Gamma（Γ > 0），只要标的实际收益平方 R² 大于隐含方差 σ²Δt，对冲损益就为正；反之若市场平静（R² < σ²Δt），则净亏 Theta 成本。这表明期权 Delta 对冲本质上是在做**已实现波动率 vs 隐含波动率**的差价交易。\n\n【再想一步】为什么空头期权策略师被称为“做空波动率（Short Volatility）”？",
      "difficulty": "medium",
      "tags": [
        "Theta",
        "已实现波动率 vs 隐含波动率"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §4.2"
    },
    {
      "id": "ch03-009",
      "chapter": "ch03",
      "type": "multi",
      "question": "关于期权的 Gamma、Vega 与 Theta 随剩余期限及行权价变化的规律，下列说法正确的有：",
      "options": [
        "Gamma 和 Vega 通常在标的资产价格接近行权价（平值 ATM）时达到最大值",
        "对于 ATM 期权，越临近到期日，其 Theta 的绝对值越大（时间价值衰减加速）",
        "对于同一标的、同为平值的期权，剩余期限越长（如 9 个月 vs 3 个月），Vega 越大",
        "深度实值（Deep ITM）的看涨期权，其价格走势越来越像直接持有标的股票（Delta 趋近于 1，时间价值趋近于 0）"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "结合 Appendix 中 Delta、ATM Theta、Time to Expiration & Vega 三幅图逐项核对！",
      "explanation": "【苏格拉底解析】\n四项全对！\n- 选项 A：平值附近未来是否行权不确定性最大，曲率 Gamma 与波动率敏感度 Vega 均最大；\n- 选项 B：见 Appendix “ATM Option Theta”图，剩余 2 天期权在平值处 Theta 负尖峰远深于 5 天和 10 天；\n- 选项 C：见 Appendix “Time to Expiration & Vega”图（Vega 含 √(T-t) 因子），9 个月期权曲线整体位于 6 个月和 3 个月上方；\n- 选项 D：见 Appendix “Value of a call option”图，深度实值处期权曲线与内在价值斜率为 1 的虚线渐近重合。\n\n【再想一步】平值期权临近到期时，为什么 Gamma 会飙升而 Vega 却反而下降？",
      "difficulty": "medium",
      "tags": [
        "Greeks性质",
        "ATM期权"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §2.2"
    },
    {
      "id": "ch03-010",
      "chapter": "ch03",
      "type": "single",
      "question": "一位交易员管理着一个期权组合，当前想同时将组合的 Delta、Gamma 和 Vega 全部调整为零。最合理、标准的操作逻辑顺序是：",
      "options": [
        "先买卖标的股票将 Gamma 和 Vega 调零，再用一种交易期权将 Delta 调零",
        "只使用一种交易期权，通过调节持仓数量即可同时将 Delta、Gamma 和 Vega 全部调零",
        "先利用至少两种不同的交易期权（或非线性衍生品）联立方程把 Gamma 和 Vega 同时调零，最后通过买卖标的资产（其 Gamma=0, Vega=0）将总 Delta 调零",
        "无需交易任何期权，只要连续高频交易标的期货即可同时消去 Gamma 和 Vega"
      ],
      "answer": [
        2
      ],
      "hint": "标的资产自己的 Gamma 和 Vega 分别是多少？用标的资产能改变组合的 Gamma 或 Vega 吗？",
      "explanation": "【苏格拉底解析】\nHull Ch. 8 Slide 20 原则：\n- 标的资产（股票、现货、期货）是线性工具，其 Γ = 0、ν = 0，因此只能用来调整 Δ，无法改变 Γ 和 ν。\n- 要同时归零两个独立的非线性敏感度（Γ 和 ν），至少需要两个自由度——即引入**两种不同的交易期权**联立求解使 Γ=0、ν=0，最后再用**标的资产**独立把组合的总体 Δ 补齐至 0（且不会破坏已经调好的 Γ 和 ν）。\n\n【再想一步】这正是 Assignment 1 Question 3 的核心解题套路！",
      "difficulty": "medium",
      "tags": [
        "Gamma中性",
        "Vega中性",
        "对冲顺序"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §5.1"
    },
    {
      "id": "ch03-011",
      "chapter": "ch03",
      "type": "single",
      "question": "关于“静态期权复制（Static Options Replication）”与“动态期权复制（Dynamic Options Replication）”的区别，下列说法正确的是：",
      "options": [
        "静态期权复制是指买入标的资产后永久持有不动，不需要用到任何期权",
        "静态期权复制通过构建一组普通香草期权（Vanilla options）组合去匹配奇异期权在某一边界上的价值，从而自动匹配边界内部所有点的价值，避免频繁连续调仓",
        "动态期权复制完全不需要调仓，交易成本永远低于静态复制",
        "静态期权复制只能用于线性远期合约，不能用于奇异期权"
      ],
      "answer": [
        1
      ],
      "hint": "回忆 Hull Ch. 8 Slide 22：静态复制用什么工具复制什么产品？依据什么边界原理？",
      "explanation": "【苏格拉底解析】\nHull Ch. 8 Slide 22 明确解释：Static Options Replication 使用一篮子普通香草期权近似复制奇异期权（Exotic option），其底层数学原理是 PDE 的边界唯一性——如果在边界上匹配了价值，那么在边界内部所有点也同样匹配；相比需要连续交易调仓的动态复制（Dynamic replication），静态复制大幅降低了交易摩擦。\n\n【再想一步】当标的价格触及或穿越事先设定的复制边界时，静态复制组合还需要维持不变吗？（提示：需要平仓或重新构造）",
      "difficulty": "medium",
      "tags": [
        "静态期权复制",
        "奇异期权",
        "Ch.8"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §5.2"
    },
    {
      "id": "ch03-012",
      "chapter": "ch03",
      "type": "tf",
      "question": "判断：在交易室实务中，随着期权组合规模越来越大，实现动态 Delta 对冲的单位交易成本通常会变得更高（规模不经济）。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 8 Slide 21“Hedging in Practice”的第三条结论：“As portfolio becomes larger hedging becomes...”",
      "explanation": "【苏格拉底解析】\n错误！Hull Ch. 8 Slide 21 原文：“As portfolio becomes larger hedging becomes **less expensive**.” 因为大型组合内部各头寸的 Delta/Gamma 存在大量天然正负抵消（内部净额效应），只需对净残余敞口对冲，显著摊薄了对冲交易成本。\n\n【再想一步】交易员在实务中通常多久确保一次组合 Delta 中性？（答案：至少每天一次）",
      "difficulty": "easy",
      "tags": [
        "对冲实务",
        "规模经济"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §5.2"
    },
    {
      "id": "ch03-013",
      "chapter": "ch03",
      "type": "single",
      "question": "如果某只股票的看跌期权（Put）是深度虚值（Deep Out-of-the-Money）还是深度实值（Deep In-the-Money）时，其 Delta 更接近于 -1？",
      "options": [
        "深度虚值（股票价格远高于执行价）",
        "平值（股票价格等于执行价）",
        "深度实值（股票价格远低于执行价）",
        "任何时候看跌期权 Delta 都恒等于 -0.5"
      ],
      "answer": [
        2
      ],
      "hint": "当股价 S 远低于执行价 K 时，d₁ 趋向于 -∞，那么 N(d₁) 趋向于多少？代入 Put Delta = N(d₁) - 1 计算。",
      "explanation": "【苏格拉底解析】\nPut Delta = N(d₁) - 1。\n- 当 Put 深度实值（S ≪ K）时，d₁ → -∞，N(d₁) → 0，因此 Put Delta → -1（几乎必然行权以固定价格卖出股票，等同于做空 1 股股票）。\n- 当 Put 深度虚值（S ≫ K）时，d₁ → +∞，N(d₁) → 1，Put Delta → 0。\n\n【再想一步】此时（S ≪ K 深度实值看跌期权），它的 Gamma 大概是多少？",
      "difficulty": "easy",
      "tags": [
        "Put Delta",
        "实值/虚值"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §2.2"
    },
    {
      "id": "ch03-014",
      "chapter": "ch03",
      "type": "single",
      "question": "以下哪项工具属于“非线性衍生品”，不能使用“对冲后即忘（Hedge and Forget）”策略？",
      "options": [
        "黄金远期合约（Gold Forward）",
        "股指期货合约（Equity Index Futures）",
        "普通利率互换（Plain Vanilla Interest Rate Swap）",
        "欧式看涨期权（European Call Option）"
      ],
      "answer": [
        3
      ],
      "hint": "对比 Hull Ch. 8 Slide 4：哪种产品的价值与标的价格之间不是直线关系，导致 Delta 随价格不断变化？",
      "explanation": "【苏格拉底解析】\n远期、期货、标准互换的公允价值与标的价格呈线性关系（Δ 恒定），可以采用“对冲后即忘”策略；而期权由于在行权价附近存在折弯与曲率（Γ ≠ 0），属于非线性产品，必须通过持续再平衡维持 Delta 中性。\n\n【再想一步】如果一个组合本身由两份方向相反、条款完全相同的期权合成了一笔远期合约（如 Long Call + Short Put 同 K 同 T），这个合成组合的 Gamma 是多少？（答案：0，变成了线性组合！）",
      "difficulty": "easy",
      "tags": [
        "线性 vs 非线性",
        "Ch.8"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §3"
    },
    {
      "id": "ch03-015",
      "chapter": "ch03",
      "type": "single",
      "question": "在评估市场风险的三大传统方法（Lecture 3）中，哪一种方法专门通过设定多种极端或假设的宏观与市场因子路径并对组合逐一重新全额估值（Revaluate portfolio）来测试韧性？",
      "options": [
        "情景分析（Scenario Analysis）",
        "资本资产定价模型（CAPM）",
        "一阶敏感性分析（Delta Approximation）",
        "均方差均值化（EWMA）"
      ],
      "answer": [
        0
      ],
      "hint": "回想 Lecture 3 最后一页“Estimate Market Risk”的三项对比定义。",
      "explanation": "【苏格拉底解析】\nLecture 3 最后一页给出三种评估市场风险的方法：\n- Scenario Analysis：构造不同风险因子的路径并对组合重新全额估值（revaluate portfolio）；\n- Portfolio Theory (CAPM)：市场组合、beta 与 alpha；\n- Sensitivity Analysis：基于组合对市场因子的敏感度（Greeks）估算。\n\n【再想一步】与纯 Greeks 一阶近似相比，情景分析在面对标的大幅跳空时有什么优势？",
      "difficulty": "easy",
      "tags": [
        "情景分析",
        "市场风险评估"
      ],
      "source": "notes/03-market-risk-and-option-greeks.md §1"
    },
    {
      "id": "ch04-001",
      "chapter": "ch04",
      "type": "single",
      "question": "市场上存在两只面值均为 USD 100、10 年后到期的附息国债：Bond A 票息率 10%、现价 USD 98.72；Bond B 票息率 8%、现价 USD 85.89。若通过构造“买入 1 份 Bond B + 卖出 0.8 份 Bond A”的合成零息组合，推算出的 10 年期年复利即期利率（Spot Rate）最接近：",
      "options": [
        "8.0%",
        "10.0%",
        "11.2%",
        "12.8%"
      ],
      "answer": [
        2
      ],
      "hint": "先算合成零息组合的当前价格（85.89 - 0.8 × 98.72），以及 10 年后到期的净本金（100 - 0.8 × 100 = 20），然后解 (1+r)^10 × 现价 = 20。",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 9 原题：\n1. 票息恰好全部对消：1 × 8 - 0.8 × 10 = 0。\n2. 第 10 年末到期净本金 = 100 - 0.8 × 100 = 20。\n3. 当前组合净成本 = 85.89 - 0.8 × 98.72 = 6.914。\n4. 解 (1 + r)^10 × 6.914 = 20 $\\implies$ r = (20 / 6.914)^{0.1} - 1 = 11.21% ≈ 11.2%。\n\n【再想一步】用类似“剥离票息”的思路，如果已知 0.5y 零息利率和 1y 附息债价格，我们可以怎样求解 1y 零息利率？（答案：Bootstrapping 剥息法）",
      "difficulty": "medium",
      "tags": [
        "Spot Rate",
        "合成零息债"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §1.2"
    },
    {
      "id": "ch04-002",
      "chapter": "ch04",
      "type": "single",
      "question": "已知当前 2 年期连续复利即期利率 s₂ = 5.0%，4 年期连续复利即期利率 s₄ = 6.0%。根据无套利原则，隐含的第 2 年末至第 4 年末（2Y–4Y）连续复利远期利率 f₂,₄ 为：",
      "options": [
        "5.5%",
        "6.5%",
        "7.0%",
        "8.0%"
      ],
      "answer": [
        2
      ],
      "hint": "套用 Lecture 4 Slide 13 连续复利远期利率公式：f = (s₂t₂ - s₁t₁) / (t₂ - t₁)。",
      "explanation": "【苏格拉底解析】\n由无套利等式 e^{s₄ × 4} = e^{s₂ × 2} × e^{f₂,₄ × (4 - 2)}：\nf₂,₄ = (6.0% × 4 - 5.0% × 2) / (4 - 2) = (24% - 10%) / 2 = 7.0%。\n\n【陷阱拆解】不能直接把 5.0% 和 6.0% 取算术平均 5.5%！当收益率曲线向上倾斜时，远期利率必定**高于**对应长端即期利率（7.0% > 6.0%）。\n\n【再想一步】若收益率曲线向下倾斜（倒挂），远期利率与长端即期利率谁高谁低？",
      "difficulty": "easy",
      "tags": [
        "远期利率",
        "连续复利"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §1.2"
    },
    {
      "id": "ch04-003",
      "chapter": "ch04",
      "type": "multi",
      "question": "关于债券价格与收益率关系及久期的性质（Lecture 4 Slides 16–25），下列说法正确的有：",
      "options": [
        "在相同期限和相同收益率下，票息率越低的债券对市场利率变动的百分比价格敏感性越高，零息债券最敏感",
        "不含嵌入式期权的普通附息债券价格-收益率曲线呈凸形（正凸性），收益率大幅下降时的涨幅大于收益率等幅上升时的跌幅",
        "对于任何债券，随着到期期限趋于无穷大，其麦考利久期都会趋于无穷大",
        "对于折价交易的债券（票息率低于市场收益率），其久期会先随到期期限延长而增加至某极大值，随后再回落收敛至极限 (1 + y/n)/y"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "hint": "重点核对 Slide 24 表格与 Slide 25 第 2、4 条性质：当到期期限为 Infinity 时，各种票息的债券久期都收敛到了 20.500 还是无穷大？",
      "explanation": "【苏格拉底解析】\n- 选项 A、B 正确（债券五大定律第 4、5 条）。\n- 选项 C 错误、选项 D 正确：Slide 25 明确指出，当到期期限 T → ∞ 时，久期并不会趋于无穷，而是收敛到与票息率无关的有限极限 (1 + y/n)/y（例如半年付息 n=2、y=5% 时极限为 1.025/0.05 = 20.5 年）；而且对于票息率低于收益率的折价债，久期会先升至大于 20.5 的峰值（如 Slide 24 中 1% 票息 50 年期达 26.666），随后再向 20.500 回落！\n\n【再想一步】如果收益率是连续复利计息（n → ∞），永续债久期的极限 (1 + y/n)/y 会化简成什么？（答案：1/y！）",
      "difficulty": "hard",
      "tags": [
        "债券市场定律",
        "久期性质",
        "永续债极限"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §2.2"
    },
    {
      "id": "ch04-004",
      "chapter": "ch04",
      "type": "single",
      "question": "一个债券组合由四只债券构成：Bond A 市值 1,000 万（修正久期 4）、Bond B 市值 4,000 万（修正久期 7）、Bond C 市值 3,000 万（修正久期 6）、Bond D 市值 2,000 万（修正久期 2）。若所有收益率同时上升 100 个基点（+1%），该组合总市值大约变化多少？",
      "options": [
        "上升约 5.4%",
        "下降约 5.4%",
        "下降约 4.75%",
        "下降约 54%"
      ],
      "answer": [
        1
      ],
      "hint": "先用市值权重（0.1, 0.4, 0.3, 0.2）求组合加权平均修正久期，再注意收益率“上升”时债券价格怎么变。",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 26 原题：\n1. 总市值 = 1,000 + 4,000 + 3,000 + 2,000 = 10,000 万（1 亿）。\n2. 组合修正久期 = 0.1×4 + 0.4×7 + 0.3×6 + 0.2×2 = 0.4 + 2.8 + 1.8 + 0.4 = 5.4。\n3. 收益率上升 100bp（Δy = +0.01），组合价值近似变化 -5.4 × 0.01 = -5.4%（下降约 5.4%）。\n\n【再想一步】这四只债券合并后的总体 PVBP 是多少？（提示：5.4 × 100,000,000 × 0.0001 = 54,000）",
      "difficulty": "easy",
      "tags": [
        "组合久期",
        "PVBP"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §2.1"
    },
    {
      "id": "ch04-005",
      "chapter": "ch04",
      "type": "single",
      "question": "A 公司在 10 年后有一笔 100 万美元的刚性现金负债（当前 9% 半年复利折现现值为 USD 414,643）。现有三只可用债券：Bond 1（久期 11.44）、Bond 2（久期 6.54）、Bond 3（久期 9.61）。为什么不能仅用 Bond 2 和 Bond 3 构建久期免疫（Immunization）组合？",
      "options": [
        "因为 Bond 2 和 Bond 3 的票息率太高，不能用来免疫",
        "因为 Bond 2 和 Bond 3 的久期（6.54 和 9.61）均短于目标负债久期 10 年，任何正权重组合的久期都在 6.54 到 9.61 之间，无法达到 10 年",
        "因为免疫策略要求组合久期必须大于负债久期至少 2 年",
        "因为 Bond 3 平价交易，价格恰好为 100.00，无法计算 PVBP"
      ],
      "answer": [
        1
      ],
      "hint": "组合久期是各成分久期的加权平均！不许做空的前提下，两个小于 10 的数的正加权平均有可能等于 10 吗？",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 28 原文说明：“Since Bonds 2 and 3 have durations shorter than 10 years, it is not possible to attain a portfolio with duration 10 years using these two bonds.” 因此必须纳入久期大于 10 年的 Bond 1（11.44 年）与 Bond 2（或 Bond 3）搭配，解出 V₁ = 292,788.64 与 V₂ = 121,854.23。\n\n【再想一步】在利率突然大幅上升或下降后，为了持续保持免疫效果，组合经理需要重新平衡吗？为什么？（提示：随着时间流逝和利率变化，资产与负债的久期会逐渐脱节）",
      "difficulty": "medium",
      "tags": [
        "免疫策略",
        "组合久期"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §2.3"
    },
    {
      "id": "ch04-006",
      "chapter": "ch04",
      "type": "single",
      "question": "某只债券当前修正久期为 6，凸性（Convexity）为 45，现价为 USD 100。如果收益率瞬间平行下跌 200 个基点（Δy = -0.02），利用含凸性的二阶泰勒近似估算，债券价格大约变化多少？",
      "options": [
        "上涨 +12.0%",
        "上涨 +12.9%",
        "上涨 +11.1%",
        "下跌 -11.1%"
      ],
      "answer": [
        1
      ],
      "hint": "代入 ΔB/B ≈ -D_mod × Δy + ½ × C × (Δy)²，注意凸性项无论 Δy 为正还是为负，(+½ C (Δy)²) 总是正的还是负的？",
      "explanation": "【苏格拉底解析】\n- 一阶久期项：-6 × (-0.02) = +0.12（+12.0%）。\n- 二阶凸性项：+½ × 45 × (-0.02)² = 22.5 × 0.0004 = +0.009（+0.9%）。\n- 合计涨幅 = +12.0% + 0.9% = +12.9%。\n\n【陷阱拆解】切勿因为 Δy 是负数就把凸性项也减掉（算出 11.1%）！正凸性永远是债券多头的朋友——涨时助涨，跌时缓冲。\n\n【再想一步】为什么说“传统久期 + 凸性”仍不足以完全管理复杂债券组合的利率风险？（提示：它们均假设收益率曲线平行移动）",
      "difficulty": "medium",
      "tags": [
        "凸性",
        "二阶近似"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §2.4"
    },
    {
      "id": "ch04-007",
      "chapter": "ch04",
      "type": "single",
      "question": "在构建连续零息收益率曲线的三种常见插值方法中，哪一种方法会导致“隐含远期利率曲线”呈现阶梯函数（Step Function）形状？",
      "options": [
        "简单线性插值（Simple Linear Interpolation）",
        "分段常远期插值（Flat Forwards）",
        "分段二次平滑远期（Smooth Forwards）",
        "主成分分析插值（PCA）"
      ],
      "answer": [
        1
      ],
      "hint": "哪种方法直接假设相邻两个到期日之间的瞬时远期利率是一个常数？",
      "explanation": "【苏格拉底解析】\nLecture 4 Slides 37–41：\n- Simple Linear Interpolation 直接把零息率连成折线，导致隐含远期曲线在节点处出现剧烈折断与锯齿；\n- Flat Forwards 假设相邻节点间瞬时远期利率为常数，因此隐含远期曲线呈阶梯函数（Step function，Slide 40）；\n- Smooth Forwards 使用分段二次函数消除跳跃，但维护复杂且使曲线局部人工依赖于远端曲线段。\n\n【再想一步】为什么衍生品定价台通常更关心“隐含远期利率是否合理平滑”，而不仅仅看零息利率本身好看与否？",
      "difficulty": "medium",
      "tags": [
        "曲线插值",
        "Flat Forwards"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §3"
    },
    {
      "id": "ch04-008",
      "chapter": "ch04",
      "type": "single",
      "question": "假设 1 年至 5 年期、年付息 5% 的债券市价分别为：1Y: 101.29、2Y: 101.75、3Y: 101.18、4Y: 100.46、5Y: 97.69（对应 1Y 即期利率 3.6%）。如果预期收益率曲线向上倾斜且未来 1 年保持不变，采用“骑乘收益率曲线（Roll-down）”买入 5 年期债并在 1 年后卖出，1 年总收益率是多少？",
      "options": [
        "3.60%",
        "5.50%",
        "7.96%",
        "2.84%"
      ],
      "answer": [
        2
      ],
      "hint": "t=0 花 97.69 买入 5 年期债；1 年后拿到 5 元票息，且债券变成了 4 年期债（按不变曲线以 100.46 卖出）。算总回报率！",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 45 原题：\n总收回现金 = 4 年期债卖出价 100.46 + 1 年期票息 5 = 105.46。\n总回报率 = (105.46 / 97.69) - 1 = 7.9537% ≈ 7.96%（Slide 原文保留 7.96%），远高于直接买 1 年期债的 3.6%。\n\n【再想一步】一旦未来一年内收益率曲线突然大幅上移，这种 Roll-down 策略会出现什么风险？",
      "difficulty": "easy",
      "tags": [
        "Roll-down",
        "骑乘收益率曲线"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §4.2"
    },
    {
      "id": "ch04-009",
      "chapter": "ch04",
      "type": "single",
      "question": "一名固定收益交易员预期未来“10 年期美国国债收益率 - 2 年期美国国债收益率”的利差将会收窄（即曲线趋平 Flattener）。为了构造 PVBP 中性（防平行移动）的 Flattener 利差交易，他应该：",
      "options": [
        "做多（Long）2 年期短端债券，同时做空（Short）等 PVBP 规模的 10 年期长端债券",
        "做空（Short）2 年期短端债券，同时做多（Long）等 PVBP 规模的 10 年期长端债券",
        "同时做多 2 年期和 10 年期债券",
        "做多与 10 年期名义本金 1:1 相等的 2 年期债券并做空 10 年期债券"
      ],
      "answer": [
        1
      ],
      "hint": "先记住口诀：Flattener = SELL Spread（Short Front, Long Back）。或推一下：若长端利率相对短端下跌（10y - 2y 缩小），哪一端债券价格会相对上涨？",
      "explanation": "【苏格拉底解析】\nLecture 4 Slides 46–47：\n- Flattener（做平 / Sell Spread）：**Short Front Leg（2Y）+ Long Back Leg（10Y）**。因为当曲线变平（10Y-2Y 收窄，如 10Y 利率下降或涨得更少）时，做多长端债获利更多。\n- 注意必须按 **PVBP 中性**配比两腿名义本金（Slide 47 中做空约 401 万 2Y 零息债对冲做多 100 万 10Y 零息债），否则无法免疫平行移动。\n\n【再想一步】如果曲线意外变陡（Steepen，如 10Y-2Y 从 20bp 扩大到 25bp），Flattener 组合会赚钱还是亏钱？（答案：亏钱，见 Slide 47 `-3,742`）",
      "difficulty": "medium",
      "tags": [
        "Flattener",
        "Steepener",
        "Spread Trade"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §4.3"
    },
    {
      "id": "ch04-010",
      "chapter": "ch04",
      "type": "single",
      "question": "在主成分分析（PCA）应用于美元互换利率曲线（USD Swap Rate，1Y–30Y）的课堂实证结果中，前三个主成分合计解释了约 99% 的总方差。这三个正交主成分各自对应的经济学含义依次是：",
      "options": [
        "PC1: 曲率（Curvature）；PC2: 水平（Level）；PC3: 斜率（Slope）",
        "PC1: 水平移动（Level，~90.9%）；PC2: 斜率变动（Slope，~6.7%）；PC3: 曲率/蝶式弯曲（Curvature，~1.3%）",
        "PC1: 信用利差；PC2: 汇率变动；PC3: 商品价格",
        "PC1、PC2、PC3 各解释正好 33% 的方差"
      ],
      "answer": [
        1
      ],
      "hint": "观察 Slide 55–57 的 Factor Loadings：PC1 所有期限载荷都是正数（约 0.22–0.40）；PC2 短端负、长端正；PC3 两端正、中间 5Y 负。",
      "explanation": "【苏格拉底解析】\nLecture 4 Slides 55–57：\n- PC1 载荷全为正且接近，代表收益率曲线整体上下移动（Level / 近似平行移动），方差占比 17.55² / ΣSD² = 90.9%；\n- PC2 短端为负（-0.501）、长端为正（+0.554），代表陡峭/平坦化（Slope），占比 6.7%；\n- PC3 两端正（+0.627 / +0.575）、中段 5Y 负（-0.355），代表曲率/蝶式弯曲（Curvature），占比 1.3%。\n\n【再想一步】既然 PC1、PC2、PC3 是矩阵特征向量分解得到的，它们彼此之间的相关系数是多少？（答案：0，彼此正交不相关！）",
      "difficulty": "easy",
      "tags": [
        "PCA",
        "Level/Slope/Curvature"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §5.2"
    },
    {
      "id": "ch04-011",
      "chapter": "ch04",
      "type": "single",
      "question": "在 Lecture 4 Slide 60 案例中，某债券组合在 3Y、4Y、5Y、7Y、10Y 期限上的 PVBP（$million）分别为 +10, +4, -8, -7, +2。直接把各期限敞口相加得总风险为 +1 million，看似风险极小；但投影到 PCA 因子后，PC1 Delta ≈ +0.05，而 PC2 Delta 却高达 -3.88。这揭示了什么风险管理盲区？",
      "options": [
        "组合完全没有任何风险，因为直接相加接近 0 且 PC1 Delta 接近 0",
        "简单的总久期加总（及单因子水平模型）掩盖了巨大的曲线斜率/非平行扭曲风险（PC2），一旦短端与长端利率反向变动，组合将承受重创",
        "该组合最大的风险来源是平行移动风险",
        "PCA 计算结果本身说明该组合只能用来做股票对冲"
      ],
      "answer": [
        1
      ],
      "hint": "观察敞口符号：短端（3Y、4Y）是正 PVBP（+14），中长端（5Y、7Y）是负 PVBP（-15）。如果收益率曲线变陡或变平，两头是互相抵消还是同向亏损？",
      "explanation": "【苏格拉底解析】\nSlide 60 实例生动说明：组合把平行移动风险（PC1 Delta = 0.05）对冲得几乎为零，看似安全；但因短端做多、中长端做空，在斜率因子 PC2 上形成了 -3.88 的巨额敞口——典型的“久期中性但极度暴露于曲线斜率扭曲（Steepening/Flattening）风险”。\n\n【再想一步】如果仅用一只 10 年期国债去对冲整个组合，能同时消掉 PC1、PC2 和 PC3 三个主成分风险吗？（提示：3 个约束需要 3 个关键期限工具！）",
      "difficulty": "medium",
      "tags": [
        "PCA风险归因",
        "PC2斜率风险"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §5.3"
    },
    {
      "id": "ch04-012",
      "chapter": "ch04",
      "type": "single",
      "question": "已知 PCA 主成分载荷表格（Slide 55–56）中，PC1 对 2-year 互换利率的载荷为 0.331，且 PC1 因子得分的日标准差为 17.55（单位：bps）。当第一主成分发生 +1 个标准差的变动时，2-year 互换利率变动多少个基点（bps）？",
      "options": [
        "0.331 bps",
        "3.78 bps",
        "5.81 bps",
        "17.55 bps"
      ],
      "answer": [
        2
      ],
      "hint": "核对 Lecture 4 Slide 56 第 2 点的计算公式：因子载荷 × 因子标准差。",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 56 原文：“If first component moves by 1 standard deviation, it means 1 year moves by 0.216 × 17.55 = 3.78 bps, 2 year moves 0.331 × 17.55 = 5.81 bps.”\n\n【再想一步】如果 PC1 和 PC2 各自同时发生 1 个标准差的正向变动，为什么求总利率变动方差时可以直接把两个因子贡献的平方相加？（答案：主成分正交不相关）",
      "difficulty": "easy",
      "tags": [
        "PCA",
        "因子载荷计算"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §5.2"
    },
    {
      "id": "ch04-013",
      "chapter": "ch04",
      "type": "multi",
      "question": "【不定项辨析】在固定收益风险管理中，关于“收益率曲线形态”与“关键利率对冲（Key Rates Hedging）”，下列说法正确的有：",
      "options": [
        "当长端收益率低于短端收益率时形成倒挂曲线（Inverted Yield Curve），通常预示经济状况可能恶化",
        "关键利率对冲利用少数几种最具流动性的关键期限工具（如 2Y, 5Y, 7Y, 10Y），比对每期现金流一一精确匹配的对冲成本低得多",
        "在关键利率偏移假设下，各非关键期限利率的变动被近似看作相邻关键利率三角帽形（tent-shaped）线性插值的组合",
        "使用到期收益率（YTM）为债券所有现金流折现时，隐含假设了未来全部期间票息都能按同一个 YTM 利率再投资"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "逐条核对 Slides 6, 43, 48, 49 的原话。",
      "explanation": "【苏格拉底解析】\n四项全对！\n- A：倒挂曲线（Slide 43）往往预示经济前景趋弱/衰退。\n- B、C：Key Rates Hedging（Slides 48–49）用高流动性关键期限 PVBP 对冲曲线非平行变动风险，降低现金流逐期复制的交易成本。\n- D：YTM 的隐含陷阱（Slide 6）：假设全部期间票息以恒定 YTM 再投资。\n\n【再想一步】为什么 Slide 49 画出相邻关键利率偏移之和恰好在各处都等于 1？（提示：保证全部关键利率同时上移 1bp 就等价于整个收益率曲线平行上移 1bp！）",
      "difficulty": "medium",
      "tags": [
        "收益率曲线形态",
        "Key Rates",
        "YTM"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §1.1, §4.1, §4.4"
    },
    {
      "id": "ch04-014",
      "chapter": "ch04",
      "type": "single",
      "question": "在 Slide 10“平价收益率（Par Yield）”例子中，已知 0.5Y、1.0Y、1.5Y、2.0Y 的连续复利即期利率分别为 5.0%、5.8%、6.4%、6.8%。这里“2 年期半年付息平价收益率为 6.87%”的精确金融含义是：",
      "options": [
        "2 年期零息债券的收益率是 6.87%",
        "用上述即期利率曲线折现，当 2 年期半年付息债券的年票面利率恰好为 6.87% 时，该债券的理论价格恰好等于其面值 100",
        "6.87% 是前四个即期利率的简单算术平均数",
        "如果把该债券的票面利率定为 6.87%，2 年后投资者的现金流现值等于 0"
      ],
      "answer": [
        1
      ],
      "hint": "看 Slide 10 的定义：Par yield is the coupon rate that causes the bond price to equal...",
      "explanation": "【苏格拉底解析】\nPar Yield（平价收益率）是指使给定到期期限的附息债券理论现值恰好等于其面值（Par / Face value = 100）的票面利率（Coupon rate）。在本例中即满足 (c/2)(e^{-0.05×0.5} + e^{-0.058×1} + e^{-0.064×1.5} + e^{-0.068×2}) + 100 e^{-0.068×2} = 100 的解 c = 6.87%。\n\n【再想一步】注意 6.87% 对应的计息频率是半年复利，而 6.8% 是连续复利——若把 6.8% 连续复利换算成半年复利（2(e^{0.034}-1)=6.917%），两者差距就不大了！",
      "difficulty": "medium",
      "tags": [
        "Par Yield",
        "收益率概念"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §1.2"
    },
    {
      "id": "ch04-015",
      "chapter": "ch04",
      "type": "tf",
      "question": "判断：在 Lecture 4 实践检验（Slide 63）中，通常应当直接用“收益率水平（Yield Curve Levels）”而不是“收益率变动（Yield Curve Changes）”来计算 PCA 主成分，以便更准确地预测每日价格波动风险。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "对利率水平直接做 PCA（非平稳序列）与对每日利率变动 Δy 做 PCA，哪个才对应资产收益与风险方差？",
      "explanation": "【苏格拉底解析】\n错误！风险管理衡量的是市场因子变动（Δy）引起的组合 PnL 波动，而且利率水平序列通常高度非平稳；在实务（如 Assignment 2 Q13、Slide 56 bps 变动分析）中，PCA 都是针对**收益率变动（Yield Changes）**的协方差矩阵进行的。\n\n【再想一步】除了水平 vs 变动外，Slide 63 还提出了哪些需要警惕的 PCA 实务问题？（提示：样本期时变性、数据频率敏感性、不同曲线品种间的一致性）",
      "difficulty": "medium",
      "tags": [
        "PCA实务",
        "收益率变动"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §5.3"
    },
    {
      "id": "ch04-016",
      "chapter": "ch04",
      "type": "single",
      "question": "在 Slide 62 的 PCA 独立交易三组合示例中，组合 1、2、3 在 2Y / 10Y / 30Y 期限上的 Delta 分别为：组合 1 (1.1, 2.1, -0.5)；组合 2 (1.3, -1.0, -0.2)；组合 3 (0.6, -2.0, 1.8)。这三个组合各自对应哪类结构交易？",
      "options": [
        "组合 1 为蝶式交易（Butterfly），组合 2 为水平交易（Level），组合 3 为曲线变平交易（Flattening）",
        "组合 1 为水平交易（Level），组合 2 为曲线变平交易（Flattening），组合 3 为蝶式交易（Butterfly）",
        "三个组合均为平行移动交易",
        "组合 3 是纯短端货币市场交易"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Slide 62 下方黑字结论，并观察各组合 2Y / 10Y / 30Y 的符号特征（“两端正、中间负”叫什么交易？）。",
      "explanation": "【苏格拉底解析】\nLecture 4 Slide 62 原文：“Portfolio 1 is a level trade, portfolio 2 is a curve flattening trade, portfolio 3 is a butterfly trade.” 注意组合 3 在 2Y（+0.6）和 30Y（+1.8）两端为正、中段 10Y（-2.0）为负，典型对应曲率/蝶式交易。\n\n【再想一步】用 2Y、10Y、30Y 这三个高流动性点构造独立交易，如何实现与 PCA 前三个因子相对应？",
      "difficulty": "easy",
      "tags": [
        "PCA应用",
        "Butterfly"
      ],
      "source": "notes/04-interest-rate-risk-and-pca.md §5.3"
    },
    {
      "id": "ch05-001",
      "chapter": "ch05",
      "type": "single",
      "question": "2016 年 3 月 8 日 Apple 签发名义本金 USD 100M 的 3 年期普通利率互换：每半年支付固定年利率 3%（每期 1.50M）、收取 6 个月 LIBOR。已知 2016/03/08 当天 6 个月 LIBOR 为 2.2%，2016/09/08 当天 6 个月 LIBOR 升至 2.8%。请问在 2016/09/08 这一期交割时，Apple 收到的净现金流是多少（不计天数惯例）？",
      "options": [
        "+0.10 M USD（+1.40 - 1.50 = -0.10M）",
        "-0.40 M USD（+1.10 - 1.50 = -0.40M）",
        "+0.40 M USD",
        "0 M USD"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 7 Table 7.1（Slide 4）的斜箭头规则：9 月 8 日结算的浮动利息是按 3 月 8 日的 LIBOR 定盘，还是按 9 月 8 日当天的 LIBOR 定盘？",
      "explanation": "【苏格拉底解析】\n普通利率互换采用“期初定息、期末交割（in advance, settled in arrears）”惯例。2016/09/08 的浮动现金流由半年前（2016/03/08）观察到的 2.2% LIBOR 决定：+0.5 × 2.2% × 100M = +1.10M；减去固定端支付 -1.50M，净现金流为 -0.40M USD。\n\n【陷阱拆解】若误用 9 月 8 日当天的 2.8% 来算 9 月 8 日的现金流，会得出 -0.10M——而 2.8% 决定的实际上是下一期（2017/03/08）的浮动支付！\n\n【再想一步】如果某份互换故意把浮动定盘改在“交割日当期确定”，它在 Slide 37 中被称为什么互换？（答案：LIBOR-in-arrears swap）",
      "difficulty": "easy",
      "tags": [
        "Plain Vanilla IRS",
        "现金流定盘"
      ],
      "source": "notes/05-swaps.md §1"
    },
    {
      "id": "ch05-002",
      "chapter": "ch05",
      "type": "single",
      "question": "Intel 公司拥有一项以浮动利率 LIBOR - 0.2% 计息的投资资产。它通过与花旗（Citi）签订利率互换，约定收取固定利率 2.97% 并向花旗支付 LIBOR（Figure 7.6）。叠加互换后，Intel 在这项投资上获得的净固定收益率是多少？",
      "options": [
        "3.17%",
        "2.97%",
        "2.77%",
        "LIBOR + 2.77%"
      ],
      "answer": [
        2
      ],
      "hint": "把所有现金流加起来：收 (LIBOR - 0.2%) + 收 2.97% - 付 LIBOR = ？",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Figure 7.6（Slide 11）：\nIntel 净流入 = (LIBOR - 0.2%) + 2.97% - LIBOR = 2.77%（成功将一项浮动资产转化为 2.77% 的固定收益资产）。\n\n【再想一步】反过来，如果 Apple 向 Citi 付 3.0% 收 LIBOR，Citi 再向 Intel 付 2.97% 收 LIBOR，做市商 Citi 中间赚走了多少利差？（答案：3.00% - 2.97% = 0.03% = 3bp）",
      "difficulty": "easy",
      "tags": [
        "资产转换",
        "IRS应用"
      ],
      "source": "notes/05-swaps.md §1"
    },
    {
      "id": "ch05-003",
      "chapter": "ch05",
      "type": "single",
      "question": "在利率互换的比较优势例子中（Table 7.4）：AAACorp 固定成本 4.00%、浮动成本 LIBOR - 0.1%；BBBCorp 固定成本 5.20%、浮动成本 LIBOR + 0.6%。AAACorp 想借浮动，BBBCorp 想借固定。不考虑金融中介时，两人通过互换最多能共同节省的总利差空间（Total Gain）是多少？",
      "options": [
        "1.20%",
        "0.70%",
        "0.50%",
        "1.90%"
      ],
      "answer": [
        2
      ],
      "hint": "先算固定市场利差（5.20% - 4.00%）和浮动市场利差（(LIBOR+0.6%) - (LIBOR-0.1%)），总套利空间等于两者之差 |a - b|。",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slides 15–16：\n- 固定利率端差额 a = 5.20% - 4.00% = 1.20%；\n- 浮动利率端差额 b = 0.6% - (-0.1%) = 0.70%；\n- 互换可创造的总潜在节省 = 1.20% - 0.70% = 0.50%（50bp）。若经由收取 4bp 费用的金融机构中介（Figure 7.7），双方各自还能分得 (50 - 4)/2 = 23bp。\n\n【再想一步】在这个方案里，究竟应该由谁去借固定利率、谁去借浮动利率？（答案：AAA 借固定 4.0%，BBB 借浮动 LIBOR+0.6%）",
      "difficulty": "medium",
      "tags": [
        "比较优势",
        "IRS"
      ],
      "source": "notes/05-swaps.md §2.1"
    },
    {
      "id": "ch05-004",
      "chapter": "ch05",
      "type": "single",
      "question": "学者和实务界对“利率互换比较优势理论”提出了根本性质疑（Slide 18）。核心批评逻辑是：",
      "options": [
        "因为 AAA 公司的信用评级太高，法律禁止它发行固定利率债券",
        "4.0% 和 5.2% 是锁定 5 年的固定利率，而 LIBOR - 0.1% 与 LIBOR + 0.6% 是每 6 个月滚动重定价的短期浮动利率，BBB 未来续借时其信用利差（+0.6%）可能大幅恶化甚至无法续借",
        "因为互换交易必须强制交换名义本金，导致比较优势被本金汇率波动抵消",
        "因为做市商的 Bid-Offer 点差永远大于 1%"
      ],
      "answer": [
        1
      ],
      "hint": "对比 5 年期固定债务和每半年滚动续借的短期浮动债务：未来 4.5 年间，BBB 公司的信用利差保证永远都是 +0.6% 吗？",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 18 原文列出三大批评要点：\n1. 固定利率 4.0% 与 5.2% 是 5 年期锁定利率；\n2. 浮动利率 LIBOR-0.1% 与 LIBOR+0.6% 只是 6 个月期利率；\n3. BBBCorp 实际最终付出的综合固定成本取决于未来每次借新还旧时的信用利差，若公司评级下调，浮动加点可能从 +0.6% 飙升至 +2.0% 以上。\n\n【再想一步】如果换作**货币互换**中的比较优势（Slide 28 GE vs Qantas），为什么即使没有期限错配，比较优势仍可能是真实存在的？（答案：跨国税收制度差异）",
      "difficulty": "medium",
      "tags": [
        "比较优势批评",
        "信用利差风险"
      ],
      "source": "notes/05-swaps.md §2.2"
    },
    {
      "id": "ch05-005",
      "chapter": "ch05",
      "type": "single",
      "question": "在后金融危机时代的利率互换估值（如 Hull Example 7.1）中，对估值步骤的正确描述是：",
      "options": [
        "假设未来 LIBOR 等于远期 LIBOR，用 OIS（隔夜指数互换）零息利率对各期互换净现金流进行折现",
        "直接用 10 年期国债到期收益率对所有期间现金流统一折现",
        "无论存续期过了多久，利率互换的市场价值永远恒等于零",
        "只能用即期 LIBOR 乘以名义本金，不能使用远期 LIBOR"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 7 Slide 19“Valuation of an Interest Rate Swap”的三步估值流程！",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 19 明确三步：\n1. 计算 LIBOR 远期利率；\n2. 假设远期利率实现，算出各期互换现金流（把互换拆解成 FRA 组合）；\n3. 用 **OIS 零息利率**（无风险近端基准折现率）对净现金流折现求和。\n（初始签发时互换价值接近 0，但随着市场利率变动，存续期间价值会变为正或负。）\n\n【再想一步】为什么要区分“用 LIBOR 远期算现金流”和“用 OIS 利率折现”，而不是统一用 LIBOR 折现？（背景：有抵押/CCP 互换融资成本接近隔夜 OIS，而 LIBOR 含银行信用风险）",
      "difficulty": "medium",
      "tags": [
        "IRS估值",
        "OIS折现",
        "FRA"
      ],
      "source": "notes/05-swaps.md §3"
    },
    {
      "id": "ch05-006",
      "chapter": "ch05",
      "type": "single",
      "question": "一份剩余期限 15 个月的利率互换，付固定 3%（每半年 1.50M）、收 6m LIBOR，名义本金 100M。已知 3 个月（0.25y）、9 个月（0.75y）、15 个月（1.25y）交割的各期净现金流依次为 -0.0500M、+0.2145M、+0.3672M，对应连续复利 OIS 零息利率分别为 2.8%、3.2%、3.4%。该互换当前的估值最接近：",
      "options": [
        "+0.5317 M USD",
        "+0.5117 M USD",
        "-0.5117 M USD",
        "0.0000 M USD"
      ],
      "answer": [
        1
      ],
      "hint": "计算 (-0.05)e^{-0.028×0.25} + 0.2145 e^{-0.032×0.75} + 0.3672 e^{-0.034×1.25}。注意折现后绝对值会比简单相加 +0.5317 略小一点。",
      "explanation": "【苏格拉底解析】\nHull Example 7.1（Slide 21）：\n- 0.25y PV = -0.0500 × e^{-0.028×0.25} = -0.0497\n- 0.75y PV = +0.2145 × e^{-0.032×0.75} = +0.2094\n- 1.25y PV = +0.3672 × e^{-0.034×1.25} = +0.3519\n总现值 = -0.0497 + 0.2094 + 0.3519 = +0.5117 M USD。\n\n【再想一步】这笔估值 +0.5117M 对互换的另一方（收固定 3%、付 LIBOR 的交易对手）而言价值是多少？（答案：-0.5117M，零和合约）",
      "difficulty": "medium",
      "tags": [
        "Example 7.1",
        "IRS计算"
      ],
      "source": "notes/05-swaps.md §3"
    },
    {
      "id": "ch05-007",
      "chapter": "ch05",
      "type": "single",
      "question": "通过 2 年期平价利率互换（固定利率 = 2Y Swap Rate = 5%，每半年交换一次）剥离 18–24 个月远期 LIBOR 利率 F 时（Example 7.2），已知前 3 期交换的现值分别为 -0.4906、0、+0.2333，24 个月连续复利 OIS 利率为 4.75%，名义本金 100。求解 F 的核心方程依据是什么？",
      "options": [
        "第 4 期现值必须等于 0",
        "第 4 期现值必须等于 +0.2573，使得新签发 2 年期平价互换的四期现值总和恰好为 0",
        "前 3 期与第 4 期现值之和必须等于 100",
        "远期利率 F 必须恒等于 24 个月 OIS 利率 4.75%"
      ],
      "answer": [
        1
      ],
      "hint": "刚按市场 Swap Rate（5%）签发的标准互换，期初理论价值必须等于多少？",
      "explanation": "【苏格拉底解析】\nHull Example 7.2（Slides 22–23）：\n新签发平价互换总价值为 0。前 3 期现值之和为 -0.4906 + 0 + 0.2333 = -0.2573，因此第 4 期现值必须为 +0.2573 来使总现值归零：0.5 × (F - 0.05) × 100 × e^{-0.0475×2.0} = 0.2573，解得 F = 5.566%。\n\n【再想一步】即使在初始总价值为 0 的互换中，每一段单独的远期交割（FRA）现值也都一定是 0 吗？（答案：不是！通常是部分为正、部分为负，总和抵消为 0，见 Slide 34）",
      "difficulty": "medium",
      "tags": [
        "Bootstrapping LIBOR",
        "Example 7.2"
      ],
      "source": "notes/05-swaps.md §3"
    },
    {
      "id": "ch05-008",
      "chapter": "ch05",
      "type": "single",
      "question": "比较“普通利率互换（IRS）”与“固定对固定货币互换（Fixed-for-Fixed Currency Swap）”，两者在名义本金（Principal）处理上的本质区别是：",
      "options": [
        "两者均不在期初和期末交换本金",
        "两者均必须在期初和期末全额交换本金",
        "利率互换不交换本金（同币种相抵）；而货币互换通常在期初和期末都要交换两种货币的本金",
        "利率互换只期末交换本金，货币互换只期初交换本金"
      ],
      "answer": [
        2
      ],
      "hint": "核对 Hull Ch. 7 Slide 25“Exchange of Principal”的两句话，并想一想 BP（Table 7.5）在 2016 和 2021 年分别交割了什么现金流。",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 25：\n- 在同一货币计价的利率互换中，双方本金相同、方向相反，交换毫无意义，因此不交换本金；\n- 在货币互换中，由于涉及两种不同货币（如 USD 15M vs GBP 10M），期初按约定汇率换入本金、期间互换各自币种利息、期末再按原约定本金金额换回（如 Table 7.5 中期末流出现金为 -15.45M USD 与 +10.40M GBP）。\n\n【再想一步】正是因为货币互换在期末要按期初锁定的金额反向换回巨额本金，货币互换的风险敞口特征与利率互换相比有什么明显差异？（提示：货币互换在临近到期时仍保留巨大的本金汇率风险敞口！）",
      "difficulty": "easy",
      "tags": [
        "货币互换",
        "本金交换"
      ],
      "source": "notes/05-swaps.md §4.1"
    },
    {
      "id": "ch05-009",
      "chapter": "ch05",
      "type": "single",
      "question": "在评估一个“收固定 3% 日元（本金 1,200M JPY）、付固定 4% 美元（本金 10M USD）”的货币互换时（Examples 7.3 & 7.4），已知当前即期汇率 S₀ = 110 JPY/USD，按美元利率 2.5% 折现的美元债券现值为 10.4191 M USD，按日元利率 1.5% 折现的日元债券现值为 1,252.01 M JPY。利用“两只债券之差”法，该货币互换对己方的美元价值为：",
      "options": [
        "+0.9629 M USD",
        "-0.9629 M USD",
        "+1.2520 M USD",
        "+2.0000 M USD"
      ],
      "answer": [
        0
      ],
      "hint": "己方“收日元债、付美元债”，所以价值 = (日元债现值换算为美元) - 美元债现值。",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 32：\nValue = B_JPY / S₀ - B_USD = 1,252.01 / 110 - 10.4191 = 11.3819 - 10.4191 = +0.9629 M USD。\n（且与 Slide 31“远期汇率折现法”逐期转换求和得到的 +0.9629 M USD 完全一致！）\n\n【再想一步】为什么远期汇率折现法与两只债券价值之差法一定会给出完全相等的结果？（提示：因为远期汇率 F_t 本身就是通过两币种无风险利率平价推导出来的！）",
      "difficulty": "medium",
      "tags": [
        "货币互换估值",
        "Example 7.4"
      ],
      "source": "notes/05-swaps.md §4.2"
    },
    {
      "id": "ch05-010",
      "chapter": "ch05",
      "type": "single",
      "question": "如何把一份“固定对浮动货币互换（Fixed-for-Floating Currency Swap，例如收固定日元、付浮动美元 LIBOR）”拆解为标准基础互换的组合？",
      "options": [
        "等价于一份固定对固定货币互换，加上一份固定对浮动利率互换",
        "等价于两份独立的股票互换",
        "无法拆解，必须使用期权模型估值",
        "等价于一份普通利率互换加上一份信用违约互换"
      ],
      "answer": [
        0
      ],
      "hint": "中间插入一个“收固定美元、付固定美元”的虚拟中间腿试试！",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 33 原文：\n- Fixed-for-floating currency swap = (Fixed-for-fixed currency swap) + (Fixed-for-floating interest rate swap)；\n- Floating-for-floating currency swap = (Fixed-for-fixed currency swap) + 两个相反方向的利率互换。\n\n【再想一步】如果一个跨货币互换把两个货币的基准都设为浮动利率（如美元 SOFR vs 欧元 EURIBOR），通常称为什么？（答案：Floating-for-floating currency swap / Cross-currency basis swap）",
      "difficulty": "medium",
      "tags": [
        "货币互换分解",
        "Ch.7"
      ],
      "source": "notes/05-swaps.md §4.2"
    },
    {
      "id": "ch05-011",
      "chapter": "ch05",
      "type": "single",
      "question": "关于信用违约互换（CDS，Slide 36）的基础机制，如果某保护买方以 150bp（1.50%）的 CDS Spread 购买了名义本金 USD 100M 的 5 年期保护，在参考实体发生违约时，通常会发生什么？",
      "options": [
        "保护买方继续每年支付 150bp 直到 5 年结束，且没有任何赔付",
        "保护买方停止支付 CDS 保费，保护卖方按面值（总计 USD 100M 面值）买入参考实体发行的违约债券（或支付面值与回收价的差额）",
        "保护卖方只需退还此前收到的 150bp 保费即可免责",
        "CDS 仅在利率飙升时赔付，与实体违约无关"
      ],
      "answer": [
        1
      ],
      "hint": "回想 Slide 36“Credit Default Swaps: A Quick First Look”第三条对违约发生后实物交割的描述。",
      "explanation": "【苏格拉底解析】\nHull Ch. 7 Slide 36：\n如果参考实体（国家或公司）违约，保护买方停止支付保费（spread payments stop），保护卖方按面值买入参考实体发行的债券（买入总面值等于名义本金 USD 100M；现代实务中也常采用等价的现金拍卖差额结算）。\n\n【再想一步】如果一个债券投资者既持有某公司面值 1 亿的债券，又买入了名义本金 1 亿的该公司 CDS，他的风险敞口近似变成了什么？（答案：剥离了信用风险，近似等于持有无风险资产，同时需留意 CDS 卖方本身的对手方风险！）",
      "difficulty": "easy",
      "tags": [
        "CDS",
        "信用衍生品"
      ],
      "source": "notes/05-swaps.md §5"
    },
    {
      "id": "ch05-012",
      "chapter": "ch05",
      "type": "multi",
      "question": "【不定项辨析】下列关于“各类其他互换（Other Types of Swaps）”特征的匹配，正确的有：",
      "options": [
        "Amortizing swap：名义本金按事先约定的时间表逐渐递减（对应逐步摊还的贷款）",
        "Constant Maturity Swap (CMS)：浮动端不是挂钩 3m/6m 短期 LIBOR，而是挂钩某固定期限（如 10 年期）的互换利率",
        "Accrual swap：只有当参考利率落在预先约定的区间内时，才计提当期利息",
        "Variance swap：将一段时期的已实现方差（Realized Variance）与事前约定的固定方差行权价交换"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "逐条核对 Hull Ch. 7 Slides 37–38 列出的特殊互换名词含义！",
      "explanation": "【苏格拉底解析】\n四项均正确：\n- Amortizing / Step-up swap：名义本金递减或递增；\n- Compounding swap：利息滚存至期末一次支付；\n- CMS：挂钩恒定期限互换利率；\n- Accrual swap：参考利率落入区间才计息；\n- Variance swap：交换已实现方差与固定方差（直接纯粹做多/做空波动率方差）。\n\n【再想一步】哪一种互换是把两种不同货币的浮动利率挂钩、却全部用其中一种单一货币来结算？（答案：Diff swap / Differential swap）",
      "difficulty": "medium",
      "tags": [
        "奇异互换",
        "CMS",
        "Variance Swap"
      ],
      "source": "notes/05-swaps.md §5"
    },
    {
      "id": "ch05-013",
      "chapter": "ch05",
      "type": "tf",
      "question": "判断：当一家公司与某交易对手方进行双边清算（Bilateral Clearing）且签署了净额结算（Netting）协议时，只要两笔衍生品中一笔浮盈 +1,000 万、另一笔浮亏 -800 万，对方只需缴纳大于 200 万的抵押品就不会产生正信用风险敞口。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 7 Slide 35“Credit Risk”：双边交易首先怎样处理，然后什么情况下才会产生敞口？",
      "explanation": "【苏格拉底解析】\n正确！Hull Ch. 7 Slide 35 原文：“When derivatives transactions with a counterparty are cleared bilaterally, they are netted. There is exposure if the net value of outstanding transactions is greater than the collateral posted.” 本例净价值为 +1,000 - 800 = +200 万，若对方已缴抵押品超过 200 万，当前净信用敞口为 0。\n\n【再想一步】尽管当前净敞口为 0，在对手方真正违约与我方完成平仓之间的几天时间里，会不会因为市价继续波动而产生新敞口？（提示：这正是第 9 章需要额外收取 Initial Margin 的原因！）",
      "difficulty": "easy",
      "tags": [
        "双边信用风险",
        "Netting",
        "抵押品"
      ],
      "source": "notes/05-swaps.md §5"
    },
    {
      "id": "ch05-014",
      "chapter": "ch05",
      "type": "single",
      "question": "在 Table 7.3（Swap Market Maker 报价表）中，5 年期利率互换的 Bid 为 3.26%、Offer 为 3.30%。这意味着如果一家企业想通过该做市商“支付固定利率、收取 LIBOR”，它需要支付的固定利率是多少？",
      "options": [
        "3.26%",
        "3.28%",
        "3.30%",
        "0.04%"
      ],
      "answer": [
        2
      ],
      "hint": "对做市商而言，“Bid”是做市商愿意付的固定利率（买固定端/收浮动），“Offer”是做市商愿意收的固定利率（卖固定端/付浮动）。客户付固定，意味着做市商收固定！",
      "explanation": "【苏格拉底解析】\n- 客户付固定 = 做市商收固定 = 做市商的 **Offer** 报价 **3.30%**；\n- 若客户收固定 = 做市商付固定 = 做市商的 **Bid** 报价 3.26%；\n- 两者均值 3.280% 称为 Swap Rate（互换中间利率）。\n\n【再想一步】为什么在 2 年到 10 年的报价表（Slide 12）中，Offer 利率随期限从 2.58% 一路单调递增到 3.52%？",
      "difficulty": "medium",
      "tags": [
        "Swap Market Maker",
        "Bid/Offer"
      ],
      "source": "notes/05-swaps.md §1"
    },
    {
      "id": "ch06-001",
      "chapter": "ch06",
      "type": "single",
      "question": "在风险管理中估算股票或外汇的年化波动率时，若基于交易日计算的日波动率为 1.2%，按照 Hull Ch. 10 的标准交易日惯例（忽略休市日），年化波动率应为：",
      "options": [
        "1.2% × 252 = 302.4%",
        "1.2% × √252 ≈ 19.05%",
        "1.2% × √365 ≈ 22.93%",
        "1.2% / √252 ≈ 0.0756%"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 10 Slide 2：休市日被忽略，一年取多少个交易日？波动率是标准差，按时间平方根还是时间本身缩放？",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 2：“Normally days when markets are closed are ignored in volatility calculations... The volatility per year is √252 times the daily volatility.”\n因此年化波动率 = 1.2% × √252 ≈ 1.2% × 15.8745 = 19.05%。\n\n【再想一步】已知某资产年化波动率为 20%，反推其日均方差率 σ²（每日）等于多少？（提示：(0.20 / √252)² = 0.04 / 252 ≈ 0.00015873，这正是 Assignment 2 Q6 的第一步！）",
      "difficulty": "easy",
      "tags": [
        "波动率定义",
        "交易日惯例"
      ],
      "source": "notes/06-volatility-ewma-garch.md §1.1"
    },
    {
      "id": "ch06-002",
      "chapter": "ch06",
      "type": "multi",
      "question": "对比真实世界每日汇率变动与正态分布模型（Table 10.1，Slide 5–7），真实金融市场收益率分布通常表现出哪些“肥尾（Heavy Tails）”统计特征？",
      "options": [
        "极端大变动（如 >3 SD、>4 SD、>5 SD）的发生频率显著高于正态分布预测",
        "中心峰值比正态分布更高（More peaked），意味着极小变动也比正态分布更集中",
        "中间区域（1–2 SD 之间）的变动频率反而低于正态分布",
        "真实市场数据完美符合正态分布，因此超过 6 个标准差的变动概率在真实世界也是 0.00%"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "回想 Slide 5 Table 10.1 的数据（>1SD: 真实 23.32% vs 正态 31.73%；>6SD: 真实 0.13% vs 正态 0.00%）以及 Slide 7 红蓝两条概率密度曲线的对比！",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均准确描述了超额峰度（Excess Kurtosis / 尖峰肥尾）特征：相比正态分布，真实分布“两头肥、中间尖、腰部瘦”。\n- 选项 D 错误：Table 10.1 显示 >6 SD 在真实汇率中占比高达 0.13%，而非正态模型的 0.00%。\n\n【再想一步】如果检验市场变量的尾部是否满足幂律 Prob(v > x) = K x^{-α}，我们应当画哪两个对数坐标变量来看它是不是一条直线？（答案：ln(Prob(v > x)) 对 ln(x)）",
      "difficulty": "medium",
      "tags": [
        "肥尾",
        "超额峰度",
        "Table 10.1"
      ],
      "source": "notes/06-volatility-ewma-garch.md §1.2"
    },
    {
      "id": "ch06-003",
      "chapter": "ch06",
      "type": "single",
      "question": "在风险管理实务中计算历史方差时，通常会在标准统计学样本方差公式的基础上做三项常规简化（Slide 11）。下列哪一项不属于这三项简化？",
      "options": [
        "用简单相对变动 (Sᵢ - Sᵢ₋₁)/Sᵢ₋₁ 代替对数收益率 ln(Sᵢ/Sᵢ₋₁)",
        "假设日均收益率的均值 ū 等于 0",
        "将分母 m - 1 替换为 m",
        "将所有历史收益率全部平方后直接取最大值而非平均值"
      ],
      "answer": [
        3
      ],
      "hint": "核对 Slide 11 得到 σₙ² = (1/m) Σ u²ₙ₋ᵢ 经历的哪三步简化？",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 11 列出的三项标准简化：\n1. Define uᵢ as (Sᵢ - Sᵢ₋₁)/Sᵢ₋₁；\n2. Assume that the mean value of uᵢ is zero；\n3. Replace m - 1 by m。\n这三步直接将标准样本方差化简为 σₙ² = (1/m) Σ u²ₙ₋ᵢ。\n\n【再想一步】为什么在计算每日波动率时“假设日均收益率为 0”造成的误差通常微乎其微？",
      "difficulty": "easy",
      "tags": [
        "方差简化",
        "Ch.10"
      ],
      "source": "notes/06-volatility-ewma-garch.md §2.1"
    },
    {
      "id": "ch06-004",
      "chapter": "ch06",
      "type": "single",
      "question": "比较 EWMA 模型（σₙ² = λσₙ₋₁² + (1-λ)uₙ₋₁²）与 GARCH(1,1) 模型（σₙ² = ω + αuₙ₋₁² + βσₙ₋₁²），两者最核心的结构差异在于：",
      "options": [
        "EWMA 是 GARCH(1,1) 在 ω = 0（即 γ = 0，无长期平均方差回归项）且 α + β = 1 时的特例",
        "EWMA 包含均值回归项 V_L，而 GARCH(1,1) 不包含均值回归",
        "GARCH(1,1) 必须存储过去 1,000 天的全部历史价格才能递推下一天方差",
        "EWMA 只在股票市场有效，GARCH 只在外汇市场有效"
      ],
      "answer": [
        0
      ],
      "hint": "把 GARCH(1,1) 中的 ω 设成 0、β 设成 λ、α 设成 1 - λ，公式变成了什么？少了哪个关键锚点？",
      "explanation": "【苏格拉底解析】\n当 GARCH(1,1) 中 γ = 0（从而 ω = γV_L = 0），且 β = λ、α = 1 - λ（满足 α + β = 1）时，GARCH(1,1) 就退化为 EWMA！\n因此，**GARCH(1,1) 比 EWMA 多出了对长期平均方差率 V_L 的均值回归（Mean Reversion）**，而 EWMA 没有均值回归，对未来所有期限的预测方差都等于当前方差。\n\n【再想一步】在 RiskMetrics 体系下，跨各类市场变量常用的 EWMA 经验衰减参数 λ 是多少？（答案：0.94）",
      "difficulty": "medium",
      "tags": [
        "EWMA vs GARCH",
        "均值回归"
      ],
      "source": "notes/06-volatility-ewma-garch.md §2.2"
    },
    {
      "id": "ch06-005",
      "chapter": "ch06",
      "type": "single",
      "question": "已知某资产的 GARCH(1,1) 模型为 σₙ² = 0.000002 + 0.13 uₙ₋₁² + 0.86 σₙ₋₁²。请问该资产的长期日方差率 V_L、长期日波动率，以及“长期方差在每天更新中的权重 γ”分别是多少？",
      "options": [
        "V_L = 0.0002，长期日波动率 ≈ 1.41%，γ = 0.01",
        "V_L = 0.000002，长期日波动率 ≈ 0.14%，γ = 0.99",
        "V_L = 0.0020，长期日波动率 ≈ 4.47%，γ = 0.10",
        "因为 α + β = 0.99 < 1，模型发散，不存在长期方差"
      ],
      "answer": [
        0
      ],
      "hint": "套用 γ + α + β = 1 求 γ；再用 V_L = ω / (1 - α - β) 求 V_L，最后开平方！",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 18 原题：\n- γ = 1 - α - β = 1 - 0.13 - 0.86 = 0.01（1%）。\n- V_L = ω / γ = 0.000002 / 0.01 = 0.0002。\n- 长期日波动率 = √0.0002 = 0.01414 ≈ 1.41%（Slide 记作 1.4%）。\n\n【陷阱拆解】切勿直接拿常数项 ω = 0.000002 当长期方差 V_L！必须记住 ω = γ V_L。\n\n【再想一步】如果一个 GARCH(1,1) 拟合出 α + β > 1，会发生什么后果？（答案：方差爆炸发散，无平稳长期均值）",
      "difficulty": "easy",
      "tags": [
        "GARCH(1,1)",
        "长期方差计算"
      ],
      "source": "notes/06-volatility-ewma-garch.md §2.2"
    },
    {
      "id": "ch06-006",
      "chapter": "ch06",
      "type": "single",
      "question": "接上题，GARCH(1,1) 参数为 ω = 0.000002、α = 0.13、β = 0.86。若昨日估计的日波动率 σₙ₋₁ = 1.6%，且昨日收盘观察到的日百分比变动 uₙ₋₁ = 1.0%，则今天更新后的日波动率 σₙ 最接近：",
      "options": [
        "1.60%",
        "1.53%",
        "1.41%",
        "1.00%"
      ],
      "answer": [
        1
      ],
      "hint": "先把两个百分数都化为小数平方：1.6%² = 0.000256，1.0%² = 0.0001。代入 σₙ² = 0.000002 + 0.13(0.0001) + 0.86(0.000256)，再开方！",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 19 原题：\nσₙ² = 0.000002 + 0.13 × 0.0001 + 0.86 × 0.000256 = 0.000002 + 0.000013 + 0.00022016 = 0.00023516。\n开平方：σₙ = √0.00023516 = 0.01533 ≈ 1.53%。\n（由于最新冲击 1.0% 小于前期估计 1.6%，且 1.6% 高于长期均衡 1.41%，波动率估值向下方均值回落至 1.53%。）\n\n【再想一步】为什么 Slide 19 印刷的方差数字 `0.00023336` 与精确计算 `0.00023516` 有微差？无论哪个，开方均约为 1.53%！",
      "difficulty": "medium",
      "tags": [
        "GARCH更新",
        "数值计算"
      ],
      "source": "notes/06-volatility-ewma-garch.md §2.2"
    },
    {
      "id": "ch06-007",
      "chapter": "ch06",
      "type": "single",
      "question": "在使用极大似然法（MLE）估计 EWMA 或 GARCH(1,1) 参数时（假定每日收益率 uᵢ 服从均值为 0、方差为 vᵢ = σᵢ² 的正态分布），在 Excel Solver 中应最大化下列哪一个等价对数似然目标函数？",
      "options": [
        "Σ [ ln(vᵢ) + uᵢ² / vᵢ ]",
        "Σ [ -ln(vᵢ) - uᵢ² / vᵢ ]",
        "Σ [ vᵢ - uᵢ² ]²",
        "Π [ uᵢ / vᵢ ]"
      ],
      "answer": [
        1
      ],
      "hint": "对正态密度函数 (1/√(2πvᵢ)) exp(-uᵢ²/(2vᵢ)) 累乘后取自然对数，去掉常数项并乘以 2，符号是正还是负？",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slides 24–26：\n最大化联合似然 Π [ (1/√(2πvᵢ)) exp(-uᵢ²/(2vᵢ)) ]，等价于最大化其对数和（乘 2 并省略常数）：Σ [ -ln(vᵢ) - uᵢ²/vᵢ ]。\n（注意：最大化 Σ[-ln(vᵢ) - uᵢ²/vᵢ] 等价于最小化 Σ[ln(vᵢ) + uᵢ²/vᵢ]，不要把最大化/最小化方向弄反！）\n\n【再想一步】Slide 26 特别提醒使用 Excel Solver 时要注意什么数值技巧？（答案：把待求参数缩放到同一数量级，并测试不同的初始值防止局部最优）",
      "difficulty": "medium",
      "tags": [
        "MLE",
        "对数似然函数"
      ],
      "source": "notes/06-volatility-ewma-garch.md §3.1"
    },
    {
      "id": "ch06-008",
      "chapter": "ch06",
      "type": "single",
      "question": "在实施 GARCH(1,1) 参数估计时，什么是“方差目标法（Variance Targeting）”，它有什么好处？",
      "options": [
        "强制令长期平均方差 V_L 等于样本方差，从而将待估计参数从 3 个（ω, α, β）减少为 2 个（α, β），提高估计稳定性",
        "强制令 α + β = 1，使模型退化为普通历史平均",
        "将每日方差固定为常数，不再随新数据更新",
        "仅保留最后 10 天数据计算极大似然"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 10 Slide 30“Variance Targeting”的三句话！",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 30：Variance Targeting 令长期平均方差 V_L 等于样本方差（于是 ω = (1 - α - β)V_L 自动确定），使得 Solver 只需搜索 α 和 β 两个参数，显著增强 GARCH(1,1) 优化的数值稳定性。\n\n【再想一步】如果在普通 MLE 搜索中不加 Variance Targeting，有时会出现 α + β 非常接近 1 导致 V_L = ω/(1 - α - β) 剧烈抖动甚至失真的现象，为什么 Variance Targeting 能避免这个问题？",
      "difficulty": "medium",
      "tags": [
        "Variance Targeting",
        "GARCH估计"
      ],
      "source": "notes/06-volatility-ewma-garch.md §3.2"
    },
    {
      "id": "ch06-009",
      "chapter": "ch06",
      "type": "single",
      "question": "在评估一个 GARCH(1,1) 模型拟合得好不好时，Hull Ch. 10（Slide 31）使用 Ljung-Box 统计量来比较哪两组序列的自相关性？",
      "options": [
        "比较价格水平 Sᵢ 与对数价格 ln(Sᵢ) 的自相关性",
        "比较原始平方收益率 uᵢ² 的自相关性与标准化平方收益率 uᵢ² / σᵢ² 的自相关性",
        "比较股票收益率与国债收益率的交叉相关性",
        "比较 VIX 指数与样本均值的相关性"
      ],
      "answer": [
        1
      ],
      "hint": "如果模型估计出来的条件方差 σᵢ² 已经充分捕捉了市场中的波动率聚集（Volatility Clustering），用 σᵢ² 把 uᵢ² 除掉之后，剩下的 uᵢ² / σᵢ² 应该表现出很强的自相关还是几乎没有自相关？",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 31：“The Ljung-Box statistic tests for autocorrelation. We compare the autocorrelation of the uᵢ² with the autocorrelation of the uᵢ²/σᵢ².” 好的波动率模型应当能够吸收掉原始平方收益 uᵢ² 中的显著正自相关（波动率聚集），使得标准化后的 uᵢ²/σᵢ² 接近白噪声（自相关性大幅消除）。\n\n【再想一步】如果一个模型算完之后 uᵢ²/σᵢ² 的 Ljung-Box 统计量仍然非常显著，说明什么？",
      "difficulty": "medium",
      "tags": [
        "Ljung-Box检验",
        "模型诊断"
      ],
      "source": "notes/06-volatility-ewma-garch.md §3.2"
    },
    {
      "id": "ch06-010",
      "chapter": "ch06",
      "type": "single",
      "question": "已知平稳 GARCH(1,1) 模型中 α + β = 0.96，长期日方差率 V_L = 0.0001（对应长期日波动率 1.0%），今天估计的日方差率 σₙ² = 0.0004（对应当前日波动率 2.0%）。利用预测公式 E[σₙ₊ₖ²] = V_L + (α + β)^k (σₙ² - V_L)，10 天后的期望日方差率是多少？",
      "options": [
        "0.000400",
        "0.000299",
        "0.000100",
        "0.000200"
      ],
      "answer": [
        1
      ],
      "hint": "代入 k = 10：(0.96)^10 ≈ 0.66483，先算 (σₙ² - V_L) = 0.0003 乘以 0.66483，再加上 0.0001。",
      "explanation": "【苏格拉底解析】\nEquation 10.14（Slide 32）：\nE[σₙ₊₁₀²] = 0.0001 + (0.96)^10 × (0.0004 - 0.0001) = 0.0001 + 0.66483 × 0.0003 ≈ 0.0002994。\n可见由于 α + β < 1，偏离均衡的较高波动率会随时间指数衰减向长期均衡 V_L 回归。\n\n【再想一步】如果用的是 EWMA（α + β = 1），10 天后的期望方差率会是多少？（答案：恒等于今天的 0.0004，没有均值回归！）",
      "difficulty": "medium",
      "tags": [
        "波动率预测",
        "均值回归"
      ],
      "source": "notes/06-volatility-ewma-garch.md §4.1"
    },
    {
      "id": "ch06-011",
      "chapter": "ch06",
      "type": "single",
      "question": "根据 GARCH(1,1) 推导的波动率期限结构动态公式（Slides 35–36，Table 10.7），当今天市场突发消息使瞬时波动率 σ(0) 上升 1% 时，在计算不同到期日组合的 Vega 风险时应当：",
      "options": [
        "对所有到期日的隐含波动率同步平移 +1%",
        "对短期期权波动率上调幅度接近 1%（如 10 天期 +0.97%），而对长期期权波动率上调幅度显著较小（如 500 天期仅 +0.33%）",
        "只调整 500 天期波动率，不调整 10 天期波动率",
        "把长期波动率向下调 -1%"
      ],
      "answer": [
        1
      ],
      "hint": "因为未来方差具有均值回归特性，今天的瞬时波动率飙升不会永远持续 500 天！回想 Table 10.7 的数值分布。",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slides 35–36：\n由 Δσ(T) ≈ [(1 - e^{-aT})/(aT)] × [σ(0)/σ(T)] × Δσ(0)，由于因子 (1 - e^{-aT})/(aT) 随期限 T 延长而单调递减，**长期限期权的平均波动率对今日瞬时波动率冲击的敏感度远低于短期限期权**。例如 Table 10.7 中瞬时波动率跳升 1% 时，10 天期仅升 0.97%、100 天期升 0.77%、500 天期仅升 0.33%。\n\n【再想一步】如果交易员死板地假设整条波动率期限结构平行平移 +1% 来算 Vega，可能会对长期限期权的 Vega 风险做出什么误判？（答案：高估长期期权的真实短期波动率传导幅度）",
      "difficulty": "medium",
      "tags": [
        "波动率期限结构",
        "Vega",
        "Table 10.7"
      ],
      "source": "notes/06-volatility-ewma-garch.md §4.3"
    },
    {
      "id": "ch06-012",
      "chapter": "ch06",
      "type": "single",
      "question": "在估计伯努利事件概率的 MLE 入门案例（Case 1，Slide 23）中，若在 10 次独立试验中观察到某违约事件恰好发生了 1 次，写出观测结果的联合概率表达式并求其极大似然估计 p̂，结果分别是：",
      "options": [
        "p(1-p)⁹；p̂ = 0.1",
        "p⁹(1-p)；p̂ = 0.9",
        "p(1-p)¹⁰；p̂ = 0.5",
        "10p；p̂ = 1.0"
      ],
      "answer": [
        0
      ],
      "hint": "1 次发生对应 p¹，9 次未发生对应 (1-p)⁹，对 ln[p(1-p)⁹] 关于 p 求导令其为 0。",
      "explanation": "【苏格拉底解析】\nHull Ch. 10 Slide 23 原题：\n似然函数 L(p) = p(1 - p)⁹（或乘以组合数 10）。对其对数 ln p + 9 ln(1 - p) 求导得 1/p - 9/(1 - p) = 0，解得极大似然估计 p̂ = 1/10 = 0.1。\n\n【再想一步】极大似然估计思想如何从这个简单硬币案例迁移到 GARCH(1,1)？（提示：把每次的伯努利概率换成每天的正态密度值，再求使全部交易日联合密度最大的参数）",
      "difficulty": "easy",
      "tags": [
        "MLE",
        "Case 1"
      ],
      "source": "notes/06-volatility-ewma-garch.md §3.1"
    },
    {
      "id": "ch06-013",
      "chapter": "ch06",
      "type": "tf",
      "question": "判断：由于在绝大多数实际金融时间序列中需要设计非对称效应，因此我们在建模时绝对不能允许模型根据前一日收益率 uᵢ 是正还是负来赋予 uᵢ² 不同的权重。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 10 Slide 21“Other Models”的第二句话。",
      "explanation": "【苏格拉底解析】\n错误！Hull Ch. 10 Slide 21 原文明确指出：“For example, we can design a GARCH model so that the weight given to uᵢ² depends on whether uᵢ is positive or negative.” 现实股市中存在显著的“杠杆效应/非对称性”——下跌（uᵢ < 0）往往比同等幅度的上涨（uᵢ > 0）引发更大的未来波动率飙升。\n\n【再想一步】标准 GARCH(1,1) 只依赖 uᵢ²，能否区分前一天是暴涨 5% 还是暴跌 5%？（答案：不能，因为平方抹掉了正负号）",
      "difficulty": "easy",
      "tags": [
        "非对称GARCH",
        "波动率"
      ],
      "source": "notes/06-volatility-ewma-garch.md §2.2"
    },
    {
      "id": "ch06-014",
      "chapter": "ch06",
      "type": "single",
      "question": "在 S&P 500 指数的 GARCH(1,1) 实证拟合中（Slide 34），已知 α = 0.083394、β = 0.910116，由此求得的连续均值回归速率 a = ln(1 / (α + β)) 等于 0.006511。如果把 α + β 从 0.99351 减小到 0.95（即更快均值回归），速率 a 以及远期波动率向长期均值回归的速度会如何变化？",
      "options": [
        "a 变大，均值回归速度加快",
        "a 变小，均值回归速度减慢",
        "a 不变，始终为 0.006511",
        "模型不再具有均值回归特性"
      ],
      "answer": [
        0
      ],
      "hint": "α + β 越小，其倒数 1/(α + β) 越大还是越小？代入 E[σₙ₊ₖ²] = V_L + (α+β)^k(σₙ² - V_L) 看衰减快慢。",
      "explanation": "【苏格拉底解析】\n当 α + β 减小时，1/(α + β) 增大，因此均值回归速率 a = -ln(α + β) 变大；相应地，衰减因子 (α + β)^k = e^{-ak} 随天数 k 衰减得更快，即方差向长期均值 V_L 回归的速度更快。\n\n【再想一步】相反，当 α + β 越接近 1 时，高波动率状态持续的时间（波动率记忆性）是越长还是越短？（答案：越长）",
      "difficulty": "medium",
      "tags": [
        "均值回归速率",
        "S&P 500"
      ],
      "source": "notes/06-volatility-ewma-garch.md §4.2"
    },
    {
      "id": "ch07-001",
      "chapter": "ch07",
      "type": "single",
      "question": "一家以美元为本位币的公司持有 EUR 100 million 外汇头寸（当前 EUR/USD = 1.2131，即敞口为 USD 121.31 million）。假设日汇率收益服从均值为 0、日波动率为 0.48% 的正态分布，该公司 1 天期 95% 置信水平（N⁻¹(0.95) ≈ 1.65）的 VaR 是多少？",
      "options": [
        "0.48 million USD",
        "0.96 million USD",
        "1.21 million USD",
        "1.36 million USD"
      ],
      "answer": [
        1
      ],
      "hint": "套用 VaR = Exposure × σ × N⁻¹(95%) = 121.31 × 0.48% × 1.65。",
      "explanation": "【苏格拉底解析】\nLecture 5 Example 1（Slides 7–9）：\n1. 美元敞口 = 100M × 1.2131 = 121.31M USD。\n2. 1 天 95% VaR = 1.65 × 0.48% × 121.31 = 0.9608 ≈ 0.96 million USD。\n\n【再想一步】如果题目把置信水平从 95% 提高到 99%（分位数系数 2.33），这个 VaR 会升高到多少？（答案：2.33 × 0.48% × 121.31 ≈ 1.36M USD）",
      "difficulty": "easy",
      "tags": [
        "VaR计算",
        "Example 1"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §1.2"
    },
    {
      "id": "ch07-002",
      "chapter": "ch07",
      "type": "single",
      "question": "接上题思路（Lecture 5 Example 2），若该公司改为持有 EUR 100 million 的 10 年期德国政府债券（敞口 USD 121.31 million），从而同时承担 FX 风险（1 日 95% 独立 VaR = 0.96M）与债券价格风险（日波动率 0.6%，1 日 95% 独立 VaR = 1.20M）。已知 FX 与债券收益率相关系数 ρ = -0.27 且联合正态，正确的组合 1 日 95% VaR 应为：",
      "options": [
        "2.16 million USD（直接相加 0.96 + 1.20）",
        "1.74 million USD（0.96² + 1.20² - 2×0.27×0.96×1.20，忘记开根号）",
        "1.32 million USD（√(0.96² + 1.20² - 2×0.27×0.96×1.20)）",
        "0.24 million USD（直接相减 1.20 - 0.96）"
      ],
      "answer": [
        2
      ],
      "hint": "双正态因子合成标准差公式 √(V₁² + V₂² + 2ρV₁V₂) 一定要最后开根号！小心讲义 Slide 11 的印刷勘误！",
      "explanation": "【苏格拉底解析】\n这是 Lecture 5 Slide 11 最关键的勘误考点：\n- 组合方差项 = 0.96² + 1.20² + 2(-0.27)(0.96)(1.20) = 0.9216 + 1.44 - 0.62208 = 1.73952（Slide 11 打印为 1.74 且把 1.20 误印成 1.27，实为未开平方前的方差数！）。\n- 开平方后真正的组合 VaR = √1.73952 = 1.3189 ≈ 1.32 million USD。\n\n【再想一步】为什么 1.32M < 0.96M + 1.20M = 2.16M？（答案：两风险因子未完全正相关且 ρ = -0.27 为负相关，产生了显著的分散化收益！）",
      "difficulty": "medium",
      "tags": [
        "多因子VaR",
        "分散化收益",
        "Slide勘误"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §1.2"
    },
    {
      "id": "ch07-003",
      "chapter": "ch07",
      "type": "single",
      "question": "某证券组合未来损失（百万美元）的离散概率分布为：1 (40%)、2 (35%)、5 (8%)、10 (12%)、12 (2%)、20 (2.5%)、25 (0.5%)。请问该组合在 95% 置信水平下的预期亏损（Expected Shortfall, ES₀.₉₅）是多少？",
      "options": [
        "12.0 million",
        "17.3 million",
        "19.0 million",
        "25.0 million"
      ],
      "answer": [
        1
      ],
      "hint": "从最坏的损失（25 开始）往回凑满 5%（1 - 95%）的尾部概率，恰好包含哪些情景？再对这些尾部情景求条件期望！",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 15 原题：\n尾部最坏 5% 恰好由三个极端情景组成：25 (0.5%) + 20 (2.5%) + 12 (2.0%) = 5.0%。\nES₀.₉₅ = (12 × 0.02 + 20 × 0.025 + 25 × 0.005) / 0.05 = (0.24 + 0.50 + 0.125) / 0.05 = 0.865 / 0.05 = 17.3 million。\n\n【再想一步】在这个分布下，95% VaR 是多少？（答案：第 95% 分位恰好落在 10 与 12 的边界处，通常取 10 或 12，而 VaR 根本看不出 12 之后还有 20 和 25！）",
      "difficulty": "easy",
      "tags": [
        "Expected Shortfall",
        "离散分布计算"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §2"
    },
    {
      "id": "ch07-004",
      "chapter": "ch07",
      "type": "single",
      "question": "为什么 Lecture 5（Slide 12）指出“仅看 VaR 存在严重问题”，即使两个组合在相同置信水平 X% 下算出的 VaR 完全相等？",
      "options": [
        "因为 VaR 只告诉你“刚好在 (100-X)% 门槛上的损失值 V”，完全无视一旦超过 V 之后尾部损失分布的形状与极端严重程度",
        "因为 VaR 永远无法对股票组合进行计算",
        "因为 VaR 永远满足次可加性，导致高估分散化收益",
        "因为 VaR 计算出的结果必然是负数"
      ],
      "answer": [
        0
      ],
      "hint": "对比 Slide 12 上下两幅分布图：两幅图中阴影面积都是 (100-X)%、临界点都是 -V，但下方图的尾部左边多出了什么？",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 12 直观对比了两种具有完全相同 VaR 的损失分布：只要 (100 - X)% 的尾部概率面积相同、门槛均为 V，VaR 就给出完全相同的数字，即使第二个组合在超过 V 之后存在巨大的尾部灾难性凸起——这正是需要用 Expected Shortfall（ES = E[L | L ≥ VaR]）来度量整个尾部平均损失的原因。\n\n【再想一步】在期权卖方策略（如深度虚值看跌期权）中，为什么用 95% VaR 往往显得“非常安全”但其实暗藏爆仓风险？",
      "difficulty": "easy",
      "tags": [
        "VaR缺陷",
        "尾部风险"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §2"
    },
    {
      "id": "ch07-005",
      "chapter": "ch07",
      "type": "multi",
      "question": "根据一致性风险度量（Coherent Risk Measure）的四大公理，以下关于公理含义及 VaR / ES 满足情况的描述正确的有：",
      "options": [
        "单调性（Monotonicity）：若组合 A 在每一种世界状态下表现都比组合 B 差，则 A 的风险度量应更大",
        "平移不变性（Translation Invariance）：向组合中加入现金 K，其风险度量应减少 K",
        "正齐次性（Homogeneity）：将组合头寸按同比例放大 λ 倍，其风险度量应乘以 λ",
        "VaR 满足全部四条公理，而 ES 违反了第 4 条次可加性（Subadditivity）"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "核对 Lecture 5 Slide 16：VaR 满足哪几条？哪一条被 VaR 违反了？ES 又如何？",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 准确复述了一致性风险度量的前三条公理（Slide 16）。\n- 选项 D 完全说反了：恰恰是 **VaR 满足前 3 条但违反了第 4 条次可加性（Subadditivity）**，因此 VaR 不是一致性风险度量；而 **ES 满足全部 4 条公理，是一致性风险度量**。\n\n【再想一步】一个风险度量如果违反次可加性，会在银行内部风险限额管理上诱发什么荒谬的套利行为？（提示：把一个大组合拆分成两个小账户后总 VaR 反而变小了！）",
      "difficulty": "easy",
      "tags": [
        "一致性风险度量",
        "四大公理"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §3"
    },
    {
      "id": "ch07-006",
      "chapter": "ch07",
      "type": "single",
      "question": "两个独立项目各自有 2% 的概率亏损 1,000 万、98% 的概率亏损 100 万（Slide 17–18）。在 97.5% 置信水平下，单个项目的 VaR 与将两个项目合并后的组合 VaR 分别是多少？",
      "options": [
        "单个 100 万；合并 200 万",
        "单个 100 万；合并 1,100 万（11M > 1M + 1M，违反次可加性）",
        "单个 1,000 万；合并 2,000 万",
        "单个 820 万；合并 1,114 万"
      ],
      "answer": [
        1
      ],
      "hint": "单个项目亏损超过 100 万的概率只有 2% < 2.5%，所以 97.5% VaR 落在 100 万。那合并后亏损 2,000 万（0.04%）和 1,100 万（3.92%）的概率加起来呢？",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 17 原题：\n- 单个项目：2% 概率亏 10M，98% 概率亏 1M。在 97.5%（即 2.5% 尾部）处，VaR = 1M。\n- 合并两独立项目：亏 20M 概率 = 0.02² = 0.04%；亏 11M 概率 = 2×0.02×0.98 = 3.92%；亏 2M 概率 = 96.04%。由于 0.04% < 2.5% 且 0.04% + 3.92% = 3.96% > 2.5%，97.5% VaR 跳升至 **11M**！\n- 11M > 1M + 1M = 2M，直接证明 VaR 违反次可加性。\n（注：选项 D 的 8.2M 与 11.14M 是两者的 97.5% ES！）\n\n【再想一步】用这个例子的 ES 数据验证一下：11.14M < 8.2M + 8.2M = 16.4M，ES 确实体现了分散化效应！",
      "difficulty": "medium",
      "tags": [
        "次可加性反例",
        "VaR vs ES"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §3.1"
    },
    {
      "id": "ch07-007",
      "chapter": "ch07",
      "type": "single",
      "question": "接续上题，在 Lecture 5 Slide 19–21 的“两笔 1,000 万一年期贷款”反例中（单笔违约率 1.25%，两者不会同时违约；不违约赚 0.2M，违约损失在 0–10M 均匀分布），在 99% 置信水平下，单笔贷款与合并组合的 ES（Expected Shortfall）分别为：",
      "options": [
        "单笔 2.0M；合并 5.8M",
        "单笔 6.0M；合并 7.8M（7.8M < 6.0M + 6.0M，满足次可加性）",
        "单笔 10.0M；合并 19.6M",
        "单笔 5.0M；合并 10.0M"
      ],
      "answer": [
        1
      ],
      "hint": "先确定单笔 99% VaR = 2M、组合 99% VaR = 5.8M；均匀分布超过门槛后的条件期望就是区间 (下限 + 上限) / 2！",
      "explanation": "【苏格拉底解析】\nLecture 5 Slides 20–21：\n- 单笔贷款：99% VaR = 2M，超过 2M 的损失均匀分布在 [2M, 10M]，因此 ES = (2 + 10)/2 = 6.0M。\n- 合并组合：99% VaR = 5.8M（一笔违约时另一笔稳赚 0.2M），超过 5.8M 的损失均匀分布在 [5.8M, 9.8M]，因此 ES = (5.8 + 9.8)/2 = 7.8M。\n- 注意：这里 VaR 从 2M+2M=4M 恶化到 5.8M（违反次可加性），而 ES 从 6M+6M=12M 降至 7.8M（满足次可加性）。\n\n【再想一步】为何均匀分布下超出 VaR 门槛的条件期望直接等于区间中点？",
      "difficulty": "hard",
      "tags": [
        "连续分布反例",
        "ES计算"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §3.1"
    },
    {
      "id": "ch07-008",
      "chapter": "ch07",
      "type": "single",
      "question": "从“谱风险度量（Spectral Risk Measure，分位数加权）”的角度来看（Slide 22），一个风险度量满足一致性（即满足次可加性）的充要条件是什么？",
      "options": [
        "只给第 X 分位数赋予 100% 权重，其余分位数权重全为 0",
        "赋予第 q 分位数的权重函数是 q 的非递减函数（nondecreasing function of q，即越极端的损失分位数权重不能越小）",
        "赋予越低损失分位数的权重必须严格大于越高损失分位数的权重",
        "必须同时使用过去 250 天和 500 天两个时间窗口"
      ],
      "answer": [
        1
      ],
      "hint": "比较 VaR（只盯 X% 这一点给 100% 权重、超过 X% 反而不给权重！）与 ES（超过 X% 全给均等正权重、以下全为 0）的权重曲线谁单调非减？",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 22 原文：\n1. VaR 对第 X 分位赋 100% 权重，其它（包括更惨的 X+1 分位！）全赋 0——权重函数在 X 之后掉回 0，违反单调非减；\n2. ES 对所有大于第 X 分位数的部分赋均等正权重、以下赋 0——是 q 的阶梯非递减函数；\n3. 一般定理：只要赋予第 q 分位数的权重是 q 的非递减函数，该风险度量就是一致性的（满足次可加性）。\n\n【再想一步】如果一个风险经理认为“越极端的尾部损失应该给比 ES 更高的权重（例如指数递增权重）”，这个新度量还是一致性风险度量吗？（答案：是的，只要权函数非递减！）",
      "difficulty": "medium",
      "tags": [
        "Spectral Risk Measure",
        "次可加性定理"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §3.2"
    },
    {
      "id": "ch07-009",
      "chapter": "ch07",
      "type": "single",
      "question": "在组合风险分解中，某投资组合共含 A、B 两个资产：资产 A 投资额 2,000 万，其边际 VaR（Marginal VaR）为 0.15；资产 B 投资额 3,000 万，其边际 VaR 为 0.20。请问资产 A 对组合总 VaR 的“成分 VaR（Component VaR）”是多少？",
      "options": [
        "0.15 万",
        "300 万",
        "600 万",
        "900 万"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Lecture 5 Slide 24“VaR Measures for a Portfolio”中 Component VaR 与 Marginal VaR 的乘积关系！",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 24 明确定义：\n- Marginal VaR：总 VaR 对第 i 项成分投资额的变化率（∂VaR/∂xᵢ）；\n- Incremental VaR：包含与剔除第 i 项成分时总 VaR 的差额；\n- **Component VaR = Marginal VaR × 投资金额** = 0.15 × 2,000 万 = 300 万。\n（资产 B 的 Component VaR = 0.20 × 3,000 = 600 万，两者相加即组合总 VaR 900 万！）\n\n【再想一步】为什么管理层做风险预算与绩效归因时最常用 Component VaR，而不是把各资产的 Incremental VaR 直接加总？（提示：各成分 Component VaR 之和严格等于总 VaR，而 Incremental VaR 之和通常不等于总 VaR）",
      "difficulty": "medium",
      "tags": [
        "Component VaR",
        "Marginal VaR",
        "Incremental VaR"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §4.1"
    },
    {
      "id": "ch07-010",
      "chapter": "ch07",
      "type": "multi",
      "question": "关于时间平方根法则 VaR(T) = VaR(1) × √T 的理论前提与现实局限（Slides 23, 25–26），下列说法正确的有：",
      "options": [
        "其成立依赖三大统计假设：连续每日损失相互独立、服从正态分布、期望均值为零",
        "在市场危机或动荡期，连续每日损益往往出现正自相关（r > 0，即今天亏损提高明天继续亏损的概率）",
        "当存在正自相关（r > 0）时，T 日真实 VaR 与 1 日 VaR 的比值会显著大于 √T（例如 T=10、r=0.20 时比值为 3.79，高于 √10 ≈ 3.16）",
        "当存在正自相关时，直接套用 √T 会高估多日真实风险"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "核对 Slide 25“03. Positive Autocorrelation Amplifies Risk”与 Slide 26 表格！正自相关是放大还是缩小真实多日风险？",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均准确对应 Slides 23, 25, 26 内容。\n- 选项 D 错误：正自相关（r > 0）会使跨期协方差项为正，从而**放大**长期累计风险，因此天真使用 √T 反而会**低估**（而非高估）真实多日 VaR！\n\n【再想一步】反过来，如果某市场存在强烈的“均值回复（负自相关 r < 0）”，多日真实风险与 √T 相比会怎样？（答案：低于 √T）",
      "difficulty": "medium",
      "tags": [
        "平方根法则",
        "自相关",
        "VaR缩放"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §4.2"
    },
    {
      "id": "ch07-011",
      "chapter": "ch07",
      "type": "single",
      "question": "一家银行报告 1 日期 99% 置信水平的 VaR 模型，在过去一年的回测（Backtesting）检验中，发现实际单日亏损大于事前预测 VaR 的天数（Exceptions）占比高达 5%。按照 Lecture 5 Slide 27，这说明什么？",
      "options": [
        "模型非常有效且保守",
        "模型很可能低估了真实的 VaR（underestimate the actual VaR）",
        "说明市场绝对没有任何风险",
        "应当将置信水平改为 50%"
      ],
      "answer": [
        1
      ],
      "hint": "对于 99% VaR，理论期望突破比例应该在多少左右？实际发生 5% 的突破意味着模型设定的门槛太低还是太高？",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 27 原文：\n1. 统计过去实际损失超过计算 VaR（如 99% VaR）的天数；\n2. 若突破天数（exceptions）小于 1%，说明度量有效；\n3. 若突破占比高达 5%，则很可能是模型低估了真实的 VaR。\n\n【再想一步】在 Slide 29 展示的 BNP Paribas 真实回测图表中，2020 年一季度单季突破次数从往常的 0–2 次骤增至几次？（答案：9 次）",
      "difficulty": "easy",
      "tags": [
        "Backtesting",
        "Exceptions"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §5"
    },
    {
      "id": "ch07-012",
      "chapter": "ch07",
      "type": "single",
      "question": "根据正态分布下 Expected Shortfall 公式（Slide 14）：ES = μ + σ · e^{-Y²/2} / [√(2π)(1 - X)]。当 μ = 0、σ = USD 10 million、置信水平 X = 99%（对应 Y = N⁻¹(0.99) = 2.3263）时，99% ES 与 99% VaR 的大小关系是：",
      "options": [
        "99% ES 严格小于 99% VaR",
        "99% ES 等于 99% VaR",
        "99% ES 严格大于 99% VaR（约为 2.665σ ≈ 26.65M > 23.26M）",
        "在正态分布下无法计算 ES"
      ],
      "answer": [
        2
      ],
      "hint": "ES 是所有超过 VaR 的尾部损失的条件平均值。一群全都大于或等于门槛 V 的数字，它们的平均值一定怎样？",
      "explanation": "【苏格拉底解析】\n按定义 ES = E[L | L ≥ VaR]，超过门槛值的所有损失的均值必然 ≥ VaR；对于连续分布（如正态分布），99% ES = σ · φ(2.3263)/0.01 ≈ 2.665σ，严格大于 99% VaR = 2.326σ。\n\n【再想一步】为什么《巴塞尔协议 III》（Basel III / FRTB）将市场风险交易账户监管指标从 VaR 切换为了 ES？（提示：更好捕捉尾部肥尾风险，且满足次可加性）",
      "difficulty": "easy",
      "tags": [
        "正态ES",
        "VaR vs ES"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §2"
    },
    {
      "id": "ch07-013",
      "chapter": "ch07",
      "type": "single",
      "question": "在管理银行交易部门市场风险时，对于同样一组业务线：固定收益 VaR = 40M、外汇 VaR = 7M、股票 VaR = 20M、商品 VaR = 8M（合计 75M），但在银行年报（Slide 6）中披露的总交易 VaR（CIB trading VaR）仅为 42M。这中间减少的 -33M 在报表中被称为什么？",
      "options": [
        "操作风险罚款",
        "分散化收益（Diversification benefit）",
        "未实现利息收入",
        "税收抵扣额"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Slide 6 年报截图表格第五行：“Diversification benefit to CIB trading VaR: (33)”。",
      "explanation": "【苏格拉底解析】\nLecture 5 Slide 6 真实银行年报（2019 平均日 VaR）：\nFixed income (40) + FX (7) + Equities (20) + Commodities (8) = 75；扣除各资产类别之间非完全相关带来的分散化收益 Diversification benefit (-33) 后，实际组合总交易 VaR = 42M。\n\n【再想一步】如果在极端金融危机中所有风险资产相关性瞬间趋近于 +1，那这 -33M 的分散化收益会发生什么？（答案：大幅缩水甚至消失，组合 VaR 会迅速逼近各分部之和 75M！）",
      "difficulty": "easy",
      "tags": [
        "分散化收益",
        "银行年报"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §1.1"
    },
    {
      "id": "ch07-014",
      "chapter": "ch07",
      "type": "tf",
      "question": "判断：相比于 VaR，Expected Shortfall（ES）不仅更容易向完全不懂量化的高管解释，而且在历史数据回测（Backtesting）方面也比 VaR 更简单直接。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Lecture 5 Slide 14“Disadvantages of ES”的 1 和 2 两点！",
      "explanation": "【苏格拉底解析】\n错误！Lecture 5 Slide 14 明确列出 ES 的两大缺点：\n1. 不如 VaR 简单直观，较难向非技术人士解释（Not as simple as VaR and difficult to understand）；\n2. **回测流程比 VaR 困难得多（Back-testing procedure is more difficult for ES）**，因为检验条件尾部期望需要足够多且准确的极端尾部样本均值估计，而非仅仅数突破天数。\n\n【再想一步】记住课堂口诀：ES 理论性质完美（一致、次可加、看全尾），但实务沟通和回测难度高于 VaR。",
      "difficulty": "easy",
      "tags": [
        "ES优缺点",
        "回测难度"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §2"
    },
    {
      "id": "ch07-015",
      "chapter": "ch07",
      "type": "single",
      "question": "在 Lecture 5 Slide 26 给出的“T 日 VaR 与 1 日 VaR 比值表”中，当自相关系数 r = 0.00 时，10 天 VaR / 1 天 VaR = 3.16（即 √10）。当自相关系数上升到 r = 0.10 时，10 天 VaR 与 1 天 VaR 的比值变为 3.46。若已知某组合 1 日 99% VaR 为 100 万美元且收益自相关 r = 0.10，其 10 日 99% VaR 约为：",
      "options": [
        "316 万美元",
        "346 万美元",
        "100 万美元",
        "1,000 万美元"
      ],
      "answer": [
        1
      ],
      "hint": "直接用比值 3.46 乘以 1 日 VaR！",
      "explanation": "【苏格拉底解析】\n由 Slide 26 表格直接查得：T = 10 Days、r = 0.10 对应的缩放系数为 3.46，因此 10 日 VaR = 100 万 × 3.46 = 346 万美元（比忽视自相关时的 316 万高出近 10%）。\n\n【再想一步】如果自相关系数进一步升到 r = 0.20 且持有期延长到 250 天，该比值会从 √250 = 15.81 膨胀到多少？（表格数值：19.35！）",
      "difficulty": "easy",
      "tags": [
        "自相关缩放",
        "Slide 26"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §4.2"
    },
    {
      "id": "ch07-016",
      "chapter": "ch07",
      "type": "single",
      "question": "某风控分析师分别计算了当前组合剔除资产 X 后的 VaR 减少量（称为“增量 VaR”），以及“边际 VaR × 资产 X 头寸”（称为“成分 VaR”）。下列说法正确的是：",
      "options": [
        "两者定义完全相同，在任何组合中数值都严格相等",
        "成分 VaR（Component VaR）= 边际 VaR × 头寸规模，用于将总 VaR 无缝分摊到各子头寸；而增量 VaR（Incremental VaR）衡量的是完全加入或剔除整个子头寸前后总 VaR 的离散差额",
        "增量 VaR 永远等于零",
        "边际 VaR 的单位是美元，而成分 VaR 是无量纲比率"
      ],
      "answer": [
        1
      ],
      "hint": "边际 VaR 是“偏导数（每多投 1 块钱增加多少 VaR）”，成分 VaR 是“分摊额”，增量 VaR 是“整体增删前后的差值”。",
      "explanation": "【苏格拉底解析】\nHull Ch. 14 / Lecture 5 Slide 24 区分了三个概念：\n- Marginal VaR：偏导数 ∂VaR/∂xᵢ；\n- Component VaR：xᵢ · (∂VaR/∂xᵢ)，各资产之和恰好等于总 VaR（欧拉齐次定理）；\n- Incremental VaR：VaR(P) - VaR(P \\ {i})，整块加入或移除某个头寸引起的非线性离散变化，对大头寸而言通常不等于 Component VaR。\n\n【再想一步】当某项资产在组合中的权重非常微小（趋于无穷小 dxᵢ）时，它的 Incremental VaR 和 Component VaR 会趋于什么关系？（答案：趋于相等！）",
      "difficulty": "medium",
      "tags": [
        "Portfolio VaR",
        "概念辨析"
      ],
      "source": "notes/07-var-es-and-coherent-measures.md §4.1"
    },
    {
      "id": "ch08-001",
      "chapter": "ch08",
      "type": "single",
      "question": "在历史模拟法（Historical Simulation）中，对于“股票指数”与“国债收益率（利率）/ 信用利差”两类风险因子，构造明日第 i 个情景的合理做法分别是：",
      "options": [
        "两者都必须使用绝对实际变动 (vᵢ - vᵢ₋₁)",
        "两者都必须使用百分比相对变动 (vᵢ / vᵢ₋₁)",
        "股票指数通常匹配百分比相对变动 vₙ(vᵢ/vᵢ₋₁)；而利率、信用利差和波动率通常匹配实际绝对变动 vₙ + (vᵢ - vᵢ₋₁)",
        "股票指数匹配实际变动，利率匹配百分比变动"
      ],
      "answer": [
        2
      ],
      "hint": "想一想：如果今天利率只有 0.1%（甚至接近 0 或为负），用“百分比变动”乘以 0.1% 会发生什么？核对 Hull Ch. 13 Slides 3–4。",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slides 3–4 明确规定：\n- 股价、汇率等通常匹配百分比变动：vₙ(vᵢ/vᵢ₋₁)；\n- 利率、信用利差（credit spreads）和波动率等可能接近零或为负的变量，通常匹配实际变动：vₙ + (vᵢ - vᵢ₋₁)。\n\n【再想一步】在 2020 年负利率时代，如果强行对欧元区短期利率用百分比公式 vᵢ / vᵢ₋₁ 甚至会导致正负号翻转或分母为零！",
      "difficulty": "easy",
      "tags": [
        "历史模拟法",
        "情景生成"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §1.1"
    },
    {
      "id": "ch08-002",
      "chapter": "ch08",
      "type": "single",
      "question": "在 Hull Ch. 13 的四指数全球股票组合历史模拟法实例（500 个等权重历史情景，2008-09-25）中，最坏的 6 个单日损失（单位 $000s）依次为：477.841, 345.435, 282.204, 277.041, 253.385, 217.974。按 Hull Table 13.4 的标准规则，1 日 99% VaR 与 1 日 99% ES 分别是：",
      "options": [
        "VaR = $477,841；ES = $345,630",
        "VaR = $253,385（第 5 差）；ES = $345,630（前 4 差均值）",
        "VaR = $217,974（第 6 差）；ES = $327,181",
        "VaR = $282,204；ES = $400,914"
      ],
      "answer": [
        1
      ],
      "hint": "500 个等权情景的 1% 尾部对应前 5 个最差值（5/500 = 1%）。Table 13.4 把第几个作为 VaR、把前几个的均值作为 ES？",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slide 8（Table 13.4）：\n- 1 日 99% VaR = 第 5 差损失 = $253,385；\n- 1 日 99% ES = 前 4 差（严格差于 VaR 的损失）均值 = (477,841 + 345,435 + 282,204 + 277,041) / 4 = $345,630。\n（注：选项 D 的 $282,204 与 $400,914 是启用 λ = 0.995 时间指数加权后的 Table 13.5 结果！）\n\n【再想一步】为什么在同一套数据上引入 λ = 0.995 时间指数加权后，99% VaR 从 253k 跳升到了 282k？（提示：2008 年 9 月之前不久刚发生了剧烈动荡，近期情景权重远高于 0.002）",
      "difficulty": "easy",
      "tags": [
        "Table 13.4",
        "HS计算"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §1.2"
    },
    {
      "id": "ch08-003",
      "chapter": "ch08",
      "type": "single",
      "question": "在评估历史模拟法分位数估计的抽样精度时（Example 13.1，Slide 10–11），如果样本数 n 从 500 增加到 2,000（假设分布近似与密度 f(x) 保持不变），分位数标准误 SE = (1/f(x))√[q(1-q)/n] 会如何变化？",
      "options": [
        "增大为原来的 2 倍",
        "缩小为原来的 1/4",
        "缩小为原来的 1/2（因为 1/√2000 = ½ × 1/√500）",
        "保持不变，与样本量无关"
      ],
      "answer": [
        2
      ],
      "hint": "看标准误公式里分母中的 n 在根号里面！n 扩大 4 倍，√n 扩大几倍？",
      "explanation": "【苏格拉底解析】\n由公式 SE = (1/f(x))√[q(1-q)/n]，标准误与 √n 成反比。当 n 从 500 翻 4 倍至 2,000 时，√n 变为 2 倍，因此标准误从 $1.67M 减半至约 $0.835M。\n\n【再想一步】虽然增加样本量 n 能压低抽样标准误，但把历史窗口拉太长（如 8 年）在实务中又会遇到什么致命问题？（提示：Lecture 8 Slide 8——早年数据与当前市场机制已不具同等相关性！）",
      "difficulty": "medium",
      "tags": [
        "VaR标准误",
        "Example 13.1"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §2.1"
    },
    {
      "id": "ch08-004",
      "chapter": "ch08",
      "type": "single",
      "question": "在传统等权历史模拟法（500 天）中，即使昨天市场刚刚爆发了超越过去 500 天任何一天的历史罕见暴跌，传统 HS 为什么也无法立刻把这一天之后的明日预测损失抬升到新高度？而在 Hull-White 波动率缩放历史模拟法中（Slides 14–16），这个问题是如何被解决的？",
      "options": [
        "因为传统 HS 下每个情景损失只能等于历史实际发生过的单日变动本身；而波动率缩放将历史第 i 天的变动乘以当前波动率与历史当日波动率之比 (σₙ₊₁ / σᵢ)，在高波动时期能按比例放大所有历史情景的变动幅度",
        "因为波动率缩放直接丢弃所有历史数据，改用纯正态分布公式",
        "因为传统 HS 默认把最坏的 5 个情景全部删除",
        "因为波动率缩放只对无风险利率进行缩放"
      ],
      "answer": [
        0
      ],
      "hint": "对比 Table 13.4（最大损失 477k，VaR 253k）与 Table 13.7（最大损失 1,082k，VaR 602k）为什么差了超过一倍！",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slides 14–16：\n如果今天市场波动率（EWMA/GARCH 估算的 σₙ₊₁）达到了平时的两倍，哪怕过去第 i 天只波动了 2%，乘以放大倍数 β = σₙ₊₁ / σᵢ 后就会变成 4% 的情景变动，从而使模型能够“合理创造出超越历史单一极值的新情景”（如 4 指数案例中 VaR 从 $253,385 迅速响应升至 $602,968）。\n\n【再想一步】相比逐个资产做单因子波动率缩放（Slide 14），Slide 17 的“组合层波动率缩放（β_P）”有什么计算优势？",
      "difficulty": "medium",
      "tags": [
        "波动率缩放",
        "Hull-White HS"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §2.3"
    },
    {
      "id": "ch08-005",
      "chapter": "ch08",
      "type": "single",
      "question": "在极值理论（Extreme Value Theory, EVT，Slides 20–25）中，使用阈值超额法（POT）拟合超过足够高阈值 u 的尾部条件分布时，Gnedenko 定理表明其极限分布是：",
      "options": [
        "标准正态分布",
        "泊松分布（Poisson Distribution）",
        "广义帕累托分布（Generalized Pareto Distribution, GPD），由形状参数 ξ 和尺度参数 β 刻画",
        "均匀分布（Uniform Distribution）"
      ],
      "answer": [
        2
      ],
      "hint": "核对 Hull Ch. 13 Slides 20–21：G_{ξ,β}(y) = 1 - [1 + (ξ/β)y]^{-1/ξ}。",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slides 20–21：Gnedenko 定理证明，对于广泛一类分布，只要阈值 u 选得足够高，条件超出分布 (v - u | v > u) 收敛于广义帕累托分布（GPD），具有两个参数：形状参数 ξ（shape parameter）与尺度参数 β（scale parameter）。\n\n【再想一步】如果我们要用这套右尾 EVT 公式来研究“资产收益率的左尾（极端暴跌）”，该怎么做简单变换？（答案：对变量取负号 -x，转化为研究损失的右尾！）",
      "difficulty": "easy",
      "tags": [
        "EVT",
        "广义帕累托分布"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §3"
    },
    {
      "id": "ch08-006",
      "chapter": "ch08",
      "type": "single",
      "question": "利用极值理论（EVT）的 GPD 参数估计四指数组合尾部风险，已知总样本 n = 500，阈值 u = 160（$000s），超过阈值 u 的样本数 nᵤ = 22，MLE 估计得到形状参数 ξ = 0.30、尺度参数 β = 60。根据 Slide 25 封闭公式，计算 99% 置信水平下的 VaR 与 ES（注意先求 VaR 再代入 ES）：",
      "options": [
        "VaR ≈ 271.9，ES ≈ 405.6",
        "VaR ≈ 207.2，ES ≈ 313.1",
        "VaR ≈ 160.0，ES ≈ 220.0",
        "VaR ≈ 253.4，ES ≈ 345.6"
      ],
      "answer": [
        0
      ],
      "hint": "先算 (n/nᵤ)(1-q) = (500/22)(0.01) = 5/22 ≈ 0.22727。取其 -0.30 次方减 1，乘以 β/ξ = 200，再加上 u = 160！最后代入 ES = (VaR + β - ξu)/(1 - ξ)。",
      "explanation": "【苏格拉底解析】\n按 Hull Ch. 13 Slide 25 公式分步计算：\n1. (n/nᵤ)(1 - q) = (500/22) × 0.01 = 5/22 ≈ 0.227273。\n2. 0.227273^{-0.30} = (4.4)^{0.30} ≈ 1.55968，减 1 得 0.55968。\n3. VaR = 160 + (60/0.30) × 0.55968 = 160 + 200 × 0.55968 = 271.94 ≈ 271.9。\n4. ES = (271.94 + 60 - 0.30×160) / (1 - 0.30) = (271.94 + 60 - 48) / 0.70 = 283.94 / 0.70 = 405.62 ≈ 405.6。\n\n【再想一步】用 EVT 估计的 99% VaR（271.9k）比等权历史模拟法的 253.4k 高出一截，因为平滑尾部捕捉了极端衰减特性！",
      "difficulty": "hard",
      "tags": [
        "EVT",
        "VaR与ES计算"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §3"
    },
    {
      "id": "ch08-007",
      "chapter": "ch08",
      "type": "single",
      "question": "在极值理论（EVT）的尾部概率表达式 Prob(v > x) = (nᵤ/n)[1 + ξ(x - u)/β]^{-1/ξ} 中，当取 u = β/ξ 时，该式恰好等价于我们在第 6 章（Ch. 10）学过的幂律（Power Law）Prob(v > x) = K x^{-α}。其中幂律尾部指数 α 与 GPD 形状参数 ξ 的关系是：",
      "options": [
        "α = ξ",
        "α = 1 / ξ",
        "α = β / ξ",
        "α = 1 - ξ"
      ],
      "answer": [
        1
      ],
      "hint": "对比指数部分 -1/ξ 和 -α！核对 Hull Ch. 13 Slide 24。",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slide 24 原文：\n当 u = β/ξ 时，[1 + ξ(x - u)/β]^{-1/ξ} = (ξx/β)^{-1/ξ}，于是 Prob(v > x) = K x^{-α}，其中 α = 1/ξ，K = (nᵤ/n)(ξ/β)^{-1/ξ}。\n这从理论深层解释了为什么幂律在金融市场极端尾部现象中如此普遍成立！\n\n【再想一步】形状参数 ξ 越大（从而 α = 1/ξ 越小），分布的尾部是更肥还是更瘦？（答案：ξ 越大，尾部越肥重！）",
      "difficulty": "medium",
      "tags": [
        "EVT",
        "Power Law"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §3"
    },
    {
      "id": "ch08-008",
      "chapter": "ch08",
      "type": "multi",
      "question": "在 Lecture 8（VaR Methodologies Slide 2）中，实际使用 VaR 模型可能出现故障的五大潜在原因包括：",
      "options": [
        "理论健全性不足（Theoretical soundness）",
        "数据完整性问题（Data integrity）",
        "模型假设失效（Assumption failure）",
        "模型性能随时间退化（Performance deteriorating through time）与支撑模型的底层基础设施薄弱（Poor infrastructure）"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "逐条对照 Lecture 8 Slide 2“What can go wrong?”的 1–5 条清单。",
      "explanation": "【苏格拉底解析】\n四项全对，完整涵盖 Lecture 8 Slide 2 的五大核心问题：\n1. Theoretical soundness；\n2. Data integrity；\n3. Assumption failure；\n4. Performance deteriorating through time；\n5. Poor infrastructure to support models。\n\n【再想一步】如果跨时区交易的同一资产报价时间不一致（Nonsynchronous data），这属于上述五大问题中的哪一类？（答案：Data integrity 数据完整性）",
      "difficulty": "easy",
      "tags": [
        "VaR故障源",
        "Lecture 8"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §4.1"
    },
    {
      "id": "ch08-009",
      "chapter": "ch08",
      "type": "single",
      "question": "在计算债券 VaR 时（Lecture 8 Slides 4–6），对比“Approach 1：基于久期与 PV01 的 Delta-Normal 方差-协方差法”与“Approach 2：模拟收益率冲击 εᵢ ~ N(0, σ²) 后代入精确债券现金流折现重估”，以下哪一项误差是 Approach 2 成功消除但仍未完全解决的问题？",
      "options": [
        "Approach 2 消除了因忽略凸性带来的线性近似误差，但仍保留了“收益率曲线平行移动”和“利率正态分布”的假设局限",
        "Approach 2 彻底解决了非平行曲线扭曲与肥尾非正态问题，但引入了久期线性误差",
        "Approach 1 没有线性误差，Approach 2 才有线性误差",
        "两种方法算出的结果永远完全一模一样"
      ],
      "answer": [
        0
      ],
      "hint": "对比 Slide 4“Issues”（3 点：linearity, flat yield curve, normal distribution）和 Slide 6“Issues”（仅剩 2 点！少了哪一点？）。",
      "explanation": "【苏格拉底解析】\nLecture 8 Slides 4 & 6：\n- Approach 1（99% VaR = PV01 × σ × N⁻¹(99%)）：线性近似，误差随久期增大而显著放大（Slide 5 30 年债误差图）；\n- Approach 2（ΔP = Σ CF/(1+rₜ)^t - Σ CF/(1+rₜ+εᵢ)^t）：通过精确折现全值重估消除了线性/凸性近似误差，但仍假设“Yield curve is assumed to be moving up/down only（平行移动）”与“Normal distribution of rate movement”。\n\n【再想一步】在利率大幅波动下，对于同样面值的 1 年期债和 30 年期债，Approach 1 的线性误差哪个更大？（答案：30 年期债，因其久期大、凸性大）",
      "difficulty": "medium",
      "tags": [
        "债券VaR",
        "Delta-Normal vs 全值重估"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §4.3"
    },
    {
      "id": "ch08-010",
      "chapter": "ch08",
      "type": "multi",
      "question": "【不定项辨析】对比参数法（Parametric）与历史模拟法（Historical Simulation）的优缺点（Lecture 8 Slides 3, 7–8），下列正确的有：",
      "options": [
        "参数法的优势是统计效力高且常有解析封闭解，劣势是易受假设密度函数失真影响且难以扩展至 Delta-Gamma 模型",
        "历史模拟法天然内嵌了资产间的真实方差-协方差关系，无需对损益分布做参数假设，能兼容包括期权在内的任意头寸",
        "历史模拟法可以轻松精确度量刚刚上市、完全没有历史交易记录的新金融工具风险",
        "历史模拟法对所选样本数据集高度依赖，在等权框架下对近期突发危机反应较慢且难以预测超越历史极值的情景"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "hint": "思考第 C 项：如果一个衍生品或股票今天刚上市、只有 5 天历史数据，历史模拟法从哪里找过去 500 天的价格变动？",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、D 均准确总结了 Lecture 8 Slides 3, 7, 8 的内容。\n- 选项 C 错误：Slide 8 明确指出历史模拟法的一大短板就是“Data availability for new instruments”（新工具缺乏历史数据支持）。\n\n【再想一步】针对新上市股票或缺乏数据的历史缺失日，Lecture 8 Slide 11 给出了哪两种修补缺失数据的方法？（答案：沿用前一日数据，或通过市场因子 beta 回归估算变动）",
      "difficulty": "medium",
      "tags": [
        "参数法 vs 历史模拟法",
        "优缺点对比"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §4.2"
    },
    {
      "id": "ch08-011",
      "chapter": "ch08",
      "type": "single",
      "question": "在历史模拟法的数据质量控制中（Lecture 8 Slides 10–11），如果某金融资产在某个交易日因休市或系统故障导致数据缺失，讲义列出的两种常规构造修补方法分别是：",
      "options": [
        "直接删掉所有其他资产当天的数据，或者随机填入一个正态随机数",
        "填入前一交易日数据（Fill in previous day's data），或者通过 Beta 因子模型估算其当日变动（Estimate the movement through 'beta'）",
        "将该资产当日价格强制设为 0",
        "使用明年同一天的收盘价代替"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Lecture 8 Slide 11“How to construct missing data?”下的两个子项目。",
      "explanation": "【苏格拉底解析】\nLecture 8 Slide 11 原文给出两招：\n1. Fill in previous day's data（前向填充，即假定当日无变动，需注意这可能人为制造 0 收益从而轻微压低波动率估计）；\n2. Estimate the movement through 'beta'（借助同市场基准指数或代理因子的 beta 估算合理日变动）。\n\n【再想一步】前向填充法（假定当天价格不变、收益为 0）在连续多日缺失时，对波动率估计会造成什么偏差？",
      "difficulty": "easy",
      "tags": [
        "数据完整性",
        "缺失值修补"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §4.4"
    },
    {
      "id": "ch08-012",
      "chapter": "ch08",
      "type": "single",
      "question": "关于 Bootstrap 自助法在历史模拟法中的应用（Hull Ch. 13 Slide 18），如果原有 500 个历史日变动数据，为了给计算出的 VaR 构造 95% 置信区间，标准做法是：",
      "options": [
        "只取最坏的 25 天数据算一次标准差",
        "从这 500 个历史日变动中“有放回地随机抽取（sampling with replacement）”1,000 组各含 500 天的样本（共抽样 50 万次），对每组样本分别计算 VaR，进而统计这 1,000 个 VaR 的 95% 置信区间",
        "不放回抽样 10 次，每次抽 50 天",
        "直接用样本均值乘以 1.96"
      ],
      "answer": [
        1
      ],
      "hint": "Bootstrap 的精髓就是“有放回重抽样（with replacement）”——如果不放回，每次抽 500 天结果不是完全一样吗？",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slide 18 原文：“Calculate a 95% confidence interval for VaR by sampling 500,000 times with replacement from daily changes to obtain 1000 sets of changes over 500 days. Calculate VaR for each set and calculate a confidence interval.”\n\n【再想一步】用 Bootstrap 计算得到的置信区间与 Example 13.1 的解析标准误公式相比，有什么优点？（答案：无需强行假设一个平滑正态密度 f(x)）",
      "difficulty": "easy",
      "tags": [
        "Bootstrap",
        "置信区间"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §2.4"
    },
    {
      "id": "ch08-013",
      "chapter": "ch08",
      "type": "single",
      "question": "在历史模拟法面临大量非线性期权头寸导致逐日全额重估（Full Revaluation）计算耗时过大时，Hull Ch. 13 Slide 19 建议如何大幅加速估算每个情景下的组合价值变动 ΔP？",
      "options": [
        "放弃计算所有期权头寸",
        "采用多变量 Delta-Gamma 二阶泰勒近似：ΔP ≈ Σ δᵢ ΔSᵢ + ½ ΣΣ γᵢⱼ ΔSᵢ ΔSⱼ",
        "直接把所有历史情景损失除以 2",
        "只算 5 天历史数据"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 13 Slide 19“Computational Issues”的公式！",
      "explanation": "【苏格拉底解析】\nHull Ch. 13 Slide 19：为避免对整个复杂组合重复进行数百次耗时的全额重估（如蒙特卡洛或有限差分定价），可使用预先算好的一次性 δᵢ 与 γᵢⱼ（含交叉 Gamma γᵢⱼ），快速评估每个历史情景下的组合价值变动 ΔP。\n\n【再想一步】注意这种近似在标的价格变动 ΔS 特别巨大时（如危机极端情景）仍可能存在什么误差？（提示：忽略了三阶及以上高阶导数与隐含波动率变动 Vega）",
      "difficulty": "easy",
      "tags": [
        "Delta-Gamma近似",
        "计算效率"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §2.4"
    },
    {
      "id": "ch08-014",
      "chapter": "ch08",
      "type": "tf",
      "question": "判断：在 Lecture 8 Slide 12 中，“收益率零均值”、“用 √T 缩放日 VaR”以及“资产收益率服从正态分布”这三项是金融市场中绝对精确、永远不会引发偏差的公理。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "Lecture 8 Slide 12 的标题是什么？（Issues with some common assumptions）",
      "explanation": "【苏格拉底解析】\n错误！Lecture 8 Slide 12 专门指出这三项都是实务中存在显著缺陷的常见简化假设：\n1. 零均值假设在长期限或高漂移资产下会产生系统偏差；\n2. √T 缩放假定每日损益独立同分布，在自相关与波动率聚集下失效；\n3. 正态分布低估金融资产普遍存在的尖峰肥尾（Heavy tails）。\n\n【再想一步】遇到非正态分布（如负 Gamma 带来的左偏）时，我们在 Assignment 2 Q10 用什么方法修正了正态 VaR？（答案：Cornish-Fisher 展开）",
      "difficulty": "easy",
      "tags": [
        "VaR假设反思",
        "Lecture 8"
      ],
      "source": "notes/08-historical-sim-evt-and-var-methods.md §4.4"
    },
    {
      "id": "ch09-001",
      "chapter": "ch09",
      "type": "single",
      "question": "在场外衍生品交易中，即使双方已经严格执行了每日变动保证金（Variation Margin, VM）划转，为什么监管和清算所仍然强制要求额外缴纳初始保证金（Initial Margin, IM）？",
      "options": [
        "因为变动保证金不支付任何现金或利息",
        "因为一旦一方违约，其在违约时刻的最新 VM 可能尚未及时补足，且守约方在市场上寻找替代交易平仓时会遭受买卖价差（Bid-offer spread）与期间价格波动损失",
        "因为初始保证金可以替代净额结算协议",
        "因为监管不允许使用现金作为变动保证金"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 17 Slide 3“Initial Margin”给出的两点核心原因！",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 3 明确指出：即使已缴纳 VM，若 B 违约，A 仍可能因为两项原因亏损：\n1. B 在违约时点并未补齐最新一期 VM（追缴与平仓存在时间滞后窗口）；\n2. A 在市场中替换违约合约时需承担买卖价差（Bid-offer spreads）。\n因此需要 IM 作为额外违约缓冲。\n\n【再想一步】若 B 缴纳的初始保证金不是现金，而是市价 USD 100M 的国债（Haircut 为 2%），这些国债只能折算为多少合格抵押品？（答案：USD 98M）",
      "difficulty": "easy",
      "tags": [
        "Initial Margin",
        "Variation Margin"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §1"
    },
    {
      "id": "ch09-002",
      "chapter": "ch09",
      "type": "single",
      "question": "当中央对手方（CCP）或交易所清算所的某个会员违约、其头寸必须被强制平仓时，用于弥补平仓亏损的资金动用先后顺序（Default Waterfall，Slide 9）是：",
      "options": [
        "CCP 自有资本 → 其他会员违约基金 → 违约会员违约基金 → 违约会员初始保证金",
        "违约会员初始保证金 → 违约会员违约基金出资 → 其他非违约会员违约基金出资 → CCP/清算所自有权益资本",
        "其他非违约会员初始保证金 → 违约会员初始保证金 → 央行救助",
        "由所有交易客户均摊，不动用初始保证金"
      ],
      "answer": [
        1
      ],
      "hint": "原则是“先自损、再共担、最后动用清算所自有资本”，绝对不能动用非违约会员的初始保证金！",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 9 违约损失瀑布四层顺序（必背）：\n1. 违约会员的初始保证金（Initial margin of defaulting member）；\n2. 违约会员的违约基金出资（Default fund contributions of defaulting member）；\n3. 其他会员的违约基金出资（Default fund contributions of other members）；\n4. CCP / 交易所清算所的自有权益资本（Equity of CCP/Exchange Clearing House）。\n\n【再想一步】注意非违约会员的“初始保证金”是否在这个瀑布里？（答案：不在！非违约会员的初始保证金受隔离保护，只有他们的违约基金出资才共担风险）",
      "difficulty": "medium",
      "tags": [
        "CCP",
        "Default Waterfall"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §2.1"
    },
    {
      "id": "ch09-003",
      "chapter": "ch09",
      "type": "single",
      "question": "关于三大全球主要中央对手方（Large CCPs，Slide 8）及其所属机构的对应关系，下列完全正确的一组是：",
      "options": [
        "SwapClear（伦敦 LCH Clearnet）、Clearport（芝加哥 CME Group）、ICE Clear Credit（洲际交易所 ICE）",
        "SwapClear（纽约 Fed）、Clearport（上交所）、ICE Clear Credit（伦敦金属交易所）",
        "CIPS（伦敦）、CHIPS（芝加哥）、SWIFT（北京）",
        "SwapClear（巴塞尔委员会）、SIMM（ISDA）、CSA（SEC）"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 17 Slide 8“Large CCPs”列出的三家代表性机构。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 8 列举的三大知名 CCP：\n- SwapClear（伦敦 LCH Clearnet 旗下，主导利率互换清算）；\n- Clearport（芝加哥 CME Group 旗下）；\n- ICE Clear Credit（洲际交易所 Intercontinental Exchange 旗下，主导 CDS 清算）。\n\n【再想一步】这些 CCP 通常要求会员缴纳的初始保证金大约覆盖多少天、多大置信度的价格变动？（答案：5 天、99% 置信度，见 Slide 7）",
      "difficulty": "easy",
      "tags": [
        "Large CCPs",
        "Ch.17"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §2.1"
    },
    {
      "id": "ch09-004",
      "chapter": "ch09",
      "type": "multi",
      "question": "关于双边清算（Bilateral Clearing，Slide 10–11）及其法律条款特征，下列说法正确的有：",
      "options": [
        "双边清算通常受 ISDA 主协议（Master Agreement）管辖，其中包含规范抵押品安排的信用支持附件（CSA）",
        "违约时的提前终止（Early termination）条款不受常规破产自动冻结规则限制，守约方有权保留对方已缴纳的抵押品直至覆盖所欠金额",
        "提前终止估值时，守约方提出索赔的金额通常基于中间市场价值（Mid-market values）并按半个买卖价差（Half the bid-offer spread）做调整",
        "ISDA 主协议不具备净额结算（Netting）功能，净额结算只有 CCP 才具备"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "核对 Hull Ch. 17 Slide 11 第一条：“Netting: Feature of both ISDA master agreements and CCPs.”",
      "explanation": "【苏格拉底解析】\n- 选项 A、B、C 均准确对应 Slide 10 原文；\n- 选项 D 错误：Slide 11 明确指出净额结算（Netting）是 **ISDA 主协议与 CCP 共同具有的核心特征**，无论在违约清算还是保证金计算中，双方名下全部交易均被视作单一净交易。\n\n【再想一步】为什么提前终止索赔要在中间市场价值基础上调整“半个买卖价差（half the bid-offer spread）”？（答案：因为守约方去市场平仓重建头寸时只能按买价或卖价成交，无法按中间价无成本成交）",
      "difficulty": "medium",
      "tags": [
        "双边清算",
        "ISDA",
        "CSA",
        "Netting"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §2.2"
    },
    {
      "id": "ch09-005",
      "chapter": "ch09",
      "type": "single",
      "question": "根据 2008 年危机后的 OTC 衍生品监管改革（Slides 12–14），下列关于金融机构间“非标准化未集中清算交易（Uncleared Trades）”保证金规则的说法，正确的是：",
      "options": [
        "非标准化交易因为无法经由 CCP 清算，所以既不需要缴纳 VM，也不需要缴纳 IM",
        "非标准化交易只需双方直接互转变动保证金（VM），不需要任何初始保证金（IM）",
        "非标准化交易必须同时缴纳 VM 和 IM：其中 VM 在双方之间直接划转，而 IM 必须存放在第三方托管机构（Third party），且 IM 需覆盖压力市场条件下 10 天价格变动（99% 置信度）",
        "非标准化交易的 IM 只需覆盖 1 天正常市场变动（95% 置信度），且由对手方自由挪用"
      ],
      "answer": [
        2
      ],
      "hint": "对比 Slide 7（CCP IM：5 天 99%）与 Slides 13–14（Uncleared IM：几天？什么市场条件？存在哪里？）。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slides 13–14 重点规定：\n- 针对金融机构间的非标准化（Uncleared）双边交易，同样强制要求缴纳 IM 与 VM；\n- VM 在双方间直接划转，而 **IM 必须存放在独立第三方（posted with a third party）** 以防止对手方破产时被混同挪用；\n- 并且非清算交易的 IM 覆盖标准比 CCP（5 天 99%）更严厉：**压力市场条件下 10 天价格变动、99% 置信度**。\n\n【再想一步】2008 年危机后所有标准化衍生品（如普通 IRS、Index CDS）除了强制通过 CCP 清算外，在交易平台和信息报告方面还有哪两项强制要求？（答案：必须在电子平台交易，且所有 OTC 交易——含非标准交易——都必须向中央交易数据库 Central Trade Repository 报告）",
      "difficulty": "medium",
      "tags": [
        "后危机监管",
        "Uncleared Trades",
        "第三方托管"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §3.1"
    },
    {
      "id": "ch09-006",
      "chapter": "ch09",
      "type": "single",
      "question": "针对“非清算交易初始保证金（IM）的具体计算方法”（Slide 15），巴塞尔委员会与 ISDA 各自提出了不同的方案，分别是：",
      "options": [
        "巴塞尔提出按名义本金百分比计提的 Grid 法（不允许净额抵消 No netting）；ISDA 提出标准初始保证金模型（SIMM），采用类似模型构建法处理 Delta 与 Gamma 风险",
        "巴塞尔提出 SIMM，ISDA 提出 Grid 法",
        "两者都强制使用蒙特卡洛 100 万次历史模拟",
        "两者都规定 IM 固定等于名义本金的 10%"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 17 Slide 15“Calculation of Initial Margin for Uncleared Trades”的两个条目。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 15：\n- Basel Committee 提出 **Grid 法**（按名义本金百分比乘以系数，**不允许净额抵消**，计算粗糙但资本占用高）；\n- ISDA 提出 **SIMM（Standard Initial Margin Model）**，借鉴模型构建法统一刻画组合的 Delta 与 Gamma 风险（允许风险对冲抵消）。\n\n【再想一步】在强制双边 IM 与 CCP 清算后，全行业对现金及高评级政府债券作为抵押品的需求剧增，这会引发什么宏观副作用？（答案：流动性压力 Liquidity pressures，见 Slide 16）",
      "difficulty": "medium",
      "tags": [
        "Basel Grid",
        "ISDA SIMM"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §3.2"
    },
    {
      "id": "ch09-007",
      "chapter": "ch09",
      "type": "single",
      "question": "在“3 个市场参与者（A, B, C）× 2 类产品（标准化可入 CCP vs 非标准化不可入 CCP）”的反例中（Slides 17–18），为什么引入 CCP 之后，整个市场净额结算（Netting）后的平均风险敞口反而可能从 40 上升到 110（或剔除 CCP 本身敞口后升至 70）？",
      "options": [
        "因为 CCP 规定所有交易必须先放大两倍名义本金再清算",
        "因为引入 CCP 后，原本同一对手方名下可以跨“标准产品”与“非标准产品”互相正负抵消的头寸被强行拆开——标准合约不能与非标准合约相互净额抵消",
        "因为双边清算本身不允许任何净额结算",
        "因为 CCP 对非标准产品收取双倍初始保证金"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Slide 17 第二条原话：“But it will no longer be possible to net standard with nonstandard transactions.”",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slides 17–18 揭示了一个深刻反直觉结论：\n- 一方面 CCP 促进了“不同对手方之间同质标准交易”的多边净额抵消；\n- 但另一方面，**标准化交易（入 CCP）与非标准化交易（留在双边）无法跨桶净额抵消**，破坏了原本存在于各交易商双边主协议下的跨产品净额抵消。\n在 Slide 18 例子中，全双边净额平均敞口仅 40，拆分给单个 CCP 后反增至 110（不含对 CCP 敞口亦达 70）。\n\n【再想一步】如果全球市场上不是只有 1 个 CCP，而是设立了 10 个互不连通的区域性 CCP，跨 CCP 的净额结算效率是会进一步上升还是进一步下降？",
      "difficulty": "hard",
      "tags": [
        "CCPs and Netting",
        "反直觉反例"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §4.1"
    },
    {
      "id": "ch09-008",
      "chapter": "ch09",
      "type": "single",
      "question": "关于场外衍生品市场中的“再质押（Rehypothecation，Slide 19）”，以下定义与监管态度正确的是：",
      "options": [
        "再质押是指把某个交易对手方交给你方的抵押品，转手拿去满足另一个交易对手方向你方提出的抵押品要求；后危机新规下这种行为将受到严格限制",
        "再质押是指把非现金抵押品换成现金并提高 Haircut；新规全面鼓励扩大再质押",
        "再质押是指在电子交易平台上同时买入和卖出同一份互换合约",
        "再质押只发生在一级市场新股发行过程中"
      ],
      "answer": [
        0
      ],
      "hint": "“Re-hypothecation” 就是重复质押别人质押给你的资产，这会导致同一张国债在危机中同时被好几层机构宣称拥有追索权。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 19 原文：“This involves using the collateral posted with you by one counterparty to satisfy the collateral demands of another party. It will be restricted under the new rules.” 限制再质押（尤其是强制非清算 IM 存放在第三方托管禁止挪用）进一步加剧了全市场优质抵押品供给紧张。\n\n【再想一步】再质押被限制与 Slide 16 提到的“流动性压力（Liquidity pressures）”之间有什么因果联系？",
      "difficulty": "easy",
      "tags": [
        "Rehypothecation",
        "抵押品管理"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §4.2"
    },
    {
      "id": "ch09-009",
      "chapter": "ch09",
      "type": "multi",
      "question": "后危机时代金融监管推动了场外衍生品市场（OTC）与交易所场内市场（Exchange-traded）的显著趋同（Convergence，Slide 20）。这种趋同主要体现在以下哪些方面？",
      "options": [
        "交易执行方式（标准 OTC 合约强制在电子交易平台成交）",
        "交易清算方式（标准 OTC 合约强制通过 CCP 清算）",
        "必须缴纳的抵押品/保证金制度（强制 IM + VM 安排）",
        "所有 OTC 衍生品都被强制废除，市场仅保留股票现货"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "hint": "核对 Hull Ch. 17 Slide 20“A Convergence…”列出的三个方面。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 20 明确列出三点趋同：\n1. the way trading is done（电子平台交易）；\n2. the way transactions are cleared（CCP 中央清算）；\n3. the collateral (margin) that has to be posted（强制保证金机制）。\n\n【再想一步】非标准化衍生品虽然没进交易所，但为什么它也在成本和资金占用上越来越像场内合约了？（提示：强制双边 IM+VM 且 IM 按 10 天压力标准第三方托管）",
      "difficulty": "easy",
      "tags": [
        "OTC与场内趋同",
        "Ch.17"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §4.2"
    },
    {
      "id": "ch09-010",
      "chapter": "ch09",
      "type": "single",
      "question": "对于“中央对手方（CCPs）是否成为了新一代‘大而不能倒（Too-Big-To-Fail, TBTF）’金融机构”这一争议（Slide 21），支持强制中央清算的监管逻辑是什么？",
      "options": [
        "因为 CCP 永远不会遇到任何会员违约",
        "虽然 CCP 确实高度集中了风险，但相比业务庞杂的大银行，CCP 的结构更单纯、透明且更容易被有效监管，因此将风险集中至 CCP 反而能让金融体系更安全",
        "因为 CCP 从来不要求会员缴纳任何保证金，不存在挤兑",
        "因为政府明确宣布 CCP 破产时绝对不会影响任何市场参与者"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 17 Slide 21 第二条：“However, CCPs are much easier to regulate than banks...”",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 21 原文：\n1. 批评视角：可以把 CCP 视作新一代 TBTF 机构；\n2. 监管支持视角：由于 CCP 业务单一（不做复杂表内外放贷与自营投资）、风险暴露高度集中且透明，**比大型综合银行更容易被监管机构监控与审计**，因此把衍生品清算迁移到 CCP 有助于提升金融体系整体安全性。\n\n【再想一步】正因 CCP 是系统性关键枢纽，监管对 CCP 的自身资本金、压力测试和默认损失瀑布机制提出了极高要求。",
      "difficulty": "easy",
      "tags": [
        "CCP",
        "Too-Big-To-Fail"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §4.2"
    },
    {
      "id": "ch09-011",
      "chapter": "ch09",
      "type": "tf",
      "question": "判断：根据后危机监管规则，只有通过 CCP 清算的标准化 OTC 衍生品才需要向中央交易数据库（Central Trade Repository）报告，双边非清算（Uncleared）OTC 交易不需要报告。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": [
        1
      ],
      "hint": "核对 Hull Ch. 17 Slide 12 第三条：“All OTC trades must be reported to...”",
      "explanation": "【苏格拉底解析】\n错误！Hull Ch. 17 Slide 12 明确要求：**所有 OTC 交易（All OTC trades）** 都必须向中央交易数据库（Central Trade Repository）报告，目的是让监管机构能够全景追踪全市场（包括未集中清算的双边非标准交易）的系统性风险集中度与对手方互联网络。\n\n【再想一步】中央交易数据库（Trade Repository）在 2008 年雷曼危机前是缺失的，这导致监管者当时根本不知道谁对 AIG 和雷曼有多少衍生品敞口！",
      "difficulty": "easy",
      "tags": [
        "交易报告",
        "Central Trade Repository"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §3.1"
    },
    {
      "id": "ch09-012",
      "chapter": "ch09",
      "type": "single",
      "question": "对比“现金保证金”与“非现金证券抵押品（如国债）”在场外衍生品保证金安排中的差异（Slide 4），以下描述准确的是：",
      "options": [
        "现金保证金通常会支付利息（不同于期货每日结算），而用证券作抵押时往往要对证券市价扣除一定比例的 Haircut 来确定其抵押价值",
        "现金保证金要扣除 50% 的 Haircut，而证券抵押品不扣任何 Haircut",
        "现金保证金绝不支付利息，而证券抵押品按面值的 200% 计价",
        "场外衍生品绝对不允许使用现金以外的任何抵押品"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Hull Ch. 17 Slide 4“Haircuts”的三条要点。",
      "explanation": "【苏格拉底解析】\nHull Ch. 17 Slide 4：\n1. 场外衍生品保证金常为现金，且现金余额通常会支付利息（对比期货市场的每日逐日盯市无负债结算）；\n2. 有时允许使用证券替代现金作为抵押品；\n3. 此时会对证券市价施加“Haircut”（按一定百分比折减），以防范抵押品在处置变现前发生价格下跌。\n\n【再想一步】通常国库券的 Haircut 与长期公司债的 Haircut 相比，哪一个更小、为什么？",
      "difficulty": "easy",
      "tags": [
        "Haircuts",
        "抵押品"
      ],
      "source": "notes/09-otc-derivatives-regulation.md §1"
    },
    {
      "id": "hw01-001",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q1】已知连续复利年利率 r_USD = 5.00%、r_EUR = 5.25%、r_JPY = 4.50%；即期汇率 EUR/USD = 1.1597（1 EUR = 1.1597 USD），USD/JPY = 158.09（1 USD = 158.09 JPY）。据此计算 1 年期 EUR/USD 与 EUR/JPY 远期汇率，并判断是否存在套利机会：",
      "options": [
        "EUR/USD ≈ 1.1568，EUR/JPY ≈ 181.97；由于 F(EUR/USD) × F(USD/JPY) = F(EUR/JPY)，不存在套利机会",
        "EUR/USD ≈ 1.1626，EUR/JPY ≈ 184.72；存在无风险三角套利机会",
        "EUR/USD ≈ 1.1568，EUR/JPY ≈ 183.34；存在 1.37 日元/欧元的套利空间",
        "EUR/USD ≈ 1.1597，EUR/JPY ≈ 183.34；远期汇率永远等于即期汇率"
      ],
      "answer": [
        0
      ],
      "hint": "用连续复利利率平价 F = S × exp((r_Quote - r_Base)t)：对 EUR/USD 是 1.1597 × exp(0.05 - 0.0525)；对 USD/JPY 是 158.09 × exp(0.045 - 0.05) = 157.3015。再验算三角乘积！",
      "explanation": "【苏格拉底解析】\n1. F(EUR/USD) = 1.1597 × e^{(0.0500 - 0.0525)×1} = 1.156804 USD/EUR。\n2. F(USD/JPY) = 158.09 × e^{(0.0450 - 0.0500)×1} = 157.301523 JPY/USD。\n3. S(EUR/JPY) = 1.1597 × 158.09 = 183.3370 JPY/EUR，故 F(EUR/JPY) = 183.3370 × e^{(0.0450 - 0.0525)×1} = 181.9671 JPY/EUR。\n4. 交叉乘积检验：1.156804 × 157.301523 = 181.9671 = F(EUR/JPY)，严格满足三角无套利平价，因此不存在套利机会。\n\n【再想一步】如果市场上某个做市商报出的 1 年期 EUR/JPY 远期价高达 185.00，套利者应该怎么操作？",
      "difficulty": "medium",
      "tags": [
        "Assignment 1",
        "外汇远期",
        "三角无套利"
      ],
      "source": "notes/10-assignments-solutions.md §Q1"
    },
    {
      "id": "hw01-002",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q2】某金融机构的 OTC 英镑期权组合汇总希腊字母为：Delta = -450、Gamma = -6,000、Vega = -4,000。若市场上只有一种交易期权可供使用（Delta = 0.6、Gamma = 1.5、Vega = 0.8），加上英镑现货，为了实现“Gamma 中性且 Delta 中性”，应当：",
      "options": [
        "买入 4,000 份该交易期权，同时做空（Short）1,950 英镑现货",
        "买入 4,000 份该交易期权，同时买入（Long）1,950 英镑现货",
        "卖出 4,000 份该交易期权，同时买入 2,850 英镑现货",
        "买入 5,000 份该交易期权，同时做空 2,550 英镑现货"
      ],
      "answer": [
        0
      ],
      "hint": "先用交易期权把 Gamma 调零（-6,000 + 1.5 w₁ = 0），算出 w₁ 后记得把这 w₁ 份交易期权带来的 0.6 w₁ 增量加到原组合 Delta = -450 上，再用现货抵消！",
      "explanation": "【苏格拉底解析】\n1. 消 Gamma：-6,000 + 1.5 w₁ = 0 $\\implies$ w₁ = +4,000（买入 4,000 份交易期权）。\n2. 算新 Delta：-450 + 4,000 × 0.6 = -450 + 2,400 = +1,950。\n3. 消 Delta：需在英镑现货上建立 -1,950 头寸（做空 1,950 英镑）。\n\n【陷阱拆解】选项 D（+5,000 期权，-2,550 英镑）对应的是 Q2(b) 实现“Vega 中性 + Delta 中性”的解！审题务必分清 Gamma 还是 Vega。\n\n【再想一步】在 Q2(a) 实现 Gamma+Delta 中性后，组合还剩多少 Vega 敞口？（答案：-4,000 + 4,000×0.8 = -800）",
      "difficulty": "medium",
      "tags": [
        "Assignment 1",
        "Gamma中性",
        "Delta中性"
      ],
      "source": "notes/10-assignments-solutions.md §Q2"
    },
    {
      "id": "hw01-003",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q3】接上题（原组合 Δ = -450, Γ = -6,000, ν = -4,000），若引入第二种交易期权（Δ₂ = 0.1, Γ₂ = 0.5, ν₂ = 0.6）与第一种交易期权（Δ₁ = 0.6, Γ₁ = 1.5, ν₁ = 0.8）配合英镑现货，同时实现 Delta、Gamma 和 Vega 三中性，三种工具的头寸分别为：",
      "options": [
        "期权 1: +3,200，期权 2: +2,400，英镑现货: -1,710",
        "期权 1: +2,400，期权 2: +3,200，英镑现货: -1,310",
        "期权 1: +4,000，期权 2: +2,000，英镑现货: -2,150",
        "期权 1: +3,200，期权 2: +2,400，英镑现货: +1,710"
      ],
      "answer": [
        0
      ],
      "hint": "联立方程组：1.5 w₁ + 0.5 w₂ = 6,000 且 0.8 w₁ + 0.6 w₂ = 4,000。解出 w₁, w₂ 后代入 -450 + 0.6w₁ + 0.1w₂ + s = 0。",
      "explanation": "【苏格拉底解析】\n1. 由 1.5 w₁ + 0.5 w₂ = 6,000 得 w₂ = 12,000 - 3 w₁。\n2. 代入 Vega 方程：0.8 w₁ + 0.6(12,000 - 3 w₁) = 4,000 $\\implies$ -1.0 w₁ = -3,200 $\\implies$ w₁ = +3,200，从而 w₂ = 12,000 - 9,600 = +2,400。\n3. 调零 Delta：s = -(-450 + 3,200×0.6 + 2,400×0.1) = -(-450 + 1,920 + 240) = -1,710（做空 1,710 英镑）。\n\n【再想一步】验算总 Greeks：Δ = -450+1920+240-1710 = 0，Γ = -6000+4800+1200 = 0，ν = -4000+2560+1440 = 0！",
      "difficulty": "medium",
      "tags": [
        "Assignment 1",
        "三中性对冲"
      ],
      "source": "notes/10-assignments-solutions.md §Q3"
    },
    {
      "id": "hw01-004",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q4–Q6】下列三道快速 Greeks 估算题：（1）某指数衍生品组合 Δ = -1,500，指数从 1,000 跌至 995；（2）某 FX 衍生品组合 ν = 200（per %），汇率波动率从 12% 升至 14%；（3）某 Delta 中性组合 Γ = 30，标的突然上涨或下跌 $2。三者引起的组合价值变化 ΔP 依次为：",
      "options": [
        "+7,500；+400；两种情况均为 +60",
        "-7,500；+4；+60 和 -60",
        "+7,500；+400；+120 和 -120",
        "-7,500；+400；两种情况均为 +30"
      ],
      "answer": [
        0
      ],
      "hint": "逐题套公式：（1）Δ×ΔS = (-1500)×(-5)；（2）ν×Δσ（以百分点计 +2）；（3）½ Γ (ΔS)²（注意平方后正负跌涨符号相同！）。",
      "explanation": "【苏格拉底解析】\n- Q4：指数下跌 ΔS = -5，ΔP ≈ (-1,500) × (-5) = +7,500。\n- Q5：波动率上升 2 个百分点，ΔP ≈ 200 × 2 = +400。\n- Q6：因 Δ = 0，ΔP ≈ ½ × 30 × (±2)² = 15 × 4 = +60（无论大涨 $2 还是大跌 $2，正 Gamma 均带来 +60 收益）。\n\n【再想一步】如果 Q6 的 Gamma 是 -30 而非 +30，上涨或下跌 $2 会产生多少损益？（答案：均为 -60）",
      "difficulty": "easy",
      "tags": [
        "Assignment 1",
        "Greeks估算"
      ],
      "source": "notes/10-assignments-solutions.md §Q4-Q6"
    },
    {
      "id": "hw01-005",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q7】面值均为 $100：6 个月国库券现价 $94.0，1 年期国库券现价 $89.0，1.5 年期每半年付息 $4 债券现价 $94.84，2 年期每半年付息 $5 债券现价 $97.12。用剥息法（Bootstrap）求解，1.5 年与 2 年期贴现因子及对应的连续复利零息率最接近：",
      "options": [
        "d(1.5)=0.8415 (11.50%), d(2.0)=0.7977 (11.30%)",
        "d(1.5)=0.8415 (11.84%), d(2.0)=0.7977 (11.62%)",
        "d(1.5)=0.8900 (7.77%), d(2.0)=0.8415 (8.63%)",
        "d(1.5)=0.8000 (14.88%), d(2.0)=0.7500 (14.38%)"
      ],
      "answer": [
        0
      ],
      "hint": "先算 d(1.5) = (94.84 - 4×0.94 - 4×0.89)/104；再算 d(2.0) = [97.12 - 5(0.94+0.89+d(1.5))]/105；最后注意连续复利公式 r = -ln(d(t))/t！（选项 B 是半年复利年化口径！）",
      "explanation": "【苏格拉底解析】\n1. d(0.5) = 0.94，d(1.0) = 0.89。\n2. d(1.5) = (94.84 - 3.76 - 3.56) / 104 = 87.52 / 104 = 0.841538。\n3. d(2.0) = (97.12 - 5×(0.94 + 0.89 + 0.841538)) / 105 = 83.7623 / 105 = 0.797736。\n4. 连续复利零息率：r₁.₅ = -ln(0.841538)/1.5 = 11.50%；r₂.₀ = -ln(0.797736)/2.0 = 11.30%。（若换算为半年复利口径则是 11.84% 与 11.62%！）\n\n【再想一步】用相同数据算出 0.5 年和 1 年的连续复利零息率是多少？（答案：12.38% 和 11.65%，说明这是一条向下倾斜的倒挂曲线）",
      "difficulty": "hard",
      "tags": [
        "Assignment 1",
        "Bootstrap",
        "零息曲线"
      ],
      "source": "notes/10-assignments-solutions.md §Q7"
    },
    {
      "id": "hw01-006",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q8】一张 5 年期债券（面值 $100），每年末支付 8% 票息（$8），当前连续复利收益率为 11%。该债券的价格与久期（连续复利口径下 Macaulay = Modified）分别是：",
      "options": [
        "价格 = $86.80；久期 = 4.256 年",
        "价格 = $88.91；久期 = 4.256 年",
        "价格 = $100.00；久期 = 5.000 年",
        "价格 = $86.80；久期 = 5.000 年"
      ],
      "answer": [
        0
      ],
      "hint": "折现因子用连续复利 e^{-0.11t}（t=1,2,3,4,5），不要用离散的 1/1.11^t！算完价格 B 后再用 Σ t·PV(t) / B 求久期。",
      "explanation": "【苏格拉底解析】\n- 价格：B = 8(e^{-0.11} + e^{-0.22} + e^{-0.33} + e^{-0.44}) + 108 e^{-0.55} = 7.1667 + 6.4202 + 5.7514 + 5.1523 + 62.3106 = $86.8011。\n- 久期：D = [1(7.1667) + 2(6.4202) + 3(5.7514) + 4(5.1523) + 5(62.3106)] / 86.8011 = 369.423 / 86.8011 = 4.2560 年。\n- 当收益率下降 0.2% 至 10.8% 时，久期估计变动 ΔB ≈ -86.8011 × 4.256 × (-0.002) = +0.7388（预测价 87.5399），与重算精确价 87.5434 高度一致！\n\n【再想一步】为什么 86.8011 比离散年复利 11% 算出的价格（88.91）低？因为连续复利 11% 的实际年有效利率 e^{0.11}-1 ≈ 11.63% 高于 11%！",
      "difficulty": "medium",
      "tags": [
        "Assignment 1",
        "连续复利债券",
        "久期"
      ],
      "source": "notes/10-assignments-solutions.md §Q8"
    },
    {
      "id": "hw01-007",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 1 Q9】在向上倾斜且保持不变的收益率曲线下（1Y–5Y、年付 6% 票息债券价格分别为 102.021, 102.842, 103.098, 102.848, 102.077），比较四种“骑乘收益率曲线（买入 k 年期债并在 1 年后以 k-1 年期价格卖出）”策略，1 年总收益率最高的是哪一种？",
      "options": [
        "买入 2 年期债，1 年后卖出（5.04%）",
        "买入 3 年期债，1 年后卖出（5.57%）",
        "买入 4 年期债，1 年后卖出（6.08%）",
        "买入 5 年期债，1 年后卖出（6.63%）"
      ],
      "answer": [
        3
      ],
      "hint": "1 年总回报 = (P_{k-1} + 6) / P_k - 1。观察 5Y 买价 102.077 到 4Y 卖价 102.848，不仅拿 6 元票息还赚了资本利得！",
      "explanation": "【苏格拉底解析】\n四种策略 1 年总回报依次为：\n- (c) 买 2Y 卖 1Y：(102.021 + 6) / 102.842 - 1 = 5.036%\n- (b) 买 3Y 卖 2Y：(102.842 + 6) / 103.098 - 1 = 5.571%\n- (a) 买 4Y 卖 3Y：(103.098 + 6) / 102.848 - 1 = 6.077%\n- (d) 买 5Y 卖 4Y：(102.848 + 6) / 102.077 - 1 = 6.633%（最高！）\n结论：在稳定上倾曲线中，滚降持有期限越长（本例 5Y→4Y），骑乘收益率显著高于 1 年期即期利率 3.90%。\n\n【再想一步】为什么买 2Y 卖 1Y 会有负的资本利得（102.021 < 102.842），总回报 5.036% 仍然远超 1Y 即期利率 3.90%？",
      "difficulty": "medium",
      "tags": [
        "Assignment 1",
        "Roll-down"
      ],
      "source": "notes/10-assignments-solutions.md §Q9"
    },
    {
      "id": "hw01-008",
      "chapter": "hw01",
      "type": "multi",
      "question": "【Assignment 1 Q10–Q11】在 10% 连续复利收益率下，组合 A（1Y 零息面值 $2,000 + 10Y 零息面值 $6,000）与组合 B（5.95Y 零息面值 $5,000）具有几乎完全相同的久期（D_A ≈ 5.945 ≈ 5.95 = D_B）。关于利率上升时两组合表现的结论，正确的有：",
      "options": [
        "当收益率微幅上升 +0.1% 时，两组合百分比跌幅几乎一致（约 -0.59%）",
        "当收益率大幅上升 +5.0%（10% → 15%）时，组合 A 下跌约 -23.82%，组合 B 下跌约 -25.73%，组合 A 明显抗跌",
        "组合 A 的凸性（C_A ≈ 55.40）显著高于组合 B（C_B = 5.95² ≈ 35.40）",
        "虽然久期相同，但组合 A 更分散（哑铃型结构）带来更高的正凸性，从而在大升息中缓冲了跌幅"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "hint": "零息组合的凸性就是各期现金流现值权重加权的 t²：C_B = 5.95² = 35.40，而组合 A 把现金流放在了 t=1 和 t=10（10² = 100）！",
      "explanation": "【苏格拉底解析】\n四项全对！这是经典的“哑铃型组合（Barbell, A）vs 子弹型组合（Bullet, B）”凸性优势证明：\n- 初始市值：P_A = $4,016.95，P_B = $2,757.81；久期同约为 5.95 年；\n- 小幅升息 +0.1%：一阶久期主导，跌幅均为 -0.59%；\n- 大幅升息 +5.0%：一阶估算同为 -29.73%，但二阶凸性项 +½C(0.05)² 分别为 +6.93%（A）与 +4.43%（B），二阶估算分别是 -22.80% vs -25.30%，与真实跌幅 -23.82% vs -25.73% 的差异方向完全吻合。\n\n【再想一步】既然同久期下高凸性组合 A 无论利率大涨还是大跌都优于组合 B，为什么市场上不所有人都去买组合 A？（提示：市场会用较低的收益率/更高的价格对高凸性进行定价！）",
      "difficulty": "hard",
      "tags": [
        "Assignment 1",
        "凸性对比",
        "Barbell vs Bullet"
      ],
      "source": "notes/10-assignments-solutions.md §Q10-Q11"
    },
    {
      "id": "hw01-009",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q1.1】两个独立投资项目，各自有 0.9% 概率亏损 $10M、99.1% 概率亏损 $1M。在 99% 置信水平下，单个项目的 VaR 与 ES，以及合并两个项目后的组合 VaR 与 ES 分别是：",
      "options": [
        "单个 VaR=1M, ES=9.1M；合并 VaR=11M, ES=11.07M",
        "单个 VaR=10M, ES=10M；合并 VaR=20M, ES=20M",
        "单个 VaR=1M, ES=1M；合并 VaR=2M, ES=2M",
        "单个 VaR=1M, ES=9.1M；合并 VaR=2M, ES=18.2M"
      ],
      "answer": [
        0
      ],
      "hint": "单个项目超过 1M 的概率仅 0.9% < 1%，故 99% VaR = 1M，ES = (0.9%×10 + 0.1%×1)/1%。合并后亏损 20M 概率 0.0081%，亏损 11M 概率 1.7838%！",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q1.1 精确计算：\n- 单个：99% VaR = 1M；99% ES = (0.009×10 + 0.001×1)/0.01 = 0.091/0.01 = 9.1M。\n- 合并：亏 20M 概率 = 0.009² = 0.0081%；亏 11M 概率 = 2×0.009×0.991 = 1.7838%。累计概率 0.0081% < 1% < 1.7919%，故 99% VaR = 11M（> 1+1，违反次可加性）；99% ES = [0.000081×20 + (0.01 - 0.000081)×11]/0.01 = 11.0729M（< 9.1+9.1 = 18.2M，满足次可加性）。\n\n【再想一步】用完全相同的思路，在 Assignment 2 Q1.3（4% 亏 10M, 2% 亏 1M, 94% 赚 1M，95% 置信度）中，组合 95% VaR 是多少？（答案：9M > 1M + 1M）",
      "difficulty": "medium",
      "tags": [
        "Assignment 2",
        "次可加性",
        "ES计算"
      ],
      "source": "notes/10-assignments-solutions.md §Q1.1 & Q1.3"
    },
    {
      "id": "hw01-010",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q1.2】已知某投资组合的 1 日价值变动服从均值为 0、标准差为 $2 million 的正态分布。该组合的（a）1 日 97.5% VaR、（b）5 日 97.5% VaR、（c）5 日 99% VaR 依次最接近（精确取 N⁻¹(0.975)=1.96, N⁻¹(0.99)=2.3263）：",
      "options": [
        "$3.92M；$8.77M；$10.40M",
        "$3.30M；$7.38M；$10.40M",
        "$3.92M；$19.60M；$23.26M",
        "$2.00M；$4.47M；$10.00M"
      ],
      "answer": [
        0
      ],
      "hint": "（a）2 × 1.96；（b）乘以 √5；（c）2 × 2.3263 × √5。注意 97.5% 单尾对应的正态分位数是 1.96（而不是 95% 的 1.645！）。",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q1.2：\n- (a) 1d 97.5% VaR = 2 × 1.9600 = $3.92M；\n- (b) 5d 97.5% VaR = 3.9199 × √5 = $8.765M ≈ $8.77M；\n- (c) 5d 99% VaR = 2 × 2.3263 × √5 = $10.40M（若取 z=2.33 则为 $10.42M）。\n\n【再想一步】为什么 5 天期限要用 √5 而不是直接乘以 5？（前提：每日独立同分布正态且零均值）",
      "difficulty": "easy",
      "tags": [
        "Assignment 2",
        "正态VaR"
      ],
      "source": "notes/10-assignments-solutions.md §Q1.2"
    },
    {
      "id": "hw01-011",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q2】假设每日组合损益 ΔPᵢ 方差恒为 σ²，且间隔 j 天的相关系数为 Corr(ΔPᵢ, ΔPᵢ₋ⱼ) = ρ^j。在推导 T 日总损益 Σ_{i=1}^T ΔPᵢ 的方差 σ²[T + 2(T-1)ρ + 2(T-2)ρ² + … + 2ρ^{T-1}] 时，为何间隔恰好为 k 天的协方差项系数是 2(T - k)ρ^k？",
      "options": [
        "因为在 1 到 T 天之间，下标相差 k 的不同配对 (i, i-k) 共有 (T - k) 对，且协方差矩阵中上下三角对称出现各算一次，故乘以 2",
        "因为每对的方差必须再乘以 2T",
        "因为正态分布的峰度恰好等于 2",
        "因为相关性 ρ 只影响前两天，后面全部归零"
      ],
      "answer": [
        0
      ],
      "hint": "数一下 i - j = k（且 1 ≤ j < i ≤ T）有多少组：j 可以从 1 取到 T - k，共几组？Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y) 中的 2 怎么来的？",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q2 核心代数证明：\n将 Var(Σ ΔPᵢ) 展开：\n- 主对角线有 T 个方差项：Tσ²；\n- 非对角线中，对于每个滞后步长 k ∈ {1, …, T-1}，满足 i - j = k 的有序对 (i, j)（其中 i > j）恰有 (T - k) 对，即 (k+1, 1), (k+2, 2), …, (T, T-k)；每对协方差为 ρ^k σ²，再加上对称的 (j, i) 项，总贡献为 2(T - k)ρ^k σ²。\n\n【再想一步】代入 ρ = 0.20 和 T = 5 验证一下：√[5 + 2(4)(0.2) + 2(3)(0.04) + 2(2)(0.008) + 2(1)(0.0016)] = √6.8752 = 2.622，是不是恰好等于 Lecture 5 Slide 26 表格中 T=5, r=0.20 的 2.62？！",
      "difficulty": "medium",
      "tags": [
        "Assignment 2",
        "AR(1)方差推导"
      ],
      "source": "notes/10-assignments-solutions.md §Q2"
    },
    {
      "id": "hw01-012",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q3】昨日资产收盘价 $300，估计日波动率 1.3%；今日收盘价 $298。分别使用（a）EWMA（λ = 0.94）与（b）GARCH(1,1)（ω = 0.000002, α = 0.04, β = 0.94）更新今日末对明日的日波动率预测（按简单收益率 u = -2/300 计算），结果分别为：",
      "options": [
        "EWMA: 1.271%；GARCH(1,1): 1.275%",
        "EWMA: 1.300%；GARCH(1,1): 1.350%",
        "EWMA: 0.667%；GARCH(1,1): 1.200%",
        "EWMA: 1.615%；GARCH(1,1): 1.626%"
      ],
      "answer": [
        0
      ],
      "hint": "先算 u = (298 - 300)/300 = -0.006667，u² = 0.00004444，σₙ₋₁² = 0.013² = 0.000169。分别代入递推式并开平方！",
      "explanation": "【苏格拉底解析】\n- u² = (-2/300)² = 4.4444 × 10⁻⁵；σₙ₋₁² = 1.69 × 10⁻⁴。\n- (a) EWMA：σₙ² = 0.94 × 1.69×10⁻⁴ + 0.06 × 4.4444×10⁻⁵ = 1.61527 × 10⁻⁴ $\\implies$ σₙ = 1.2709% ≈ 1.271%。\n- (b) GARCH(1,1)：σₙ² = 0.000002 + 0.04 × 4.4444×10⁻⁵ + 0.94 × 1.69×10⁻⁴ = 1.62638 × 10⁻⁴ $\\implies$ σₙ = 1.2753% ≈ 1.275%。\n（即使改用对数收益率 ln(298/300) = -0.006689，结果依然分别为 1.271% 与 1.275%。）\n\n【再想一步】在这个 GARCH(1,1) 模型中，隐含的长期日方差 V_L 是多少？（答案：0.000002 / (1 - 0.04 - 0.94) = 0.0001，即长期日波动率 1.0%）",
      "difficulty": "medium",
      "tags": [
        "Assignment 2",
        "EWMA",
        "GARCH(1,1)"
      ],
      "source": "notes/10-assignments-solutions.md §Q3 & Q6"
    },
    {
      "id": "hw01-013",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q6】某 GARCH(1,1) 模型估计参数为 ω = 0.000004、α = 0.05、β = 0.92。其长期平均日波动率与（按 252 个交易日）长期年化波动率分别为多少？若当前年化波动率为 20%，20 天后的预期年化波动率约为：",
      "options": [
        "长期日波动率 1.155%（年化 18.33%）；20 天后预期年化 19.26%",
        "长期日波动率 2.000%（年化 31.75%）；20 天后预期年化 25.00%",
        "长期日波动率 1.000%（年化 15.87%）；20 天后预期年化 18.00%",
        "长期日波动率 1.155%（年化 18.33%）；20 天后预期年化仍为 20.00%"
      ],
      "answer": [
        0
      ],
      "hint": "1. V_L = 0.000004 / (1 - 0.05 - 0.92) = 0.00013333；2. 把当前年化 20% 先转为日方差 V(0) = (0.20/√252)² = 0.00015873；3. 用均值回归公式 E[V(20)] = V_L + 0.97²⁰(V(0) - V_L) 再年化！",
      "explanation": "【苏格拉底解析】\n1. V_L = 0.000004 / 0.03 = 0.00013333；长期日波动率 = √0.00013333 = 1.1547%，长期年化 = 1.1547% × √252 = 18.33%。\n2. 当前日方差 V(0) = (0.20)² / 252 = 0.00015873。\n3. 20 天后期望日方差 E[V(20)] = 0.00013333 + (0.97)²⁰ × (0.00015873 - 0.00013333) = 0.00014714。\n4. 20 天后预期年化波动率 = √(0.00014714 × 252) = 19.26%（已从 20% 向长期均衡 18.33% 回落约一半距离）。\n\n【再想一步】注意本题计算的是“第 20 天那一天的瞬时预期波动率”，还是“未来 20 天期权寿命内的平均波动率”？审题看清“expected volatility in 20 days”对应 Equation 10.14！",
      "difficulty": "hard",
      "tags": [
        "Assignment 2",
        "GARCH均值回归"
      ],
      "source": "notes/10-assignments-solutions.md §Q3 & Q6"
    },
    {
      "id": "hw01-014",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q9】某金融机构持有一个依赖 USD/GBP 汇率的投资组合，组合对汇率**百分比变动**的 Delta 为 3.9（即 ΔP = 3.9 × Δx%，其中 Δx% 为百分比变化数值）。若汇率日波动率为 0.7% 且采用线性模型，10 天期 99% VaR（取 z = 2.3263）约为：",
      "options": [
        "2.73",
        "20.08（若 z 取 2.33 约为 20.11）",
        "8.63",
        "63.51"
      ],
      "answer": [
        1
      ],
      "hint": "1 日标准差 σ_P = 3.9 × 0.7 = 2.73。再乘以 √10 和 99% 分位数 2.3263！",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q9（Hull 线性模型经典题）：\n1. 1 日标准差 = 3.9 × 0.7 = 2.73。\n2. 10 日标准差 = 2.73 × √10 = 8.6330。\n3. 10 日 99% VaR = 2.3263 × 8.6330 = 20.0834（取 2.33 为 20.11）。\n\n【陷阱拆解】注意题干说的是“delta with respect to percentage changes”（1% 变化对应的价值变动），因此 0.7% 应代入 0.7（而非 0.007）。\n\n【再想一步】如果汇率期权具有强非线性（大 Gamma），该线性模型估算出的 VaR 会有什么偏差？",
      "difficulty": "easy",
      "tags": [
        "Assignment 2",
        "线性VaR"
      ],
      "source": "notes/10-assignments-solutions.md §Q9 & Q10"
    },
    {
      "id": "hw01-015",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q10】某期权组合关于标的价格实际变动的 Δ = -30、Γ = -5，标的现价 S = 20，日波动率 σ = 1%（故 σ_S = 0.2）。其关于“比例变动（Proportional changes ΔS/S）”的 Delta 与 Gamma，以及利用 Isserlis 定理算出的 ΔP 前两阶中心矩（均值 E[ΔP], 标准差 SD[ΔP]）分别是：",
      "options": [
        "比例 Δ = -600, 比例 Γ = -2,000；E[ΔP] = -0.10, SD[ΔP] ≈ 6.002",
        "比例 Δ = -1.5, 比例 Γ = -0.0125；E[ΔP] = 0, SD[ΔP] = 6.000",
        "比例 Δ = -600, 比例 Γ = -100；E[ΔP] = -0.20, SD[ΔP] = 36.02",
        "比例 Δ = -30, 比例 Γ = -5；E[ΔP] = -0.10, SD[ΔP] = 0.20"
      ],
      "answer": [
        0
      ],
      "hint": "由 ΔP = Δ·ΔS + ½Γ(ΔS)² = (SΔ)(ΔS/S) + ½(S²Γ)(ΔS/S)² 读出比例 Delta 和比例 Gamma；再用 E[ΔS²] = 0.04、E[ΔS⁴] = 3(0.04)² 求 E[ΔP] 与 Var(ΔP) = E[ΔP²] - (E[ΔP])²！",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q10(b)–(c)：\n1. 比例口径：Δ_prop = S·Δ = 20×(-30) = -600；Γ_prop = S²·Γ = 400×(-5) = -2,000。\n2. 令 ΔP = -30 ΔS - 2.5 (ΔS)²，s = σ_S = 0.2（s² = 0.04, s⁴ = 0.0016）：\n   - E[ΔP] = -2.5 s² = -2.5 × 0.04 = -0.10；\n   - E[ΔP²] = 900 s² + 3(6.25) s⁴ = 36 + 0.03 = 36.03；\n   - Var(ΔP) = 36.03 - (-0.10)² = 36.02 $\\implies$ SD[ΔP] = √36.02 = 6.0017。\n\n【再想一步】用 Isserlis 定理算出的 1 日 99% VaR 在加入三阶偏度（Cornish-Fisher 展开）后会变大还是变小？（答案：因为负 Gamma 带来左偏 γ₁ = -0.10，左尾更厚，99% VaR 从两阶矩的 14.062 升高到三阶矩的 14.503！）",
      "difficulty": "hard",
      "tags": [
        "Assignment 2",
        "Isserlis定理",
        "Cornish-Fisher"
      ],
      "source": "notes/10-assignments-solutions.md §Q9 & Q10"
    },
    {
      "id": "hw01-016",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q13】某公司持有 2 年期 5% 年付息债多头（$100M）、3 年期 5% 年付息债多头（$100M），以及 5 年期 5% 年付息债空头（-$100M），零息曲线平坦为 5%。利用 Tables 14.7 & 14.8 的 PCA 因子载荷与标准差计算 20 日 95% VaR（连续复利折现敞口口径），当从“1 因子（仅 PC1）”扩展到“2 因子（PC1+PC2）”再扩展到“3 因子（PC1+PC2+PC3）”时，VaR 结果依次约为：",
      "options": [
        "1 因子 $0.150M → 2 因子 $0.577M → 3 因子 $0.614M（单因子严重低估，双因子捕捉斜率扭曲后风险跃升近 4 倍）",
        "1 因子 $5.00M → 2 因子 $1.00M → 3 因子 $0.15M（因子越多 VaR 越小）",
        "1 因子 $0.614M → 2 因子 $0.614M → 3 因子 $0.614M（完全不变）",
        "1 因子 $100M → 2 因子 $200M → 3 因子 $300M"
      ],
      "answer": [
        0
      ],
      "hint": "净现金流为 t=1:+5, t=2:+105, t=3:+100, t=4:-5, t=5:-105（注意第 2+3 年做多总久期约 2+3=5，正好大致抵消第 5 年做空久期 5！）。所以 PC1（平行移动）敞口极小，而 PC2（斜率）呢？",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q13 核心金融洞察：\n- 组合净 cash flows 呈现典型的“短中端大额正现金流（2Y+3Y）+ 长端大额负现金流（5Y）”结构，整体平行久期几乎互相对消，因此：\n  - 1 因子（PC1 水平移动）：1 日 SD 仅 $0.0204M $\\implies$ 20d 95% VaR = $0.1501M（极度低估风险！）；\n  - 2 因子（加入 PC2 斜率）：PC2 贡献高达 $0.0758M，1 日 SD 升至 $0.0785M $\\implies$ 20d 95% VaR = $0.5771M；\n  - 3 因子（加入 PC3 曲率）：1 日 SD 升至 $0.0834M $\\implies$ 20d 95% VaR = $0.6136M。\n\n【再想一步】通过本题和 Lecture 4 Slide 60 的共同教训，当一个固定收益组合通过“买短卖长”把平行久期对冲到接近零时，风控上绝对不能只用单因子久期模型！",
      "difficulty": "hard",
      "tags": [
        "Assignment 2",
        "PCA VaR",
        "利率曲线风险"
      ],
      "source": "notes/10-assignments-solutions.md §Q13"
    },
    {
      "id": "hw01-017",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q8 & Q11 灵敏度规律】在加权历史模拟法（Section 13.3.1）中将时间衰减参数 λ 从 0.995 调小为 0.99，或在 EWMA 方差计算（Section 14.3）中将 λ 从 0.94 调大为 0.97，对模型的定性影响分别是：",
      "options": [
        "λ 越小，越看重最近期数据，历史记忆衰减更快、对新冲击反应更敏锐；λ 越大，越看重长期历史记忆、估计更平滑但对新冲击反应滞后",
        "λ 越大，越看重最近期数据；λ 越小，对新冲击反应越滞后",
        "两者都使模型完全不再使用最新一天数据",
        "调整 λ 不会对任何风险估值产生任何影响"
      ],
      "answer": [
        0
      ],
      "hint": "回忆公式 σₙ² = λσₙ₋₁² + (1-λ)uₙ₋₁²：最新一天冲击的权重是 (1 - λ)！当 λ 增大时，(1 - λ) 变大还是变小？",
      "explanation": "【苏格拉底解析】\n在指数加权模型中，历史第 i 天前的权重正比于 λ^i，最新观测权重为 (1 - λ)：\n- 在 HS 加权中把 λ 从 0.995 降至 0.99：衰减加速，最近几十天的权重占比大幅上升，因此对近期市场剧烈波动（如 2008 年 9 月）更敏感；\n- 在 EWMA 中把 λ 从 0.94 升至 0.97：昨日收益权重从 6% 降至 3%，过去方差记忆权重升至 97%，方差和协方差曲线变得更加平滑、但对突发冲击响应变慢。\n\n【再想一步】当 λ = 1 时，EWMA 变成了什么？（答案：静态恒定方差模型，彻底无视最新收益率冲击！）",
      "difficulty": "easy",
      "tags": [
        "Assignment 2",
        "λ灵敏度",
        "EWMA"
      ],
      "source": "notes/10-assignments-solutions.md §Excel指南"
    },
    {
      "id": "hw01-018",
      "chapter": "hw01",
      "type": "single",
      "question": "【Assignment 2 Q4】在使用 Excel Solver 为 EWMA 模型寻找最优 λ（最小化预测方差与未来 25 日实现方差之差的平方和 Σ(vᵢ - βᵢ)²）时，如果发现 Solver 报错或找不到合理全局最优解，最值得优先检查的设置细节包括：",
      "options": [
        "确认 λ 约束在 (0, 1) 之间、首日方差 v₁ 已按题意初始化为首日收益率平方 u₁²，且尝试不同初始值",
        "把目标函数从最小化改为最大化",
        "强行令 λ = 2.5 以加快收敛",
        "删除所有历史收益率的负号后再求方差"
      ],
      "answer": [
        0
      ],
      "hint": "核对 Assignment 2 Q4 题干要求（v₁ 初始化规则）以及 Hull Ch. 10 Slide 26 的 Solver 注意事项。",
      "explanation": "【苏格拉底解析】\nAssignment 2 Q4 明确要求：“To start the EWMA calculations, set the variance forecast at the end of the first day equal to the square of the return on that day.” 同时必须约束 0 < λ < 1 并测试不同起始点。\n（注：在 Q5 的 GARCH(1,1) MLE 优化中，还须额外满足 ω > 0, α ≥ 0, β ≥ 0, α + β < 1，且将 ω 乘以 10⁵ 等缩放至与 α, β 同数量级！）\n\n【再想一步】为什么删除负号对 u² 本身没影响，但对 βᵢ（样本方差）或检验均值可能有影响？",
      "difficulty": "easy",
      "tags": [
        "Assignment 2",
        "Excel Solver",
        "EWMA估计"
      ],
      "source": "notes/10-assignments-solutions.md §Excel指南"
    }
  ]
};
