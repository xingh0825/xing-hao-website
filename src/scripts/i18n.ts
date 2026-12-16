import { translations, type Lang, type TranslationDict } from '../i18n/translations';

const SESSION_KEY = 'langOverride';

export function getLang(): Lang {
  const urlParam = new URLSearchParams(window.location.search).get('lang');
  if (urlParam === 'zh' || urlParam === 'en') {
    try {
      sessionStorage.setItem(SESSION_KEY, urlParam);
    } catch {
      // ignore storage failure
    }
    if (history.replaceState) {
      history.replaceState(null, '', window.location.pathname + window.location.hash);
    }
    return urlParam;
  }

  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage failure
  }

  return 'en';
}

export function getTranslation(lang?: Lang): TranslationDict {
  return translations[lang ?? getLang()] || translations.en;
}

export function applyLang(lang: Lang): void {
  const t = getTranslation(lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  const titleEl = document.body.dataset.pageTitleKey as keyof TranslationDict | undefined;
  if (titleEl && t[titleEl]) {
    document.title = t[titleEl] as string;
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof TranslationDict | undefined;
    if (key && key in t) {
      const val = t[key];
      el.textContent = val === null ? '' : val;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml as keyof TranslationDict | undefined;
    if (key && key in t) {
      const val = t[key];
      el.innerHTML = val === null ? '' : val;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-only]').forEach((el) => {
    el.style.display = el.dataset.langOnly === lang ? '' : 'none';
  });

  window.dispatchEvent(new CustomEvent<Lang>('langchange', { detail: lang }));
}

export function setLang(lang: Lang): void {
  try {
    sessionStorage.setItem(SESSION_KEY, lang);
  } catch {
    // ignore storage failure
  }
  applyLang(lang);
}

export function initI18n(): void {
  const toggleBtn = document.querySelector<HTMLAnchorElement>('#language-switch a');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setLang(getLang() === 'en' ? 'zh' : 'en');
    });
  }

  applyLang(getLang());
}

declare global {
  interface Window {
    i18n?: {
      getLang: typeof getLang;
      setLang: typeof setLang;
      getTranslation: typeof getTranslation;
    };
  }
}

window.i18n = {
  getLang,
  setLang,
  getTranslation,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
