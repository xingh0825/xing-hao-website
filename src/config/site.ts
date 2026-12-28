export const SITE_URL = 'https://www.xinghao.me';

export const AUTHOR = {
  nameEn: 'Xing (Zane) Hao',
  nameZh: '郝行',
  emailUser: 'xingh0825',
  emailDomain: 'icloud.com',
  emailDisplay: 'xingh0825 [at] icloud [dot] com',
} as const;

export const FEATURES = {
  writing: true,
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
    href: 'https://github.com/xingh0825',
    iconClass: 'icon brands fa-github',
  },
  {
    label: '500px',
    href: 'https://500px.com.cn/MaxWebb',
    iconClass: 'icon brands fa-500px',
    langOnly: 'zh',
  },
];
