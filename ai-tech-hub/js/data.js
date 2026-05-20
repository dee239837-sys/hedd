// 数据模块 - 提供所有板块的模拟数据

// AI 技术汇总数据
const techSummaryData = [
    {
        id: 1,
        tag: '大语言模型',
        title: 'GPT-5 架构升级：多模态推理能力突破',
        desc: 'OpenAI 发布新一代模型架构，实现文本、图像、音频的统一推理，在复杂逻辑推理任务上准确率达到 92%。',
        date: '2026-05-20',
        views: 15420,
        discussions: 342
    },
    {
        id: 2,
        tag: '机器学习',
        title: '联邦学习新范式：跨设备隐私保护训练',
        desc: 'Google 提出新型联邦学习框架，在保持数据隐私的同时，实现跨百万设备的高效模型协同训练。',
        date: '2026-05-19',
        views: 8930,
        discussions: 186
    },
    {
        id: 3,
        tag: '深度学习',
        title: 'Transformer 架构优化：线性注意力机制',
        desc: '研究人员提出线性复杂度注意力机制，将 Transformer 的推理速度提升 3 倍，内存占用降低 60%。',
        date: '2026-05-18',
        views: 12100,
        discussions: 256
    },
    {
        id: 4,
        tag: '计算机视觉',
        title: '实时 3D 场景重建：NeRF 技术商业化落地',
        desc: '基于神经辐射场的实时 3D 重建技术已应用于电商、游戏、建筑等领域，渲染速度达到 60fps。',
        date: '2026-05-17',
        views: 9870,
        discussions: 198
    },
    {
        id: 5,
        tag: '自然语言处理',
        title: '多语言大模型：支持 100+ 语言的统一架构',
        desc: 'Meta 发布支持全球 100 多种语言的统一 NLP 模型，在低资源语言上的表现提升 40%。',
        date: '2026-05-16',
        views: 11200,
        discussions: 278
    },
    {
        id: 6,
        tag: '强化学习',
        title: '机器人控制新突破：Sim-to-Real 零样本迁移',
        desc: 'DeepMind 实现强化学习策略从仿真环境到真实机器人的零样本迁移，大幅降低训练成本。',
        date: '2026-05-15',
        views: 10500,
        discussions: 221
    }
];

// AI 图谱数据
const aiMapData = {
    level1: ['PyTorch', 'TensorFlow', 'CUDA', 'TPU', 'GPU 集群', '分布式训练'],
    level2: ['GPT 系列', 'LLaMA', 'Claude', 'Gemini', '多模态模型', '视觉语言模型'],
    level3: ['LangChain', 'AutoGen', 'CrewAI', '智能体框架', '工具调用', 'RAG 系统'],
    level4: ['智能客服', '代码生成', '内容创作', '医疗诊断', '金融分析', '自动驾驶']
};

// 多智能体编排数据
const multiAgentData = [
    {
        id: 1,
        icon: '🎯',
        name: '任务规划器',
        role: '负责分解复杂任务，制定执行策略',
        status: '运行中'
    },
    {
        id: 2,
        icon: '🔍',
        name: '信息检索器',
        role: '从多源获取数据，验证信息准确性',
        status: '运行中'
    },
    {
        id: 3,
        icon: '💻',
        name: '代码执行器',
        role: '编写、测试和部署代码逻辑',
        status: '运行中'
    },
    {
        id: 4,
        icon: '📊',
        name: '数据分析器',
        role: '处理结构化数据，生成可视化报告',
        status: '运行中'
    },
    {
        id: 5,
        icon: '🎨',
        name: '内容生成器',
        role: '创建文本、图像、视频等多模态内容',
        status: '运行中'
    },
    {
        id: 6,
        icon: '🔒',
        name: '安全审计器',
        role: '监控输出质量，确保合规与安全',
        status: '运行中'
    },
    {
        id: 7,
        icon: '🔄',
        name: '流程协调器',
        role: '管理智能体间通信与任务流转',
        status: '运行中'
    },
    {
        id: 8,
        icon: '📝',
        name: '文档整理器',
        role: '汇总输出成果，生成结构化文档',
        status: '运行中'
    }
];

// AI 前沿发展时间线数据
const frontierData = [
    {
        date: '2026-05-20',
        title: 'AGI 里程碑：模型通过图灵测试进阶版',
        desc: '最新大语言模型在盲测中达到人类专家水平的对话能力，被业界视为 AGI 发展的重要里程碑。'
    },
    {
        date: '2026-05-15',
        title: '量子机器学习首次实现实用化',
        desc: 'IBM 与 Google 合作，在量子计算机上成功运行机器学习算法，特定任务速度提升 1000 倍。'
    },
    {
        date: '2026-05-10',
        title: '脑机接口 + AI：意念控制成为现实',
        desc: 'Neuralink 结合 AI 解码算法，实现高精度意念控制外部设备，瘫痪患者可操作电脑和手机。'
    },
    {
        date: '2026-05-05',
        title: 'AI 科学家：自主发现新材料',
        desc: 'DeepMind 的 AI 系统在无人类干预下，独立发现 3 种具有超导潜力的新型材料结构。'
    },
    {
        date: '2026-04-28',
        title: '具身智能突破：机器人掌握精细操作',
        desc: 'Figure AI 发布新一代人形机器人，可完成穿针引线、装配精密零件等高精度任务。'
    },
    {
        date: '2026-04-20',
        title: 'AI 编程助手：自主完成完整项目',
        desc: ' Devin 等 AI 编程助手可独立完成从需求分析到部署的完整软件项目，代码质量达高级工程师水平。'
    }
];

