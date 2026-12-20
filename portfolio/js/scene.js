/* One shared backdrop + bit-by-bit scroll reveals.
   The site scrolls normally from top to bottom, but every section
   shares one fixed animated gradient (with the floating circles).
   Content animates in piece by piece as it scrolls into view and
   animates back out as it leaves, and long-form text (the AI write-up,
   contact lines, experience roles, project taglines, section headers)
   reveals word by word - or letter by letter - with the scroll.

   Progressive enhancement: html.scene-mode is only added after the
   wiring succeeds, and reduced-motion users keep the plain page. */
(function () {
	'use strict';

	var backdrop = document.querySelector('.scene-backdrop');
	if (!backdrop) return;

	var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion) return;

	/* Always start on top: no restored scroll position, no anchor jump.
	   Do it instantly - the page scrolls smoothly by default - and never
	   again after that: a scrollTo on load would yank the page back to the
	   top while the visitor is already reading (load can be many seconds
	   late on this image-heavy page). */
	if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
	if (location.hash) window.history.replaceState(null, '', location.pathname + location.search);
	var rootEl = document.documentElement;
	var prevScrollBehavior = rootEl.style.scrollBehavior;
	rootEl.style.scrollBehavior = 'auto';
	window.scrollTo(0, 0);
	rootEl.style.scrollBehavior = prevScrollBehavior;

	/* Elements that do not animate on their own yet get the block reveal.
	   (.FadeInSegment, .logo and the slider's anime.js pieces already
	   animate themselves and are left alone.) */
	var revealGroups = [
		['#about', '#wrap-cta2, .claude-hero__text, .claude-hero__demo'],
		['#projects', '.slider-chrome, #desktop .slider, #mobile .slider, .project-stepnav'],
		['#contact', '.contact-card__cta, .contact-card__links']
	];

	var revealItems = [];
	revealGroups.forEach(function (group) {
		var root = document.querySelector(group[0]);
		if (!root) return;
		Array.prototype.forEach.call(root.querySelectorAll(group[1]), function (el, i) {
			el.classList.add('step-item');
			/* Stagger only things revealed together; later items enter
			   on their own as you scroll to them. */
			el.style.setProperty('--step-i', String(Math.min(i, 3)));
			revealItems.push(el);
		});
	});

	/* Long-form text that reveals piece by piece. lang.js translates the
	   sentence and splits it into spans for us; [data-letters] splits to
	   single letters (used for the section headers). */
	Array.prototype.forEach.call(document.querySelectorAll('.claude-hero__intro, .contact-card__eyebrow, .slider .item .test'), function (el) {
		el.setAttribute('data-words', '');
	});

	/* The CV line reveals like the AI description text. */
	Array.prototype.forEach.call(document.querySelectorAll('#about p.text-white-50.mb-4'), function (el) {
		el.setAttribute('data-words', '');
	});
	Array.prototype.forEach.call(document.querySelectorAll('.headline .logo'), function (el) {
		el.setAttribute('data-words', '');
		el.setAttribute('data-letters', '');
	});

	/* Experience roles keep their <b> markup: only the plain text runs
	   are split, so the reveal reaches them without touching the tags. */
	Array.prototype.forEach.call(document.querySelectorAll('.exp-role'), function (el) {
		var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
		var nodes = [];
		while (walker.nextNode()) nodes.push(walker.currentNode);
		nodes.forEach(function (node) {
			/* Leave <b> content alone: lang.js splits those titles. */
			if (node.parentElement.closest('b')) return;
			var text = node.nodeValue;
			if (!text || !text.trim()) return;
			var frag = document.createDocumentFragment();
			text.split(/(\s+)/).forEach(function (part) {
				if (!part) return;
				if (/^\s+$/.test(part)) {
					frag.appendChild(document.createTextNode(part));
					return;
				}
				var span = document.createElement('span');
				span.className = 'word';
				span.setAttribute('data-no-i18n', '');
				span.textContent = part;
				frag.appendChild(span);
			});
			node.parentNode.replaceChild(frag, node);
		});
		el.setAttribute('data-scene-words', '');
	});

	/* Bold job titles inside the roles: the whole phrase is a translation
	   key, so lang.js can translate it and split it into words too. */
	Array.prototype.forEach.call(document.querySelectorAll('#about .exp-role b'), function (el) {
		el.setAttribute('data-words', '');
	});

	document.documentElement.classList.add('scene-mode');

	/* ---- In and out reveals ---- */
	if ('IntersectionObserver' in window) {
		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				entry.target.classList.toggle('is-shown', entry.isIntersecting);
			});
		}, { threshold: 0, rootMargin: '-40px 0px -40px 0px' });
		revealItems.forEach(function (el) { observer.observe(el); });
	} else {
		revealItems.forEach(function (el) { el.classList.add('is-shown'); });
	}

	/* ---- Word-by-word reveal, tied to the scroll position ---- */
	function updateWords() {
		var vh = window.innerHeight;
		var blocks = document.querySelectorAll('[data-words], [data-scene-words]');
		Array.prototype.forEach.call(blocks, function (block) {
			/* The pinned experience scene owns its own words. */
			if (block.closest && block.closest('.pin-col')) return;
			/* A header is two .logo spans but one sentence: reveal the
			   whole .headline as one unit, from its first logo only. */
			var headline = block.closest && block.closest('.headline');
			if (headline && headline.querySelector('.logo') !== block) return;
			var unit = headline || block;
			/* Both experience rows share one progress (the list's
			   position), so they fill in at the same time. */
			var expList = block.closest && block.closest('.exp-list');
			var rect = (expList || unit).getBoundingClientRect();
			if (rect.bottom < -40 || rect.top > vh + 40) return; /* off screen */
			var words = unit.__words;
			/* Re-query when lang.js re-split the text: the cached spans
			   would be detached and nothing would ever light up. */
			if (!words || !words.length || (words[0] && !words[0].isConnected)) {
				/* Bold titles are their own block: do not toggle them twice. */
				words = Array.prototype.filter.call(unit.querySelectorAll('.word'), function (w) {
					var inB = w.closest('b');
					return !inB || inB === block;
				});
				unit.__words = words;
				unit.__lit = -1;
			}
			if (!words.length) return;
			/* Headers start as they enter. Project taglines start earliest,
			   the resume line a touch earlier than the rest; other
			   descriptions start a little later, so they do not fill in
			   while the header above them is still folding. */
			var start;
			if (headline) start = vh;
			else if (block.closest && block.closest('#projects')) start = vh * 0.9;
			else if (block.closest && block.closest('#about .row:first-of-type > [class^="col"] + [class^="col"]')) start = vh * 0.8;
			else start = vh * 0.65;
			/* Headers keep the pinned header's per-letter pace (~2.2% of
			   the viewport per letter) whatever their length. */
			var span = headline ? Math.max(vh * 0.15, (words.length - 1) * vh * 0.031) : vh * 0.4;
			var progress = Math.max(0, Math.min(1, (start - rect.top) / span));
			/* Text at the end of the page (the contact card role line) can
			   never travel high enough to reach the normal finish line, so
			   its last word never lit up. If the page bottoms out first,
			   stretch the reveal so it completes at the last reachable
			   scroll position instead. */
			var docTop = rect.top + window.pageYOffset;
			/* Finish a little before the absolute end, so the last word is
			   already lit while the page settles on its final position. */
			var endScroll = Math.max(0, maxScroll() - vh * 0.08);
			var reachable = (start - (docTop - endScroll)) / span;
			if (reachable > 0 && reachable < 1) {
				progress = Math.min(1, progress / reachable);
			}
			var lit = Math.round(progress * words.length);
			if (unit.__lit === lit) return;
			unit.__lit = lit;
			for (var i = 0; i < words.length; i++) {
				words[i].classList.toggle('is-on', i < lit);
			}
		});
	}

	/* After a language switch or a slider change the spans are re-rendered
	   or moved: drop the caches and re-evaluate shortly after. */
	function resetWordCaches() {
		Array.prototype.forEach.call(document.querySelectorAll('[data-words], [data-scene-words]'), function (block) {
			block.__words = null;
			block.__lit = -1;
			/* Headers are cached on the .headline, not the .logo span. */
			var headline = block.closest && block.closest('.headline');
			if (headline) {
				headline.__words = null;
				headline.__lit = -1;
			}
		});
	}

	document.addEventListener('click', function (event) {
		if (!event.target.closest) return;
		if (event.target.closest('#langToggle')) {
			/* The switch re-splits every sentence, so the pinned scene's
			   word list and scroll track are measured again too. */
			window.setTimeout(function () { resetWordCaches(); measurePin(); updateWords(); }, 400);
			return;
		}
		if (event.target.closest('.slider .nav, .project-stepnav')) {
			[300, 900, 1600].forEach(function (delay) { window.setTimeout(updateWords, delay); });
		}
	}, true);

	/* ---- Pinned experience scene ----
	   The experience list sticks in place while its words fly in one at
	   a time, and the page only moves on once every word has appeared.
	   The column gets a tall scroll track; the list is sticky inside it. */
	/* The pinned scene can be switched off: the experience then reveals
	   like the other sections (set to true to pin it again). */
	var PIN_EXPERIENCE = false;
	var pinScene = document.querySelector('#about .row:first-of-type > [class^="col"]:first-child');
	var pinSticky = pinScene ? pinScene.querySelector('.pin-sticky') : null;
	var pin = null;

	if (PIN_EXPERIENCE && pinScene && pinSticky) {
		pinScene.classList.add('pin-col');
		pinSticky.classList.add('pin-sticky');
	}

	function measurePin() {
		if (!PIN_EXPERIENCE || !pinScene || !pinSticky) return;
		pinScene.style.minHeight = '';
		void pinScene.offsetHeight;
		var vh = window.innerHeight;
		var sticky = vh * 0.28; /* matches the sticky top in the CSS */
		var enter = vh * 0.95; /* reveal starts just before the scene is reached */
		var hold = vh * 0.3; /* brief beat with the last words on screen */
		var colTop = pinScene.getBoundingClientRect().top + window.pageYOffset;
		var expTop = pinSticky.getBoundingClientRect().top + window.pageYOffset;
		var words = pinSticky.querySelectorAll('.word');
		var perWord = 35; /* px of scroll per revealed word */
		/* The header is split into single letters, but it should not cost a
		   whole word slot per letter: it gets a few slots, so several
		   letters appear on each scroll step instead of one. */
		var headerSlots = 6;
		var header = [];
		var body = [];
		Array.prototype.forEach.call(words, function (w) {
			(w.closest('.headline') ? header : body).push(w);
		});
		var headShare = Math.min(header.length, headerSlots);
		var gap = 1; /* empty slots between the header and the descriptions */
		var slots = body.length + headShare + gap;
		/* Letters fold one at a time, in reading order. */
		header.forEach(function (w, k) {
			w.__rank = (k + 0.5) / header.length * (headShare / slots);
		});
		body.forEach(function (w, j) {
			w.__rank = (headShare + gap + j) / slots;
		});
		pinScene.style.minHeight = (expTop - colTop + pinSticky.offsetHeight + slots * perWord + hold) + 'px';
		pin = {
			words: words,
			slot: -1,
			start: expTop - enter,
			travel: Math.max(1, slots * perWord) + (enter - sticky),
			/* Slow zone for the wheel: from the last word until one
			   screen after the sticky release. */
			slowFrom: expTop + slots * perWord - sticky,
			slowTo: expTop + slots * perWord + hold - sticky + vh
		};
		updatePin();
	}

	function updatePin() {
		if (!pin) return;
		/* The language switch re-splits the words: measure again when the
		   spans we ranked are no longer the ones on the page. */
		if (pin.words.length && !pin.words[0].isConnected) { measurePin(); return; }
		var progress = Math.max(0, Math.min(1, (window.pageYOffset - pin.start) / pin.travel));
		var slot = Math.round(progress * 1000);
		if (pin.slot !== slot) {
			pin.slot = slot;
			for (var i = 0; i < pin.words.length; i++) {
				pin.words[i].classList.toggle('is-on', pin.words[i].__rank < progress);
			}
		}
	}

	/* After DOMContentLoaded so lang.js has already split every word. */
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', measurePin);
	} else {
		measurePin();
	}
	window.addEventListener('load', measurePin);
	window.addEventListener('resize', measurePin);

	window.addEventListener('scroll', function () {
		updateWords();
		updatePin();
		updateBackdrop();
		updateHero();
	}, { passive: true });
	window.addEventListener('resize', updateWords);
	window.addEventListener('load', updateWords);
	updateWords();
	updatePin();

	/* ---- Slower, eased wheel scrolling ----
	   Each wheel notch moves a fraction of the browser default and the
	   page eases towards it instead of jumping, so content is not
	   scrolled past before it has been read. Keyboard, scrollbar, touch
	   and the gallery modal keep their native scrolling. */
	var WHEEL_SPEED = 0.4; /* share of the wheel distance that is scrolled */
	var WHEEL_EASE = 0.14; /* share of the remaining distance per frame */
	var WHEEL_LEAD = 350; /* the glide never runs further ahead than this */

	var wheelTarget = window.pageYOffset;
	var wheelFrame = null;
	var wheelActive = false;
	var wheelFree = false; /* gliding to a skip target: no lead cap */

	function maxScroll() {
		return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
	}

	function wheelStep() {
		var y = window.pageYOffset;
		var diff = wheelTarget - y;
		if (Math.abs(diff) < 0.6) {
			window.scrollTo(0, wheelTarget);
			wheelFrame = null;
			wheelActive = false;
			wheelFree = false;
			document.documentElement.style.scrollBehavior = '';
			return;
		}
		window.scrollTo(0, y + diff * WHEEL_EASE);
		wheelFrame = window.requestAnimationFrame(wheelStep);
	}

	function stopWheel() {
		wheelActive = false;
		wheelFree = false;
		wheelTarget = window.pageYOffset;
		if (wheelFrame) {
			window.cancelAnimationFrame(wheelFrame);
			wheelFrame = null;
			document.documentElement.style.scrollBehavior = '';
		}
	}

	window.addEventListener('wheel', function (event) {
		/* Leave pinch zoom, the gallery modal and already-handled
		   events (the project slider) alone. */
		if (event.ctrlKey || event.defaultPrevented) return;
		if (document.body.classList.contains('modal-open')) return;
		var delta = event.deltaY;
		if (!delta) return;
		if (event.deltaMode === 1) delta *= 16; /* lines */
		else if (event.deltaMode === 2) delta *= window.innerHeight; /* pages */
		event.preventDefault();
		/* The eased scroll drives scrollTo itself: no CSS smoothing. */
		document.documentElement.style.scrollBehavior = 'auto';
		if (!wheelActive) {
			wheelActive = true;
			wheelTarget = window.pageYOffset;
		}
		/* Half speed around the end of the pinned experience, eased in
		   and out, so leaving it does not feel like a jump. Only when
		   scrolling down - going back up should not be slowed. */
		var factor = 1;
		var y0 = window.pageYOffset;
		if (pin && delta > 0 && y0 > pin.slowFrom && y0 < pin.slowTo) {
			var edge = 180;
			var t = Math.min(1, Math.min(y0 - pin.slowFrom, pin.slowTo - y0) / edge);
			factor = 1 - 0.5 * t;
		}
		wheelTarget = Math.max(0, Math.min(maxScroll(), wheelTarget + delta * WHEEL_SPEED * factor));
		/* Scrolling up skips the pinned scene instead of being held in
		   it: glide straight to where it starts. */
		if (pin && delta < 0 && wheelTarget > pin.start && wheelTarget < pin.slowTo) {
			wheelTarget = pin.start;
			wheelFree = true;
		}
		/* Cap how far the target can build up while the page is still
		   catching up: a fast fling must not carry on for long after it.
		   (Not while gliding to a skip target - that is meant to travel.) */
		if (!wheelFree) {
			wheelTarget = Math.max(window.pageYOffset - WHEEL_LEAD, Math.min(window.pageYOffset + WHEEL_LEAD, wheelTarget));
		}
		if (!wheelFrame) wheelFrame = window.requestAnimationFrame(wheelStep);
	}, { passive: false });

	/* Anything else that scrolls (keys, scrollbar drag) wins over the
	   easing instead of fighting it. */
	var scrollKeys = [' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'];
	window.addEventListener('keydown', function (event) {
		if (scrollKeys.indexOf(event.key) > -1) stopWheel();
	}, { passive: true });
	window.addEventListener('mousedown', stopWheel, { passive: true });

	/* ---- Backdrop tint follows the scroll ----
	   The fixed gradient starts sand-warm at the top, turns green through
	   the experience scene and is nearly black by the portfolio. */
	var backdropStops = [
		{ a: [94, 95, 87], b: [200, 196, 184] }, /* muted linen */
		{ a: [18, 30, 26], b: [36, 57, 50] }, /* green, slightly toned down */
		{ a: [8, 9, 8], b: [18, 20, 18] },     /* near black */
		{ a: [58, 56, 44], b: [124, 116, 92] } /* warm dusk */
	];
	var aboutSection = document.querySelector('#about');
	var projectsSection = document.querySelector('#projects');
	var aiSection = document.querySelector('#ai-workflow');
	var contactSection = document.querySelector('#contact');
	var lastTint = '';

	function mixColor(from, to, t) {
		return 'rgb(' + Math.round(from[0] + (to[0] - from[0]) * t) +
			', ' + Math.round(from[1] + (to[1] - from[1]) * t) +
			', ' + Math.round(from[2] + (to[2] - from[2]) * t) + ')';
	}

	function updateBackdrop() {
		var y = window.pageYOffset;
		var aboutTop = aboutSection ? aboutSection.getBoundingClientRect().top + y : window.innerHeight;
		var projectsTop = projectsSection ? projectsSection.getBoundingClientRect().top + y : aboutTop * 2;
		var aiTop = aiSection ? aiSection.getBoundingClientRect().top + y : projectsTop + window.innerHeight;
		var contactTop = contactSection ? contactSection.getBoundingClientRect().top + y : aiTop * 1.5;
		if (projectsTop <= aboutTop) projectsTop = aboutTop + 1;
		if (aiTop <= projectsTop) aiTop = projectsTop + 1;
		if (contactTop <= aiTop) contactTop = aiTop + 1;
		/* Sand at the top, green through the experience, dark at the
		   portfolio, green again for the AI block (it reads like the
		   experience scene) and sand for the contact section. The green
		   holds until the last screen and a half before the portfolio
		   instead of fading the whole way. */
		var greenHold = Math.min(projectsTop - 1, Math.max(aboutTop + 1, projectsTop - window.innerHeight * 1.5));
		/* The AI block keeps the green too; it only warms to sand just
		   before the contact section. */
		var aiHold = Math.min(contactTop - 1, Math.max(aiTop + 1, contactTop - window.innerHeight));
		/* A warm dusk stop instead of the muddy olive that green and
		   beige make when they are mixed directly. */
		var duskAt = (aiHold + contactTop) / 2;
		var points = [
			{ at: 0, stop: backdropStops[0] },
			{ at: aboutTop, stop: backdropStops[1] },
			{ at: greenHold, stop: backdropStops[1] },
			{ at: projectsTop, stop: backdropStops[2] },
			{ at: aiTop, stop: backdropStops[1] },
			{ at: aiHold, stop: backdropStops[1] },
			{ at: duskAt, stop: backdropStops[3] },
			{ at: contactTop, stop: backdropStops[0] }
		];
		var seg = 0;
		for (var i = 0; i < points.length - 1; i++) {
			if (y >= points[i].at) seg = i;
		}
		var from = points[seg].stop;
		var to = points[seg + 1].stop;
		var t = (y - points[seg].at) / Math.max(1, points[seg + 1].at - points[seg].at);
		t = Math.max(0, Math.min(1, t));
		var key = seg + ':' + Math.round(t * 100);
		if (key === lastTint) return;
		lastTint = key;
		backdrop.style.setProperty('--scene-a', mixColor(from.a, to.a, t));
		backdrop.style.setProperty('--scene-b', mixColor(from.b, to.b, t));
	}

	/* ---- Tablet project carousel ----
	   Below the desktop layout every project is its own stacked slider.
	   Wrapping them lets the CSS show one swipe carousel instead (it only
	   applies under 992px); arrows help mouse users on small windows. */
	var mobileProjects = document.getElementById('mobile');
	if (mobileProjects) {
		var carousel = document.createElement('div');
		carousel.className = 'project-carousel';
		Array.prototype.slice.call(mobileProjects.children).forEach(function (child) {
			if (child.classList && child.classList.contains('slider')) carousel.appendChild(child);
		});
		if (carousel.children.length) {
			var shell = document.createElement('div');
			shell.className = 'project-carousel-shell';
			shell.appendChild(carousel);
			[['prev', '\u2039', -1], ['next', '\u203a', 1]].forEach(function (spec) {
				var arrow = document.createElement('button');
				arrow.type = 'button';
				arrow.className = 'carousel-arrow carousel-arrow--' + spec[0];
				arrow.setAttribute('aria-label', spec[0] === 'prev' ? 'Previous project' : 'Next project');
				arrow.innerHTML = spec[1];
				arrow.addEventListener('click', function () {
					carousel.scrollBy({ left: spec[2] * carousel.clientWidth, behavior: 'smooth' });
				});
				shell.appendChild(arrow);
			});
			mobileProjects.appendChild(shell);
			/* x / y index under the section header, kept in sync with the
			   carousel's scroll position. */
			var slideCount = carousel.children.length;
			var indexEl = document.createElement('div');
			indexEl.className = 'project-index carousel-index';
			indexEl.setAttribute('aria-hidden', 'true');
			indexEl.innerHTML = '<span class="project-index__count"><span class="project-index__current">01</span> / ' + (slideCount < 10 ? '0' : '') + slideCount + '</span><span class="project-index__track"><span class="project-index__fill" style="width:' + (100 / slideCount) + '%"></span></span>';
			var currentEl = indexEl.querySelector('.project-index__current');
			var fillEl = indexEl.querySelector('.project-index__fill');
			carousel.addEventListener('scroll', function () {
				var idx = Math.max(0, Math.min(slideCount - 1, Math.round(carousel.scrollLeft / carousel.clientWidth)));
				currentEl.textContent = (idx + 1 < 10 ? '0' : '') + (idx + 1);
				fillEl.style.width = ((idx + 1) / slideCount * 100) + '%';
			}, { passive: true });
			/* Right after the header text, inside the same centred block,
			   so the row's spacing does not push it down. */
			var headlineEl = mobileProjects.querySelector('.headline');
			if (headlineEl) headlineEl.parentNode.insertBefore(indexEl, headlineEl.nextSibling);
			else mobileProjects.insertBefore(indexEl, mobileProjects.firstChild);
		}
	}

	/* ---- Figma demo: switch to the in-game look ----
	   The second prompt in the chat asks for the Stellaris UI; the CSS
	   types it at 27.6s, so once the demo runs the canvas adopts the
	   game's visual language after the reply. */
	var figmaDemo = document.querySelector('.demo-content[data-game="figma"]');
	if (figmaDemo && window.MutationObserver) {
		var hifiTimer = null;
		/* Keyed on is-selected, not run: the loop removes and re-adds run
		   in the same task, so a run-based reset never sees the gap.
		   A run restart (replay) is detected from the mutation records'
		   old values instead. */
		var syncHifi = function (records) {
			if (records) {
				/* A run restart shows up as one record whose old value had
				   run, followed by one whose old value did not (run was
				   removed and re-added in the same task). */
				var hadRun = false;
				var lostRun = false;
				for (var i = 0; i < records.length; i++) {
					var old = records[i].oldValue || '';
					if (old.indexOf('run') > -1) hadRun = true;
					else lostRun = true;
				}
				if (hadRun && lostRun && figmaDemo.classList.contains('run')) {
					if (hifiTimer) {
						window.clearTimeout(hifiTimer);
						hifiTimer = null;
					}
					figmaDemo.classList.remove('is-hifi');
				}
			}
			var active = figmaDemo.classList.contains('is-selected');
			if (active && !hifiTimer && !figmaDemo.classList.contains('is-hifi')) {
				hifiTimer = window.setTimeout(function () {
					hifiTimer = null;
					/* Toggle so the polish transition replays even when the
					   panel was never deselected between loops. */
					figmaDemo.classList.remove('is-hifi');
					void figmaDemo.offsetWidth;
					figmaDemo.classList.add('is-hifi');
				}, 31000);
			} else if (!active && (hifiTimer || figmaDemo.classList.contains('is-hifi'))) {
				if (hifiTimer) {
					window.clearTimeout(hifiTimer);
					hifiTimer = null;
				}
				figmaDemo.classList.remove('is-hifi');
			}
		};
		new MutationObserver(syncHifi).observe(figmaDemo, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
		syncHifi();
	}

	/* ---- Collage videos ----
	   preload="none" keeps them from downloading until they are on
	   screen; then they play, and pause again when they leave. */
	var projectVideos = document.querySelectorAll('.project-video');
	if (projectVideos.length) {
		if ('IntersectionObserver' in window) {
			var videoObserver = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						var playing = entry.target.play();
						if (playing && playing.catch) playing.catch(function () {});
					} else {
						entry.target.pause();
					}
				});
			}, { rootMargin: '120px 0px' });
			Array.prototype.forEach.call(projectVideos, function (video) { videoObserver.observe(video); });
		} else {
			Array.prototype.forEach.call(projectVideos, function (video) { video.play(); });
		}
	}

	/* ---- Hero exit ----
	   The landing copy drifts up and fades as it leaves, instead of just
	   scrolling away. */
	var heroCopies = document.querySelectorAll('.masthead .hero-copy');
	var heroProgress = -1;

	function updateHero() {
		var progress = Math.max(0, Math.min(1, window.pageYOffset / (window.innerHeight * 0.8)));
		if (Math.abs(progress - heroProgress) < 0.01) return;
		heroProgress = progress;
		Array.prototype.forEach.call(heroCopies, function (el) {
			/* Fade fully out on the way down, mirroring the reveal-in of
			   the headers below. */
			el.style.opacity = progress ? String(1 - progress) : '';
			el.style.transform = progress ? 'translateY(' + (-progress * 60).toFixed(1) + 'px)' : '';
		});
	}

	/* ---- Counter-magnet buttons ----
	   A button eases away as the cursor approaches it, sits still while
	   hovered, and settles back softly once the cursor leaves. */
	function initCounterMagnet(btn, zone) {
		if (!btn || !zone) return;
		var RADIUS = 180;
		var PUSH = 14;
		zone.addEventListener('mousemove', function (event) {
			var rect = btn.getBoundingClientRect();
			/* Hovering the button itself: leave it exactly where it is. */
			if (event.clientX >= rect.left && event.clientX <= rect.right &&
				event.clientY >= rect.top && event.clientY <= rect.bottom) return;
			/* Distance from the cursor to the nearest point of the button. */
			var nx = Math.max(rect.left, Math.min(rect.right, event.clientX));
			var ny = Math.max(rect.top, Math.min(rect.bottom, event.clientY));
			var dist = Math.hypot(event.clientX - nx, event.clientY - ny);
			var cx = event.clientX - (rect.left + rect.width / 2);
			var cy = event.clientY - (rect.top + rect.height / 2);
			var len = Math.hypot(cx, cy) || 1;
			var push = dist < RADIUS ? (1 - dist / RADIUS) * PUSH : 0;
			if (push) {
				btn.classList.remove('is-unmagnetising');
				btn.style.transform = 'translate(' + (-cx / len * push).toFixed(1) + 'px, ' + (-cy / len * push).toFixed(1) + 'px)';
			} else {
				/* Ease back over a longer, softer curve than the pull. */
				btn.classList.add('is-unmagnetising');
				btn.style.transform = '';
			}
		});
		zone.addEventListener('mouseleave', function () {
			btn.classList.add('is-unmagnetising');
			btn.style.transform = '';
		});
	}

	/* Only the hero CTA: on the CV button a dodging download link is
	   more annoying than fun. */
	if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
		/* The zone must surround the button on every side - a column ends
		   right below its last child, so approaching from below would
		   never reach it. */
		var heroBtn = document.querySelector('.masthead .btn-one');
		initCounterMagnet(heroBtn, heroBtn ? heroBtn.closest('.masthead') : null);
	}

	updateHero();
	updateBackdrop();
})();
