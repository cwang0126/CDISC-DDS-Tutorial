// Bilingual knowledge base and interactive lab datasets for the CDISC DDS Interactive Walkthrough
// Grounded in model/dds.yaml, README.md, PROJECT_CHARTER.md, docs/Versioning.md, and profiles/PROFILING_SPECIFICATION.md

export const UI_TEXT = {
  en: {
    pageTitle: 'CDISC Data Definition Specification (DDS) Interactive Walkthrough',
    brandTitle: 'CDISC DDS Guide',
    navOverview: 'Overview',
    navRosetta: 'Rosetta Stone',
    navAnatomy: 'Model Anatomy',
    navStructures: 'Datasets & Slices',
    navLineage: 'Lineage & Methods',
    navVersioning: 'Versioning',
    navProfiles: 'DDS Profiles',
    navQuiz: 'Practice',
    langLabel: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    skipToContent: 'Skip to main content',
    tocHeading: 'Walkthrough chapters',

    // Chapter 1: Hero & Overview
    heroTitle: 'Learn the CDISC Data Definition Specification',
    heroSubtitle: 'An interactive walkthrough of the machine-readable metadata contract powering automated clinical research pipelines, cross-standard semantics, and strict implementation profiles.',
    heroAction: 'Start the walkthrough',
    blueprintCaption: 'DDS provides a unified architectural blueprint connecting clinical study design, data collection, transformation, and regulatory submission.',
    pipelineTitle: 'Click any stage to see how DDS connects the clinical data lifecycle',
    pipelinePriorityNote: 'Phase 1 priority use cases in the DDS Charter: Define-XML, CRF/aCRF, Data Transfer Agreements (DTA), and Raw-to-SDTM conversions.',
    pipelineClassesLabel: 'Primary DDS classes',
    pipelineCharterLabel: 'Charter priority',
    whatIsTitle: 'Why DDS exists',
    whatIsP1: 'Clinical data pipelines rely on metadata to describe variables, code lists, derivation rules, and traceability. Historically, this metadata was scattered across spreadsheets, proprietary scripts, and XML artifacts designed only for final submission review.',
    whatIsP2: 'Developed under the CDISC 360i Program and authored in LinkML (model/dds.yaml), DDS is a version-controlled, JSON-native metadata contract. It explicitly defines both source and target datasets along with the declarative logic that transforms one into the other, without storing patient data itself.',
    whatIsList1: 'Automation first: built primarily to drive end-to-end clinical data pipelines and secondarily to exchange study metadata.',
    whatIsList2: 'Virtualization ready: references external files, APIs, or FHIR sources via Resource and DataService without forcing upfront ETL.',
    whatIsList3: 'Future Define-JSON: positioned to evolve into a modern JSON submission standard complementing USDM, ODM, and Dataset-JSON.',
    whatIsList4: 'AI-ready contracts: paired with strict DDS Profiles and SKILL.md guides so generative AI agents can implement deterministic pipelines.',

    // Chapter 2: Rosetta Stone
    rosettaTitle: 'One metadata model acting as a Rosetta Stone',
    rosettaLead: 'DDS carries formal SKOS semantic mappings (exact, close, narrow, and related) directly inside its LinkML schema. Select any core DDS class below to inspect how it aligns with CDISC ODM, USDM, HL7 FHIR, OMOP CDM, SDMX Data Cubes, and W3C PROV/DCAT.',
    rosettaSelectorLabel: 'Select a DDS concept to translate',
    rosettaMappingLegendExact: 'Exact match',
    rosettaMappingLegendClose: 'Close match',
    rosettaMappingLegendNarrow: 'Narrow match',
    rosettaMappingLegendRelated: 'Related match',
    rosettaDetailHeading: 'Semantic alignments in model/dds.yaml',

    // Chapter 3: Model Anatomy
    anatomyTitle: 'Explore the class and mixin architecture',
    anatomyLead: 'Rather than duplicating slots across dozens of classes, DDS composes reusable mixins into concrete classes rooted at MetaDataVersion (tree_root: true). Click any class in the architectural map to inspect its inheritance chain, attached mixins, core slots, and JSON representation.',
    anatomyLayerRoot: 'Document root',
    anatomyLayerCore: 'Core structures & terminology',
    anatomyLayerLogic: 'Logic, provenance & concepts',
    anatomyLayerCube: 'Data cubes & data products',
    anatomyInspectorInherits: 'Inherits from',
    anatomyInspectorMixins: 'Mixins',
    anatomyInspectorSlots: 'Key slots',
    anatomyInspectorJson: 'Example JSON snippet',
    anatomyMixinGuideTitle: 'Core reusable mixins',
    anatomyMixinGuideText: 'Every GovernedElement automatically combines Identifiable (OID, uuid), Labelled (name, label, description, coding), and Governed (mandatory, owner, comments, wasDerivedFrom). Specialized mixins add formatting, ODM compliance, and profile conformance claims.',

    // Chapter 4: Datasets, Variables & Slices
    structuresTitle: 'Model datasets, variables, and value-level slices',
    structuresLead: 'In DDS, a dataset such as SDTM Vital Signs (VS) is an ItemGroup containing Item definitions, an ordered keySequence, and a CDISC observationClass. When rules vary by test code (for example, SYSBP vs DIABP), DDS models value-level metadata recursively using ItemGroup.slices of type ValueList.',
    structuresRuleBoxTitle: 'How applicableWhen evaluates WhereClauses',
    structuresRuleBoxBody: 'Remember the two-level Boolean rule defined in model/dds.yaml: multiple WhereClauses listed in applicableWhen are combined with OR logic, while multiple Conditions inside a single WhereClause are combined with AND logic.',
    slicePlaygroundTitle: 'Interactive WhereClause and ValueList slice evaluator',
    slicePlaygroundPrompt: 'Choose a clinical observation record to see which ValueList slice item activates:',
    sliceResultMatched: 'Matched ValueList item',
    sliceResultNone: 'No specialized slice matched (falls back to dataset-level VSORRES definition)',
    sliceOrLabel: 'OR across WhereClauses',
    sliceAndLabel: 'AND inside WhereClause',

    // Chapter 5: Lineage & Methods
    lineageTitle: 'Trace transformations from raw capture to analysis',
    lineageLead: 'DDS describes both source and target datasets plus the executable logic connecting them. Each derived Item links to an Origin (Collected, Derived, Assigned, Predecessor, or Protocol), optional SourceItem references, and a reusable Method containing FormalExpressions, Parameters, and ReturnValues.',
    lineageDiagramTitle: 'Step through a Raw-to-SDTM-to-ADaM derivation chain',
    lineagePrev: 'Previous step',
    lineageNext: 'Next step',
    lineageStepLabel: 'Step',
    lineageCosmosTitle: 'Semantic variable relationships (COSMoS)',
    lineageCosmosBody: 'Beyond derivations, the Relationship class links any two IdentifiableElements using standardized predicateTerm (such as IS_UNIT_FOR or IS_RESULT_OF) and linkingPhrase enums sourced from the CDISC COSMoS Biomedical Concept model.',

    // Chapter 6: Versioning
    versioningTitle: 'Preserve regulatory audit trails with copy-and-link',
    versioningLead: 'Traditional metadata repositories rely on live inheritance hierarchies, where updating a shared standard can silently alter older studies. DDS adopts a copy-and-link snapshot model inspired by Git commits and Docker layers: each MetaDataVersion is a complete, immutable snapshot linking back to its sources via wasDerivedFrom.',
    versioningToggleLabel: 'Simulate publishing CDISC Standard v2.0',
    versioningToggleOff: 'Baseline state (Standard v1.0)',
    versioningToggleOn: 'Standard v2.0 published',
    versioningTradTitle: 'Traditional live inheritance',
    versioningDdsTitle: 'DDS copy-and-link snapshots',
    versioningTradStatusOk: 'Study ABC v1.3 inherits live fields from Standard v1.0.',
    versioningTradStatusBreak: 'Risk: Standard v2.0 cascades into submitted Study ABC v1.3, threatening reproducibility.',
    versioningDdsStatusOk: 'Study ABC v1.3 holds a self-contained copy with explicit wasDerivedFrom links.',
    versioningDdsStatusSafe: 'Safe: Study ABC v1.3 stays immutable for regulatory review; Study XYZ v1.0 explicitly links to Standard v2.0.',

    // Chapter 7: Profiles (DDS-P)
    profilesTitle: 'Carve strict contracts with DDS Profiles',
    profilesLead: 'Because the base DDS model covers ODM, SDMX cubes, FHIR, and Data Products, implementers build against a smaller, stricter DDS Profile (DDS-P). Modeled after HL7 FHIR profiling, authors maintain a concise differential schema and resolve it into a self-contained snapshot via deterministic rules R1 through R7.',
    prismCaption: 'A DDS Profile refracts the broad base specification into compact, unambiguous contracts tailored to Define-XML, CRF/aCRF, DTA, or Raw-to-SDTM pipelines.',
    profilesRuleTitle: 'The subset-plus-extensions conformance rule',
    profilesRuleBody: 'Any valid profile instance must still validate against the base DDS model once declared extension slots (annotated with dds.profile.extension: true in the profile namespace) are stripped. Profiles may only tighten constraints, never loosen them.',
    labTitle: 'Interactive Define-XML profile resolver (R1 to R7 simulator)',
    labPrompt: 'Toggle differential rules below to observe reachability pruning (R6) and tightening validation (R5):',
    labReachableTitle: 'Snapshot class reachability',
    labValidationTitle: 'Resolution pipeline (dds_profile_snapshot.py)',
    labSchemaTab: 'Differential YAML',
    labJsonTab: 'Closed JSON Schema effect',
    labStatusPass: 'Resolution passed: deterministic snapshot ready for gen-json-schema --closed',
    labStatusFail: 'Resolution error (R5): illegal constraint loosening detected',

    // Chapter 8: Practice & Quick Reference
    quizTitle: 'Check your understanding',
    quizLead: 'Apply what you learned across six practical DDS scenarios covering schemas, Boolean logic, provenance, versioning, and profiling rules.',
    quizScoreLabel: 'Progress',
    quizReset: 'Reset quiz',
    quizCorrect: 'Correct.',
    quizIncorrect: 'Not quite.',
    cliTitle: 'Repository workflow commands',
    cliLead: 'Use these Makefile targets and Python tools directly inside your local DataExchange-DDS clone to validate changes, generate schemas, and resolve profiles.',
    cliCopy: 'Copy',
    cliCopied: 'Copied',
    footerLicense: 'Content based on CDISC Data Definition Specification (DataExchange-DDS) under CC-BY-4.0 and MIT licenses.'
  },
  zh: {
    pageTitle: 'CDISC 数据定义规范 (DDS) 交互式学习教程',
    brandTitle: 'CDISC DDS 教程',
    navOverview: '核心概览',
    navRosetta: '语义罗塞塔石碑',
    navAnatomy: '模型结构',
    navStructures: '数据集与切片',
    navLineage: '血缘与转换',
    navVersioning: '版本架构',
    navProfiles: 'DDS 配置文件',
    navQuiz: '实战测验',
    langLabel: '语言',
    themeToDark: '切换为深色主题',
    themeToLight: '切换为浅色主题',
    skipToContent: '跳至正文内容',
    tocHeading: '教程章节目录',

    // Chapter 1: Hero & Overview
    heroTitle: '系统掌握 CDISC 数据定义规范 (DDS)',
    heroSubtitle: '通过交互式图解与实验沙盒，深入学习驱动临床研究数据流水线自动化、跨标准语义映射与严格配置文件的机器可读元数据契约。',
    heroAction: '开始交互式学习',
    blueprintCaption: 'DDS 提供统一的元数据蓝图，串联临床研究方案设计、数据采集、标准化转换与监管递交全流程。',
    pipelineTitle: '点击任意阶段，查看 DDS 如何连接临床研究数据全生命周期',
    pipelinePriorityNote: 'DDS 项目章程第一阶段优先用例：Define-XML 生成、CRF/aCRF、数据传输协议 (DTA) 以及原始数据到 SDTM 的转换。',
    pipelineClassesLabel: '核心 DDS 类',
    pipelineCharterLabel: '章程优先级',
    whatIsTitle: '为什么需要 DDS',
    whatIsP1: '临床数据流水线高度依赖元数据来定义变量、代码表、衍生规则和端到端追溯。在传统流程中，这些元数据分散在电子表格、私有脚本和仅用于最终递交审评的 XML 文件里。',
    whatIsP2: 'DDS 诞生于 CDISC 360i 计划，采用 LinkML (model/dds.yaml) 建模并以 JSON 交付。它是一份受版本控制的机器可读数据契约，能够同时显式描述源数据集、目标数据集以及二者之间的声明式转换逻辑，而本身不包含患者数据。',
    whatIsList1: '以自动化为核心：首要目标是驱动端到端研究数据流水线自动化，其次用于研究元数据交换。',
    whatIsList2: '支持数据虚拟化：通过 Resource 与 DataService 引用外部文件、API 或 FHIR 数据源，无需提前物理搬运数据。',
    whatIsList3: '面向未来的 Define-JSON：定位于演进为下一代 JSON 递交标准，与 USDM、ODM 和 Dataset-JSON 协同互补。',
    whatIsList4: '赋能生成式 AI：结合严格的 DDS Profile 与 SKILL.md 指南，让 AI 智能体能够稳定构建合规的临床数据流水线。',

    // Chapter 2: Rosetta Stone
    rosettaTitle: '充当跨标准“罗塞塔石碑”的统一语义模型',
    rosettaLead: 'DDS 在 LinkML 模型中直接内置了标准的 SKOS 语义映射（exact、close、narrow、related）。点击下方任意核心类，即可查看它与 CDISC ODM、USDM、HL7 FHIR、OMOP CDM、SDMX 数据立方体及 W3C PROV/DCAT 的精准对应关系。',
    rosettaSelectorLabel: '选择要对照的 DDS 核心概念',
    rosettaMappingLegendExact: '精确映射 (exact)',
    rosettaMappingLegendClose: '近似映射 (close)',
    rosettaMappingLegendNarrow: '窄化映射 (narrow)',
    rosettaMappingLegendRelated: '相关映射 (related)',
    rosettaDetailHeading: 'model/dds.yaml 中的语义映射定义',

    // Chapter 3: Model Anatomy
    anatomyTitle: '剖析 DDS 的类层级与混入 (Mixin) 架构',
    anatomyLead: 'DDS 不依赖臃肿的多层继承，而是将可复用的混入 (Mixin) 组合到以 MetaDataVersion (tree_root: true) 为根节点的具体类中。点击架构图中的任意类，查看其继承链、混入组件、关键槽位 (Slots) 与 JSON 实例片段。',
    anatomyLayerRoot: '文档根节点',
    anatomyLayerCore: '核心数据结构与术语',
    anatomyLayerLogic: '逻辑条件、溯源与概念',
    anatomyLayerCube: '数据立方体与数据产品',
    anatomyInspectorInherits: '继承自',
    anatomyInspectorMixins: '混入 (Mixins)',
    anatomyInspectorSlots: '关键槽位',
    anatomyInspectorJson: 'JSON 实例示例',
    anatomyMixinGuideTitle: '核心可复用混入组件',
    anatomyMixinGuideText: '每个 GovernedElement 都自动组合了 Identifiable (OID, uuid)、Labelled (name, label, description, coding) 与 Governed (mandatory, owner, comments, wasDerivedFrom)。专用混入进一步提供格式化、ODM 规范和 Profile 一致性声明能力。',

    // Chapter 4: Datasets, Variables & Slices
    structuresTitle: '建模数据集、变量与值级元数据切片',
    structuresLead: '在 DDS 中，SDTM 生命体征 (VS) 等数据集被表示为 ItemGroup，包含 Item 变量列表、有序主键 keySequence 及 CDISC 观察类 observationClass。当规则随检测项变化（如收缩压 SYSBP 与舒张压 DIABP）时，DDS 通过 ItemGroup.slices (type: ValueList) 递归表达值级元数据。',
    structuresRuleBoxTitle: 'applicableWhen 如何计算 WhereClause 逻辑',
    structuresRuleBoxBody: '请牢记 model/dds.yaml 中的两级布尔组合规则：applicableWhen 数组中引用的多个 WhereClause 之间是“或 (OR)”关系；而单个 WhereClause 内部包含的多个 Condition 之间是“与 (AND)”关系。',
    slicePlaygroundTitle: '交互式 WhereClause 与 ValueList 切片求值器',
    slicePlaygroundPrompt: '选择一条临床观测记录，实时观察哪一个 ValueList 切片变量被激活：',
    sliceResultMatched: '命中的值级切片变量',
    sliceResultNone: '未命中特定值级切片（回退至数据集级 VSORRES 通用定义）',
    sliceOrLabel: 'WhereClause 之间取 OR',
    sliceAndLabel: 'WhereClause 内部取 AND',

    // Chapter 5: Lineage & Methods
    lineageTitle: '追溯从原始采集到统计分析的完整数据血缘',
    lineageLead: 'DDS 同时描述源数据集、目标数据集以及连接二者的可执行转换逻辑。每个衍生变量 Item 都关联 Origin（Collected、Derived、Assigned、Predecessor 或 Protocol）、可选的 SourceItem，以及包含 FormalExpression、Parameter 和 ReturnValue 的可复用 Method。',
    lineageDiagramTitle: '逐步演练 Raw → SDTM → ADaM 衍生与溯源链路',
    lineagePrev: '上一步',
    lineageNext: '下一步',
    lineageStepLabel: '步骤',
    lineageCosmosTitle: '语义变量关系 (COSMoS)',
    lineageCosmosBody: '除了数值衍生，Relationship 类还使用源自 CDISC COSMoS 生物医学概念模型的标准化枚举 predicateTerm（如 IS_UNIT_FOR、IS_RESULT_OF）和 linkingPhrase，显式刻画任意两个 IdentifiableElement 之间的语义关联。',

    // Chapter 6: Versioning
    versioningTitle: '采用“复制并链接”架构守护监管审计追踪',
    versioningLead: '传统元数据系统依赖动态继承，一旦上游标准更新，历史研究可能受到连锁破坏。受 Git 提交快照和 Docker 不可变镜像层启发，DDS 采用“复制并链接 (Copy-and-Link)”模型：每个 MetaDataVersion 都是完整、不可变的自包含快照，通过 wasDerivedFrom 清晰指向源头。',
    versioningToggleLabel: '模拟发布 CDISC Standard v2.0 升级',
    versioningToggleOff: '基线状态 (Standard v1.0)',
    versioningToggleOn: '已发布 Standard v2.0',
    versioningTradTitle: '传统实时继承架构',
    versioningDdsTitle: 'DDS 复制并链接快照架构',
    versioningTradStatusOk: '研究 Study ABC v1.3 实时继承自 Standard v1.0 的定义。',
    versioningTradStatusBreak: '风险：Standard v2.0 的变更级联影响到已递交的 Study ABC v1.3，破坏可重现性。',
    versioningDdsStatusOk: 'Study ABC v1.3 持有完整的自包含副本，并通过 wasDerivedFrom 记录清晰血缘。',
    versioningDdsStatusSafe: '安全：已递交的 Study ABC v1.3 保持绝对不可变；新研究 Study XYZ v1.0 显式链接至 Standard v2.0。',

    // Chapter 7: Profiles (DDS-P)
    profilesTitle: '使用 DDS Profile 裁切严格的实施契约',
    profilesLead: '基础 DDS 模型广泛覆盖 ODM、SDMX 数据立方体、FHIR 与数据产品，因此具体实施通常面向更小、更严格的 DDS 配置文件 (DDS-P)。借鉴 HL7 FHIR Profiling 思想，作者只需编写精简的差异文件 (Differential)，再通过确定性规则 R1 至 R7 解析生成自包含快照 (Snapshot)。',
    prismCaption: 'DDS Profile 如同精密棱镜，将宽泛的基础规范收束为面向 Define-XML、CRF/aCRF、DTA 或 Raw-to-SDTM 流水线的清晰契约。',
    profilesRuleTitle: '“子集 + 声明式扩展”一致性法则',
    profilesRuleBody: '任何符合 Profile 的数据实例，在剥离所有声明式扩展槽位（带有 dds.profile.extension: true 注解且位于 Profile 独立命名空间内）后，必须仍然能通过基础 DDS 模型校验。Profile 只能收紧约束，绝不允许放宽约束。',
    labTitle: '交互式 Define-XML Profile 解析实验室 (R1-R7 模拟器)',
    labPrompt: '切换下方的 Differential 约束规则，实时观察可达性剪枝 (R6) 与收紧校验 (R5) 的运行效果：',
    labReachableTitle: 'Snapshot 类可达性图谱',
    labValidationTitle: '解析流水线 (dds_profile_snapshot.py)',
    labSchemaTab: 'Differential YAML 片段',
    labJsonTab: '封闭 JSON Schema 约束效果',
    labStatusPass: '解析通过：确定性快照已就绪，可执行 gen-json-schema --closed',
    labStatusFail: '解析报错 (R5)：检测到非法放宽基础模型约束',

    // Chapter 8: Practice & Quick Reference
    quizTitle: '互动实战测验',
    quizLead: '通过六道贴近真实临床研发场景的选择题，检验你对 DDS 核心类、布尔切片逻辑、血缘溯源、版本模型及 Profile 约束法则的掌握程度。',
    quizScoreLabel: '答题进度',
    quizReset: '重新作答',
    quizCorrect: '回答正确。',
    quizIncorrect: '再想一想。',
    cliTitle: '本地仓库常用命令速查',
    cliLead: '在你的本地 DataExchange-DDS 仓库中，可直接运行以下 Makefile 目标与 Python 工具来校验模型、生成 Schema 和解析 Profile。',
    cliCopy: '复制',
    cliCopied: '已复制',
    footerLicense: '内容基于 CDISC Data Definition Specification (DataExchange-DDS)，遵循 CC-BY-4.0 与 MIT 开源许可协议。'
  }
};

