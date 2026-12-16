/* Lightweight EN/SV translation for the static copy.
   Text nodes are matched by their exact (trimmed) English text, so nested
   markup such as <b> stays intact. Scripts, code panes and anything marked
   [data-no-i18n] are never touched. The chosen language is remembered, and
   dynamically injected content (project carousel) is re-translated. */
(function () {
	'use strict';

	var STORAGE_KEY = 'portfolio-lang';
	var TITLE_SV = 'Jon Olsson \u2013 UX-designer';

	var SV = {
		/* Navigation and section headlines */
		'About': 'Om',
		'Contact': 'Kontakt',
		'Recent': 'Senaste',
		'Experience': 'Erfarenheter',
		'Present': 'Nu',
		'My': 'Mitt',
		'Resume': 'CV',
		'The': 'Min',
		'Portfolio': 'Portfölj',
		'PORTFOLIO': 'PORTFÖLJ',
		'Project': 'Projekt',
		'in Daily Workflow': 'i vardagen',

		/* Hero */
		'UX Designer.': 'UX-designer.',
		'UI Programmer.': 'UI-programmerare.',
		'Designing complex, data-intensive products and experiences.': 'Designar komplexa, dataintensiva produkter och upplevelser.',
		'Designing': 'Designar',
		'complex': 'komplexa',
		', data-intensive products': ', dataintensiva produkter',
		'and': 'och',
		'experiences.': 'upplevelser.',
		'Plant guide': 'Växtguide',
		'Species match': 'Artmatchning',
		'Level 3': 'Nivå 3',
		'Arctic Poppy': 'Fjällvallmo',
		'Scan plant': 'Skanna växt',

		/* Experience */
		'Want the full breakdown of roles, skills and titles?': 'Vill du se hela listan med roller, kompetenser och titlar?',
		'Download CV': 'Ladda ner CV',
		'AI is part of my everyday workflow now, not a separate tool. Claude sits alongside my design process. I still make the calls, I just get to a working screen faster.': 'AI är en del av mitt vardagliga arbete nu, inte ett separat verktyg. Claude finns med i min designprocess. Jag fattar fortfarande besluten, jag kommer bara fram till ett fungerande gränssnitt snabbare.',
		'UX Designer / UI Programmer': 'UX-designer / UI-programmerare',
		'(consultant)': '(konsult)',
		'UX Designer': 'UX-designer',
		'UI Programmer': 'UI-programmerare',

		/* Projects */
		'VIEW CASE': 'SE PROJEKT',
		'Fast-paced interstellar strategy.': 'Snabbt interstellärt strategispel.',
		'Strategy game': 'Strategispel',
		'Complex grand strategy.': 'Komplext storstrategispel.',
		'Grand strategy': 'Storstrategi',
		'Macro-economic society simulation.': 'Makroekonomisk samhällssimulering.',
		'User management application for commercial tenants.': 'Användarhanteringsapp för kommersiella hyresgäster.',
		'AR shopping application for doors and windows.': 'AR-shoppingapp för dörrar och fönster.',
		'Commerce': 'Handel',
		'AR educational tool for the Greenlandic flora and fauna.': 'AR-verktyg för Grönlands flora och fauna.',
		'Education': 'Utbildning',
		'3D scan and mapping software to manage tunnel lighting systems.': '3D-skannings- och kartläggningsprogramvara för att hantera tunnelljussystem.',
		'Enterprise': 'Företag',
		'Healthcare application intended for Sub-Saharan Africa.': 'Vårdapp avsedd för Subsahariska Afrika.',
		'Healthcare': 'Vård',
		'Financial learning community for female investors.': 'Finansiell lärgemenskap för kvinnliga investerare.',
		'Unannounced project.': 'Oanonserat projekt.',

		/* Project popup chrome */
		'DETAILS': 'DETALJER',
		'Deliverable': 'Leverans',
		'Problems.': 'Problem.',
		'Contributions.': 'Bidrag.',
		'Workflow': 'Arbetsflöde',
		/* Process stage labels (Research, Define, Design, Build, Ship) stay in
		   English, matching the UX vocabulary used in the English version. */
		'Screenshots coming soon.': 'Skärmbilder kommer snart.',

		/* Project outcomes */
		'Reduced cognitive load and made the game easier to learn.': 'Minskade den kognitiva belastningen och gjorde spelet lättare att lära sig.',
		'Rebuilt hierarchy and navigation for one of grand strategy\u2019s densest interfaces.': 'Byggde om informationshierarki och navigering i ett av storstrategins tätaste gränssnitt.',
		'Exposed hidden systems so players could understand cause and effect.': 'Synliggjorde dolda system så att spelarna kunde förstå orsak och verkan.',
		'Turned a multi-engineer tunnel-lighting process into a single scan-and-map flow.': 'Förvandlade en tunnelljusprocess med flera ingenjörer till ett enda flöde för skanning och kartläggning.',
		'Made outdoor learning feel like a game instead of a worksheet.': 'Fick utomhuslärandet att kännas som ett spel i stället för ett arbetsblad.',
		'Gave an older-device healthcare app a coherent, modular interface.': 'Gav en vårdapp för äldre telefoner ett enhetligt, modulärt gränssnitt.',
		'Turned a limited-budget AR idea into a usable shopping flow.': 'Förvandlade en AR-idé med begränsad budget till ett användbart shoppingflöde.',
		'Replaced slow, call-heavy tenant admin with self-service workflows.': 'Ersatte långsam, samtalsintensiv hyresgästadministration med självbetjäningsflöden.',
		'Helped more users find the right content and finish their profiles.': 'Hjälpte fler användare att hitta rätt innehåll och slutföra sina profiler.',

		/* Project problems */
		'Game had grown content-heavy, bombarding the player with information. Gameplay mechanics were difficult to learn for new players, with more being added.': 'Spelet hade vuxit sig innehållstungt och bombarderade spelaren med information. Spelmekaniken var svår att lära sig för nya spelare, samtidigt som nytt innehåll lades till kontinuerligt.',
		'The interface struggled with low readability, cluttered UI, and inconsistent visual hierarchy, making navigation and interactions frustrating.': 'Låg läsbarhet, rörigt gränssnitt och inkonsekvent visuell hierarki gjorde navigering och interaktioner frustrerande.',
		'Existing user flows were rushed, several features not thoroughly explained, and an overall lack of information exposed to players.': 'Befintliga användarflöden var hastigt framtagna, flera funktioner förklarades inte ordentligt och spelarna fick överlag för lite information.',
		'The process of assembling or adjusting tunnel lighting systems was manual, time-consuming, and relied heavily on machinery and multiple engineers.': 'Processen att montera eller justera tunnelljussystem var manuell, tidskrävande och beroende av maskiner och flera ingenjörer.',
		'Students showed low engagement due to scattered, unformatted information and a lack of interactive teaching elements.': 'Eleverna visade lågt engagemang på grund av spridd, oformaterad information och brist på interaktiva lärandeinslag.',
		'The interface lacked coherence and structure, reflecting company vision rather than user needs, and was constrained by older phone models.': 'Gränssnittet saknade konsistens och struktur, speglade företagets vision snarare än användarnas behov och var begränsat av äldre telefonmodeller.',
		'The client struggled to grow market share and lacked a strong digital presence, while needing an immersive AR experience on a limited budget.': 'Kunden hade svårt att växa sin marknadsandel och saknade stark digital närvaro, samtidigt som de behövde en uppslukande AR-upplevelse med begränsad budget.',
		'Managing commercial tenants was time-consuming and slow, with high call volumes and dependence on multiple external systems with different logins.': 'Hanteringen av kommersiella hyresgäster var tidskrävande och långsam, med hög samtalsvolym och beroende av flera externa system med olika inloggningar.',
		'Users had difficulty finding relevant information, the community page design lacked coherence with the app, and few users completed their profiles.': 'Användare hade svårt att hitta relevant information, community-sidan stämde inte överens med appen och få användare slutförde sina profiler.',

		/* Project contributions (rendered as list items, without the final period) */
		'Redesigned the tutorial and reworked how and when information is presented': 'Designade om handledningen och gjorde om hur och när information presenteras',
		'Reworked the information flow to be less spammy and disruptive': 'Omarbetade informationsflödet för att göra det mindre påträngande och obstruktivt',
		'Redesigned several UI components': 'Designade om flera UI-komponenter',
		'Reduced visual clutter and information overload': 'Minskade visuellt brus och informationsöverbelastning',
		'Refined spacing, readability, and visual consistency across existing interface': 'Finjusterade avstånd, läsbarhet och visuell konsekvens i det befintliga gränssnittet',
		'Designed two new features: Databank and Colonization': 'Designade två nya funktioner: Databank och Kolonisering',
		'Redesigned and implemented several UI components': 'Designade och implementerade flera UI-komponenter',
		'Reworked visual hierarchy to improve readability': 'Omarbetade den visuella hierarkin för bättre läsbarhet',
		'Streamlined navigation for usability and flow': 'Strömlinjeformade navigeringen för användbarhet och flöde',
		'Optimized layouts by refining spacing and grouping content clearly': 'Optimerade layouter genom att finjustera avstånd och gruppera innehållet tydligt',
		'Exposed additional information for improved understanding': 'Synliggjorde ytterligare information för ökad förståelse',
		'Developed an AR application for engineers to scan, map, and configure tunnel lighting systems': 'Utvecklade en AR-app för ingenjörer att skanna, kartlägga och konfigurera tunnelljussystem',
		'Added digital ID tags to each unit to sync with the app': 'Lade till digitala ID-taggar på varje enhet för synkning med appen',
		'Standardized educational content and structured tasks': 'Tog fram standardiserat undervisningsmaterial och strukturerade uppgifter',
		'Built an AR application with gaming elements, progressive leveling, and interactive indoor and outdoor assignments': 'Byggde en AR-app med spelinslag, progressiv nivåökning och interaktiva uppdrag inomhus och utomhus',
		'Revamped the interface to improve coherence and usability': 'Gjorde om gränssnittet för bättre konsistens och användbarhet',
		'Implemented a standardized, modular design system tailored to older phone models and user needs': 'Införde ett standardiserat, modulärt designsystem anpassat till äldre telefonmodeller och användarnas behov',
		'Created an easy-to-use AR application focused on user-requested features': 'Skapade en lättanvänd AR-app med fokus på funktioner som användarna efterfrågat',
		'Integrated lead generation and brand awareness while connecting to the existing website': 'Integrerade leadgenerering och varumärkeskännedom och kopplade samman med den befintliga webbplatsen',
		'Designed a user management application to digitize, merge, and streamline tenant processes': 'Designade en användarhanteringsapp för att digitalisera, slå samman och effektivisera hyresgästprocesser',
		'Introduced self-service tools and a user-management system to regulate access levels': 'Införde självbetjäningsverktyg och ett användarhanteringssystem för att reglera åtkomstnivåer',
		'Redesigned the app for clearer information access': 'Designade om appen för tydligare informationsåtkomst',
		'Aligned community page design with the app, encouraging profile completion and engagement': 'Anpassade community-sidans design till appen, vilket ökade andelen slutförda profiler och engagemanget',

		/* Project screenshot captions */
		'Colony view \u2014 planet summary and build queue': 'Koloni-vy \u2014 planetöversikt och byggkö',
		'Databank \u2014 searchable concepts and articles': 'Databank \u2014 sökbara begrepp och artiklar',
		'Government \u2014 council, agendas and edicts': 'Regering \u2014 råd, agendor och edikt',
		'Espionage \u2014 spy network operations and assets': 'Spionage \u2014 spionnätverkets operationer och tillgångar',
		'Archaeology \u2014 excavation site and log': 'Arkeologi \u2014 utgrävningsplats och logg',
		'Colonization \u2014 species, designation and districts': 'Kolonisering \u2014 arter, beteckning och distrikt',
		'Star system \u2014 The Unbidden event': 'Stjärnsystem \u2014 The Unbidden',
		'Galaxy map \u2014 empire borders and navigation': 'Galaxkarta \u2014 imperiegränser och navigering',
		'Campaign view \u2014 outliner and top bar': 'Kampanjvy \u2014 outliner och topprad',
		'War \u2014 Battle of Gandia': 'Krig \u2014 slaget vid Gandia',
		'Diplomacy \u2014 Great Powers and relations': 'Diplomati \u2014 stormakter och relationer',
		'Holy Roman Empire \u2014 imperial diet and princes': 'Tysk-romerska riket \u2014 riksdag och furstar',
		'Government \u2014 reforms and court': 'Regering \u2014 reformer och hov',
		'Budget \u2014 income and expenses': 'Budget \u2014 intäkter och utgifter',
		'Age of Renaissance \u2014 advances and era event': 'Renässansen \u2014 framsteg och tidevarvshändelse',
		'Province view \u2014 Constantinople and a natural disaster': 'Provinsvy \u2014 Konstantinopel och en naturkatastrof',
		'Power bloc \u2014 British Empire overview': 'Maktblock \u2014 översikt över brittiska imperiet',
		'State view \u2014 buildings and local prices': 'Delstatsvy \u2014 byggnader och lokala priser',
		'Population \u2014 state demographics': 'Befolkning \u2014 delstatens demografi',
		'Event \u2014 The Silk Expedition': 'Händelse \u2014 The Silk Expedition',
		'Economy \u2014 GDP and standard of living': 'Ekonomi \u2014 BNP och levnadsstandard',
		'Technology tree \u2014 research and innovation': 'Teknikträd \u2014 forskning och innovation',
		'Characters \u2014 agitator overview': 'Karaktärer \u2014 översikt över agitatorer',
		'Journal \u2014 National Awakening': 'Journal \u2014 National Awakening',

		/* Contact and footer */
		'Say hello': 'Säg hej',
		'Send your message below and I\u2019ll get back to you as soon as I can.': 'Skicka ditt meddelande nedan så hör jag av mig så snart jag kan.',
		'Name': 'Namn',
		'Email': 'E-post',
		'Message': 'Meddelande',
		'Or use your own mail app': 'Eller använd din egen e-postapp',
		'Send': 'Skicka',
		'Let\u2019s build something together': 'Låt oss bygga något tillsammans',
		'UX Designer & UI Programmer': 'UX-designer & UI-programmerare',
		'Email Me': 'Mejla mig',
		'Copy email address': 'Kopiera e-postadress',
		'Connect on LinkedIn': 'Kontakta mig på LinkedIn'
	};

	var originals = new WeakMap();
	var applied = new WeakMap();
	var tipOriginals = new WeakMap();
	var current = 'en';
	var pageTitle = document.title;
	var reapplyTimer = null;

	function isExcluded(el) {
		return !el || !el.closest || !!el.closest('script, style, .code-pane, [data-no-i18n]');
	}

	function updateToggle() {
		var btn = document.getElementById('langToggle');
		if (!btn) {
			return;
		}
		var en = btn.querySelector('.lang-opt--en');
		var sv = btn.querySelector('.lang-opt--sv');
		if (en) {
			en.classList.toggle('is-active', current === 'en');
		}
		if (sv) {
			sv.classList.toggle('is-active', current === 'sv');
		}
		btn.setAttribute('aria-label', current === 'en' ? 'Switch to Swedish' : 'Switch to English');
	}

	function translateTips(lang) {
		var tips = document.querySelectorAll('[data-tip]');
		for (var i = 0; i < tips.length; i++) {
			var el = tips[i];
			if (!tipOriginals.has(el)) {
				tipOriginals.set(el, el.getAttribute('data-tip'));
			}
			var original = tipOriginals.get(el);
			var core = original.trim();
			el.setAttribute('data-tip', lang === 'sv' && SV[core] ? SV[core] : original);
		}
	}

	/* Word-by-word text. Elements marked [data-words] keep their English
	   sentence in data-words-en and are re-split into word spans after
	   translating, so the reveal effect never sees half a sentence.
	   [data-letters] elements are split into single letters instead. */
	function renderWords(el, text) {
		el.textContent = '';
		var byLetter = el.hasAttribute('data-letters');
		var parts = byLetter ? text.split('') : text.split(/(\s+)/);
		for (var i = 0; i < parts.length; i++) {
			var part = parts[i];
			if (!part) continue;
			if (/^\s+$/.test(part)) {
				el.appendChild(document.createTextNode(part));
				continue;
			}
			var word = document.createElement('span');
			word.className = 'word';
			word.setAttribute('data-no-i18n', '');
			word.textContent = part;
			el.appendChild(word);
		}
	}

	function applyWords(lang) {
		var els = document.querySelectorAll('[data-words]');
		for (var i = 0; i < els.length; i++) {
			var el = els[i];
			var en = el.getAttribute('data-words-en');
			if (!en) {
				en = el.textContent.trim();
				el.setAttribute('data-words-en', en);
			}
			var translated = lang === 'sv' && SV[en] ? SV[en] : en;
			renderWords(el, translated);
		}
	}

	function applyLang(lang) {
		current = lang;
		applyWords(lang);
		var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
			acceptNode: function (node) {
				return isExcluded(node.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
			}
		});
		var node = walker.nextNode();
		while (node) {
			var original = originals.get(node);
			/* Re-read the text if something else changed it since we last wrote. */
			if (original === undefined || (applied.has(node) && node.nodeValue !== applied.get(node))) {
				original = node.nodeValue;
				originals.set(node, original);
			}
			var match = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
			var core = match[2];
			if (lang === 'sv' && SV[core]) {
				var next = match[1] + SV[core] + match[3];
				node.nodeValue = next;
				applied.set(node, next);
			} else {
				node.nodeValue = original;
				applied.delete(node);
			}
			node = walker.nextNode();
		}
		translateTips(lang);
		document.title = lang === 'sv' ? TITLE_SV : pageTitle;
		document.documentElement.lang = lang;
		updateToggle();
	}

	var contentObserver = null;

	function watchForNewContent() {
		if (!window.MutationObserver) {
			return;
		}
		contentObserver = new MutationObserver(function (mutations) {
			if (current !== 'sv') {
				return;
			}
			var relevant = mutations.some(function (m) {
				if (m.type === 'characterData') {
					return m.target.nodeValue !== applied.get(m.target);
				}
				return m.type === 'childList' && m.addedNodes.length > 0;
			});
			if (!relevant) {
				return;
			}
			clearTimeout(reapplyTimer);
			reapplyTimer = setTimeout(function () {
				/* Re-applying rewrites the DOM, so pause the observer while
				   doing it - otherwise it re-triggers itself forever and
				   the reveal spans never settle. */
				contentObserver.disconnect();
				applyLang(current);
				contentObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
			}, 120);
		});
		contentObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
	}

	function init() {
		var btn = document.getElementById('langToggle');
		var saved = 'en';
		try {
			saved = localStorage.getItem(STORAGE_KEY) || 'en';
		} catch (e) { /* storage may be unavailable */ }
		if (btn) {
			btn.addEventListener('click', function () {
				var next = current === 'en' ? 'sv' : 'en';
				try {
					localStorage.setItem(STORAGE_KEY, next);
				} catch (e) { /* ignore */ }
				applyLang(next);
			});
		}
		watchForNewContent();
		applyWords('en');
		if (saved === 'sv') {
			applyLang('sv');
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
