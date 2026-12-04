(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  document.addEventListener('DOMContentLoaded', function () {
    // 0. Image skeleton loaders (zero-CLS fade-in & immediate check for cached images)
    const skeletonWrappers = document.querySelectorAll('.media-skeleton');
    skeletonWrappers.forEach(function (wrapper) {
      const img = wrapper.querySelector('img');
      if (!img) {
        wrapper.classList.add('is-loaded');
        return;
      }

      const markLoaded = function () {
        wrapper.classList.add('is-loaded');
      };

      if (img.complete) {
        markLoaded();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markLoaded, { once: true });
      }
    });

    // 1. Click-to-copy buttons
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const text = btn.getAttribute('data-copy');
        if (!text) return;

        const showCopied = function () {
          if (!btn.dataset.originalText) {
            btn.dataset.originalText = btn.textContent;
          }
          btn.classList.add('copied');
          btn.textContent = 'Copied';
          clearTimeout(btn._copyTimer);
          btn._copyTimer = setTimeout(function () {
            btn.textContent = btn.dataset.originalText;
            btn.classList.remove('copied');
          }, 2000);
        };

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            showCopied();
            return;
          }
          throw new Error('Clipboard API unavailable');
        } catch (err) {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            const ok = document.execCommand('copy');
            if (ok) {
              showCopied();
            } else {
              window.prompt('Copy the details below:', text);
            }
          } catch (fallbackErr) {
            window.prompt('Copy the details below:', text);
          }
          document.body.removeChild(textarea);
        }
      });
    });

    // 2. Interactive Track Tabs ("Four areas, taught hands-on")
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    if (tabButtons.length && tabPanels.length) {
      tabButtons.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const targetId = tab.getAttribute('data-tab');
          tabButtons.forEach(function (btn) {
            btn.setAttribute('aria-selected', btn === tab ? 'true' : 'false');
          });
          tabPanels.forEach(function (panel) {
            panel.classList.toggle('active', panel.id === targetId);
          });
        });
      });
    }

    // 3. Interactive "Sketch your workshop" builder (DOM-safe, zero innerHTML)
    const sketchState = {
      program: 'Agentic AI',
      level: 'Beginner',
      length: '3'
    };

    const roadmaps = {
      'AI / ML': {
        Beginner: [
          ['Month 1', 'Python logic, data tables, and problem framing across Science, Commerce, and Arts datasets.'],
          ['Month 2', 'Visualizing trends, training simple classifiers, and evaluating predictions clearly.'],
          ['Month 3', 'Building a stream-specific mini predictor (e.g., sales forecast, text sorter, sensor trend model).']
        ],
        Intermediate: [
          ['Month 1', 'Feature engineering and clean dataset pipelines in the school computer lab.'],
          ['Month 2', 'Comparing regression, clustering, and decision-tree models on real local examples.'],
          ['Month 3', 'Deploying an interactive browser dashboard and presenting model limits clearly.']
        ],
        Advanced: [
          ['Month 1', 'Working with embeddings, unstructured documents, and evaluation metrics.'],
          ['Month 2', 'Fine-tuning compact open models and building structured inference scripts.'],
          ['Month 3', 'End-to-end capstone project linking clean data inputs to a live web interface.']
        ]
      },
      'Agentic AI': {
        Beginner: [
          ['Month 1', 'How AI agents plan, break down tasks, and avoid guesswork with clear instructions.'],
          ['Month 2', 'Building structured research, study, and spreadsheet workflows for every stream.'],
          ['Month 3', 'Creating a multi-step student assistant tested on real school or Commerce/Arts briefs.']
        ],
        Intermediate: [
          ['Month 1', 'Tool-calling basics: connecting an agent to structured files, forms, and calculators.'],
          ['Month 2', 'Designing verification steps so an agent checks outputs before reporting results.'],
          ['Month 3', 'Team workflow build: automated archive search, quiz prep, or school inventory helper.']
        ],
        Advanced: [
          ['Month 1', 'Multi-agent coordination: planner, executor, and reviewer roles in one workflow.'],
          ['Month 2', 'Memory, retrieval pipelines, and reliability benchmarks for repeatable tasks.'],
          ['Month 3', 'Capstone agentic application documented and demonstrated to school leadership.']
        ]
      },
      'Electronics': {
        Beginner: [
          ['Month 1', 'Breadboards, LEDs, resistors, multimeters, and safe circuit debugging in the allotted room.'],
          ['Month 2', 'Sensors and digital/analog inputs with microcontrollers from our Custom Kits.'],
          ['Month 3', 'Automated room monitor or smart alert build presented by each group of 5.']
        ],
        Intermediate: [
          ['Month 1', 'Ultrasonic, IR, DHT, and relay interfacing with clean schematic reading.'],
          ['Month 2', 'Serial logging, calibration, and hardware-software fault isolation.'],
          ['Month 3', 'Practical campus utility prototype scaled with upgraded Custom Kits.']
        ],
        Advanced: [
          ['Month 1', 'Power budgeting, motor drivers, and reliable wired/wireless telemetry modules.'],
          ['Month 2', 'Custom enclosure planning, soldering supervision, and modular sensor nodes.'],
          ['Month 3', 'Integrated hardware unit ready for inter-school science & tech showcases.']
        ]
      },
      'Robotics': {
        Beginner: [
          ['Month 1', 'Chassis assembly, DC motors, motor drivers, and basic movement control.'],
          ['Month 2', 'Adding obstacle and line sensors so the robot reacts to its environment.'],
          ['Month 3', 'Team navigation challenge across a classroom test track (10 groups of 5).']
        ],
        Intermediate: [
          ['Month 1', 'Sensor fusion basics, PID-style tuning, and speed/turn calibration.'],
          ['Month 2', 'Wireless control and telemetry between laptop and microcontroller rover.'],
          ['Month 3', 'Task-oriented rover build using upgraded Custom Kits components.']
        ],
        Advanced: [
          ['Month 1', 'Autonomous path logic, servo grippers, and structured mechanical integration.'],
          ['Month 2', 'Linking onboard sensors with lightweight vision or AI decision scripts.'],
          ['Month 3', 'Full autonomous demonstration and build documentation for school showcase.']
        ]
      }
    };

    const lengthLabels = {
      '3': 'Sprint (3 months)',
      '6': 'Semester (6 months)',
      '12': 'Year (12 months)'
    };

    const sketchTitleEl = document.getElementById('sketch-title');
    const sketchListEl = document.getElementById('sketch-roadmap');
    const sketchNoteEl = document.getElementById('sketch-note');
    const enquiryUseBtn = document.getElementById('use-sketch-btn');
    const enquiryDraftEl = document.getElementById('enquiry-draft');

    function appendRoadmapItem(label, description) {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = label + ':';
      li.appendChild(strong);
      li.appendChild(document.createTextNode(' ' + description));
      sketchListEl.appendChild(li);
    }

    function showRoadmapSkeleton() {
      if (!sketchListEl) return;
      sketchListEl.replaceChildren();
      for (let i = 0; i < 3; i += 1) {
        const bar = document.createElement('li');
        bar.className = i === 2 ? 'skeleton-bar short' : 'skeleton-bar';
        bar.setAttribute('aria-hidden', 'true');
        sketchListEl.appendChild(bar);
      }
    }

    function renderSketch(withSkeleton) {
      if (!sketchTitleEl || !sketchListEl) return;
      const programMap = roadmaps[sketchState.program];
      const items = programMap ? programMap[sketchState.level] : null;
      const lenText = lengthLabels[sketchState.length];
      if (!items || !lenText) return;

      const populate = function () {
        sketchTitleEl.textContent = sketchState.program + ' — ' + sketchState.level + ' — ' + lenText;
        sketchListEl.replaceChildren();
        items.forEach(function (entry) {
          appendRoadmapItem(entry[0], entry[1]);
        });

        if (sketchState.length === '6') {
          appendRoadmapItem(
            'Months 4–6',
            'Deeper cross-stream integration, upgraded Custom Kits hardware, and inter-group showcase.'
          );
        } else if (sketchState.length === '12') {
          appendRoadmapItem(
            'Months 4–12',
            'Quarterly Custom Kits scaling, AI + hardware bridge builds, and annual school exhibition.'
          );
        }

        if (sketchNoteEl) {
          sketchNoteEl.textContent =
            'Runs on 8 classes/month (4 AI/Agentic AI in the computer lab + 4 Robotics/Electronics in 1 allotted room) for a 50-student batch (10 groups of 5).';
        }
      };

      clearTimeout(sketchListEl._skeletonTimer);
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (withSkeleton && !prefersReducedMotion) {
        showRoadmapSkeleton();
        sketchListEl._skeletonTimer = setTimeout(populate, 150);
      } else {
        populate();
      }
    }

    const pillButtons = document.querySelectorAll('.pill-btn');
    if (pillButtons.length) {
      pillButtons.forEach(function (pill) {
        pill.addEventListener('click', function () {
          const group = pill.getAttribute('data-group');
          const value = pill.getAttribute('data-value');
          if (!group || !value || !(group in sketchState)) return;
          sketchState[group] = value;

          document.querySelectorAll('.pill-btn[data-group="' + group + '"]').forEach(function (btn) {
            btn.classList.toggle('active', btn === pill);
          });
          renderSketch(true);
        });
      });
      renderSketch(false);
    }

    if (enquiryUseBtn && enquiryDraftEl) {
      enquiryUseBtn.addEventListener('click', function () {
        const summary =
          'Selected workshop draft: ' +
          sketchState.program +
          ' (' +
          sketchState.level +
          ', ' +
          lengthLabels[sketchState.length] +
          '). Mention this when emailing or calling ToggleMind Labs.';
        enquiryDraftEl.textContent = summary;
        enquiryDraftEl.classList.add('visible');
      });
    }

    // 4. Mobile animated navigation menu
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        navLinks.classList.toggle('is-open', !expanded);
      });

      navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navToggle.setAttribute('aria-expanded', 'false');
          navLinks.classList.remove('is-open');
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
          navToggle.setAttribute('aria-expanded', 'false');
          navLinks.classList.remove('is-open');
          navToggle.focus();
        }
      });
    }

    // 5. Expandable FAQ Accordion
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    faqTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    // 6. Scroll-reveal choreography, soft parallax, line-drawing SVG icons & stats counters
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerEl = document.querySelector('.site-header');
    const heroEl = document.querySelector('.hero');

    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.type = 'button';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Back to top');
    scrollTopBtn.textContent = '↑';
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    document.body.appendChild(scrollTopBtn);

    let scrollTicking = false;
    const onScroll = function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        const y = window.scrollY || window.pageYOffset || 0;
        if (headerEl) {
          headerEl.classList.toggle('scrolled', y > 12);
        }
        scrollTopBtn.classList.toggle('visible', y > 420);
        if (heroEl && !prefersReducedMotion && y < 700) {
          heroEl.style.backgroundPosition = '0px ' + Math.round(y * 0.22) + 'px';
        }
        scrollTicking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Assign reveal & line-drawing icon classes cleanly
    const drawIcons = Array.from(document.querySelectorAll('.step-icon, .icon-badge svg'));
    drawIcons.forEach(function (svg) {
      svg.classList.add('draw-icon');
    });

    const revealSelectors = [
      '.section-header',
      '.step-card',
      '.audience-item',
      '.table-card',
      '.card',
      '.kpi-card',
      '.kit-showcase-card',
      '.mascot-card',
      '.faq-item',
      '.contact-box',
      '.sketch-controls',
      '.sketch-output'
    ];
    const revealEls = Array.from(document.querySelectorAll(revealSelectors.join(', ')));
    const delayGroups = ['.steps-grid', '.audience-grid', '.card-grid', '.kpi-strip', '.faq-list'];
    delayGroups.forEach(function (groupSel) {
      document.querySelectorAll(groupSel).forEach(function (container) {
        Array.from(container.children).forEach(function (child, idx) {
          const step = Math.min((idx % 4) + 1, 4);
          child.classList.add('reveal-delay-' + step);
        });
      });
    });

    revealEls.forEach(function (el) {
      el.classList.add('reveal');
    });

    const animateCounter = function (el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.getAttribute('data-count'));
      if (!Number.isFinite(target)) return;
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const format = el.getAttribute('data-format') || '';

      const formatVal = function (num) {
        const rounded = Math.round(num);
        const text = format === 'indian' ? rounded.toLocaleString('en-IN') : String(rounded);
        return prefix + text + suffix;
      };

      if (prefersReducedMotion) {
        el.textContent = formatVal(target);
        return;
      }

      const duration = 900;
      const start = performance.now();
      const tick = function (now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatVal(target * eased);
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = formatVal(target);
        }
      };
      window.requestAnimationFrame(tick);
    };

    const allocBarsEl = document.querySelector('.alloc-bars');
    const counterEls = Array.from(document.querySelectorAll('[data-count]'));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      drawIcons.forEach(function (svg) {
        svg.classList.add('is-drawn');
      });
      counterEls.forEach(animateCounter);
      if (allocBarsEl) {
        allocBarsEl.classList.add('is-animated');
      }
    } else {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            target.classList.add('is-visible');

            target.querySelectorAll('.draw-icon').forEach(function (svg) {
              svg.classList.add('is-drawn');
            });
            if (target.hasAttribute('data-count')) {
              animateCounter(target);
            }
            target.querySelectorAll('[data-count]').forEach(animateCounter);

            if (target === allocBarsEl || target.contains(allocBarsEl)) {
              if (allocBarsEl) allocBarsEl.classList.add('is-animated');
            }
            obs.unobserve(target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -20px 0px' }
      );

      revealEls.forEach(function (el) {
        observer.observe(el);
      });
      counterEls.forEach(function (el) {
        observer.observe(el);
      });
      if (allocBarsEl) {
        observer.observe(allocBarsEl);
      }
    }
  });
})();