export const PIPELINE_STAGES = [
  {
    id: 'usdm',
    x: 42,
    colorVar: '--accent-violet',
    shortEn: 'Protocol & USDM',
    shortZh: '研究方案 (USDM)',
    titleEn: 'Study Design & Biomedical Concepts',
    titleZh: '研究设计与生物医学概念',
    priorityEn: 'Foundation alignment',
    priorityZh: '基础语义对齐',
    classes: ['MetaDataVersion', 'ReifiedConcept', 'ConceptProperty', 'NominalOccurrence', 'Timing'],
    descEn: 'Links study definitions, scheduled encounters, and abstract Biomedical Concepts (COSMoS / USDM) into machine-readable DDS metadata so downstream datasets inherit clinical meaning.',
    descZh: '将临床研究设计、访视计划以及抽象生物医学概念（COSMoS / USDM）映射到 DDS 元数据中，使下游所有数据集天然继承统一的临床语义。'
  },
  {
    id: 'crf',
    x: 196,
    colorVar: '--accent-teal',
    shortEn: 'CRF / aCRF',
    shortZh: 'CRF / aCRF',
    titleEn: 'Case Report Forms & ODM Metadata',
    titleZh: '病例报告表与 ODM 元数据',
    priorityEn: 'Priority #2 (Phase 1)',
    priorityZh: '第一阶段优先用例 #2',
    classes: ['ItemGroup (Form/Section)', 'Item (IsODMItem)', 'CodeList', 'DocumentReference'],
    descEn: 'Generates CRFs and annotated CRFs in ODM v1.3.2 and ODM v2.0 using completion instructions, pre-specified values, collection exception conditions, and page-level PDF annotations.',
    descZh: '利用填写说明、预设值、免采集条件和 PDF 页码标注等 IsODMItem 属性，自动生成符合 ODM v1.3.2 和 v2.0 规范的 CRF 与注释 CRF (aCRF)。'
  },
  {
    id: 'dta',
    x: 350,
    colorVar: '--accent-amber',
    shortEn: 'Raw Data & DTA',
    shortZh: '原始数据与 DTA',
    titleEn: 'Data Transfer Agreements & External Sources',
    titleZh: '数据传输协议 (DTA) 与外部数据源',
    priorityEn: 'Priority #3 (Phase 1)',
    priorityZh: '第一阶段优先用例 #3',
    classes: ['DataProduct', 'ProvisionAgreement', 'DataProvider', 'Resource', 'DataService'],
    descEn: 'Defines formal supply-and-demand data contracts between labs, vendors, or FHIR/OMOP real-world data feeds and sponsors, enabling virtualized views or automated ingestion.',
    descZh: '在中心实验室、供应商或 FHIR/OMOP 真实世界数据源与申办方之间建立供需契约，支持数据虚拟化视图与自动化入库校验。'
  },
  {
    id: 'sdtm',
    x: 504,
    colorVar: '--accent',
    shortEn: 'Raw → SDTM',
    shortZh: '原始数据 → SDTM',
    titleEn: 'Automated Raw-to-SDTM Transformations',
    titleZh: '自动化原始数据到 SDTM 转换',
    priorityEn: 'Priority #4 (Phase 1)',
    priorityZh: '第一阶段优先用例 #4',
    classes: ['ItemGroup', 'Item', 'Method', 'FormalExpression', 'Origin', 'SourceItem'],
    descEn: 'Explicitly connects raw source variables to standardized SDTM domains through declarative Methods, parameterized FormalExpressions, ValueList slices, and item-level Origin provenance.',
    descZh: '通过声明式 Method、带参数的 FormalExpression、ValueList 切片以及变量级 Origin 溯源，将原始采集字段精准映射并转换为标准 SDTM 数据域。'
  },
  {
    id: 'adam',
    x: 658,
    colorVar: '--accent-teal',
    shortEn: 'ADaM & ARD',
    shortZh: 'ADaM 与 ARD 分析',
    titleEn: 'Analysis Data Cubes & Displays',
    titleZh: '分析数据立方体与统计输出',
    priorityEn: 'Pipeline & secondary roadmap',
    priorityZh: '流水线及后续扩展方向',
    classes: ['DataStructureDefinition', 'Dimension', 'Measure', 'Analysis', 'Display'],
    descEn: 'Models multidimensional analysis structures inspired by SDMX Data Cubes, linking analysis reasons, population WhereClauses, input datasets, and rendered tables, listings, and figures.',
    descZh: '引入类似 SDMX 数据立方体的维度、度量与属性结构，串联分析目的、人群 WhereClause、输入数据集以及最终统计图表 (Display)。'
  },
  {
    id: 'define',
    x: 812,
    colorVar: '--accent',
    shortEn: 'Define-XML / JSON',
    shortZh: 'Define-XML / JSON',
    titleEn: 'Regulatory Submission Metadata',
    titleZh: '监管递交元数据规范',
    priorityEn: 'Priority #1 (Phase 1)',
    priorityZh: '第一阶段优先用例 #1',
    classes: ['MetaDataVersion', 'Standard', 'ItemGroup.slices', 'WhereClause', 'Comment'],
    descEn: 'Drives automated generation of Define-XML v2.1 via the Define-XML DDS Profile today, and lays the foundation for a future JSON-native Define-JSON submission standard.',
    descZh: '当前已通过 Define-XML DDS Profile 支持自动化生成 Define-XML v2.1 递交文件，并为未来取代 XML 的 Define-JSON 标准奠定坚实基础。'
  }
];

