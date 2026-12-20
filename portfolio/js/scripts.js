    
    // Wrap every letter in a span
    var textWrapper = document.querySelector('.ml14 .letters');
    textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

    anime.timeline({loop: false})
    .add({
        targets: '.ml14 .line',
        scaleX: [0,1],
        opacity: [0.5,1],
        easing: "easeInOutExpo",
        duration: 1100
    }).add({
        targets: '.ml14 .letter',
        opacity: [0,1],
        translateX: [40,0],
        translateZ: 0,
        scaleX: [0.3, 1],
        easing: "easeOutExpo",
        duration: 1100,
        offset: '-=600',
        delay: (el, i) => 150 + 25 * i
    });
    
    
// Refs
const wrapCta  = document.querySelector('#wrap-cta'),
      btnCta   = document.querySelector('#cta'),
      content  = document.querySelector('#content'),
      btnClose = document.querySelector('#close');


// Anime.js Commons Values for SVG Morph
const common = {
  targets: '.polymorph',
  easing: 'easeOutQuad',
  duration: 600,
  loop: false
};


// // Show content on click
// btnCta.addEventListener('click', () => {
//   // Elements apparence
//   wrapCta.classList.remove('active');
//   content.classList.add('active');
  
//   // Morph SVG
//   anime({
//     ...common,
//     points: [
//       { value: '215,110 0,110 186,86 215,0' }
//     ],
//   });
// });


// // Hide content  
// btnClose.addEventListener('click', () => {
//   // Elements apparence
//   content.classList.remove('active');
//   wrapCta.classList.add('active');
  