// 落地业务场景数据
const scenarioData = [
    {
        id: 1,
        icon: '🏥',
        tag: '医疗健康',
        title: 'AI 辅助诊断系统',
        desc: '基于多模态大模型的医疗影像分析系统，在肺癌早期筛查中准确率达到 96.5%，已在 200+ 医院部署。',
        efficiency: '96.5%',
        coverage: '200+',
        roi: '3.2x'
    },
    {
        id: 2,
        icon: '🏦',
        tag: '金融科技',
        title: '智能风控与反欺诈',
        desc: '利用图神经网络和时序模型，实时识别异常交易，欺诈检测准确率提升 45%，误报率降低 60%。',
        efficiency: '45%',
        coverage: '50M+',
        roi: '5.1x'
    },
    {
        id: 3,
        icon: '🏭',
        tag: '智能制造',
        title: '工业质检自动化',
        desc: '基于计算机视觉的缺陷检测系统，检测速度提升 10 倍，漏检率降至 0.01%，年节省成本超千万。',
        efficiency: '10x',
        coverage: '500+',
        roi: '4.8x'
    },
    {
        id: 4,
        icon: '🛒',
        tag: '零售电商',
        title: '个性化推荐引擎',
        desc: '深度学习推荐系统实现千人千面，点击率提升 35%，转化率提升 28%，GMV 增长 22%。',
        efficiency: '35%',
        coverage: '100M+',
        roi: '6.5x'
    },
    {
        id: 5,
        icon: '🎓',
        tag: '教育培训',
        title: 'AI 自适应学习平台',
        desc: '根据学生能力动态调整教学内容，学习效率提升 40%，完课率从 30% 提升至 75%。',
        efficiency: '40%',
        coverage: '10M+',
        roi: '2.8x'
    },
    {
        id: 6,
        icon: '🚗',
        tag: '自动驾驶',
        title: 'L4 级自动驾驶出租车',
        desc: 'Waymo 和百度 Apollo 在多个城市开展无人出租车商业化运营，累计安全行驶超 1000 万公里。',
        efficiency: '1000万km',
        coverage: '15 城',
        roi: '3.5x'
    }
];

// 每日排名主题数据
function generateDailyRankings() {
    const topics = [
        {
            title: 'GPT-5 多模态能力全面评测',
            desc: '新一代模型在文本、图像、音频统一处理上的表现分析',
            heat: 98500,
            discussions: 4520
        },
        {
            title: 'AI 智能体自主编程实战',
            desc: 'Devin 等 AI 编程助手独立完成完整项目的案例分析',
            heat: 87200,
            discussions: 3890
        },
        {
            title: '多智能体协作框架对比',
            desc: 'LangChain vs AutoGen vs CrewAI 在多智能体场景下的优劣分析',
            heat: 76300,
            discussions: 3210
        },
        {
            title: '量子机器学习突破',
            desc: '量子计算与 AI 结合的最新进展，特定任务加速 1000 倍',
            heat: 68900,
            discussions: 2870
        },
        {
            title: '具身智能：机器人精细操作',
            desc: 'Figure AI 新一代人形机器人展示高精度操作能力',
            heat: 62100,
            discussions: 2560
        },
        {
            title: '联邦学习隐私保护新方案',
            desc: '跨设备协同训练中的数据隐私保护技术解析',
            heat: 55400,
            discussions: 2180
        },
        {
            title: 'AI 医疗诊断商业化进展',
            desc: '多模态大模型在医疗影像分析中的落地应用与效果评估',
            heat: 48700,
            discussions: 1920
        },
        {
            title: '大模型推理优化技术',
            desc: '线性注意力机制带来的 3 倍推理加速与 60% 内存优化',
            heat: 42300,
            discussions: 1680
        },
        {
            title: '脑机接口 + AI 融合应用',
            desc: 'Neuralink 结合 AI 实现高精度意念控制技术突破',
            heat: 38900,
            discussions: 1450
        },
        {
            title: 'AI 自主发现新材料',
            desc: 'DeepMind AI 系统独立发现 3 种超导潜力新材料结构',
            heat: 35200,
            discussions: 1280
        }
    ];
    
    return topics.map((topic, index) => ({
        ...topic,
        rank: index + 1,
        influence: Math.round(topic.heat * 0.8 + Math.random() * 5000),
        trend: index < 3 ? '上升' : index < 7 ? '持平' : '下降'
    }));
}