export const ROSETTA_CONCEPTS = {
  ItemGroup: {
    name: 'ItemGroup',
    summaryEn: 'A collection element grouping related items for tables, FHIR resource profiles, concept specializations, value lists, or form sections.',
    summaryZh: '将相关变量或子组组织在一起的集合元素，可表示数据表、FHIR 资源 Profile、生物医学概念特化、值级列表或表单分区。',
    targets: [
      { std: 'CDISC ODM', rel: 'close', uris: ['odm:ItemGroupDef', 'odm:ItemGroupRef'] },
      { std: 'HL7 FHIR', rel: 'narrow', uris: ['fhir:StructureDefinition', 'fhir:ViewDefinition', 'fhir:Questionnaire'] },
      { std: 'OMOP CDM', rel: 'narrow', uris: ['omop:Table'] },
      { std: 'SDMX / RDF Cube', rel: 'narrow', uris: ['sdmx:DataStructureDefinition', 'qb:DataStructureDefinition'] },
      { std: 'OpenStudyBuilder', rel: 'close', uris: ['osb:ActivityInstance', 'osb:Activity'] }
    ]
  },
  Item: {
    name: 'Item',
    summaryEn: 'A specific data element within a defined context, carrying dataType, length, CodeList binding, derivation Method, and Origin provenance.',
    summaryZh: '特定上下文中的具体数据元素，包含数据类型、长度、代码表绑定、衍生计算方法以及数据来源 (Origin) 信息。',
    targets: [
      { std: 'CDISC ODM', rel: 'close', uris: ['odm:ItemDef', 'odm:ItemRef'] },
      { std: 'CDISC USDM', rel: 'related', uris: ['usdm:BiomedicalConceptProperty', 'usdm:DerivationConceptProperty'] },
      { std: 'HL7 FHIR', rel: 'narrow', uris: ['fhir:StructureDefinition/variable', 'fhir:Questionnaire/item'] },
      { std: 'OMOP CDM', rel: 'narrow', uris: ['omop:Field', 'omop:DerivedColumn'] },
      { std: 'SDMX / RDF Cube', rel: 'close', uris: ['qb:ComponentSpecification', 'sdmx:DataAttribute'] }
    ]
  },
  CodeList: {
    name: 'CodeList',
    summaryEn: 'A controlled value set defining discrete permissible values, decoded labels, and external dictionary references for an Item.',
    summaryZh: '定义变量允许取值集合、解码标签与外部标准词典引用的受控术语表。',
    targets: [
      { std: 'CDISC ODM', rel: 'exact', uris: ['odm:CodeList'] },
      { std: 'HL7 FHIR', rel: 'exact', uris: ['fhir:ValueSet'] },
      { std: 'OMOP CDM', rel: 'exact', uris: ['omop:Vocabulary'] },
      { std: 'SDMX / RDF Cube', rel: 'close', uris: ['sdmx:Codelist', 'qb:codeList', 'skos:Collection'] },
      { std: 'CDISC USDM', rel: 'related', uris: ['usdm:BiomedicalConceptProperty/responseCodes'] }
    ]
  },
  Method: {
    name: 'Method',
    summaryEn: 'A reusable computational procedure describing how to compute, impute, or transform values using executable FormalExpressions.',
    summaryZh: '可复用的计算与转换过程，通过可执行的 FormalExpression 描述如何计算、填补或转换变量值。',
    targets: [
      { std: 'CDISC ODM', rel: 'exact', uris: ['odm:MethodDef', 'odm:MethodRef'] },
      { std: 'HL7 FHIR', rel: 'close', uris: ['fhir:Expression'] },
      { std: 'OMOP CDM', rel: 'close', uris: ['omop:Transformation'] },
      { std: 'W3C PROV', rel: 'related', uris: ['prov:wasDerivedFrom (via Governed)'] },
      { std: 'CDISC USDM', rel: 'related', uris: ['ReifiedConcept (DerivationConcept)'] }
    ]
  },
  Condition: {
    name: 'Condition',
    summaryEn: 'A reusable, composable, nestable Boolean construct combining RangeChecks, child Conditions (AND/OR/NOT), or FormalExpressions.',
    summaryZh: '可复用、可嵌套组合的布尔逻辑结构，支持通过 AND/OR/NOT 组合 RangeCheck、子条件或正式表达式。',
    targets: [
      { std: 'CDISC ODM', rel: 'close', uris: ['odm:ConditionDef'] },
      { std: 'CDISC USDM', rel: 'close', uris: ['usdm:Condition'] },
      { std: 'HL7 FHIR', rel: 'related', uris: ['fhir:Expression'] },
      { std: 'SDMX / RDF Cube', rel: 'related', uris: ['sdmx:DataConstraint', 'qb:SliceKey'] },
      { std: 'DDS Context', rel: 'related', uris: ['WhereClause.conditions'] }
    ]
  },
  DataProduct: {
    name: 'DataProduct',
    summaryEn: 'A governed, purpose-driven assembly of datasets, Dataflows, and API DataServices defining accountability between producers and consumers.',
    summaryZh: '受治理的数据产品边界，组装数据集、数据流与 API 服务，明确数据生产者与消费者之间的权责与生命周期。',
    targets: [
      { std: 'DPROD Ontology', rel: 'exact', uris: ['dprod:DataProduct'] },
      { std: 'W3C DCAT', rel: 'exact', uris: ['dcat:DataService', 'dcat:Distribution'] },
      { std: 'W3C PROV', rel: 'exact', uris: ['prov:wasAttributedTo (dataProductOwner)'] },
      { std: 'SDMX', rel: 'close', uris: ['sdmx:Dataflow', 'sdmx:ProvisionAgreement'] },
      { std: 'CDISC DTA', rel: 'related', uris: ['Data Transfer Agreement contract boundary'] }
    ]
  }
};