//   // Morph SVG
//   anime({
//     ...common,
//     points: [
//       { value: '215,110 0,110 0,0 215,0' }
//     ]
//   }); 
// });

    
    //Portfolio*

    /* Slider media management.
       Every project slide is stacked in the DOM at once. Left alone, all of
       their GIFs decode and animate continuously (100+ MB of frames), even on
       slides nobody can see. Hidden slides park their source in data-src so the
       browser stops the animation; the slider turns only the visible ones back
       on. */
    function itemMediaImages(root) {
        return root.querySelectorAll ? root.querySelectorAll(".imgs img") : [];
    }

    function isGifSource(src) {
        return /\.gif(\?.*)?$/i.test(src || "");
    }

    function setItemMedia(root, active) {
        Array.prototype.forEach.call(itemMediaImages(root), function (img) {
            var src = img.getAttribute("src");
            var stored = img.getAttribute("data-src");
            if (active) {
                if (!src && stored) img.setAttribute("src", stored);
            } else if (isGifSource(src)) {
                img.setAttribute("data-src", src);
                img.removeAttribute("src");
            }
        });
    }

    // Park everything up front; the sliders below re-enable what is visible.
    Array.prototype.forEach.call(document.querySelectorAll(".slider .item"), function (item) {
        setItemMedia(item, false);
    });

    function init() {
        const slider = document.querySelector(".slider");
        const nextBtn = slider.querySelector(".slider .nav .next");
        const prevBtn = slider.querySelector(".slider .nav .prev");
        const items = slider.querySelectorAll(".slider .item");
        const chromeRoot = slider.closest("#desktop") || slider;
        const chromeCurrent = chromeRoot.querySelector(".slider-chrome__current");
        const chromeTotal = chromeRoot.querySelector(".slider-chrome__total");
        const chromeFill = chromeRoot.querySelector(".slider-chrome__fill");
        const stepPrev = chromeRoot.querySelector(".project-stepnav__btn--prev");
        const stepNext = chromeRoot.querySelector(".project-stepnav__btn--next");

        function padCount(value) {
            return String(value).padStart(2, "0");
        }

        function projectTitleAt(index) {
            const item = items[index];
            const title = item ? item.querySelector(".project-title") : null;
            return title ? title.textContent.trim() : "";
        }

        function updateStepNav(index) {
            const prevIndex = index === 0 ? items.length - 1 : index - 1;
            const nextIndex = index === items.length - 1 ? 0 : index + 1;
            if (stepPrev) {
                stepPrev.querySelector(".project-stepnav__label").textContent = projectTitleAt(prevIndex);
                stepPrev.setAttribute("aria-label", "Previous project: " + projectTitleAt(prevIndex));
            }
            if (stepNext) {
                stepNext.querySelector(".project-stepnav__label").textContent = projectTitleAt(nextIndex);
                stepNext.setAttribute("aria-label", "Next project: " + projectTitleAt(nextIndex));
            }
        }

        function updateChrome(index) {
            if (chromeTotal) chromeTotal.textContent = padCount(items.length);
            if (chromeCurrent) chromeCurrent.textContent = padCount(index + 1);
            if (chromeFill) chromeFill.style.width = ((index + 1) / items.length) * 100 + "%";
            updateStepNav(index);
        }

        updateChrome(0);
    
        let current = 0;
    
        items.forEach((item) => {
        const textWrapper = item.querySelector(".wrap");
        textWrapper.innerHTML = textWrapper.textContent.replace(
            /\S/g,
            "<span class='letter'>$&</span>"
        );
        });
    
        function anim(current, next, callback) {
        const currentImgs = current.querySelectorAll(".img");
        const currentText = current.querySelectorAll(".content .letter");
        const nextImgs = next.querySelectorAll(".img");
        const nextText = next.querySelectorAll(".content .letter");
    
        const t = 400;
        const offset = "-=" + t*.4;
        const imgOffset = t*.8;
    
        const tl = anime.timeline({
            easing: "easeInOutQuint",
            duration: t,
            complete: callback
        });
    
        // Add children
        tl.add({
            targets: currentText,
            translateY: [0, '-.75em'],
            /*clipPath: ['polygon(0 0, 100% 0, 100% 100%, 0% 100%)', 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)'],*/
            opacity: [1, 0],
            easing: "easeInQuint",
            duration: t,
            delay: (el, i) => 10 * (i + 1)
        })
            .add(
            {
                targets: currentImgs[0],
                translateY: -600,
                translateZ: 0,
                rotate: [0, '-15deg'],
                opacity: [1, 0],
                easing: "easeInCubic"
            },
            0
            )
            .add(
            {
                targets: currentImgs[1],
                translateY: -600,
                translateZ: 0,
                rotate: [0, '15deg'],
                opacity: [1, 0],
                easing: "easeInCubic"
            },
            "-=" + imgOffset
            )
            .add(
            {
                targets: currentImgs[2],
                translateY: -600,
                translateZ: 0,
                rotate: [0, '-15deg'],
                opacity: [1, 0],
                easing: "easeInCubic"
            },
            "-=" + imgOffset
            )
            .add(
            {
                targets: currentImgs[3],
                translateY: -600,
                translateZ: 0,
                rotate: [0, '15deg'],
                opacity: [1, 0],
                easing: "easeInCubic"
            },
            "-=" + imgOffset
            )
            .add({
            targets: current,
            opacity: 0,
            visibility: 'hidden',
            duration: 10,
            easing: "easeInCubic"
            })
            .add(
            {
                targets: next,
                opacity: 1,
                visibility: 'visible',
                duration: 10
            },
            offset
            )
            .add(
            {
                targets: nextImgs[0],
                translateY: [600, 0],
                translateZ: 0,
                rotate: ['15deg', 0],
                opacity: [0, 1],
                easing: "easeOutCubic"
            },
            offset
            )
            .add(
            {
                targets: nextImgs[1],
                translateY: [600, 0],
                translateZ: 0,
                rotate: ['-15deg', 0],
                opacity: [0, 1],
                easing: "easeOutCubic"
            },
            "-=" + imgOffset
            )
            .add(
            {
                targets: nextImgs[2],
                translateY: [600, 0],
                translateZ: 0,
                rotate: ['15deg', 0],
                opacity: [0, 1],
                easing: "easeOutCubic"
            },
            "-=" + imgOffset
            )
            .add(
            {
                targets: nextImgs[3],
                translateY: [600, 0],
                translateZ: 0,
                rotate: ['-15deg', 0],
                opacity: [0, 1],
                easing: "easeOutCubic"
            },
            "-=" + imgOffset
            )
            .add(
            {
                targets: nextText,
                translateY: ['.75em', 0],
                translateZ: 0,
                /*clipPath: ['polygon(0 0, 100% 0, 100% 0, 0 0)','polygon(0 0, 100% 0, 100% 100%, 0% 100%)'],*/
                opacity: [0, 1],
                easing: "easeOutQuint",
                duration: t*1.5,
                delay: (el, i) => 10 * (i + 1)
            },
            offset
            );

        return tl;
        }
    
        let activeTimeline = null;
        let activeCommit = null;

        function resetSliderVisuals() {
            Array.prototype.forEach.call(items, function (item) {
                item.style.opacity = "";
                item.style.visibility = "";
                Array.prototype.forEach.call(item.querySelectorAll(".img, .letter"), function (el) {
                    el.style.opacity = "";
                    el.style.transform = "";
                });
            });
        }

        // A click during the transition used to be ignored. Instead, snap the
        // running transition to its end state and let the new one start from
        // there, so the controls always respond.
        function commitActiveTransition() {
            if (!activeTimeline) return;
            activeTimeline.pause();
            activeTimeline = null;
            var commit = activeCommit;
            activeCommit = null;
            if (commit) commit();
            resetSliderVisuals();
        }
    
        function updateSlider(newIndex) {
        const currentItem = items[current];
        const newItem = items[newIndex];

        // The 01 / 09 counter should react the moment the arrow is pressed;
        // it used to wait for the whole transition to finish.
        updateChrome(newIndex);

        // Start loading the incoming GIFs now so they are ready by the time
        // the transition finishes.
        setItemMedia(newItem, true);
    
        function callback() {
            activeTimeline = null;
            activeCommit = null;
            currentItem.classList.remove("is-active");
            newItem.classList.add("is-active");
            setItemMedia(currentItem, false);
            current = newIndex;
        }

        activeCommit = callback;
        activeTimeline = anim(currentItem, newItem, callback);
        }
    
        function next() {
        commitActiveTransition();
        const newIndex = current === items.length - 1 ? 0 : current + 1;
        updateSlider(newIndex);
        }
    
        function prev() {
        commitActiveTransition();
        const newIndex = current === 0 ? items.length - 1 : current - 1;
        updateSlider(newIndex);
        }
    
        nextBtn.onclick = next;
        prevBtn.onclick = prev;

        if (stepPrev) stepPrev.onclick = prev;
        if (stepNext) stepNext.onclick = next;

        // The desktop slider is display:none below 992px. Keep its (huge)
        // media parked unless it is actually on screen.
        const desktopQuery = window.matchMedia("(min-width: 992px)");
        function syncDesktopMedia() {
            if (desktopQuery.matches) {
                setItemMedia(items[current], true);
            } else {
                items.forEach(item => setItemMedia(item, false));
            }
        }
        if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", syncDesktopMedia);
        else if (desktopQuery.addListener) desktopQuery.addListener(syncDesktopMedia);
        syncDesktopMedia();
    }
    
    document.addEventListener("DOMContentLoaded", init);

    // Mobile project list: nine tall cards stacked vertically. Only the ones
    // near the viewport keep their GIFs running.
    (function initMobileMedia() {
        const sliders = document.querySelectorAll("#mobile .slider");
        if (!sliders.length) return;
        if (!("IntersectionObserver" in window)) {
            sliders.forEach(slider => setItemMedia(slider, true));
            return;
        }
        const mediaObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                setItemMedia(entry.target, entry.isIntersecting);
            });
        }, { rootMargin: "300px 0px" });
        sliders.forEach(slider => mediaObserver.observe(slider));
    })();
  
    
    
    //Text marker*
    (function (document) {
        const markers = [...document.querySelectorAll('mark')];
        
        const observer = new IntersectionObserver(entries => {
        entries.forEach((entry) => {
            if (entry.intersectionRatio > 0) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
            }
        });
        }, {
        threshold: 0.8
        });
        
        markers.forEach(mark => {
        observer.observe(mark);
        });
    })(document);
     
     
     
     //Redirect to portfolio*
    function portfolioRedirect(){
        var url = "#projects";
        window.location.href = url;
    };

    //Fade in text animation*
    const intersectAnimation = function(entries, observer){
        entries.forEach(entry => {
          if(entry.isIntersecting){
            entry.target.classList.add('inview');
            observer.unobserve(entry.target);
          }
        });
      }


    const segments2 = document.getElementsByClassName('logo')
    Array.prototype.forEach.call(
        segments2,
        (segment) => {
            const io = new IntersectionObserver(intersectAnimation);
            io.observe(segment);
        }
      );

      const segments = document.getElementsByClassName('FadeInSegment')
      Array.prototype.forEach.call(
          segments,
          (segment) => {
              const io = new IntersectionObserver(intersectAnimation);
              io.observe(segment);
          }
        );

      // Claude demo: game switcher tabs + play typing animation once per panel
      const claudeDemo = document.getElementById('claudeDemo');
      if (claudeDemo) {
          const filenames = {
              stellaris: 'colony_view.gui â€” Claude',
              victoria: 'state_view.gui â€” Claude',
              eu5: 'province_view.gui â€” Claude',
              kangerluk: 'Plant Detail.swift \u2014 Claude',
              figma: 'Colony Panel.fig â€” Figma'
          };
          const filenameEl = document.getElementById('demoFilename');
          const switchBtns = claudeDemo.querySelectorAll('.demo-switch-btn');
          const panels = claudeDemo.querySelectorAll('.demo-content');
          const demoBody = claudeDemo.querySelector('.demo-body');

          const playPanel = function(panel) {
              panel.classList.remove('run');
              void panel.offsetWidth; // force reflow so the animation can restart
              panel.classList.add('run');
          };

          let releaseHeight = null;
          const setActiveGame = function(game) {
              const startHeight = demoBody ? demoBody.offsetHeight : null;
              if (demoBody && startHeight) demoBody.style.height = startHeight + 'px';

              switchBtns.forEach(btn => btn.classList.toggle('is-selected', btn.dataset.game === game));
              panels.forEach(panel => {
                  const isMatch = panel.dataset.game === game;
                  panel.classList.toggle('is-selected', isMatch);
                  if (isMatch) playPanel(panel);
              });
              if (filenameEl && filenames[game]) filenameEl.textContent = filenames[game];

              if (demoBody && startHeight) {
                  // Measure the new content at its natural height: scrollHeight never
                  // reports less than the pinned height, so it can't show a shrink.
                  demoBody.style.height = 'auto';
                  const endHeight = demoBody.offsetHeight;
                  demoBody.style.height = startHeight + 'px';
                  void demoBody.offsetHeight; // commit the pinned starting height before animating
                  if (releaseHeight) {
                      demoBody.removeEventListener('transitionend', releaseHeight);
                      releaseHeight = null;
                  }
                  if (endHeight === startHeight) {
                      demoBody.style.height = 'auto'; // no transition will run to release it
                  } else {
                      demoBody.style.height = endHeight + 'px';
                      releaseHeight = function(e) {
                          if (e.target !== demoBody || e.propertyName !== 'height') return;
                          demoBody.style.height = 'auto';
                          demoBody.removeEventListener('transitionend', releaseHeight);
                          releaseHeight = null;
                      };
                      demoBody.addEventListener('transitionend', releaseHeight);
                  }
              }
          };

          const gameOrder = Array.from(switchBtns).map(btn => btn.dataset.game);
          const advanceDurations = { figma: 36000 };
          const defaultAdvanceDuration = 15000;
          let autoAdvanceTimer = null;
          const scheduleAutoAdvance = function() {
              if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
              const current = claudeDemo.querySelector('.demo-switch-btn.is-selected');
              const currentGame = current ? current.dataset.game : gameOrder[0];
              const duration = advanceDurations[currentGame] || defaultAdvanceDuration;
              autoAdvanceTimer = setTimeout(() => {
                  const nextIndex = (gameOrder.indexOf(currentGame) + 1) % gameOrder.length;
                  setActiveGame(gameOrder[nextIndex]);
                  scheduleAutoAdvance();
              }, duration);
          };

          switchBtns.forEach(btn => {
              btn.addEventListener('click', () => {
                  setActiveGame(btn.dataset.game);
                  scheduleAutoAdvance();
                  btn.blur();
              });
          });

          const runOnce = function(entries, observer) {
              entries.forEach(entry => {
                  if (entry.isIntersecting) {
                      const activePanel = claudeDemo.querySelector('.demo-content.is-selected');
                      if (activePanel) playPanel(activePanel);
                      scheduleAutoAdvance();
                      observer.unobserve(entry.target);
                  }
              });
          };
          const demoObserver = new IntersectionObserver(runOnce, { threshold: 0.4 });
          demoObserver.observe(claudeDemo);
      }


        (function ($) {
        "use strict"; // Start of use strict

        // Smooth scrolling using jQuery easing
        $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
            if (
                location.pathname.replace(/^\//, "") ==
                    this.pathname.replace(/^\//, "") &&
                location.hostname == this.hostname
            ) {
                var target = $(this.hash);
                target = target.length
                    ? target
                    : $("[name=" + this.hash.slice(1) + "]");
                if (target.length) {
                    $("html, body").animate(
                        {
                            scrollTop: target.offset().top - 70,
                        },
                        1000,
                        "easeInOutExpo"
                    );
                    return false;
                }
            }
        });

        // Closes responsive menu when a scroll trigger link is clicked
        $(".js-scroll-trigger").click(function () {
            $(".navbar-collapse").collapse("hide");
        });

        // Activate scrollspy to add active class to navbar items on scroll
        $("body").scrollspy({
            target: "#mainNav",
            offset: 100,
        });

        // Collapse Navbar
        var navbarCollapse = function () {
            if ($("#mainNav").offset().top > 100) {
                $("#mainNav").addClass("navbar-shrink");
            } else {
                $("#mainNav").removeClass("navbar-shrink");
            }
        };
        // Collapse now if page is not at top
        navbarCollapse();
        // Collapse the navbar when page is scrolled
        $(window).scroll(navbarCollapse);

        // Flash the hero and contact CTA labels twice, first 2s after load, then every 6s
        var heroCtas = document.querySelectorAll('.masthead .btn-one, .contact-card__cta');
        if (heroCtas.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var promoteCta = function (btn) {
                // Two quick blinks: short flash, tiny gap, second flash.
                btn.classList.add('is-promoting');
                window.setTimeout(function () { btn.classList.remove('is-promoting'); }, 260);
                window.setTimeout(function () { btn.classList.add('is-promoting'); }, 360);
                window.setTimeout(function () { btn.classList.remove('is-promoting'); }, 620);
            };
            var nudgeCta = function () {
                var eligible = Array.prototype.filter.call(heroCtas, function (btn) {
                    var rect = btn.getBoundingClientRect();
                    var inView = rect.top < window.innerHeight && rect.bottom > 0;
                    return inView && !btn.matches(':hover') && !btn.contains(document.activeElement);
                });
                eligible.forEach(promoteCta);
            };
            window.setTimeout(function () {
                nudgeCta();
                window.setInterval(nudgeCta, 6000);
            }, 2000);
        }
    })(jQuery); // End of use strict

    $(window).on('load', function(){
        $('#wrapper').addClass('loaded');
    });

    $('.more-info').click(function(){
        $("#card").toggleClass('flip');
        $('#arrow').remove();
    });
    $('#background').click(function(){
        $('#card').removeClass('flip');
    });

    /* Project popup data */
    var projectData = {
        stellaris: {
            title: 'Stellaris',
            description: 'Fast-paced interstellar strategy.',
            year: '2024\u20132025',
            meta: ['UX / UI', 'PC', 'Strategy game'],
            outcome: 'Reduced cognitive load and made the game easier to learn.',
            problem: 'Game had grown content-heavy, bombarding the player with information. Gameplay mechanics were difficult to learn for new players, with more being added.',
            solution: 'Redesigned the tutorial and reworked how and when information is presented. Reworked the information flow to be less spammy and disruptive. Redesigned several UI components. Reduced visual clutter and information overload. Refined spacing, readability, and visual consistency across existing interface. Designed two new features: Databank and Colonization',
            details: '',
            images: [
                { src: 'assets/img/stellaris_ui_1.jpg', caption: 'Colony view \u2014 planet summary and build queue', focus: 'left center' },
                { src: 'assets/img/stellaris_ui_2.jpg', caption: 'Databank \u2014 searchable concepts and articles', focus: '0% 50%', size: '108% auto' },
                { src: 'assets/img/stellaris_ui_3.jpg', caption: 'Government \u2014 council, agendas and edicts', focus: '26% 50%' },
                { src: 'assets/img/stellaris_ui_4.jpg', caption: 'Espionage \u2014 spy network operations and assets', focus: '16% 50%' },
                { src: 'assets/img/stellaris_ui_5.jpg', caption: 'Archaeology \u2014 excavation site and log', focus: '71% 50%' },
                { src: 'assets/img/stellaris_ui_6.jpg', caption: 'Colonization \u2014 species, designation and districts', focus: '0% 50%', size: '108% auto' },
                { src: 'assets/img/stellaris_ui_7.jpg', caption: 'Star system \u2014 The Unbidden event', focus: 'center' },
                { src: 'assets/img/stellaris_ui_8.jpg', caption: 'Galaxy map \u2014 empire borders and navigation', focus: 'right center' }
            ]
        },
        europauniversalisv: {
            title: 'Europa Universalis V',
            description: 'Complex grand strategy.',
            year: '2023\u20132025',
            meta: ['UX / UI', 'PC', 'Grand strategy'],
            outcome: 'Rebuilt hierarchy and navigation for one of grand strategy\u2019s densest interfaces.',
            problem: 'The interface struggled with low readability, cluttered UI, and inconsistent visual hierarchy, making navigation and interactions frustrating.',
            solution: 'Redesigned and implemented several UI components. Reworked visual hierarchy to improve readability. Streamlined navigation for usability and flow. Optimized layouts by refining spacing and grouping content clearly.',
            details: '',
            images: [
                { src: 'assets/img/eu5_ui_1.jpg', caption: 'Campaign view \u2014 outliner and top bar', focus: 'left center' },
                { src: 'assets/img/eu5_ui_2.jpg', caption: 'War \u2014 Battle of Gandia', focus: 'left center' },
                { src: 'assets/img/eu5_ui_3.jpg', caption: 'Diplomacy \u2014 Great Powers and relations', focus: 'left center' },
                { src: 'assets/img/eu5_ui_4.jpg', caption: 'Holy Roman Empire \u2014 imperial diet and princes', focus: 'left center' },
                { src: 'assets/img/eu5_ui_5.jpg', caption: 'Government \u2014 reforms and court', focus: 'left center' },
                { src: 'assets/img/eu5_ui_6.jpg', caption: 'Budget \u2014 income and expenses', focus: 'left center' },
                { src: 'assets/img/eu5_ui_7.jpg', caption: 'Age of Renaissance \u2014 advances and era event', focus: 'center' },
                { src: 'assets/img/eu5_ui_8.jpg', caption: 'Province view \u2014 Constantinople and a natural disaster', focus: 'left center' }
            ]
        },
        victoria3: {
            title: 'Victoria 3',
            description: 'Macro-economic society simulation.',
            year: '2026\u2013',
            meta: ['UX / UI', 'PC', 'Simulation'],
            outcome: 'Exposed hidden systems so players could understand cause and effect.',
            problem: 'Existing user flows were rushed, several features not thoroughly explained, and an overall lack of information exposed to players.',
            solution: 'Redesigned and implemented several UI components. Reworked visual hierarchy to improve readability. Exposed additional information for improved understanding. Optimized layouts by refining spacing and grouping content clearly.',
            details: '',
            images: [
                { src: 'assets/img/victoria3_ui_1.jpg', caption: 'Power bloc \u2014 British Empire overview', focus: 'left center' },
                { src: 'assets/img/victoria3_ui_2.jpg', caption: 'State view \u2014 buildings and local prices', focus: 'left center' },
                { src: 'assets/img/victoria3_ui_3.jpg', caption: 'Population \u2014 state demographics', focus: 'left center' },
                { src: 'assets/img/victoria3_ui_4.jpg', caption: 'Event \u2014 The Silk Expedition', focus: 'center' },
                { src: 'assets/img/victoria3_ui_5.jpg', caption: 'Economy \u2014 GDP and standard of living', focus: 'left center' },
                { src: 'assets/img/victoria3_ui_6.jpg', caption: 'Technology tree \u2014 research and innovation', focus: 'center' },
                { src: 'assets/img/victoria3_ui_7.jpg', caption: 'Characters \u2014 agitator overview', focus: 'left center' },
                { src: 'assets/img/victoria3_ui_8.jpg', caption: 'Journal \u2014 National Awakening', focus: 'left center' }
            ]
        },
        luminaires: {
            title: 'Luminaires',
            description: '3D scan and mapping software to manage tunnel lighting systems.',
            year: '2022',
            meta: ['UX', 'AR', 'Enterprise'],
            outcome: 'Turned a multi-engineer tunnel-lighting process into a single scan-and-map flow.',
            problem: 'The process of assembling or adjusting tunnel lighting systems was manual, time-consuming, and relied heavily on machinery and multiple engineers.',
            solution: 'Developed an AR application for engineers to scan, map, and configure tunnel lighting systems. Added digital ID tags to each unit to sync with the app.',
            details: 'assets/docs/Signify.pdf',
            images: [
                { src: 'assets/img/signify_1.jpg' },
                { src: 'assets/img/signify_2.jpg' },
                { src: 'assets/img/signify_3.jpg' },
                { src: 'assets/img/signify_4.jpg' },
                { src: 'assets/img/signify_5.jpg' },
                { src: 'assets/img/signify_6.jpg' },
                { src: 'assets/img/signify_7.jpg' },
                { src: 'assets/img/signify_8.jpg' }
            ]
        },
        kangerluk: {
            title: 'Kangerluk',
            description: 'AR educational tool for the Greenlandic flora and fauna.',
            year: '2022',
            meta: ['UX', 'AR', 'Education'],
            outcome: 'Made outdoor learning feel like a game instead of a worksheet.',
            problem: 'Students showed low engagement due to scattered, unformatted information and a lack of interactive teaching elements.',
            solution: 'Standardized educational content and structured tasks. Built an AR application with gaming elements, progressive leveling, and interactive indoor and outdoor assignments.',
            details: 'assets/docs/Kangerluk.pdf',
            images: [
                { src: 'assets/img/kangerluk_8.jpg' },
                { src: 'assets/img/kangerluk_1.jpg' },
                { src: 'assets/img/kangerluk_2.jpg' },
                { src: 'assets/img/kangerluk_10.jpg' },
                { src: 'assets/img/kangerluk_4.jpg' },
                { src: 'assets/img/kangerluk_5.jpg' },
                { src: 'assets/img/kangerluk_6.jpg' },
                { src: 'assets/img/kangerluk_7.jpg' }
            ]
        },
        carelyo: {
            title: 'Carelyo',
            description: 'Healthcare application intended for Sub-Saharan Africa.',
            year: '2022',
            meta: ['UX', 'Mobile', 'Healthcare'],
            outcome: 'Gave an older-device healthcare app a coherent, modular interface.',
            problem: 'The interface lacked coherence and structure, reflecting company vision rather than user needs, and was constrained by older phone models.',
            solution: 'Revamped the interface to improve coherence and usability. Implemented a standardized, modular design system tailored to older phone models and user needs.',
            details: '',
            images: [
                { src: 'assets/img/carelyo_1.jpg' },
                { src: 'assets/img/carelyo_2.jpg' },
                { src: 'assets/img/carelyo_3.jpg' },
                { src: 'assets/img/carelyo_4.jpg' },
                { src: 'assets/img/carelyo_5.jpg' },
                { src: 'assets/img/carelyo_6.jpg' },
                { src: 'assets/img/carelyo_7.jpg' },
                { src: 'assets/img/carelyo_8.jpg' }
            ]
        },
        myhouse: {
            title: 'My House',
            description: 'AR shopping application for doors and windows.',
            year: '2022',
            meta: ['UX', 'AR', 'Commerce'],
            outcome: 'Turned a limited-budget AR idea into a usable shopping flow.',
            problem: 'The client struggled to grow market share and lacked a strong digital presence, while needing an immersive AR experience on a limited budget.',
            solution: 'Created an easy-to-use AR application focused on user-requested features. Integrated lead generation and brand awareness while connecting to the existing website.',
            details: '',
            images: [
                { src: 'assets/img/myhouse_1.png' },
                { src: 'assets/img/myhouse_2.png' },
                { src: 'assets/img/myhouse_3.png' },
                { src: 'assets/img/myhouse_4.png' },
                { src: 'assets/img/myhouse_5.png' },
                { src: 'assets/img/myhouse_6.png' },
                { src: 'assets/img/myhouse_7.png' },
                { src: 'assets/img/myhouse_8.png' }
            ]
        },
        rentestate: {
            title: 'RentEstate',
            description: 'User management application for commercial tenants.',
            year: '2022',
            meta: ['UX', 'Mobile', 'Prop-tech'],
            outcome: 'Replaced slow, call-heavy tenant admin with self-service workflows.',
            problem: 'Managing commercial tenants was time-consuming and slow, with high call volumes and dependence on multiple external systems with different logins.',
            solution: 'Designed a user management application to digitize, merge, and streamline tenant processes. Introduced self-service tools and a user-management system to regulate access levels.',
            details: '',
            images: [
                { src: 'assets/img/rent_estate_1.jpg' },
                { src: 'assets/img/rent_estate_2.jpg' },
                { src: 'assets/img/rent_estate_3.jpg' },
                { src: 'assets/img/rent_estate_4.jpg' },
                { src: 'assets/img/rent_estate_5.jpg' },
                { src: 'assets/img/rent_estate_6.jpg' },
                { src: 'assets/img/rent_estate_7.jpg' },
                { src: 'assets/img/rent_estate_8.jpg' }
            ]
        },
        femaleinvest: {
            title: 'Female Invest',
            description: 'Financial learning community for female investors.',
            year: '2022',
            meta: ['UX', 'Mobile', 'Fintech'],
            outcome: 'Helped more users find the right content and finish their profiles.',
            problem: 'Users had difficulty finding relevant information, the community page design lacked coherence with the app, and few users completed their profiles.',
            solution: 'Redesigned the app for clearer information access. Aligned community page design with the app, encouraging profile completion and engagement.',
            details: 'assets/docs/FemaleInvest.pdf',
            images: [
                { src: 'assets/img/female_invest_1.png' },
                { src: 'assets/img/female_invest_2.png' },
                { src: 'assets/img/female_invest_3.png' },
                { src: 'assets/img/female_invest_4.png' },
                { src: 'assets/img/female_invest_5.png' },
                { src: 'assets/img/female_invest_6.png' },
                { src: 'assets/img/female_invest_7.png' },
                { src: 'assets/img/female_invest_8.png' }
            ]
        }
    };

    var galleryState = {
        slides: [],
        index: 0,
        timer: null,
        touchX: null,
        wheelLock: false
    };

    var galleryPreloads = {};

    function normalizeProjectTitle(value) {
        return (value || '').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    }

    function projectKeyFromTitle(text) {
        var wanted = normalizeProjectTitle(text);
        var keys = Object.keys(projectData);
        for (var i = 0; i < keys.length; i++) {
            if (normalizeProjectTitle(projectData[keys[i]].title) === wanted) return keys[i];
        }
        return '';
    }

    function projectKeyFromCard(card) {
        var titleEl = card.querySelector('.project-title');
        if (!titleEl) return '';
        return projectKeyFromTitle(titleEl.textContent);
    }

    /* Experience pills get the same one-liner we show under the project
       header in the slider, so the two can never drift apart. */
    function annotateTagPills() {
        var PLATFORM_ICONS = {
            desktop: '<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="1.5"/><path d="M8.5 20.5h7M12 17v3.5"/></svg>',
            mobile: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
            tablet: '<svg viewBox="0 0 24 24"><rect x="2" y="3.5" width="20" height="17" rx="2.4"/><path d="M10 16.5h4"/></svg>'
        };

        var platformKind = function (meta) {
            if (!meta) return 'desktop';
            if (meta.indexOf('Mobile') !== -1) return 'mobile';
            if (meta.indexOf('AR') !== -1) return 'tablet';
            return 'desktop';
        };

        Array.prototype.forEach.call(document.querySelectorAll('.tag-pill'), function (pill) {
            var key = projectKeyFromTitle(pill.textContent);
            var data = key ? projectData[key] : null;
            var tip = data && data.description ? data.description : 'Unannounced project.';
            pill.setAttribute('data-tip', tip);
            pill.setAttribute('tabindex', '0');

            if (!pill.querySelector('.tag-tip')) {
                var tipEl = document.createElement('span');
                tipEl.className = 'tag-tip';
                tipEl.setAttribute('aria-hidden', 'true');
                var icon = document.createElement('span');
                icon.className = 'tag-tip__icon';
                icon.innerHTML = PLATFORM_ICONS[platformKind(data ? data.meta : null)];
                var text = document.createElement('span');
                text.textContent = tip;
                tipEl.appendChild(icon);
                tipEl.appendChild(text);
                pill.appendChild(tipEl);
            }
        });

        // The About section clips overflow, so slide a tooltip sideways when
        // its pill sits close to the viewport edge.
        function shiftTagTip(pill) {
            var rect = pill.getBoundingClientRect();
            var center = rect.left + rect.width / 2;
            var halfTip = Math.min(120, window.innerWidth * 0.35);
            var margin = 10;
            var shift = 0;
            if (center - halfTip < margin) shift = margin - (center - halfTip);
            else if (center + halfTip > window.innerWidth - margin) shift = (window.innerWidth - margin) - (center + halfTip);
            pill.style.setProperty('--tip-shift', Math.round(shift) + 'px');
        }

        var onPill = function (event) {
            var pill = event.target.closest ? event.target.closest('.tag-pill[data-tip]') : null;
            if (pill) shiftTagTip(pill);
        };
        document.addEventListener('mouseover', onPill);
        document.addEventListener('focusin', onPill);
    }

    annotateTagPills();

    /* One-shot staggered reveal for the experience pills. They fade in when
       the Experience list first scrolls into view and then stay put. */
    (function initPillReveal() {
        var expLists = document.querySelectorAll('.exp-list');
        if (!expLists.length) return;
        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        Array.prototype.forEach.call(expLists, function (list) {
            list.classList.add('pill-reveal');
            if (reducedMotion || !('IntersectionObserver' in window)) {
                list.classList.add('is-revealed');
                return;
            }
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    observer.unobserve(entry.target);
                    // Wait until the list is well inside the viewport, then add
                    // a beat, so the reveal is actually seen instead of
                    // finishing while the section is still scrolling in.
                    window.setTimeout(function () {
                        entry.target.classList.add('is-revealed');
                    }, 350);
                });
            }, { threshold: 0.25, rootMargin: "0px 0px -35% 0px" });
            observer.observe(list);
        });
    })();

    function fillProjectMeta(metaEl, outcomeEl, data) {
        if (metaEl) {
            metaEl.innerHTML = '';
            var chips = [];
            if (data.year) chips.push(data.year);
            (data.meta || []).forEach(function (chip) { chips.push(chip); });
            chips.forEach(function (text) {
                var chip = document.createElement('div');
                chip.className = 'project-meta__chip';
                chip.textContent = text;
                metaEl.appendChild(chip);
            });
            metaEl.hidden = chips.length === 0;
        }
        if (outcomeEl) {
            outcomeEl.textContent = data.outcome || '';
            var deliverable = outcomeEl.closest ? outcomeEl.closest('.project-deliverable') : null;
            if (deliverable) {
                deliverable.hidden = !data.outcome;
            } else {
                outcomeEl.hidden = !data.outcome;
            }
        }
    }

    function renderProjectCards() {
        // Cards carry only the compact meta chips. The outcome line lives in
        // the popup, so the slide stays quiet until someone opens the case.
        var desktopItems = document.querySelectorAll('#desktop .slider .item');
        Array.prototype.forEach.call(desktopItems, function (item) {
            var data = projectData[projectKeyFromCard(item)];
            if (!data) return;
            var details = document.createElement('div');
            details.className = 'content project-card-details';
            var inner = document.createElement('div');
            inner.className = 'project-card-details__inner';
            var meta = document.createElement('div');
            meta.className = 'project-meta';
            fillProjectMeta(meta, null, data);
            inner.appendChild(meta);
            details.appendChild(inner);
            item.appendChild(details);
        });

        var headings = document.querySelectorAll('#mobile .project-heading');
        Array.prototype.forEach.call(headings, function (heading) {
            var data = projectData[projectKeyFromCard(heading)];
            if (!data) return;
            var btn = heading.querySelector('.explore-btn');
            var meta = document.createElement('div');
            meta.className = 'project-meta';
            fillProjectMeta(meta, null, data);
            heading.insertBefore(meta, btn);
        });
    }

    renderProjectCards();

    groupProjectText();

    /* Non-game collages rotate through their project's image set with a soft
       crossfade instead of a zoom. The timing and image order are randomized,
       and a cell never picks an image another cell is showing, so the card
       stays varied without repeating the same shot twice at once. Each shot
       fills its frame edge to edge. GIF cards and reduced-motion users are left
       alone. */
    var projectCycleGroups = [];

    function projectCycleMotionAllowed() {
        return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function projectCycleSources(data) {
        return (data.images || []).map(function (image) {
            return typeof image === 'string' ? image : image.src;
        }).filter(Boolean);
    }

    function projectCycleRandom(min, max) {
        return min + Math.random() * (max - min);
    }

    function projectCycleKey(src) {
        // Compare images by their resolved URL so the same file can never be
        // treated as two different images because of path formatting.
        var link = document.createElement('a');
        link.href = src;
        return link.href;
    }

    function setupProjectCycleCell(cell, sources, cellIndex) {
        var sourceImg = cell.querySelector('img');
        var src = sourceImg ? sourceImg.getAttribute('src') : '';
        if (!src) return;

        var list = sources.slice();
        var startIndex = list.indexOf(src);
        if (startIndex === -1) {
            list.push(src);
            startIndex = list.length - 1;
        }
        if (list.length < 2) return;

        // Keep the original image as the first layer so the card looks the same
        // before any rotation has happened.
        var currentLayer = document.createElement('div');
        currentLayer.className = 'project-cycle__layer is-visible';
        cell.insertBefore(currentLayer, sourceImg);
        currentLayer.appendChild(sourceImg);
        cell.classList.add('is-cycling');

        var item = cell.closest('.item');
        var state = {
            cell: cell,
            item: item,
            sources: list,
            index: startIndex,
            currentSrc: src,
            pending: '',
            cellIndex: cellIndex,
            group: null
        };

        var group = item.__cycleGroup;
        if (!group) {
            group = {
                item: item,
                desktop: !!cell.closest('#desktop'),
                states: [],
                nextAt: 0,
                started: false,
                lastState: null
            };
            item.__cycleGroup = group;
            projectCycleGroups.push(group);
        }
        group.states.push(state);
        state.group = group;
    }

    function projectCycleLayerSources(state) {
        // Every layer still in the cell counts, including one that is fading out
        // underneath, so a fading image can never reappear in another cell.
        var used = {};
        Array.prototype.forEach.call(state.cell.querySelectorAll('.project-cycle__layer'), function (layer) {
            var img = layer.querySelector('img');
            var src = img ? img.getAttribute('src') : '';
            if (src) used[projectCycleKey(src)] = true;
        });
        return used;
    }

    function usedProjectCycleSources(state) {
        var used = {};
        state.group.states.forEach(function (sibling) {
            if (sibling.pending) used[projectCycleKey(sibling.pending)] = true;
            var siblingUsed = projectCycleLayerSources(sibling);
            Object.keys(siblingUsed).forEach(function (key) {
                used[key] = true;
            });
        });
        return used;
    }

    function pickProjectCycleSource(state) {
        var used = usedProjectCycleSources(state);
        var candidates = state.sources.filter(function (src) {
            return !used[projectCycleKey(src)];
        });

        if (!candidates.length) {
            // Extremely small image set: fall back to anything but this cell's
            // current image.
            candidates = state.sources.filter(function (src) {
                return projectCycleKey(src) !== projectCycleKey(state.currentSrc);
            });
        }
        if (!candidates.length) candidates = state.sources;

        return candidates[Math.floor(Math.random() * candidates.length)];
    }

    function showProjectCycleLayer(state, src) {
        var layer = document.createElement('div');
        layer.className = 'project-cycle__layer';
        layer.style.zIndex = '2';

        var img = document.createElement('img');
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.src = src;
        layer.appendChild(img);
        state.cell.appendChild(layer);

        // Put the new layer above the old before starting the fade.
        Array.prototype.forEach.call(state.cell.querySelectorAll('.project-cycle__layer'), function (el) {
            if (el !== layer) el.style.zIndex = '1';
        });

        // Force layout so the opacity transition runs from 0 to 1.
        void layer.offsetWidth;
        layer.classList.add('is-visible');

        state.pending = '';
        state.index = state.sources.indexOf(src);
        state.currentSrc = src;

        // Once the new image is fully opaque, drop every older layer. The new
        // one stays, so the cell always has exactly one visible frame.
        window.setTimeout(function () {
            Array.prototype.forEach.call(state.cell.querySelectorAll('.project-cycle__layer'), function (el) {
                if (el !== layer && el.parentNode) el.parentNode.removeChild(el);
            });
        }, 1500);
    }

    function advanceProjectCycle(state) {
        var src = pickProjectCycleSource(state);
        if (!src) return;

        state.pending = src;

        var preload = new Image();
        preload.onload = function () {
            preload.onload = null;
            // The scheduler may have moved on; only build if this pick is still
            // the pending one.
            if (state.pending !== src) return;
            showProjectCycleLayer(state, src);
        };
        preload.onerror = function () {
            preload.onerror = null;
            if (state.pending === src) state.pending = '';
        };
        preload.src = src;
    }

    function projectCycleGroupLive(group) {
        var item = group.item;
        if (!item || !item.__cycleVisible) return false;
        if (group.desktop) return item.classList.contains('is-active');
        return true;
    }

    function tickProjectCycles() {
        if (document.hidden) return;

        var now = Date.now();
        projectCycleGroups.forEach(function (group) {
            if (!projectCycleGroupLive(group)) {
                group.started = false;
                return;
            }
            if (!group.started) {
                group.started = true;
                group.nextAt = now + projectCycleRandom(600, 3500);
            }
            if (now < group.nextAt) return;

            // Pick a different cell than last time, then let the image choice
            // itself be random too. The gap is re-rolled after every change.
            var candidates = group.states.filter(function (state) {
                return state !== group.lastState;
            });
            if (!candidates.length) candidates = group.states;
            var state = candidates[Math.floor(Math.random() * candidates.length)];

            advanceProjectCycle(state);
            group.lastState = state;
            group.nextAt = now + projectCycleRandom(2300, 5400);
        });
    }

    function initProjectImageCycles() {
        var items = document.querySelectorAll('.slider .item');
        if (!items.length) return;

        var cycleItems = [];
        Array.prototype.forEach.call(items, function (item) {
            // GIF cards already animate; only rotate the still collages.
            if (item.querySelector('.img img[src$=".gif"], .img img[data-src$=".gif"]')) return;

            var data = projectData[projectKeyFromCard(item)];
            if (!data) return;

            var sources = projectCycleSources(data);
            if (sources.length < 2) return;

            item.__cycleVisible = false;
            Array.prototype.forEach.call(item.querySelectorAll('.img'), function (cell, cellIndex) {
                setupProjectCycleCell(cell, sources, cellIndex);
            });
            cycleItems.push(item);
        });

        if (!projectCycleGroups.length) return;

        // Reduced motion keeps the full-image framing but never starts the
        // rotation or its crossfades.
        if (!projectCycleMotionAllowed()) return;

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    entry.target.__cycleVisible = entry.isIntersecting;
                });
            }, { rootMargin: '180px 0px' });
            cycleItems.forEach(function (item) { observer.observe(item); });
        } else {
            cycleItems.forEach(function (item) { item.__cycleVisible = true; });
        }

        tickProjectCycles();
        window.setInterval(tickProjectCycles, 400);
    }

    initProjectImageCycles();

    function getActiveProjectKey() {
        var el = document.querySelector('#desktop .slider .item.is-active .project-title') ||
                 document.querySelector('.slider .item.is-active .project-title');
        if (!el) return '';
        var slug = el.textContent.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
        if (projectData[slug]) return slug;
        // Fall back to matching the card title against the project data, so a
        // renamed title can never leave the popup empty.
        var item = el.closest('.item');
        return item ? projectKeyFromCard(item) : '';
    }

    function preloadGalleryImage(src) {
        if (!src) return null;
        if (!galleryPreloads[src]) {
            var img = new Image();
            img.src = src;
            galleryPreloads[src] = img;
        }
        return galleryPreloads[src];
    }

    function paintGallerySlide(index) {
        var slide = galleryState.slides[index];
        if (!slide || slide.dataset.painted === 'true') return;
        var img = preloadGalleryImage(slide.dataset.src);
        var paint = function () {
            if (slide.dataset.painted === 'true') return;
            slide.style.backgroundImage = 'url("' + slide.dataset.src + '")';
            slide.dataset.painted = 'true';
            slide.classList.add('is-loaded');
        };
        if (img.complete && img.naturalWidth) paint();
        else img.addEventListener('load', paint, { once: true });
    }

    function scheduleGalleryAdvance(delay) {
        clearTimeout(galleryState.timer);
        if (galleryState.slides.length < 2) return;
        var modal = document.getElementById('galleryModal');
        if (!modal || !modal.classList.contains('show')) return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        galleryState.timer = setTimeout(function () {
            if (document.hidden) {
                scheduleGalleryAdvance(2000);
                return;
            }
            setGallerySlide(galleryState.index + 1);
        }, delay || 6500);
    }

    function setGallerySlide(index, options) {
        var slides = galleryState.slides;
        var count = slides.length;
        if (!count) return;
        options = options || {};

        var next = ((index % count) + count) % count;
        galleryState.index = next;

        slides.forEach(function (slide, i) {
            slide.classList.toggle('current2', i === next);
            slide.classList.toggle('prev2', i < next);
            slide.setAttribute('aria-hidden', i === next ? 'false' : 'true');
        });

        var dots = document.querySelectorAll('#projectDots a');
        Array.prototype.forEach.call(dots, function (dot, i) {
            dot.classList.toggle('current_dot', i === next);
            if (i === next) dot.setAttribute('aria-current', 'true');
            else dot.removeAttribute('aria-current');
        });

        // Lazy-load the current slide and preload its neighbours.
        paintGallerySlide(next);
        paintGallerySlide(next + 1);
        paintGallerySlide(next - 1);

        var caption = document.getElementById('projectCaption');
        var text = slides[next].getAttribute('data-caption') || '';
        caption.textContent = text;
        caption.classList.toggle('is-visible', !!text);

        document.getElementById('projectCount').textContent = (next + 1) + ' / ' + count;
        document.getElementById('projectGallery').setAttribute('aria-label', text || 'Project screenshots');

        scheduleGalleryAdvance(options.delay);
    }

    function buildGallery(project) {
        var list = document.getElementById('projectSlides');
        var dots = document.getElementById('projectDots');
        var empty = document.getElementById('projectSlidesEmpty');
        var counter = document.getElementById('projectCount');
        var images = (project && project.images) || [];

        clearTimeout(galleryState.timer);
        list.innerHTML = '';
        dots.innerHTML = '';
        galleryState.slides = [];
        galleryState.index = 0;
        galleryState.touchX = null;

        images.forEach(function (image, i) {
            var slide = document.createElement('li');
            slide.setAttribute('data-src', image.src);
            slide.setAttribute('data-caption', image.caption || '');
            slide.style.backgroundPosition = image.focus || '50% 50%';
            if (image.size) slide.style.backgroundSize = image.size;
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', (i + 1) + ' of ' + images.length + (image.caption ? ': ' + image.caption : ''));
            list.appendChild(slide);
            galleryState.slides.push(slide);

            var dot = document.createElement('a');
            dot.href = '#';
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', 'Go to screenshot ' + (i + 1) + (image.caption ? ': ' + image.caption : ''));
            dot.addEventListener('click', function (event) {
                event.preventDefault();
                setGallerySlide(i);
            });
            dots.appendChild(dot);
        });

        empty.hidden = images.length > 0;
        counter.style.display = images.length ? '' : 'none';
        if (images.length) setGallerySlide(0, { delay: 6500 });
    }

    /* Project overview */
    function projectGallery(project) {
        var projectKey = project || getActiveProjectKey();
        var data = projectData[projectKey];
        if (!data) return;

        document.getElementById('projectTitle').textContent = data.title;
        document.getElementById('projectDescription').textContent = data.description;
        document.getElementById('projectProblem').textContent = data.problem;
        fillProjectMeta(document.getElementById('projectMeta'), document.getElementById('projectOutcome'), data);

        var solution = document.getElementById('projectSolution');
        solution.innerHTML = '';
        if (data.solution) {
            var list = document.createElement('ul');
            data.solution.split('.').forEach(function (line) {
                var text = line.trim();
                if (!text) return;
                var item = document.createElement('li');
                item.textContent = text;
                list.appendChild(item);
            });
            solution.appendChild(list);
        }

        ['downloadable_project', 'downloadable_project_mobile'].forEach(function (id) {
            var link = document.getElementById(id);
            if (!link) return;
            if (data.details) {
                link.href = data.details;
                link.style.display = 'inline-block';
                link.removeAttribute('aria-hidden');
            } else {
                link.href = '#';
                link.style.display = 'none';
                link.setAttribute('aria-hidden', 'true');
            }
        });

        buildGallery(data);

        var panel = document.querySelector('#galleryModal .left');
        if (panel) panel.scrollTop = 0;
        // On tablet/phone the body is the scroll container: opening a
        // project must start at the top, not where the last one was left.
        var body = document.querySelector('#galleryModal .modal-body');
        if (body) body.scrollTop = 0;
    }

    (function bindGalleryControls() {
        var prev = document.getElementById('projectPrev');
        var next = document.getElementById('projectNext');
        var gallery = document.getElementById('projectGallery');
        if (!prev || !next || !gallery) return;

        prev.addEventListener('click', function () { setGallerySlide(galleryState.index - 1); });
        next.addEventListener('click', function () { setGallerySlide(galleryState.index + 1); });

        gallery.addEventListener('mouseenter', function () { clearTimeout(galleryState.timer); });
        gallery.addEventListener('mouseleave', function () { scheduleGalleryAdvance(4000); });

        gallery.addEventListener('focusin', function () { clearTimeout(galleryState.timer); });
        gallery.addEventListener('focusout', function (event) {
            if (!gallery.contains(event.relatedTarget)) scheduleGalleryAdvance(4000);
        });

        gallery.addEventListener('touchstart', function (event) {
            galleryState.touchX = event.changedTouches[0].clientX;
        }, { passive: true });

        gallery.addEventListener('touchend', function (event) {
            if (galleryState.touchX === null) return;
            var delta = event.changedTouches[0].clientX - galleryState.touchX;
            galleryState.touchX = null;
            if (Math.abs(delta) > 40) setGallerySlide(galleryState.index + (delta < 0 ? 1 : -1));
        }, { passive: true });

        document.addEventListener('keydown', function (event) {
            var modal = document.getElementById('galleryModal');
            if (!modal || !modal.classList.contains('show')) return;
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                setGallerySlide(galleryState.index + 1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setGallerySlide(galleryState.index - 1);
            }
        });

        if (window.jQuery) {
            jQuery('#galleryModal')
                .on('shown.bs.modal', function () {
                    // Reset the scroll once the popup is actually open, and
                    // again briefly after: scroll anchoring and the image
                    // loads can move the body once it is shown, which hid
                    // the top of the project images.
                    var reset = function () {
                        var body = document.querySelector('#galleryModal .modal-body');
                        if (body) body.scrollTop = 0;
                        var left = document.querySelector('#galleryModal .left');
                        if (left) left.scrollTop = 0;
                    };
                    reset();
                    window.setTimeout(reset, 150);
                    window.setTimeout(reset, 450);
                })
                .on('hidden.bs.modal', function () {
                    clearTimeout(galleryState.timer);
                    this.classList.remove('is-revealed');
                })
                .on('shown.bs.modal', function () {
                    scheduleGalleryAdvance(6500);
                    // Replay the overview + workflow draw-in each time it opens.
                    this.classList.remove('is-revealed');
                    void this.offsetWidth;
                    this.classList.add('is-revealed');
                });
        }
    })();


    
        
    

