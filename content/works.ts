export type Category = "app" | "system" | "aigc" | "motion";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "app", label: "App 与产品" },
  { id: "system", label: "设计系统" },
  { id: "aigc", label: "AIGC" },
  { id: "motion", label: "动效与 AI Coding" },
];

type Figure = { src: string; alt: string; caption: string };

export type Work = {
  slug: string;
  title: string;
  client: string;
  period: string;
  role: string;
  kind: string;
  categories: Category[];
  summary: string;
  highlight: string;
  featured?: number;
  cover: string;
  coverAlt: string;
  results: { value: string; label: string }[];
  sections: { title: string; body: string[]; image?: Figure }[];
};

export const works: Work[] = [
  {
    slug: "reading-themes",
    title: "多主题风格 A/B 实验",
    client: "点点穿书",
    period: "2026",
    role: "UI 设计师",
    kind: "App 主题 · 数据实验",
    categories: ["app", "system"],
    summary: "给书籍外的全部页面做了两套新主题，和默认的浅黄一起分流实验，看主题会不会影响阅读和付费。",
    highlight: "两套新主题覆盖书籍外全部页面，面向安卓新用户分流验证",
    featured: 2,
    cover: "/works/reading-themes/cover.jpg",
    coverAlt: "三块不同色调的玻璃阅读界面并排悬浮",
    results: [
      { value: "70%", label: "浅黄默认主题，作为对照组" },
      { value: "15%", label: "黄黑深色，付费收入基本持平" },
      { value: "15%", label: "浅粉，本轮付费偏弱，暂不扩量" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "点点穿书分为书籍内和书籍外。书籍内强调视觉表现，很多书已经有定制风格，统一换肤成本高、收益有限，所以这次只改书籍外：书城、详情、会员入口、设置和各类弹窗。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "我选同一本书走了两遍。第一遍跑通阅读主线：从书城找书、进详情，到开始阅读、退出后续读，重点看用户能不能快速找到续读入口。",
          "第二遍沿同一条路线检查登录前后、会员入口和各类弹窗，补齐书籍外容易漏掉的页面状态。开发前用这条路线梳理页面，实现后再沿原路走查，检查主题有没有漏改。",
        ],
        image: {
          src: "/works/reading-themes/01.jpg",
          alt: "沿阅读主线排开的一串页面卡片",
          caption: "同一条路线贯穿开发和验收：书城、详情、阅读、续读",
        },
      },
      {
        title: "结果",
        body: [
          "9 月 10 日起面向安卓新用户开量，三组同步优化了续读、下拉刷新和点击反馈，实验期间不能自行切换主题。",
          "黄黑深色组付费收入基本持平，人均阅读时长略降；浅粉组付费表现偏弱。结论是保留浅黄为默认，下一步开放深浅切换，观察用户主动开启、持续使用和切回的情况。",
        ],
        image: {
          src: "/works/reading-themes/02.jpg",
          alt: "三组高低不同的玻璃柱",
          caption: "浅黄 70%、黄黑深色 15%、浅粉 15% 三组分流",
        },
      },
    ],
  },
  {
    slug: "bear-motion",
    title: "点点熊 IP 插画与动效",
    client: "点点穿书",
    period: "2026",
    role: "UI 设计师",
    kind: "IP 插画 · 动效 · AI Coding",
    categories: ["aigc", "motion"],
    summary: "把点点熊的造型和比例写进 Skill，插画直接调用；广告和提示里的小熊动效，先用 AI Coding 做成能播放的小样，再和前端一起定节奏。",
    highlight: "小熊骑鲸鱼跃出水面，先做成能播放的样例再定节奏",
    featured: 3,
    cover: "/works/bear-motion/cover.jpg",
    coverAlt: "一条玻璃质感的鲸鱼跃出水面",
    results: [
      { value: "2 种", label: "插画风格：质感 3D 和描边 2D" },
      { value: "20 帧", label: "奔跑小熊序列帧" },
      { value: "4 秒", label: "趴姿眨眼的 Toast 循环动效" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "点点熊是点点穿书的 IP 形象，广告、提示和活动里都要用。插画和动效需求多、改得勤，每次从头画，形象容易走样，动效节奏也要反复对。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "插画方面，我把小熊无脖子、头身一体的结构，各角度的比例和品牌色写进 Skill，分质感 3D 和描边 2D 两种风格。下次做插画，只需说明这次画什么动作、放在画面哪里。",
          "动效方面，我用 AI Coding 把小熊骑鲸鱼跃出水面的动作做成可播放的样例，和前端一起看跃起是不是太快、在哪儿停一下更合适。",
        ],
        image: {
          src: "/works/bear-motion/01.jpg",
          alt: "一条弧线上排开的几个关键姿态",
          caption: "先做成能播放的样例，再和前端一起调跃起和停顿",
        },
      },
      {
        title: "结果",
        body: [
          "广告体验优化和 Toast 提示里的小熊动效都按这个流程出稿：先看小样再调参数，形象在不同场景里保持一致。",
        ],
        image: {
          src: "/works/bear-motion/02.jpg",
          alt: "手机屏幕上方浮着一个圆润的提示气泡",
          caption: "Toast 提示：趴姿眨眼，4 秒循环",
        },
      },
    ],
  },
  {
    slug: "ops-assets",
    title: "运营素材 Skill：头像框与称号",
    client: "点点穿书",
    period: "2026",
    role: "UI 设计师",
    kind: "AIGC · 运营设计规范",
    categories: ["aigc", "system"],
    summary: "把头像框和称号的制作规则写成 Skill：换一个活动主题，按同一套规则生成、检查和导出。",
    highlight: "700×700 透明画板，缩到 70px 也要看得清",
    cover: "/works/ops-assets/cover.jpg",
    coverAlt: "珍珠和玻璃材质的圆形头像框与横向称号牌",
    results: [
      { value: "700×700", label: "头像框透明画板，中央留出头像位" },
      { value: "70px", label: "头像框的最小展示尺寸，出图前检查" },
      { value: "52×20", label: "称号的最小展示基准" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "活动和装扮上新频繁，头像框、称号每次都要重新出图。尺寸、留白和导出规则靠口头传，换一个人做就容易出错，比如装饰压住头像，或者缩小后看不清字。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "我把规则写进 Skill。头像框用同心的骨架安排装饰，中央留出头像禁入区，检查实际头像有没有被遮挡、装饰有没有外漏。",
          "称号以 52×20 的最小展示尺寸为基准，管理文字的主次，再同比例导出高清透明图；同一个主题可以出几个方案放在一起比较。",
        ],
      },
      {
        title: "结果",
        body: [
          "换一个活动主题时，只需说明主题和元素，Skill 按同一套规则出图，再按 70px 和 52×20 的实际展示尺寸检查，减少返工。",
        ],
      },
    ],
  },
  {
    slug: "baike-search",
    title: "百科国际站搜索框动效",
    client: "百度百科",
    period: "2026 Q1",
    role: "设计主导",
    kind: "动效 · AI Coding",
    categories: ["motion"],
    summary: "MVP 版本的首页注意力流失、搜索转化受阻。我设计了一套轻量动效引导视线，并用 AI Coding 直接交付可运行的前端代码。",
    highlight: "动效落地从 4 个工作日缩到 1 个",
    cover: "/works/baike-search/cover.jpg",
    coverAlt: "发光的玻璃搜索框和半透明的地球",
    results: [
      { value: "4→1 天", label: "动效落地周期" },
      { value: "-80%", label: "跨团队沟通成本" },
      { value: "90%+", label: "前端工作量减少" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "百科国际站 MVP 版本的首页，用户注意力容易流失，搜索转化受阻。这是一个高优先级的紧急需求，需要很快上线。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "我设计了非侵入式的轻量动效，引导用户把视线聚焦到核心搜索入口，同时不干扰产品的核心功能。",
          "实现上采用 AI Coding 全链路工作流，直接交付可运行的前端代码，跳过传统流程里的冗余环节；之后做多场景兼容性验证，跟进到研发上线，设计预期 100% 还原。",
        ],
      },
      {
        title: "结果",
        body: [
          "动效落地周期从 4 个工作日缩到 1 个，效率整体提升 75%；跨团队沟通成本降低 80%，前端工作量减少 90% 以上。",
        ],
      },
    ],
  },
  {
    slug: "ai-drama-tool",
    title: "AI 短剧创作工具",
    client: "百度",
    period: "2025 Q4",
    role: "全链路设计主导",
    kind: "AI 工具 · 视觉体系 · 动效",
    categories: ["app", "aigc", "motion"],
    summary: "围绕提升平台短剧产能，主导创作工具的体验升级：首页视效焕新、AI Coding 加载动效，以及打通设计和研发的 Token 化设计语言。",
    highlight: "平台短剧生产总量提升 217%",
    featured: 1,
    cover: "/works/ai-drama-tool/cover.jpg",
    coverAlt: "悬浮的玻璃胶片分镜和播放按钮",
    results: [
      { value: "+217%", label: "平台短剧生产总量" },
      { value: "-65.7%", label: "视频生成页跳出率" },
      { value: "+42.9%", label: "创作完成率" },
      { value: "78.6%", label: "动效研发周期提效" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "平台的核心目标是提升短剧产能。创作者从写剧本到生成视频步骤多，视频生成又要等很久，这一步最容易流失。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "我主动发起首页视效焕新，为两种创作模式做了有区分的视觉体系，降低用户的创作认知成本。",
          "针对视频生成的长时间等待，沉淀了 AI Coding 动效标准化工作流，自研的加载动效覆盖 14 个高频场景；同时搭建设计语言 Token 化体系，打通设计和研发的底层语言，适配跨平台融合。",
        ],
        image: {
          src: "/works/ai-drama-tool/01.jpg",
          alt: "两组不同色调的玻璃面板，分别代表两种创作模式",
          caption: "两种创作模式，两套有区分的首页视效",
        },
      },
      {
        title: "结果",
        body: [
          "平台短剧生产总量提升 217%，视频生成页跳出率下降 65.7%，创作完成率提升 42.9%，动效研发周期提效 78.6%。",
        ],
        image: {
          src: "/works/ai-drama-tool/02.jpg",
          alt: "发光的环形进度和流动的光点",
          caption: "视频生成时的加载动效，覆盖 14 个高频场景",
        },
      },
    ],
  },
  {
    slug: "car-ranking",
    title: "有驾汽车榜单视觉体系重构",
    client: "百度有驾",
    period: "2025 Q2",
    role: "核心设计主导",
    kind: "设计系统 · AIGC 图标 · 微动效",
    categories: ["system", "aigc"],
    summary: "移动端榜单品质不足、PC 端没有榜单、运营产能跟不上。我主导了这个设计自驱的专项，结合 AIGC 提效，重构了全端的榜单视觉体系。",
    highlight: "热点榜单设计周期从 2 天压缩到 4 小时",
    cover: "/works/car-ranking/cover.jpg",
    coverAlt: "玻璃领奖台上的小汽车和悬浮的榜单徽章",
    results: [
      { value: "+4.35%", label: "移动端榜单 PV" },
      { value: "+65%", label: "榜单设计效率" },
      { value: "2 天→4 小时", label: "热点榜单设计周期" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "有驾的汽车榜单在移动端品质不足，PC 端没有对应的场景，运营要做的热点榜单又多又急，设计产能跟不上。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "基于用户的任务模型拆解两条赛道的榜单场景，搭建五层模块化设计框架，全端通用，模块可以复用。",
          "主导 AIGC 图标生产体系落地，制定标准化的 prompt 模板；再搭一套轻量化微动效体系，联动跨团队全量上线：移动端焕新，PC 端榜单从 0 到 1 搭起来。",
        ],
      },
      {
        title: "结果",
        body: [
          "移动端榜单 PV 提升 4.35%，榜单设计效率提升 65%，热点榜单设计周期从 2 天压缩到 4 小时，平台有了自己的一套榜单设计语言。",
        ],
      },
    ],
  },
  {
    slug: "edu-agent",
    title: "教育智能体 BOT 人格化升级",
    client: "百度",
    period: "2024 Q2",
    role: "项目设计主导",
    kind: "AI 产品 · 数字人 · 设计规范",
    categories: ["app", "aigc"],
    summary: "教育智能体像机器人一样冰冷，用户不愿聊、留不住。我跳出只换头像的表层美化，打造了 3 款差异化的 AI 学习伙伴，把人格化体验做到从入口到深度对话。",
    highlight: "7 日用户留存提升 40.7%",
    featured: 4,
    cover: "/works/edu-agent/cover.jpg",
    coverAlt: "发光的 AI 伙伴和悬浮的对话气泡",
    results: [
      { value: "+28.7%", label: "对话开口率" },
      { value: "+36.2%", label: "人均对话轮次" },
      { value: "+40.7%", label: "7 日用户留存" },
      { value: "20→2 天", label: "单角色素材周期" },
    ],
    sections: [
      {
        title: "背景",
        body: [
          "教育智能体普遍有机器人式的冰冷感，角色之间没有差异，用户不愿意聊，也留不住。只换一个头像、不改体验的表层美化解决不了问题。",
        ],
      },
      {
        title: "我做了什么",
        body: [
          "我是项目的 UI 设计负责人，定下「先定角色标准，再做全场景落地」的策略：基于用户分层打造 3 款差异化的 AI 学习伙伴，建立统一的角色设计标准。",
          "然后完成用户全旅程 4 大核心场景的设计优化，搭建可复用的界面设计体系，平衡情感表达和教育产品的专业感；同时重构 AIGC 数字人生产流程，制定标准化生产与品控规则，解决 AI 生图不可控、效率低的问题。",
        ],
        image: {
          src: "/works/edu-agent/01.jpg",
          alt: "三个不同色调的圆润发光角色",
          caption: "基于用户分层的 3 款 AI 学习伙伴",
        },
      },
      {
        title: "结果",
        body: [
          "对话开口率提升 28.7%，人均对话轮次提升 36.2%，7 日用户留存提升 40.7%；数字人生产效率提升 90%，单角色素材周期从 20 个工作日缩到 2 个。期间沉淀了 3 套公司级可复用设计规范。",
        ],
        image: {
          src: "/works/edu-agent/02.jpg",
          alt: "手机屏幕上的对话气泡和角色卡片",
          caption: "改版后的欢迎页和对话场景",
        },
      },
    ],
  },
];

export const featuredWorks = works
  .filter((work) => work.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export const getWork = (slug: string) => works.find((work) => work.slug === slug);