export const MODEL_CLASSES = [
  {
    id: 'MetaDataVersion',
    layer: 'root',
    inherits: 'GovernedElement',
    mixins: ['ODMFileMetadata', 'StudyMetadata'],
    roleEn: 'Document root (tree_root: true)',
    roleZh: '文档根节点 (tree_root: true)',
    descEn: 'The top-level self-contained snapshot of a clinical study or pipeline specification. Holds itemGroups, codeLists, conditions, whereClauses, methods, standards, concepts, and optional dataProducts or analyses.',
    descZh: '临床研究或数据流水线规范的顶层自包含快照，统一承载 itemGroups、codeLists、conditions、whereClauses、methods、standards、concepts 以及可选的 dataProducts 和 analyses。',
    slots: ['OID', 'fileOID', 'studyOID', 'defineVersion', 'standards[]', 'itemGroups[]', 'codeLists[]', 'whereClauses[]', 'methods[]'],
    json: `{
  "OID": "MDV.LZZT.SDTM.3.4",
  "name": "Study LZZT SDTM Metadata",
  "fileOID": "FILE.LZZT.DEFINE.2.1",
  "creationDateTime": "2026-08-16T09:30:00Z",
  "odmVersion": "1.3.2",
  "fileType": "Snapshot",
  "defineVersion": "2.1.0",
  "studyOID": "STUDY.CDISCPILOT01",
  "studyName": "CDISC Pilot Study LZZT",
  "standards": [{ "OID": "STD.SDTMIG.3.4", "name": "SDTMIG", "type": "IG", "version": "3.4" }],
  "itemGroups": ["..."]
}`
  },
  {
    id: 'ItemGroup',
    layer: 'core',
    inherits: 'GovernedElement',
    mixins: ['IsProfile', 'IsODMStandard'],
    roleEn: 'Dataset, form, or value list',
    roleZh: '数据集、表单或值级列表',
    descEn: 'Groups Items for a tabular dataset (SDTM/ADaM), CRF section, FHIR profile, or recursive ValueList slice. Tracks domain, structure, keySequence, observationClass, and profile conformance URIs.',
    descZh: '用于组织表格型数据集（SDTM/ADaM）、CRF 分区、FHIR Profile 或递归值级切片。记录 domain、structure、keySequence、observationClass 及 Profile 一致性声明 URI。',
    slots: ['OID', 'name', 'domain', 'type (ItemGroupType)', 'structure', 'keySequence[]', 'observationClass', 'items[]', 'slices[]', 'profile[]'],
    json: `{
  "OID": "IG.VS",
  "name": "VS",
  "label": "Vital Signs",
  "domain": "VS",
  "type": "Table",
  "structure": "One record per vital sign measurement per time point per visit per subject",
  "keySequence": ["IT.VS.STUDYID", "IT.VS.USUBJID", "IT.VS.VSTESTCD", "IT.VS.VISITNUM"],
  "observationClass": { "name": "Findings" },
  "profile": ["https://cdisc.org/dds/profiles/define-xml/1.0"],
  "slices": [{ "OID": "VL.VS.VSORRES", "type": "ValueList", "wasDerivedFrom": "IT.VS.VSORRES" }]
}`
  },
  {
    id: 'Item',
    layer: 'core',
    inherits: 'GovernedElement',
    mixins: ['IsODMItem', 'Formatted'],
    roleEn: 'Variable or data field',
    roleZh: '变量或数据字段',
    descEn: 'Defines a single column, CRF field, or value-level item with dataType, length, displayFormat, significantDigits, CodeList reference, Origin array, Method reference, and applicableWhen WhereClauses.',
    descZh: '定义单个数据集变量、CRF 字段或值级条目，携带数据类型、长度、显示格式、有效数字、CodeList 引用、Origin 数组、Method 引用与 applicableWhen 条件。',
    slots: ['OID', 'name', 'dataType', 'length', 'mandatory', 'role', 'codeList', 'origin[]', 'method', 'applicableWhen[]'],
    json: `{
  "OID": "IT.VS.VSSTRESN",
  "name": "VSSTRESN",
  "label": "Numeric Result/Finding in Standard Units",
  "dataType": "float",
  "length": 8,
  "significantDigits": 1,
  "mandatory": false,
  "role": "Result Qualifier",
  "method": "MT.VS.TO_STD_NUMERIC",
  "origin": [{ "type": "Derived", "source": "Sponsor" }]
}`
  },
  {
    id: 'CodeList',
    layer: 'core',
    inherits: 'GovernedElement',
    mixins: ['Versioned', 'IsODMStandard'],
    roleEn: 'Controlled terminology set',
    roleZh: '受控术语代码表',
    descEn: 'Defines permissible codedValues, human-readable decodes, NCI Thesaurus Codings, or links to an external dictionary resource (e.g. MedDRA, WHODrug).',
    descZh: '定义变量的允许编码值 (codedValue)、解码标签 (decode)、NCI 术语编码 (Coding)，或引用外部标准词典（如 MedDRA、WHODrug）。',
    slots: ['OID', 'name', 'dataType', 'standard', 'codeListItems[]', 'externalCodeList'],
    json: `{
  "OID": "CL.VSTESTCD",
  "name": "Vital Signs Test Short Name",
  "dataType": "text",
  "standard": "STD.CT.2024-09-27",
  "codeListItems": [
    {
      "codedValue": "SYSBP",
      "decode": "Systolic Blood Pressure",
      "coding": { "code": "C25298", "codeSystem": "NCIT" }
    }
  ]
}`
  },
  {
    id: 'Origin',
    layer: 'logic',
    inherits: 'None (inline object)',
    mixins: [],
    roleEn: 'Item provenance record',
    roleZh: '变量来源溯源记录',
    descEn: 'Captures how an Item obtained its value via NCI-backed OriginType (Collected, Derived, Assigned, Predecessor, Protocol) and OriginSource (Investigator, Sponsor, Subject, Vendor), plus SourceItems and DocumentReferences.',
    descZh: '通过绑定 NCI 编码的 OriginType（Collected、Derived、Assigned、Predecessor、Protocol）和 OriginSource，以及 SourceItem 与文档页码引用，记录变量值的来源。',
    slots: ['type (OriginType)', 'source (OriginSource)', 'sourceItems[]', 'documents[]'],
    json: `{
  "type": "Collected",
  "source": "Investigator",
  "sourceItems": [{ "item": "IT.RAW_VS.BP_SYS" }],
  "documents": [{ "OID": "DOC.ACRF", "leafID": "LF.ACRF", "pages": [14] }]
}`
  },
  {
    id: 'Method',
    layer: 'logic',
    inherits: 'GovernedElement',
    mixins: [],
    roleEn: 'Reusable derivation procedure',
    roleZh: '可复用衍生计算方法',
    descEn: 'Encapsulates Computation, Imputation, or Transformation logic with one or more executable FormalExpressions, typed Parameters, ReturnValues, and supporting documentation.',
    descZh: '封装计算 (Computation)、填补 (Imputation) 或转换 (Transformation) 逻辑，包含可执行 FormalExpression、输入参数 Parameter、返回值 ReturnValue 与说明文档。',
    slots: ['OID', 'name', 'type (MethodType)', 'expressions[]', 'documents[]', 'implementsConcept'],
    json: `{
  "OID": "MT.VS.TEMP_C",
  "name": "Convert Temperature to Celsius",
  "type": "Transformation",
  "expressions": [{
    "OID": "EXPR.TEMP_C",
    "context": "Python",
    "expression": "round((temp_f - 32) * 5 / 9, 1)",
    "parameters": [{ "OID": "P.TEMP_F", "name": "temp_f", "items": ["IT.RAW_VS.TEMP_F"] }]
  }]
}`
  },
  {
    id: 'WhereClause',
    layer: 'logic',
    inherits: 'GovernedElement',
    mixins: [],
    roleEn: 'Contextual filter (AND group)',
    roleZh: '上下文过滤子句 (AND 组)',
    descEn: 'Groups one or more Condition references using AND logic to define when a ValueList Item, Parameter, or Analysis applies. Multiple WhereClauses on applicableWhen combine with OR logic.',
    descZh: '使用 AND 逻辑组合一个或多个 Condition 引用，界定值级变量、参数或分析的适用情境。applicableWhen 中的多个 WhereClause 之间按 OR 逻辑组合。',
    slots: ['OID', 'name', 'conditions[]'],
    json: `{
  "OID": "WC.VS.SYSBP",
  "name": "VSTESTCD EQ SYSBP and VSSTAT NE NOT DONE",
  "conditions": ["COND.VSTESTCD.SYSBP", "COND.VSSTAT.DONE"]
}`
  },
  {
    id: 'Condition',
    layer: 'logic',
    inherits: 'GovernedElement',
    mixins: [],
    roleEn: 'Composable Boolean logic',
    roleZh: '可组合布尔条件',
    descEn: 'Defines reusable checks composed of RangeChecks (comparator + checkValues), nested child Conditions combined with AND/OR/NOT operators, or FormalExpressions.',
    descZh: '定义可复用的判断逻辑，可由 RangeCheck（比较符 + 检查值）、按 AND/OR/NOT 组合的嵌套子条件，或 FormalExpression 构成。',
    slots: ['OID', 'name', 'operator (AND/OR/NOT)', 'rangeChecks[]', 'conditions[]', 'expressions[]'],
    json: `{
  "OID": "COND.VSTESTCD.SYSBP",
  "operator": "AND",
  "rangeChecks": [{
    "item": "IT.VS.VSTESTCD",
    "comparator": "EQ",
    "checkValues": ["SYSBP"],
    "softHard": "Hard"
  }]
}`
  },
  {
    id: 'ReifiedConcept',
    layer: 'logic',
    inherits: 'GovernedElement',
    mixins: ['Versioned'],
    roleEn: 'Abstract Biomedical Concept',
    roleZh: '抽象生物医学概念',
    descEn: 'Represents an abstract canonical topic (such as Blood Pressure) with ConceptProperties, bridging how different raw, FHIR, or SDTM implementations express the exact same clinical meaning.',
    descZh: '表达抽象的规范临床主题（如血压）及其 ConceptProperty 属性，揭示不同原始表、FHIR 资源或 SDTM 变量如何表示同一个底层医学含义。',
    slots: ['OID', 'name', 'coding[]', 'properties[] (ConceptProperty)'],
    json: `{
  "OID": "BC.SYSTOLIC_BP",
  "name": "Systolic Blood Pressure",
  "coding": [{ "code": "C25298", "codeSystem": "NCIT" }],
  "properties": [
    { "OID": "BCP.RESULT", "name": "Result", "minOccurs": 1 },
    { "OID": "BCP.UNIT", "name": "Unit", "codeList": "CL.VSRESU" }
  ]
}`
  },
  {
    id: 'DataStructureDefinition',
    layer: 'cube',
    inherits: 'ItemGroup',
    mixins: ['IsProfile', 'IsODMStandard'],
    roleEn: 'SDMX analysis cube schema',
    roleZh: 'SDMX 分析数据立方体结构',
    descEn: 'Extends ItemGroup for multidimensional statistical and ARD workloads by classifying CubeComponents into Dimensions, Measures, and DataAttributes.',
    descZh: '继承自 ItemGroup，面向多维统计与 ARD 分析场景，将组件清晰划分为维度 (Dimension)、度量 (Measure) 与观测属性 (DataAttribute)。',
    slots: ['dimensions[]', 'measures[]', 'attributes[]', 'grouping (ComponentList)', 'evolvingStructure'],
    json: `{
  "OID": "DSD.ARD.VITAL_SUMMARY",
  "name": "Vital Signs Summary Cube",
  "type": "DataCube",
  "dimensions": ["DIM.TRT01A", "DIM.AVISIT", "DIM.PARAMCD"],
  "measures": ["MEAS.MEAN", "MEAS.SD", "MEAS.N"],
  "attributes": ["ATTR.UNIT"]
}`
  },
  {
    id: 'DataProduct',
    layer: 'cube',
    inherits: 'GovernedElement',
    mixins: ['Versioned'],
    roleEn: 'Governed DTA / API boundary',
    roleZh: '受治理的 DTA / 数据产品边界',
    descEn: 'Assembles input/output Dataflows, Datasets, API DataServices, lifecycleStatus, and accountable ownership (DPROD/DCAT) to formalize clinical data exchange contracts.',
    descZh: '整合输入/输出 Dataflow、Dataset、API DataService、生命周期状态与责任人（对齐 DPROD/DCAT），将临床数据交换契约工程化。',
    slots: ['OID', 'dataProductOwner', 'domain', 'lifecycleStatus', 'inputDataflow[]', 'outputDataflow[]', 'inputPort[]', 'outputPort[]'],
    json: `{
  "OID": "DP.CENTRAL_LAB_FEED",
  "name": "Central Lab DTA Feed",
  "domain": "Laboratory",
  "lifecycleStatus": "Deploy",
  "dataProductOwner": "ORG.LAB_VENDOR_A",
  "outputDataflow": [{ "OID": "DF.LAB_WEEKLY", "structure": "DSD.LAB_TRANSFER" }]
}`
  }
];

