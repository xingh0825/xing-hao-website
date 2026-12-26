export type Lang = 'en' | 'zh';

export interface TranslationDict {
  title: string;
  header_name: string;
  header_tagline: string;
  nav_home: string;
  nav_intro: string;
  nav_work: string;
  nav_blog: string;
  nav_contact: string;

  intro_heading: string;
  intro_subheading: string;
  intro_p1: string;
  intro_p2: string;
  intro_resume_title: string;
  intro_resume_desc: string;
  intro_resume_cta: string;

  work_heading: string;
  work_sub: string;

  contact_heading: string;
  contact_portfolio_download: string;
  footer_motto: string;

  project_back: string;
  project_all: string;
  project_individual: string;
  project_collaborators: string;

  blog_title: string;
  blog_heading: string;
  blog_subtitle: string;
  blog_all: string;
  blog_read_more: string;
  blog_back: string;
  blog_toc: string;
  blog_prev: string;
  blog_next: string;
  blog_empty: string;
  blog_min_read: string;

  resume_title: string;
  resume_back: string;
  resume_updated: string;
  resume_note: string;

  not_found_title: string;
  not_found_heading: string;
  not_found_desc: string;
}

export const translations: Record<Lang, TranslationDict> = {
  en: {
    title: "Xing Hao's Website",
    header_name: 'Xing (Zane) Hao',
    header_tagline:
      'The Creative World of <b>Xing (Zane) Hao</b>: <br/><a href="#work">design</a> projects and <a href="/blog/">writing</a>.',
    nav_home: 'Home',
    nav_intro: 'About',
    nav_work: 'Projects',
    nav_blog: 'Blog',
    nav_contact: 'Contact',

    intro_heading: 'XING (ZANE) HAO',
    intro_subheading: 'Computational Designer / Developer',
    intro_p1:
      'Welcome! I\'m Zane, a passionate creator at the intersection of technology and design. I earned my master\'s degree from CMU (<a href="https://soa.cmu.edu/mscd">Master of Science in Computational Design</a> \'24). For a deeper dive into my diverse projects and creative endeavors, please visit my <a href="#work">design work</a>.',
    intro_p2:
      'My research interest focuses on the Generative Artificial Intelligence and machine learning applied in design domains. If you are interested in my design work, feel free to reach out and discuss potential collaborations, share insights, or simply explore the fascinating world of computational design together.',
    intro_resume_title: 'Online Resume',
    intro_resume_desc: 'Education, engineering experience, publications & research',
    intro_resume_cta: 'View',

    work_heading: 'Design Projects',
    work_sub: "selected design projects ('17 - '24)",

    contact_heading: 'Contact',
    contact_portfolio_download: 'Portfolio PDF (Digital Fabrication)',
    footer_motto: 'Per aspera ad astra.',

    project_back: 'Back to Projects',
    project_all: 'All Projects',
    project_individual: 'Individual work',
    project_collaborators: 'Collaborator',

    blog_title: "Blog – Xing Hao's Website",
    blog_heading: 'Blog',
    blog_subtitle: 'Notes on computational design, generative AI, and engineering.',
    blog_all: 'All',
    blog_read_more: 'Read post',
    blog_back: 'Back to Blog',
    blog_toc: 'Contents',
    blog_prev: 'Previous',
    blog_next: 'Next',
    blog_empty: 'No posts match the current filter.',
    blog_min_read: 'min read',

    resume_title: "Resume – Xing Hao's Website",
    resume_back: 'Back to About',
    resume_updated: 'Updated',
    resume_note: 'Public web edition. For a PDF copy, feel free to reach out via email.',

    not_found_title: "Page Not Found – Xing Hao's Website",
    not_found_heading: '404 — Page Not Found',
    not_found_desc: 'The page you are looking for does not exist or has moved.',
  },
  zh: {
    title: '郝行的个人网站',
    header_name: '郝行',
    header_tagline:
      'The Creative World of <b>Xing (Zane) Hao</b>: <br/><a href="#work">设计作品</a>与<a href="/blog/">文章随笔</a>。',
    nav_home: '首页',
    nav_intro: '介绍',
    nav_work: '作品',
    nav_blog: '博客',
    nav_contact: '相关',

    intro_heading: '郝行',
    intro_subheading: '开发者 / 设计师',
    intro_p1:
      '你好! 我是郝行, 一名关注前沿技术的设计师. 我本科毕业于<a href="https://caup.tongji.edu.cn/main.htm">同济大学建筑系</a>, 并于CMU获得计算设计 (<a href="https://soa.cmu.edu/mscd">Master of Science in Computational Design</a>) 硕士学位。我硕士的研究方向是Text-to-3D（一种基于大模型的生成式AI）在3D建模的应用，欢迎阅读我的<a href="https://doi.org/10.1184/R1/25976368.v1">硕士论文</a>。',
    intro_p2:
      '目前我的兴趣集中在生成式AI在设计领域的应用以及游戏开发，相关项目可见于我的<a href="#work">设计作品</a>。',
    intro_resume_title: '个人简历',
    intro_resume_desc: '教育背景、工作经历、论文与项目详述',
    intro_resume_cta: '查看',

    work_heading: '设计项目',
    work_sub: "精选设计与开发项目 ('17 - '24)",

    contact_heading: '相关链接',
    contact_portfolio_download: '作品集 PDF（数字设计相关）',
    footer_motto: 'Per aspera ad astra. 「历艰辛，抵群星」',

    project_back: '返回项目列表',
    project_all: '全部项目',
    project_individual: '独立完成',
    project_collaborators: '合作成员',

    blog_title: '博客 – 郝行的个人网站',
    blog_heading: '博客',
    blog_subtitle: '关于计算设计、生成式 AI 与工程实践的随笔记录。',
    blog_all: '全部',
    blog_read_more: '阅读全文',
    blog_back: '返回博客列表',
    blog_toc: '目录',
    blog_prev: '上一篇',
    blog_next: '下一篇',
    blog_empty: '当前筛选条件下暂无文章。',
    blog_min_read: '分钟阅读',

    resume_title: '简历 – 郝行的个人网站',
    resume_back: '返回介绍',
    resume_updated: '更新于',
    resume_note: '当前为公开脱敏网页版。如需 PDF 版本，欢迎通过邮件联系获取。',

    not_found_title: '页面未找到 – 郝行的个人网站',
    not_found_heading: '404 — 页面未找到',
    not_found_desc: '你访问的页面不存在或已被移动。',
  },
};