// Contact card: copy email address (fallback for visitors without a mail app)
(function () {
    var btn = document.querySelector('.contact-card__copy');
    if (!btn) return;
    var label = btn.textContent;
    var timer = null;
    var done = function () {
        btn.textContent = 'Copied \u2713';
        btn.classList.add('is-copied');
        clearTimeout(timer);
        timer = setTimeout(function () {
            btn.textContent = label;
            btn.classList.remove('is-copied');
        }, 2000);
    };
    var legacyCopy = function (text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
    };
    btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-email');
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(done, function () { legacyCopy(email); });
        } else {
            legacyCopy(email);
        }
    });
})();

// Contact form: send through Formspree without leaving the page
(function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var status = document.getElementById('contactStatus');
    var sendBtn = form.querySelector('.contact-modal__send');
    var setStatus = function (msg, kind) {
        status.textContent = msg || '';
        status.className = 'contact-modal__status' + (kind ? ' is-' + kind : '');
    };
    form.addEventListener('submit', function (e) {
        if (!window.fetch || !window.FormData) return; // very old browser: let the normal post happen
        e.preventDefault();
        setStatus('Sending\u2026', 'pending');
        sendBtn.disabled = true;
        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (res) {
            // Read as text first: error pages are not always JSON, and
            // some services answer 200 with a success flag in the body.
            return res.text().then(function (body) {
                var data = null;
                try { data = JSON.parse(body); } catch (e) { /* not JSON */ }
                var okFlag = !data || data.success === undefined || data.success === true || data.success === 'true';
                if (res.ok && okFlag) {
                    form.reset();
                    setStatus('Thanks! Your message is on its way. I\u2019ll get back to you soon.', 'ok');
                    return;
                }
                var msg = data && (data.message || (data.errors && data.errors[0] && data.errors[0].message));
                throw { formspree: true, message: (msg || 'The form service rejected that') + ' (' + res.status + ')' };
            });
        }).catch(function (err) {
            var msg = err && err.formspree ? err.message : 'Sorry, that didn\u2019t go through.';
            setStatus(msg.replace(/[.!?]*$/, '.') + ' You can also email me at aadrianswe@gmail.com.', 'error');
        }).then(function () {
            sendBtn.disabled = false;
        });
    });
    if (window.jQuery) {
        jQuery('#contactModal').on('shown.bs.modal', function () {
            var first = document.getElementById('contactName');
            if (first) first.focus();
        }).on('hidden.bs.modal', function () {
            setStatus('');
        });
    }
})();

    /* Group each project header + tagline into one shared .project-text block
       so they sit close together under a single blurred background. */
    function groupProjectText() {
        var sliderItems = document.querySelectorAll('.slider .item');
        Array.prototype.forEach.call(sliderItems, function (item) {
            var title = item.querySelector('.wrap.project-title');
            var test = item.querySelector('.test');
            if (!title || !test) return;
            if (title.parentElement.classList.contains('project-text')) return;
            var group = document.createElement('div');
            group.className = 'project-text';
            var titleParent = title.parentElement;
            var testParent = test.parentElement;
            titleParent.parentNode.insertBefore(group, titleParent);
            group.appendChild(title);
            group.appendChild(test);
            if (titleParent !== testParent && titleParent.classList.contains('content') && !titleParent.children.length) {
                titleParent.parentNode.removeChild(titleParent);
            }
            if (testParent.classList.contains('content') && !testParent.children.length && testParent.parentNode) {
                testParent.parentNode.removeChild(testParent);
            } else if (testParent !== group && !testParent.children.length && testParent.parentNode && testParent !== titleParent) {
                /* leave mobile headings intact */
            }
        });
    }