export const SLICE_SCENARIOS = [
  {
    id: 'sysbp',
    labelEn: 'SYSBP (122 mmHg, Completed)',
    labelZh: '收缩压 SYSBP (122 mmHg, 已采集)',
    row: { VSTESTCD: 'SYSBP', VSORRES: '122', VSORRESU: 'mmHg', VSSTAT: '' },
    conds: { cSysbp: true, cDiabp: false, cDone: true, cTemp: false },
    wcs: { wcSysbp: true, wcDiabp: false, wcTemp: false },
    matchedItem: 'IT.VS.VSORRES.BP',
    matchedLabelEn: 'Blood Pressure Result (numeric, 3 digits, unit mmHg)',
    matchedLabelZh: '血压结果值级定义（数值型，长度 3，单位 mmHg）',
    reasonEn: 'WC.SYSBP is TRUE (SYSBP AND not NOT DONE). Because applicableWhen combines ["WC.SYSBP", "WC.DIABP"] with OR, the Blood Pressure slice item activates.',
    reasonZh: 'WC.SYSBP 为真（VSTESTCD = SYSBP 且 VSSTAT ≠ NOT DONE）。由于 applicableWhen 对 ["WC.SYSBP", "WC.DIABP"] 取 OR，血压值级切片被激活。'
  },
  {
    id: 'diabp',
    labelEn: 'DIABP (78 mmHg, Completed)',
    labelZh: '舒张压 DIABP (78 mmHg, 已采集)',
    row: { VSTESTCD: 'DIABP', VSORRES: '78', VSORRESU: 'mmHg', VSSTAT: '' },
    conds: { cSysbp: false, cDiabp: true, cDone: true, cTemp: false },
    wcs: { wcSysbp: false, wcDiabp: true, wcTemp: false },
    matchedItem: 'IT.VS.VSORRES.BP',
    matchedLabelEn: 'Blood Pressure Result (numeric, 3 digits, unit mmHg)',
    matchedLabelZh: '血压结果值级定义（数值型，长度 3，单位 mmHg）',
    reasonEn: 'WC.DIABP is TRUE (DIABP AND not NOT DONE). Either WC.SYSBP or WC.DIABP satisfies the OR list on IT.VS.VSORRES.BP.',
    reasonZh: 'WC.DIABP 为真（VSTESTCD = DIABP 且 VSSTAT ≠ NOT DONE）。WC.SYSBP 或 WC.DIABP 任一满足即可触发 IT.VS.VSORRES.BP。'
  },
  {
    id: 'temp',
    labelEn: 'TEMP (36.8 C, Completed)',
    labelZh: '体温 TEMP (36.8 C, 已采集)',
    row: { VSTESTCD: 'TEMP', VSORRES: '36.8', VSORRESU: 'C', VSSTAT: '' },
    conds: { cSysbp: false, cDiabp: false, cDone: true, cTemp: true },
    wcs: { wcSysbp: false, wcDiabp: false, wcTemp: true },
    matchedItem: 'IT.VS.VSORRES.TEMP',
    matchedLabelEn: 'Body Temperature Result (float, 1 decimal digit, unit C/F)',
    matchedLabelZh: '体温结果值级定义（浮点型，1 位小数，单位 C/F）',
    reasonEn: 'WC.TEMP evaluates to TRUE (TEMP AND not NOT DONE), activating the dedicated temperature slice item with significantDigits: 1.',
    reasonZh: 'WC.TEMP 求值为真（VSTESTCD = TEMP 且 VSSTAT ≠ NOT DONE），激活带 1 位有效小数约束的体温切片定义。'
  },
  {
    id: 'notdone',
    labelEn: 'SYSBP (Missing, VSSTAT = NOT DONE)',
    labelZh: '收缩压 SYSBP (缺失, VSSTAT = NOT DONE)',
    row: { VSTESTCD: 'SYSBP', VSORRES: '', VSORRESU: '', VSSTAT: 'NOT DONE' },
    conds: { cSysbp: true, cDiabp: false, cDone: false, cTemp: false },
    wcs: { wcSysbp: false, wcDiabp: false, wcTemp: false },
    matchedItem: null,
    matchedLabelEn: 'Fallback to dataset-level VSORRES',
    matchedLabelZh: '回退至数据集级通用 VSORRES',
    reasonEn: 'Even though VSTESTCD = SYSBP is TRUE, COND.VSSTAT.DONE is FALSE. Because Conditions inside WC.SYSBP combine with AND, WC.SYSBP becomes FALSE and no numeric slice is enforced.',
    reasonZh: '虽然 VSTESTCD = SYSBP 为真，但 COND.VSSTAT.DONE 为假。由于 WhereClause 内部条件采用 AND 组合，WC.SYSBP 整体为假，不会误触发数值格式校验。'
  }
];

