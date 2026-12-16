import { getTranslation } from './i18n';
import type { TranslationDict } from '../i18n/translations';

const DELAY = 325;

function initDimensionModal(): void {
  const body = document.body;
  const wrapper = document.getElementById('wrapper');
  const header = document.getElementById('header');
  const footer = document.getElementById('footer');
  const main = document.getElementById('main');
  if (!wrapper || !header || !footer || !main) return;

  const articles = Array.from(main.children).filter(
    (el): el is HTMLElement => el.tagName === 'ARTICLE'
  );

  let locked = false;

  const updateTitleForArticle = (id: string | null) => {
    const t = getTranslation();
    if (!id) {
      document.title = t.title;
      return;
    }
    const key = `nav_${id}` as keyof TranslationDict;
    const label = t[key];
    document.title = label ? `${label} \u2013 ${t.title}` : t.title;
  };

  const getArticleByHash = (hash: string): HTMLElement | null => {
    if (!hash || hash === '#') return null;
    const id = decodeURIComponent(hash.slice(1));
    if (!id) return null;
    const el = document.getElementById(id);
    return el && articles.includes(el) ? el : null;
  };

  const showArticle = (id: string, initial = false) => {
    const article = articles.find((a) => a.id === id);
    if (!article) return;

    if (locked || initial) {
      body.classList.add('is-switching', 'is-article-visible');
      articles.forEach((a) => {
        a.classList.remove('active');
        a.style.display = 'none';
      });
      header.style.display = 'none';
      footer.style.display = 'none';
      main.style.display = '';
      article.style.display = '';
      article.classList.add('active');
      locked = false;
      updateTitleForArticle(id);
      window.setTimeout(() => {
        body.classList.remove('is-switching');
      }, initial ? 1000 : 0);
      return;
    }

    locked = true;

    if (body.classList.contains('is-article-visible')) {
      const current = articles.find((a) => a.classList.contains('active'));
      if (current) current.classList.remove('active');

      window.setTimeout(() => {
        if (current) current.style.display = 'none';
        article.style.display = '';
        window.setTimeout(() => {
          article.classList.add('active');
          window.scrollTo(0, 0);
          updateTitleForArticle(id);
          window.setTimeout(() => {
            locked = false;
          }, DELAY);
        }, 25);
      }, DELAY);
    } else {
      body.classList.add('is-article-visible');
      window.setTimeout(() => {
        header.style.display = 'none';
        footer.style.display = 'none';
        main.style.display = '';
        article.style.display = '';
        window.setTimeout(() => {
          article.classList.add('active');
          window.scrollTo(0, 0);
          updateTitleForArticle(id);
          window.setTimeout(() => {
            locked = false;
          }, DELAY);
        }, 25);
      }, DELAY);
    }
  };

  const hideArticle = (addState = false) => {
    if (!body.classList.contains('is-article-visible')) return;

    const current = articles.find((a) => a.classList.contains('active'));
    if (addState) {
      history.pushState(null, '', '#');
    }

    if (locked) {
      body.classList.add('is-switching');
      if (current) {
        current.classList.remove('active');
        current.style.display = 'none';
      }
      main.style.display = 'none';
      footer.style.display = '';
      header.style.display = '';
      body.classList.remove('is-article-visible', 'is-switching');
      locked = false;
      window.scrollTo(0, 0);
      updateTitleForArticle(null);
      return;
    }

    locked = true;
    if (current) current.classList.remove('active');

    window.setTimeout(() => {
      if (current) current.style.display = 'none';
      main.style.display = 'none';
      footer.style.display = '';
      header.style.display = '';

      window.setTimeout(() => {
        body.classList.remove('is-article-visible');
        window.scrollTo(0, 0);
        updateTitleForArticle(null);
        window.setTimeout(() => {
          locked = false;
        }, DELAY);
      }, 25);
    }, DELAY);
  };

  // Add close button and stop click propagation inside each article
  articles.forEach((article) => {
    const closeBtn = document.createElement('div');
    closeBtn.className = 'close';
    closeBtn.textContent = 'Close';
    closeBtn.setAttribute('role', 'button');
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.addEventListener('click', () => {
      location.hash = '';
    });
    article.appendChild(closeBtn);
    article.addEventListener('click', (e) => e.stopPropagation());
  });

  // Dismiss on backdrop click
  body.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('#language-switch')) return;
    if (body.classList.contains('is-article-visible')) {
      hideArticle(true);
    }
  });

  // Dismiss on Escape
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Escape' && body.classList.contains('is-article-visible')) {
      hideArticle(true);
    }
  });

  // Handle hash changes
  window.addEventListener('hashchange', (e) => {
    if (location.hash === '' || location.hash === '#') {
      e.preventDefault();
      hideArticle(false);
      return;
    }
    const targetArticle = getArticleByHash(location.hash);
    if (targetArticle) {
      e.preventDefault();
      showArticle(targetArticle.id);
    }
  });

  // Keep title synced when language changes while modal is open
  window.addEventListener('langchange', () => {
    const active = articles.find((a) => a.classList.contains('active'));
    updateTitleForArticle(active ? active.id : null);
  });

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  // Initial state
  main.style.display = 'none';
  articles.forEach((a) => {
    a.style.display = 'none';
  });

  const initialArticle = getArticleByHash(location.hash);
  if (initialArticle) {
    window.addEventListener('load', () => showArticle(initialArticle.id, true));
  }

  window.addEventListener('load', () => {
    window.setTimeout(() => {
      body.classList.remove('is-preload');
    }, 100);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDimensionModal);
} else {
  initDimensionModal();
}
