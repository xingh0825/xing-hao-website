export const SITE_URL = 'https://www.xinghao.me';

export const AUTHOR = {
  nameEn: 'Xing (Zane) Hao',
  nameZh: '郝行',
  email: 'xingh0825@icloud.com',
} as const;

export const FEATURES = {
  interests: false,
  blog: true,
} as const;

export interface SocialLink {
  label: string;
  href: string;
  iconClass: string;
  langOnly?: 'en' | 'zh';
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/xinghao96/',
    iconClass: 'icon brands fa-linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/MaxWebb96/',
    iconClass: 'icon brands fa-github',
  },
  {
    label: '500px',
    href: 'https://500px.com.cn/MaxWebb',
    iconClass: 'icon brands fa-500px',
    langOnly: 'zh',
  },
];