export const LINEAGE_STEPS = [
  {
    step: 1,
    nodeId: 'raw',
    titleEn: 'Raw EDC Capture (Source ItemGroup)',
    titleZh: '原始 EDC 采集表（源 ItemGroup）',
    badgeEn: 'Source',
    badgeZh: '源数据',
    descEn: 'The site investigator records systolic blood pressure in the raw EDC table RAW_VS (field BP_SYS) and unit in BP_UNIT. DDS models this source ItemGroup alongside the target so provenance stays machine-readable.',
    descZh: '研究中心研究者在原始 EDC 表 RAW_VS 中录入收缩压 (BP_SYS) 及单位 (BP_UNIT)。DDS 将源数据集与目标数据集一同建模，确保溯源信息全程机器可读。',
    json: `{
  "OID": "IT.RAW_VS.BP_SYS",
  "name": "BP_SYS",
  "dataType": "text",
  "origin": [{
    "type": "Collected",
    "source": "Investigator",
    "documents": [{ "OID": "DOC.ACRF", "leafID": "LF.ACRF", "pages": [14] }]
  }]
}`
  },
  {
    step: 2,
    nodeId: 'method',
    titleEn: 'Declarative Transformation (Method + FormalExpression)',
    titleZh: '声明式转换规则（Method + FormalExpression）',
    badgeEn: 'Logic',
    badgeZh: '转换逻辑',
    descEn: 'A reusable Method declares typed Parameters bound directly to source Item OIDs, an executable FormalExpression (e.g. Python, SQL, or SAS), and a typed ReturnValue.',
    descZh: '可复用的 Method 定义了直接绑定源变量 OID 的强类型 Parameter、可执行 FormalExpression（如 Python、SQL 或 SAS）以及类型化 ReturnValue。',
    json: `{
  "OID": "MT.VS.STD_BP_NUM",
  "name": "Parse and standardize systolic BP",
  "type": "Transformation",
  "expressions": [{
    "OID": "EXPR.STD_BP",
    "context": "SQL",
    "expression": "CASE WHEN bp_unit = 'kPa' THEN ROUND(CAST(bp_sys AS FLOAT) * 7.5006, 1) ELSE CAST(bp_sys AS FLOAT) END",
    "parameters": [
      { "OID": "P.BP_SYS", "name": "bp_sys", "items": ["IT.RAW_VS.BP_SYS"], "required": true },
      { "OID": "P.BP_UNIT", "name": "bp_unit", "items": ["IT.RAW_VS.BP_UNIT"], "required": true }
    ],
    "returnValue": { "OID": "RV.VSSTRESN", "dataType": "float" }
  }]
}`
  },
  {
    step: 3,
    nodeId: 'sdtm',
    titleEn: 'SDTM Target Variable (VS.VSSTRESN)',
    titleZh: 'SDTM 目标变量 (VS.VSSTRESN)',
    badgeEn: 'Tabulation',
    badgeZh: '标准化表',
    descEn: 'The standardized SDTM Item references MT.VS.STD_BP_NUM via method, records Origin.type = Derived, and points to its raw SourceItem so both pipelines and Define-XML generators know the exact lineage.',
    descZh: '标准 SDTM 变量通过 method 引用 MT.VS.STD_BP_NUM，声明 Origin.type = Derived 并指向原始 SourceItem，使自动化引擎与 Define-XML 生成器共享同一份血缘真相。',
    json: `{
  "OID": "IT.VS.VSSTRESN",
  "name": "VSSTRESN",
  "dataType": "float",
  "length": 8,
  "mandatory": false,
  "method": "MT.VS.STD_BP_NUM",
  "origin": [{
    "type": "Derived",
    "source": "Sponsor",
    "sourceItems": [{ "item": "IT.RAW_VS.BP_SYS" }, { "item": "IT.RAW_VS.BP_UNIT" }]
  }]
}`
  },
  {
    step: 4,
    nodeId: 'adam',
    titleEn: 'ADaM Analysis Variable & Provenance (ADVS.AVAL)',
    titleZh: 'ADaM 分析变量与完整追溯 (ADVS.AVAL)',
    badgeEn: 'Analysis',
    badgeZh: '分析层',
    descEn: 'Downstream ADaM items link back to SDTM VS.VSSTRESN via Origin.type = Predecessor and Governed.wasDerivedFrom (prov:wasDerivedFrom), completing end-to-end regulatory traceability.',
    descZh: '下游 ADaM 变量通过 Origin.type = Predecessor 与 Governed.wasDerivedFrom（映射至 prov:wasDerivedFrom）指向 SDTM VS.VSSTRESN，形成端到端监管级可追溯闭环。',
    json: `{
  "OID": "IT.ADVS.AVAL",
  "name": "AVAL",
  "dataType": "float",
  "wasDerivedFrom": "IT.VS.VSSTRESN",
  "origin": [{
    "type": "Predecessor",
    "source": "Sponsor",
    "sourceItems": [{ "item": "IT.VS.VSSTRESN" }]
  }]
}`
  }
];

