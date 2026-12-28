export type Lang = 'en' | 'zh';

export interface TranslationDict {
  title: string;
  skip_to_content: string;
  lang_toggle_label: string;
  lang_toggle_aria: string;

  nav_home: string;
  nav_work: string;
  nav_writing: string;
  nav_about: string;
  nav_resume: string;

  hero_eyebrow: string;
  hero_name: string;
  hero_role: string;
  hero_bio: string;
  hero_trajectory: string;
  hero_cta_work: string;
  hero_cta_writing: string;
  hero_cta_about: string;

  focus_heading: string;
  focus_1_title: string;
  focus_1_desc: string;
  focus_2_title: string;
  focus_2_desc: string;
  focus_3_title: string;
  focus_3_desc: string;

  selected_work_heading: string;
  selected_work_sub: string;
  selected_work_all: string;

  recent_writing_heading: string;
  recent_writing_sub: string;
  recent_writing_all: string;

  work_title: string;
  work_heading: string;
  work_intro: string;
  work_cases_heading: string;
  work_cases_sub: string;
  work_case_badge: string;
  work_research_heading: string;
  work_foundations_heading: string;
  work_foundations_sub: string;
  work_cat_systems: string;
  work_cat_research: string;
  work_cat_foundations: string;
  work_portfolio_link: string;
  work_back: string;
  case_period: string;
  case_domain: string;
  case_role: string;
  case_stack: string;
  case_anonymized_note: string;
  case_prev: string;
  case_next: string;
  project_archived_note: string;
  project_individual: string;
  project_collaborators: string;

  writing_title: string;
  writing_heading: string;
  writing_subtitle: string;
  writing_all: string;
  writing_cat_tech: string;
  writing_cat_essay: string;
  writing_cat_poetry: string;
  writing_back: string;
  writing_toc: string;
  writing_prev: string;
  writing_next: string;
  writing_min_read: string;
  writing_empty_all: string;
  writing_empty_tech: string;
  writing_empty_essay: string;
  writing_empty_poetry: string;

  about_title: string;
  about_heading: string;
  about_subtitle: string;
  about_now_heading: string;
  about_now_p1: string;
  about_now_p2: string;
  about_trajectory_heading: string;
  about_beyond_heading: string;
  about_beyond_p: string;
  about_contact_heading: string;
  about_copy_email: string;
  about_email_copied: string;
  intro_resume_title: string;
  intro_resume_desc: string;
  intro_resume_cta: string;
  contact_portfolio_download: string;

  resume_title: string;
  resume_back: string;
  resume_updated: string;
  resume_note: string;

  not_found_title: string;
  not_found_heading: string;
  not_found_desc: string;

  footer_motto: string;
}

