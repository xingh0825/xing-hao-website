/*
	i18n – dynamic language switching (EN / ZH)
	Reads `data-i18n`, `data-i18n-html`, `data-i18n-href`, `data-lang-only`
	attributes in the DOM and applies the active locale on load / toggle.
	Language preference is persisted in localStorage under the key "lang".
*/
(function () {

	var i18nData = {
		en: {
			title:            "Xing Hao's Website",
			header_name:      "Xing (Zane) Hao",
			header_tagline:   'The Creative World of <b>Xing (Zane) Hao</b>: <br/><a href="#work">design</a> and <a href="#about">code</a> projects.',
			nav_intro:        "Intro",
			nav_work:         "Projects",
			nav_about:        "Interests",
			nav_contact:      "Contact",

			intro_heading:    "About Me",
			intro_subheading: "XING (ZANE) HAO",
			intro_role:       "Computational Designer / Technical Artist / Architect",
			intro_p1:         'Welcome! I\'m Zane, a passionate creator at the intersection of technology and design. I am a graduate student at CMU (<a href="https://soa.cmu.edu/mscd">Master of Science in Computational Design</a> \'24). If you\'re intrigued by my unique blend of digital fabrication and architectural design, I invite you to explore my <a href="https://issuu.com/siegfried0825/docs/portfolio_xing_hao">portfolio</a>. For a deeper dive into my diverse projects and creative endeavors, please visit my <a href="#work">design work</a>.',
			intro_p2:         'My research interest focuses on the Generative Artificial Intelligence and machine learning applied in design domains. If you are interested in my design work, feel free to reach out and discuss potential collaborations, share insights, or simply explore the fascinating world of computational design together.',
			intro_p3:         null,

			work_heading:        "Design Projects",
			proj_se_name:        "Shap-Explorer",
			proj_se_tag:         "2024 / Generative AI-aided Design Tool",
			proj_bridge_name:    "Hybrid Crafts Bridge",
			proj_bridge_tag:     "2019 / Digital Fabrication",
			proj_bridge_href:    "pages/project-bridge.html",
			proj_maze_name:      "3D Space Game",
			proj_maze_tag:       "2022 / Game Design / Unity",
			proj_chair_name:     "3D Printing Chair",
			proj_chair_tag:      "2019 / Digital Fabrication / Furniture Design",
			proj_python_name:    "2D Shooting Game",
			proj_python_tag:     "2022 / Game Design / Python",
			proj_santorini_name: "Santorini",
			proj_santorini_tag:  "2023 / Board Game / Java & TypeScript",

			about_heading:    "Interests",
			about_sub:        "testingtestingtesting",
			about_item1_name: "Photography",
			about_item1_tag:  "testing",
			about_item2_name: "Photography",
			about_item2_tag:  "testing",
			about_item3_name: "Photography",
			about_item3_tag:  "testing",

			contact_heading:   "Contact",
			contact_portfolio: "Portfolio (Digital Fabrication Related)",
			footer_motto:      "Per aspera ad astra."
		},
		zh: {
			title:            "郝行的个人网站",
			header_name:      "郝行",
			header_tagline:   'The Creative World of <b>Xing (Zane) Hao</b>: <br/><a href="#work">design</a> and <a href="#about">code</a> projects.',
			nav_intro:        "介绍",
			nav_work:         "作品",
			nav_about:        "兴趣",
			nav_contact:      "相关",

			intro_heading:    "郝行",
			intro_subheading: "开发者 / 设计师 / 建筑师",
			intro_role:       null,
			intro_p1:         '你好! 我是郝行, 一名关注前沿技术的设计师. 我本科毕业于<a href="https://caup.tongji.edu.cn/main.htm">同济大学建筑系</a>, 并于CMU获得计算设计 (<a href="https://soa.cmu.edu/mscd">Master of Science in Computational Design</a>) 硕士学位。我硕士的研究方向是Text-to-3D（一种基于大模型的生成式AI）在3D建模的应用，欢迎阅读我的<a href="https://doi.org/10.1184/R1/25976368.v1">硕士论文</a>。',
			intro_p2:         '目前我的兴趣集中在生成式AI在设计领域的应用以及游戏开发，相关项目可见于我的<a href="#work">设计作品</a>。',
			intro_p3:         '我之前的工作和设计作品集中于数字设计和智能建造，如果你对这部分感兴趣欢迎阅读我的<a href="https://issuu.com/siegfried0825/docs/portfolio_xing_hao">作品集</a>。',

			work_heading:        "设计项目",
			proj_se_name:        "Shap-Explorer",
			proj_se_tag:         "2024 / 生成式AI辅助建模工具",
			proj_bridge_name:    "机械臂金属打印和碳纤维编织桥",
			proj_bridge_tag:     "2019 / 数字建造 / 结构设计",
			proj_bridge_href:    "pages/project-bridge_zh.html",
			proj_maze_name:      "3D迷宫",
			proj_maze_tag:       "2023 / 游戏设计 / Unity",
			proj_chair_name:     "3D打印椅",
			proj_chair_tag:      "2019 / 数字建造 / 家具设计",
			proj_python_name:    "2D射击游戏-末日战役",
			proj_python_tag:     "2022 / 游戏设计 / Python",
			proj_santorini_name: "Santorini",
			proj_santorini_tag:  "2023 / 棋盘游戏 / Java & TypeScript",

			about_heading:    "兴趣",
			about_sub:        "测试测试测试",
			about_item1_name: "测试",
			about_item1_tag:  "测试测试测试",
			about_item2_name: "测试",
			about_item2_tag:  "测试测试测试",
			about_item3_name: "测试",
			about_item3_tag:  "测试测试测试",

			contact_heading:   "相关链接",
			contact_portfolio: "作品集（数字设计相关）",
			footer_motto:      "Per aspera ad astra. 「历艰辛，抵群星」"
		}
	};

	function getLang() {
		// URL param takes highest priority (e.g. ?lang=zh from index_zh.html redirect)
		var urlParam = new URLSearchParams(window.location.search).get('lang');
		if (urlParam === 'zh' || urlParam === 'en') {
			try { localStorage.setItem('lang', urlParam); } catch(e) {}
			// Clean the param from the URL without a page reload
			if (history.replaceState) {
				history.replaceState(null, '', window.location.pathname + window.location.hash);
			}
			return urlParam;
		}
		// No URL param: check if user manually toggled within this session
		var session = sessionStorage.getItem('langOverride');
		if (session === 'zh' || session === 'en') return session;
		// Default: English
		return 'en';
	}

	function applyLang(lang) {
		var t = i18nData[lang] || i18nData.en;

		// Set <html lang> for CSS :lang() selector (Chinese font)
		document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

		// Document title
		document.title = t.title;

		// Plain-text translations
		document.querySelectorAll('[data-i18n]').forEach(function (el) {
			var key = el.getAttribute('data-i18n');
			if (key in t && t[key] !== null) {
				el.textContent = t[key];
			}
		});

		// HTML translations
		document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
			var key = el.getAttribute('data-i18n-html');
			if (key in t && t[key] !== null) {
				el.innerHTML = t[key];
			}
		});

		// lang-only show / hide
		document.querySelectorAll('[data-lang-only]').forEach(function (el) {
			el.style.display = el.getAttribute('data-lang-only') === lang ? '' : 'none';
		});

		// href translations (e.g. bridge link switches between EN / ZH page)
		document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
			var key = el.getAttribute('data-i18n-href');
			if (key in t && t[key]) {
				el.setAttribute('href', t[key]);
			}
		});
	}

	function setLang(lang) {
		// Persist toggle within the session
		try { sessionStorage.setItem('langOverride', lang); } catch(e) {}
		applyLang(lang);
	}

	document.addEventListener('DOMContentLoaded', function () {
		// Wire up language toggle button (click toggles EN ↔ ZH)
		var toggleBtn = document.querySelector('#language-switch a');
		if (toggleBtn) {
			toggleBtn.addEventListener('click', function (e) {
				e.preventDefault();
				setLang(getLang() === 'en' ? 'zh' : 'en');
			});
		}

		applyLang(getLang());
	});

	// Public API – consumed by main.js for document.title updates on navigation
	window.i18n = {
		getLang: getLang,
		setLang: setLang,
		getTranslation: function (lang) {
			return i18nData[lang || getLang()] || i18nData.en;
		}
	};

}());
