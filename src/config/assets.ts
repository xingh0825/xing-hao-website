export const RELEASE_REPO = 'xingh0825/xing-hao-website';
export const RELEASE_TAG = 'assets-v1';

export function releaseUrl(filename: string): string {
  return `https://github.com/${RELEASE_REPO}/releases/download/${RELEASE_TAG}/${encodeURIComponent(filename)}`;
}

export const DOCUMENTS = {
  resumeEn: '/files/resume-xing-hao-en.pdf',
  resumeZh: '/files/resume-xing-hao-zh.pdf',
  portfolioPdf: releaseUrl('portfolio-xing-hao.pdf'),
  portfolioOnline: 'https://issuu.com/siegfried0825/docs/portfolio_xing_hao',
  thesisPdf: releaseUrl('thesis-xing-hao-2024.pdf'),
  thesisDoi: 'https://doi.org/10.1184/R1/25976368.v1',
} as const;