export const translations: Record<Lang, TranslationDict> = {
  en: {
    title: 'Xing (Zane) Hao — AI Solutions Architect & Product Engineer',
    skip_to_content: 'Skip to main content',
    lang_toggle_label: '中文',
    lang_toggle_aria: 'Switch language to Chinese',

    nav_home: 'Home',
    nav_work: 'Work',
    nav_writing: 'Writing',
    nav_about: 'About',
    nav_resume: 'Resume',

    hero_eyebrow: 'Shanghai · Bilingual (EN / ZH)',
    hero_name: 'Xing (Zane) Hao',
    hero_role: 'AI Solutions Architect & Product Engineer',
    hero_bio:
      'Translating high-complexity, rule-bound domain problems into reliable, human-controllable AI systems and engineering automation workflows.',
    hero_trajectory:
      'Tongji B.Arch → Fab-Union Robotics → CMU Computational Design → Industrial AI Systems',
    hero_cta_work: 'Selected Work',
    hero_cta_writing: 'Writing',
    hero_cta_about: 'About & Resume',

    focus_heading: 'Core Focus',
    focus_1_title: 'Problem Framing & End-to-End Delivery',
    focus_1_desc:
      'Turning ambiguous enterprise needs into structured architectures—bridging domain experts, product logic, and production rollout across industries.',
    focus_2_title: 'Constraint-Grounded AI & Multi-Agent Systems',
    focus_2_desc:
      'Pairing probabilistic LLM orchestration with deterministic engineering interfaces, building codes, spatial topology, and stateful validation gates.',
    focus_3_title: 'Controllable Human-AI Interaction',
    focus_3_desc:
      'Moving beyond blind-box prompting toward steerable interfaces where domain specialists can inspect, constrain, and refine AI outputs.',

    selected_work_heading: 'Selected Work',
    selected_work_sub: 'Anonymized industrial AI architectures and controllable design research.',
    selected_work_all: 'Explore all work & foundations',

    recent_writing_heading: 'Recent Writing',
    recent_writing_sub: 'Technical notes, reflections on technology and society, and occasional poetry.',
    recent_writing_all: 'Browse all writing',

    work_title: 'Work — Xing (Zane) Hao',
    work_heading: 'Work',
    work_intro:
      'From deterministic engineering automation and multi-agent workflows to human-controllable AI research and robotic fabrication roots.',
    work_cases_heading: 'Industrial AI Systems & Architecture',
    work_cases_sub:
      'Anonymized architecture retrospectives from enterprise delivery (2024 – Present). No client names, proprietary data, or internal screenshots are disclosed.',
    work_case_badge: 'Industry Case · Anonymized',
    work_research_heading: 'Research Anchor',
    work_foundations_heading: 'Earlier Foundations',
    work_foundations_sub: 'Computational design & robotic fabrication (2018 – 2022).',
    work_cat_systems: 'AI Systems',
    work_cat_research: 'Research',
    work_cat_foundations: 'Foundations',
    work_portfolio_link: 'Digital Fabrication Portfolio (PDF)',
    work_back: 'Back to Work',
    case_period: 'Period',
    case_domain: 'Domain',
    case_role: 'Role',
    case_stack: 'Core Stack',
    case_anonymized_note:
      'This retrospective is intentionally anonymized to respect client confidentiality. It documents general system architecture patterns, engineering trade-offs, and transferable methodologies rather than proprietary data or visual deliverables.',
    case_prev: 'Previous Case',
    case_next: 'Next Case',
    project_archived_note:
      'Archived coursework retained at its original link for continuity. It is no longer featured in the main work index.',
    project_individual: 'Individual work',
    project_collaborators: 'Collaborator',

    writing_title: 'Writing — Xing (Zane) Hao',
    writing_heading: 'Writing',
    writing_subtitle:
      'A quiet study for engineering notes, reflections on technology and society, and poetry.',
    writing_all: 'All',
    writing_cat_tech: 'Tech',
    writing_cat_essay: 'Essays',
    writing_cat_poetry: 'Poetry',
    writing_back: 'Back to Writing',
    writing_toc: 'Contents',
    writing_prev: 'Previous',
    writing_next: 'Next',
    writing_min_read: 'min read',
    writing_empty_all: 'No entries match the current filters yet.',
    writing_empty_tech: 'No technical notes match the current filter yet.',
    writing_empty_essay: 'Essays on technology and society are taking shape — check back soon.',
    writing_empty_poetry: 'The poetry notebook is quiet for now — new verses will appear here soon.',

    about_title: 'About — Xing (Zane) Hao',
    about_heading: 'About',
    about_subtitle: 'AI Solutions Architect · Product Engineer · Writer',
    about_now_heading: 'Now',
    about_now_p1:
      'I currently work as an Algorithm Engineer at Pinlan Technology in Shanghai, focusing on CAD automation architecture, multi-agent workflow design, project delivery, and patent writing across AEC, commercial interiors, and industrial engineering.',
    about_now_p2:
      'Across every stage of my career—from robotic fabrication kinematics to steerable Text-to-3D interfaces and constraint-grounded enterprise agents—my through-line has stayed consistent: translating messy, rule-heavy real-world problems into reliable, human-controllable systems.',
    about_trajectory_heading: 'Trajectory',
    about_beyond_heading: 'Beyond Engineering',
    about_beyond_p:
      'Outside system architecture, I write to think—covering engineering practice, observations on how AI reshapes work and society, and occasional poems. I also keep a quiet photography archive on 500px.',
    about_contact_heading: 'Connect',
    about_copy_email: 'Copy email',
    about_email_copied: 'Email copied to clipboard',
    intro_resume_title: 'Online Resume',
    intro_resume_desc: 'Education, engineering experience, publications & research',
    intro_resume_cta: 'View',
    contact_portfolio_download: 'Digital Fabrication Portfolio (PDF)',

    resume_title: 'Resume — Xing (Zane) Hao',
    resume_back: 'Back to About',
    resume_updated: 'Updated',
    resume_note: 'Public web edition. For a PDF copy, feel free to reach out via email.',

    not_found_title: 'Page Not Found — Xing (Zane) Hao',
    not_found_heading: '404 — Page Not Found',
    not_found_desc: 'The page you are looking for does not exist or has moved.',

    footer_motto: 'Per aspera ad astra.',
  },
  zh: {
    title: '郝行 — AI 解决方案架构师 · 产品工程师',
    skip_to_content: '跳至正文',
    lang_toggle_label: 'EN',
    lang_toggle_aria: 'Switch language to English',

    nav_home: '首页',
    nav_work: '实践',
    nav_writing: '写作',
    nav_about: '关于',
    nav_resume: '简历',

    hero_eyebrow: '上海 · 中英双语',
    hero_name: '郝行',
    hero_role: 'AI 解决方案架构师 · 产品工程师',
    hero_bio:
      '将高复杂度、强约束的专业领域问题，转化为可靠、人机可控的 AI 系统与工程自动化工作流。',
    hero_trajectory:
      '同济建筑学 → 一造科技机械臂建造 → CMU 计算设计 → 工业级 AI 系统',
    hero_cta_work: '查看实践',
    hero_cta_writing: '阅读写作',
    hero_cta_about: '关于与简历',

    focus_heading: '核心聚焦',
    focus_1_title: '问题定义与端到端交付',
    focus_1_desc:
      '面对模糊复杂的企业业务需求，连接行业专家、产品逻辑与工程架构，主导从原型验证到跨行业生产落地的全链路交付。',
    focus_2_title: '强约束 AI 与多 Agent 系统',
    focus_2_desc:
      '将概率性大模型编排与确定性工程接口（CAD、建筑法规、空间拓扑与状态机校验网关）结合，攻克高专业门槛场景的可靠性难题。',
    focus_3_title: '人机可控交互范式',
    focus_3_desc:
      '超越对话框与“盲盒生成”，为专业领域用户设计可约束、可干预、可精细迭代的智能工具与协作体验。',

    selected_work_heading: '精选实践',
    selected_work_sub: '脱敏后的工业级 AI 架构复盘与可控 AI 交互研究。',
    selected_work_all: '查看全部实践与早期基础',

    recent_writing_heading: '近期写作',
    recent_writing_sub: '记录技术实践、社会思考与日常诗歌。',
    recent_writing_all: '浏览全部写作',

    work_title: '实践 — 郝行',
    work_heading: '实践',
    work_intro:
      '从确定性工程自动化与多 Agent 协同工作流，到人机可控 AI 研究与机械臂数字建造根基。',
    work_cases_heading: '工业级 AI 系统与架构',
    work_cases_sub:
      '2024 至今的企业交付架构复盘（已严格脱敏）。不涉及任何客户名称、真实业务数据或内部界面截图。',
    work_case_badge: '工业实践 · 脱敏',
    work_research_heading: '研究锚点',
    work_foundations_heading: '早期基石',
    work_foundations_sub: '计算设计与机械臂智能建造（2018 – 2022）。',
    work_cat_systems: '工业 AI 架构',
    work_cat_research: '研究锚点',
    work_cat_foundations: '早期基石',
    work_portfolio_link: '数字建造作品集（PDF）',
    work_back: '返回实践列表',
    case_period: '周期',
    case_domain: '领域',
    case_role: '角色',
    case_stack: '核心技术栈',
    case_anonymized_note:
      '为遵守商业保密原则，本文已进行严格脱敏处理，仅记录通用的系统架构模式、工程权衡思路与可迁移方法论，不包含客户信息、真实数据或内部成果截图。',
    case_prev: '上一个案例',
    case_next: '下一个案例',
    project_archived_note:
      '此项目为早期学生阶段习作，为保持旧链接有效而保留归档，不再展示于主实践列表中。',
    project_individual: '独立完成',
    project_collaborators: '合作成员',

    writing_title: '写作 — 郝行',
    writing_heading: '写作',
    writing_subtitle: '一方安静的个人书房，安放技术笔记、社会思考与诗歌。',
    writing_all: '全部',
    writing_cat_tech: '技术',
    writing_cat_essay: '思考',
    writing_cat_poetry: '诗歌',
    writing_back: '返回写作列表',
    writing_toc: '目录',
    writing_prev: '上一篇',
    writing_next: '下一篇',
    writing_min_read: '分钟阅读',
    writing_empty_all: '当前筛选条件下暂无内容。',
    writing_empty_tech: '当前筛选条件下暂无技术文章。',
    writing_empty_essay: '关于技术与时代的随笔正在整理中，很快会在这里发布。',
    writing_empty_poetry: '诗集这一页暂时留白，新的诗句会陆续放上来。',

    about_title: '关于 — 郝行',
    about_heading: '关于',
    about_subtitle: 'AI 解决方案架构师 · 产品工程师 · 写作者',
    about_now_heading: '当下',
    about_now_p1:
      '目前在上海的品览科技担任算法工程师，核心工作涵盖 CAD 自动化系统架构、多 Agent 工作流设计与开发、跨行业项目管理以及专利撰写，服务于建筑设计、连锁商业空间与工业工程等领域。',
    about_now_p2:
      '回顾从机械臂运动控制到可控 Text-to-3D 交互工具，再到强约束企业级 Agent 的路径，我一直在解决同一类问题：把高复杂度、强规范约束的真实世界需求，转化为可靠且人机可控的工程系统。',
    about_trajectory_heading: '经历脉络',
    about_beyond_heading: '工程之外',
    about_beyond_p:
      '系统架构之外，我习惯用写作来梳理思考——内容涵盖工程方法论、对技术与社会变迁的观察，以及一些诗歌习作。平时也喜欢摄影。',
    about_contact_heading: '联系',
    about_copy_email: '复制邮箱',
    about_email_copied: '邮箱已复制到剪贴板',
    intro_resume_title: '个人简历',
    intro_resume_desc: '教育背景、工作经历、论文与项目详述',
    intro_resume_cta: '查看',
    contact_portfolio_download: '数字建造作品集（PDF）',

    resume_title: '简历 — 郝行',
    resume_back: '返回关于',
    resume_updated: '更新于',
    resume_note: '当前为公开脱敏网页版。如需 PDF 版本，欢迎通过邮件联系获取。',

    not_found_title: '页面未找到 — 郝行',
    not_found_heading: '404 — 页面未找到',
    not_found_desc: '你访问的页面不存在或已被移动。',

    footer_motto: 'Per aspera ad astra. 「历艰辛，抵群星」',
  },
};