export const PROFILE_RULES = [
  {
    id: 'pruneCube',
    defaultOn: true,
    valid: true,
    labelEn: 'Prohibit analyses, dataProducts & displays (max_cardinality: 0)',
    labelZh: '禁用 analyses、dataProducts 与 displays (max_cardinality: 0)',
    ruleTag: 'R6 Reachability',
    yaml: `  MetaDataVersion:
    slot_usage:
      analyses:     { maximum_cardinality: 0 }
      dataProducts: { maximum_cardinality: 0 }
      displays:     { maximum_cardinality: 0 }`,
    schemaEffectEn: 'Drops 20+ SDMX DataCube, DataProduct, and Display classes from the resolved snapshot.',
    schemaEffectZh: '从解析快照中自动剪枝 20 余个 SDMX 数据立方体、DataProduct 与 Display 类。'
  },
  {
    id: 'oidPattern',
    defaultOn: true,
    valid: true,
    labelEn: 'Enforce CDISC OID patterns (^(IG|VL)\\..+ and ^IT\\..+)',
    labelZh: '强制 CDISC OID 命名正则 (^(IG|VL)\\..+ 与 ^IT\\..+)',
    ruleTag: 'R5 Tightening',
    yaml: `  ItemGroup:
    slot_usage:
      OID: { required: true, pattern: "^(IG|VL)\\\\..+" }
  Item:
    slot_usage:
      OID: { required: true, pattern: "^IT\\\\..+" }`,
    schemaEffectEn: 'Requires OID on every dataset/value-list group and variable, matching regulatory prefixes.',
    schemaEffectZh: '要求每个数据集/值级切片和变量必须具备符合监管前缀规范的 OID。'
  },
  {
    id: 'subsetEnum',
    defaultOn: true,
    valid: true,
    labelEn: 'Narrow Origin.type to DefineOriginType subset enum',
    labelZh: '将 Origin.type 收窄为 DefineOriginType 子集枚举',
    ruleTag: 'R2 / R5 Subset Enum',
    yaml: `  Origin:
    slot_usage:
      type: { required: true, range: DefineOriginType }
      source: { required: true }`,
    schemaEffectEn: 'Excludes "Not Available" and "Other" while preserving NCIT meaning URIs verbatim.',
    schemaEffectZh: '剔除 "Not Available" 与 "Other"，同时原样保留其余 5 个枚举值的 NCIT meaning URI。'
  },
  {
    id: 'collapseUnion',
    defaultOn: true,
    valid: true,
    labelEn: 'Collapse ItemGroup.purpose any_of union to plain string',
    labelZh: '将 ItemGroup.purpose 的 any_of 联合类型收束为 string',
    ruleTag: 'R5 Range Narrowing',
    yaml: `  ItemGroup:
    slot_usage:
      purpose:   { range: string }
      structure: { range: string }`,
    schemaEffectEn: 'Removes serialization ambiguity so all Define-XML producers emit plain text strings.',
    schemaEffectZh: '消除序列化二义性，确保所有 Define-XML 生成器统一输出纯字符串。'
  },
  {
    id: 'declaredExt',
    defaultOn: false,
    valid: true,
    labelEn: 'Add declared namespaced extension (ddsp:acrfRenderingHint)',
    labelZh: '添加声明式独立命名空间扩展 (ddsp:acrfRenderingHint)',
    ruleTag: 'Section 5 Extension',
    yaml: `  Item:
    attributes:
      acrfRenderingHint:
        slot_uri: ddsp:acrfRenderingHint
        annotations:
          dds.profile.extension: true`,
    schemaEffectEn: 'Permitted: carries dds.profile.extension: true outside dds: namespace; stripping it leaves a valid base DDS document.',
    schemaEffectZh: '允许：声明 dds.profile.extension: true 且位于非 dds: 命名空间；剥离后仍完全符合基础 DDS 模型。'
  },
  {
    id: 'illegalLoosen',
    defaultOn: false,
    valid: false,
    labelEn: 'Try illegal loosening: make Item.dataType optional (required: false)',
    labelZh: '尝试非法放宽：将必填的 Item.dataType 改为可选 (required: false)',
    ruleTag: 'R5 Violation',
    yaml: `  Item:
    slot_usage:
      dataType:
        required: false   # ILLEGAL: base model sets required: true`,
    schemaEffectEn: 'REJECTED by R5 tightening check: a profile can never loosen a required base slot to optional.',
    schemaEffectZh: '被 R5 收紧校验直接拒绝：Profile 绝不能将基础模型中的必填槽位放宽为可选。'
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    qEn: 'Which class serves as the default tree_root container of a DDS instance document?',
    qZh: '在基础 DDS 模型中，哪一个类是默认的文档根节点 (tree_root: true)？',
    optionsEn: ['ItemGroup', 'MetaDataVersion', 'DataProduct', 'StudyMetadata'],
    optionsZh: ['ItemGroup', 'MetaDataVersion', 'DataProduct', 'StudyMetadata'],
    answer: 1,
    expEn: 'MetaDataVersion is marked tree_root: true in model/dds.yaml. It mixes in ODMFileMetadata and StudyMetadata and contains itemGroups, codeLists, methods, whereClauses, and standards.',
    expZh: 'MetaDataVersion 在 model/dds.yaml 中声明为 tree_root: true，混入了 ODMFileMetadata 与 StudyMetadata，并包含 itemGroups、codeLists、methods、whereClauses 等全部顶层集合。'
  },
  {
    id: 'q2',
    qEn: 'An Item defines applicableWhen: ["WC.SYSBP", "WC.DIABP"], and WC.SYSBP contains two Conditions. How is this evaluated?',
    qZh: '某 Item 设置了 applicableWhen: ["WC.SYSBP", "WC.DIABP"]，且 WC.SYSBP 内含两个 Condition。求值逻辑是什么？',
    optionsEn: [
      'Both WhereClauses must match (AND), while conditions inside a WhereClause use OR.',
      'Either WhereClause may match (OR), while all conditions inside a WhereClause must match (AND).',
      'All WhereClauses and all conditions are combined with OR.',
      'Only the first WhereClause in the array is evaluated.'
    ],
    optionsZh: [
      '两个 WhereClause 必须同时满足 (AND)，每个 WhereClause 内部条件取 OR。',
      '两个 WhereClause 满足其一即可 (OR)，每个 WhereClause 内部的所有条件必须同时满足 (AND)。',
      '所有 WhereClause 与所有条件全部按 OR 组合。',
      '系统仅计算数组中的第一个 WhereClause。'
    ],
    answer: 1,
    expEn: 'In model/dds.yaml, applicableWhen combines multiple WhereClauses with OR logic, whereas conditions inside each WhereClause are combined with AND logic.',
    expZh: '根据 model/dds.yaml 规范，applicableWhen 中的多个 WhereClause 之间是 OR 逻辑，而每个 WhereClause 内部的多个 Condition 之间是 AND 逻辑。'
  },
  {
    id: 'q3',
    qEn: 'How does DDS represent Define-XML value-level metadata (ValueLists) for a variable like VSORRES?',
    qZh: 'DDS 如何为 VSORRES 等变量表达类似 Define-XML 的值级元数据 (ValueList)？',
    optionsEn: [
      'By creating a separate top-level DataProduct class for each test code.',
      'By nesting child ItemGroups of type ValueList inside ItemGroup.slices, linked via wasDerivedFrom.',
      'By adding duplicate columns with the same name directly inside ItemGroup.items.',
      'Value-level metadata is not supported in DDS.'
    ],
    optionsZh: [
      '为每个检测项单独创建一个顶层 DataProduct 类。',
      '在 ItemGroup.slices 中嵌套 type 为 ValueList 的子 ItemGroup，并通过 wasDerivedFrom 关联父变量。',
      '直接在 ItemGroup.items 中重复添加多个同名列。',
      'DDS 不支持值级元数据。'
    ],
    answer: 1,
    expEn: 'ItemGroup.slices recursively holds subset ItemGroups of type: ValueList (typically OID prefix VL.), linked back to the parent variable via wasDerivedFrom.',
    expZh: 'ItemGroup.slices 递归承载 type 为 ValueList 的子 ItemGroup（通常采用 VL. 前缀 OID），并通过 wasDerivedFrom 指向对应的父变量。'
  },
  {
    id: 'q4',
    qEn: 'Why does DDS use a copy-and-link versioning architecture instead of live inheritance between study versions?',
    qZh: '为什么 DDS 采用“复制并链接 (Copy-and-Link)”版本架构，而不是研究版本间的实时继承？',
    optionsEn: [
      'Because JSON files cannot contain string references.',
      'To minimize disk storage above all else.',
      'So each submitted MetaDataVersion is a complete, immutable snapshot immune to upstream cascade failures, while preserving clear wasDerivedFrom lineage.',
      'Because LinkML does not support class inheritance.'
    ],
    optionsZh: [
      '因为 JSON 文件无法保存字符串引用。',
      '为了不惜一切代价最小化磁盘存储空间。',
      '确保每次监管递交的 MetaDataVersion 都是完整、不可变的自包含快照，免受上游变更级联破坏，同时保留清晰的 wasDerivedFrom 血缘链。',
      '因为 LinkML 语法不支持类继承。'
    ],
    answer: 2,
    expEn: 'As documented in docs/Versioning.md, copy-and-link guarantees regulatory reproducibility forever: standards updates never break previously submitted studies.',
    expZh: '正如 docs/Versioning.md 所述，复制并链接确保了临床递交“永久可重现”的监管要求：上游标准升级绝不会破坏历史已锁定或已递交的研究。'
  },
  {
    id: 'q5',
    qEn: 'Which operation is FORBIDDEN inside a DDS Profile (DDS-P) differential?',
    qZh: '在编写 DDS Profile (DDS-P) 的 Differential 文件时，哪一项操作是被严格禁止的？',
    optionsEn: [
      'Setting maximum_cardinality: 0 on an optional base slot such as MetaDataVersion.displays.',
      'Making an optional base slot required (required: true).',
      'Narrowing Origin.type to a subset enum that preserves each value meaning URI.',
      'Changing a required base slot to optional (required: false) or adding a new permissible value to a base enum.'
    ],
    optionsZh: [
      '对可选基础槽位（如 MetaDataVersion.displays）设置 maximum_cardinality: 0 以禁用它。',
      '将基础模型中的可选槽位收紧为必填 (required: true)。',
      '将 Origin.type 收窄为保留原有 meaning URI 的子集枚举。',
      '将基础模型中的必填槽位改为可选 (required: false)，或向基础枚举新增未定义的取值。'
    ],
    answer: 3,
    expEn: 'Profiles follow the subset-plus-extensions rule: they may only tighten base constraints. Loosening required to optional or inventing new values in a base enum fails R5 resolution.',
    expZh: 'Profile 严格遵循“子集 + 扩展”法则，只允许收紧约束。将必填放宽为可选，或在基础枚举中擅自新增取值，都会触发 R5 校验报错。'
  },
  {
    id: 'q6',
    qEn: 'What makes a DDS Profile extension valid under the Profiling Specification?',
    qZh: '根据 DDS Profiling 规范，满足什么条件的 Profile 扩展才是合规的？',
    optionsEn: [
      'It is declared in the dds: namespace so base consumers treat it as core.',
      'It carries dds.profile.extension: true, uses the profile own namespace URI, and removing all extension slots still leaves a base-valid DDS document.',
      'It is added by hand-editing snapshot.yaml after resolution.',
      'It repurposes the IsProfile.profile slot to store custom JSON objects.'
    ],
    optionsZh: [
      '必须定义在 dds: 命名空间下，以便基础解析器将其视为核心字段。',
      '携带 dds.profile.extension: true 注解，使用 Profile 独立命名空间 URI，且剥离全部扩展后实例仍能通过基础 DDS 模型校验。',
      '在解析完成后直接手动编辑 snapshot.yaml 添加该字段。',
      '复用 IsProfile.profile 槽位来存放自定义 JSON 对象。'
    ],
    answer: 1,
    expEn: 'Section 5 mandates three rules for extensions: declare with dds.profile.extension: true, namespace under the profile prefix (never dds:), and keep the base model reachable when extensions are stripped.',
    expZh: '规范第 5 节明确了扩展三原则：显式标注 dds.profile.extension: true、使用 Profile 自有命名空间（严禁占用 dds:）、并且剥离扩展后仍可完整通过基础模型校验。'
  }
];

export const CLI_COMMANDS = [
  {
    id: 'validate',
    labelEn: 'Validate DDS LinkML schema & YAML syntax',
    labelZh: '校验 DDS LinkML 模型与 YAML 语法',
    cmd: 'make check-syntax && make validate && make linkml-lint'
  },
  {
    id: 'schema',
    labelEn: 'Generate base DDS JSON Schema & Pydantic models',
    labelZh: '生成基础 DDS JSON Schema 与 Pydantic 模型',
    cmd: 'make generate-json-schema && make generate-pydantic'
  },
  {
    id: 'snapshot',
    labelEn: 'Resolve a DDS Profile differential into a deterministic snapshot',
    labelZh: '将 Profile Differential 解析为确定性 Snapshot',
    cmd: 'python profiles/dds_profile_snapshot.py --base model/dds.yaml --differential profiles/Define-XML/profile.yaml --output profiles/Define-XML/snapshot.yaml'
  },
  {
    id: 'profileSchema',
    labelEn: 'Generate a closed JSON Schema contract from the resolved snapshot',
    labelZh: '从解析后的 Snapshot 生成封闭式 JSON Schema 契约',
    cmd: 'gen-json-schema --closed --top-class MetaDataVersion profiles/Define-XML/snapshot.yaml > profiles/Define-XML/define-xml.schema.json'
  }
];
