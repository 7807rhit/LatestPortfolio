/**
 * ===========================================================================
 * ROHIT SHARMA — PORTFOLIO JAVASCRIPT
 * ---------------------------------------------------------------------------
 * Single-file, dependency-free, progressively enhanced.
 *
 * Modules
 *   utils ................ helpers (DOM cache, throttle/debounce, storage)
 *   themeManager ......... dark/light theme on <html data-theme>, persisted
 *   navigationManager .... sticky header, smooth scroll, mobile menu, to-top
 *   scrollProgress ....... top reading-progress bar
 *   scrollSpy ............ highlights the active nav link
 *   animationManager ..... scroll reveals, progress bars, animated counters
 *   heroReveal ........... staggered hero entrance
 *   tiltManager .......... subtle 3D tilt on [data-tilt] (pointer devices)
 *   constellation ........ cursor-reactive particle background (perf-capped)
 *   modalManager ......... accessible project detail modal
 *   loadingManager ....... dismiss the loading overlay on load
 * ===========================================================================
 */
(function () {
    'use strict';

    // ==================================
    // == CONFIGURATION & STATE
    // ==================================
    const CONFIG = {
        SCROLL_OFFSET: 100,
        THROTTLE_DELAY: 50,
        INTERSECTION_THRESHOLD: 0.1,
        STORAGE_KEYS: { THEME: 'portfolio-theme' }
    };

    const SELECTORS = {
        THEME_TOGGLES: '.theme-toggle',
        HEADER: '#header',
        NAV_LINKS: '.nav-link, .mobile-nav-link, .footer-link, .hero-actions a[href^="#"], .scroll-cue[href^="#"], .nav-brand[href^="#"]',
        SPY_LINKS: '.nav-link, .mobile-nav-link',
        SECTIONS: 'section[id]',
        MOBILE_MENU_TOGGLE: '#mobileMenuToggle',
        MOBILE_NAV: '#mobileNav',
        SCROLL_TOP: '#scrollToTop',
        SCROLL_PROGRESS: '#scrollProgress',
        ANIMATE_ON_SCROLL: '.animate-on-scroll',
        FADE_IN: '.animate-fade-in',
        SKILLS_GRID: '.skills-grid',
        PROGRESS_BARS: '.progress-fill',
        SUMMARY_STATS: '.summary-stats',
        STAT_NUMBERS: '.stat-number',
        PROJECT_CARDS: '.project-card',
        MODAL_OVERLAY: '#projectModal',
        MODAL_CONTAINER: '.modal-container',
        MODAL_CONTENT: '#modalContent',
        MODAL_TITLE: '#modalTitle',
        MODAL_CLOSE: '#modalClose',
        LOADING_OVERLAY: '#loadingOverlay',
        GLOW_CARDS: '.skill-category, .certification-card, .project-card, .testimonial-card, .achievement-card',
        TILT: '[data-tilt]',
        CONSTELLATION: '#constellation'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const state = {
        theme: 'dark',
        isLoading: true,
        isMobileMenuOpen: false,
        isModalOpen: false,
        hasScrolled: false,
        lastFocusedElement: null,
        projectData: [
         {
  "id": "1",
  "title": "iLine.ai",
  "image": "https://images.unsplash.com/photo-1616423640713-393c54c33054?w=600&h=400&fit=crop",
  "bannerImage": "https://play-lh.googleusercontent.com/xUPz5mkK811kyBS78atMcYWeaE8KCbXMr4PjoUtBHrCfrXEb-8ap-sXtvzckgT4qNLM=w832-h470-rw",
  "duration": "12 months",
  "teamSize": "10 members",
  "budget": "$1.8M",
  "status": "Completed",
  "tags": ["Logistics", "EV Fleet", "React Native", "Eco-Friendly"],
  "problem": "iLine.ai is an eco-friendly logistics platform that provides zero-emission deliveries using an all-electric (EV) vehicle fleet. Our user-friendly app offers transparent pricing, real-time package tracking, and secure OTP verification. We focus on customer engagement through offers and coupons, creating a reliable, green, and modern solution for all your delivery needs.",
  "solution": "Developed a comprehensive logistics ecosystem including a user app, driver app, website and an admin panel. The platform features an all-electric vehicle (EV) fleet, instant/scheduled bookings, live tracking, and multiple payment options, creating a reliable, cost-effective, and eco-friendly delivery service.",
  "details": {
    "category": "Logistics & Delivery",
    "technologies": ["Figma", "React Native", "Kotlin", "Swift", "React JS", "Node JS", "MongoDB", "Firebase", "Google Map"],
    "rating": 4.8,
    "downloads": "50K+",
    "deliverables": ["User App", "Driver App", "Admin Panel", "Website"],
    "description": "",
    "availability": {
      "ios": "https://google.com/",
      "android": "https://play.google.com/store/apps/developer?id=I-LINE.AI+SOLUTIONS+PVT+LTD&hl=en_IN",
      "web": "https://iline.ai/"
    }
  }
},
          {
            "id": "2",
            "title": "Apporio Taxi",
            "image": "https://cdn.prod.website-files.com/65b66de3a2664d1645e98af1/68ad6289b5cbcd93e1a1eb65_10801350.webp",
            "bannerImage": "https://play-lh.googleusercontent.com/irtlb5UTcppnAiFClloJCHS45uYlwhx1DwuERffNNmeuETVAgPC5VgD3HHNhvN9blDA",
            "duration": "8 months", "teamSize": "12 members", "budget": "$3.2M", "status": "Completed",
            "tags": ["Taxi", "Mobile App", "Android", "iOS", "MongoDB", "Firebase", "AWS", "Google Cloud", "REST API", "GraphQL", "Socket.io", "Geolocation", "GPS Tracking", "Real-Time", "Payment Gateway", "Authentication", "Push Notifications", "CI/CD", "Docker", "Git", "Scrum"],
            "problem": "The client wanted to quickly launch a scalable and customizable taxi and on-demand service platform but faced high development costs and long timelines with traditional app development. They needed a secure, user-friendly, and feature-rich solution that could serve passengers, drivers, and administrators efficiently.",
            "solution": "Delivered a SaaS-based, ready-made mobile and web platform for taxi, delivery, and on-demand services, including Uberr and Gojek Clone Apps. The platform featured real-time tracking, multiple payment options, ride-sharing, in-app chat, booking history, driver earnings dashboard, and a centralized admin panel.",
            "details": {
                "category": "Taxi Booking, Ride Hailing, Travel", "technologies": ["Swift", "Kotlin", "Node.js","MongoDB", "Firebase", "AWS", "Google Cloud, Map", "Socket.io"], "rating": 4.9, "downloads": "10K+",
                "availability": { "ios": "https://apps.apple.com/in/app/apporio-taxi/id1163580825", "android": "https://play.google.com/store/apps/details?id=com.apporio.demotaxiapp", "web": "https://www.apporio.com/product/develop-taxi-app" }
            }
          },
{
    "id": "3",
    "title": "My AstroGuruji",
    "image": "https://play-lh.googleusercontent.com/OyZYmq8v5NncVCm_2f3jzWBMWu4Ens1yovnW0HCcMzQdPiefOoT6p_XvPZkzDIObFhGK=w7680-h4320-rw",
    "bannerImage": "https://play-lh.googleusercontent.com/OyZYmq8v5NncVCm_2f3jzWBMWu4Ens1yovnW0HCcMzQdPiefOoT6p_XvPZkzDIObFhGK=w7680-h4320-rw",
    "duration": "8 months",
    "teamSize": "10 members",
    "budget": "$250K",
    "status": "Completed",
    "tags": ["Mobile App", "Astrology", "Payment getway", "Agora", "Third Party APIs"],
    "problem": "The client wanted a unified and intuitive astrology platform, as users were struggling with fragmented experiences across multiple apps and websites. There was no single app providing personalized horoscope readings, astrology services, and consultation bookings, which resulted in low user engagement and difficulty connecting with astrologers.",
"solution": "Developed a user-friendly astrology app for users that offers personalized horoscope readings, birth chart generation, daily predictions, and astrology-based consultations. The app includes features like in-app booking for astrologer consultations, push notifications, secure payment integration, and a personalized dashboard for users. Built with a focus on performance, security, and intuitive design, the solution ensures seamless engagement for users while providing astrologers with an efficient platform to manage appointments and provide insights.",

    "details": {
        "category": "Consultation, Astrology Advice, Astrologer Chat",
        "technologies": ["Mobile App", "Astrology", "Payment getway","Firebase", "Agora","AWS", "MySQL", "Third Party APIs."],"rating": 4.2, "downloads": "500K+",

        "availability": {
              "android": "https://play.google.com/store/apps/dev?id=4848668089466272304",
            "web": "https://www.myastroguruji.com/"
                    }
    }
          },
          {
            "id": "4",
            "title": "RGHT NOW : Shopping & Services",
            "image": "https://play-lh.googleusercontent.com/tuUx-G4vuWLNpBOua3JqedI4WEpkPlQ70CI1P0e_HsDQI57JP20Fc7y5QEpq1gTT2LA=w832-h470-rw",
            "bannerImage": "https://play-lh.googleusercontent.com/tuUx-G4vuWLNpBOua3JqedI4WEpkPlQ70CI1P0e_HsDQI57JP20Fc7y5QEpq1gTT2LA=w832-h470-rw",
            "duration": "15 months", "teamSize": "12 members", "budget": "$1.8M", "status": "In Progress",
            "tags": ["IoT", "Analytics", "Manufacturing", "Real-time"],
            "problem": "RGHT NOW is an all-in-one mobile application designed for the UAE market, offering on-demand access to everyday essentials — from taxi booking and grocery delivery to home services and shopping. The platform brings multiple lifestyle conveniences into a single ecosystem, ensuring a seamless, user-friendly experience with real-time tracking, secure payments, and instant service booking.",
            "solution": "We led the end-to-end delivery of RGHT NOW, ensuring smooth coordination across design, development, and QA teams to build a robust multi-service platform. I implemented agile methodologies to streamline sprints and manage multiple service modules — including taxi booking, grocery delivery, and home services — within tight timelines. By integrating secure payment gateways, real-time tracking, and an intuitive user interface, the app delivered a seamless experience for end users. I also oversaw third-party API integrations, performance optimization, and the successful deployment of the application on app stores, achieving high stability, scalability, and user satisfaction.",
            "details": {
                "category": "Data & Analytics", "technologies": ["Java", "Kotlin", "Swift", "PHP (Laravel)", "MongoDB", "Firebase", "MSG91", "OneSignal", "Google Maps API", "Payment Gateway Integration", "Cloud Storage"], "rating": 4.8, "downloads": "1000+",
               "availability": {
              "android": "https://play.google.com/store/apps/developer?id=RGHT+NOW+LLC+FZ&hl=en_IN",
             "ios": "https://apps.apple.com/in/developer/rght-now-llc-fz/id1675801429",
            "web": "https://rghtnow.com/#"
                    }
            }
          },
          {
            "id": "5",
            "title": "Apporio Super App",
            "image": "https://cdn.prod.website-files.com/65b66de3a2664d1645e98af1/65c2750d9109502b3ebda2da_Image.webp",
            "bannerImage": "https://cdn.prod.website-files.com/65b66de3a2664d1645e98af1/65c2750d9109502b3ebda2da_Image.webp",
            "duration": "9 months", "teamSize": "8 members", "budget": "$950K", "status": "Completed",
            "tags": ["Security", "Compliance", "Risk Management", "GDPR"],
            "problem": "Apporio Super App is a SaaS-based multi-service platform designed to consolidate a wide range of on-demand services into a single, scalable mobile ecosystem. The app empowers businesses to launch their own Uber-like, Gojek-like, or multi-service super apps, offering ride-hailing, food and grocery delivery, handyman services, healthcare, courier services, and more. By integrating multiple service modules into one intuitive platform, the app enhances user engagement, simplifies service management, and maximizes revenue opportunities while keeping operations efficient and future-proof.",
            "solution": "Led end-to-end delivery, coordinating mobile, web, and backend teams to build a fully customizable, white-label super app with real-time tracking, secure payments, live status updates, and seamless multi-service integration, ensuring on-time launch and scalable growth.",
            "details": {
                "category": "On-Demand Services / Multi-Service Platform", "technologies": ["Java", "Kotlin", "Swift", "PHP (Laravel)", "MongoDB", "Firebase", "Stripe", "Node.js", "Angular", "JavaScript", "jQuery", "Bootstrap", "GitHub"],
                "availability": {  "android": "https://play.google.com/store/apps/details?id=com.apporio.superapp&hl=en_IN",
             "ios": "https://apps.apple.com/in/app/apporio-all-in-one/id1524960629",
            "web": "https://www.apporio.com/product/super-app-development"}
            }
          },
          {
            "id": "6",
            "title": "AI-Powered Business Solution || Bi42.ai",
            "image": "https://bi42.ai/images/pie%20chart.png",
            "bannerImage": "https://bi42.ai/images/pie%20chart.png",
            "duration": "10 months", "teamSize": "14 members", "budget": "$1.2M", "status": "Completed",
            "tags": ["AI/ML", "CRM", "Automation", "Analytics"],
            "problem": "BI42.ai is an AI-powered business intelligence platform that enables enterprises to instantly query and gain insights from their heterogeneous data sources. The platform leverages a comprehensive library of connectors and proprietary RETL® technology to unify diverse data types, providing fast, accurate, and actionable insights through an intelligent, 24/7 digital knowledge assistant.",
            "solution": "I oversaw the end-to-end delivery of BI42.ai, coordinating cross-functional teams across AI, data engineering, and backend development to build a scalable and reliable BI assistant. I managed the integration of multiple enterprise data sources, implementation of real-time query processing, and deployment of an AI-driven interface that delivers instant, accurate responses to user queries. I ensured seamless user experience, adherence to data security and compliance standards, and on-time product delivery, enabling organizations to drastically reduce turnaround time for business intelligence operations.",
            "details": {
                "category": "AI-Powered Business Intelligence / Data Analytics Platform", "technologies": ["Python", "TensorFlow", "Kafka", "REST APIs", "SQL", "NoSQL (MongoDB)", "RETL® Technology", "Docker", "Kubernetes", "AWS Cloud", "React", "Node.js"],
                "availability": { "web": "https://bi42.ai/" }
            }
          }
        ],
    };

    const domCache = {};

    // ==================================
    // == UTILITY FUNCTIONS
    // ==================================
    const utils = {
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => { clearTimeout(timeout); func(...args); };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        throttle(func, limit) {
            let inThrottle;
            return function () {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => (inThrottle = false), limit);
                }
            };
        },
        // rAF-based throttle for scroll/pointer work that paints
        rafThrottle(func) {
            let ticking = false;
            return function (...args) {
                if (!ticking) {
                    window.requestAnimationFrame(() => { func.apply(this, args); ticking = false; });
                    ticking = true;
                }
            };
        },
        $(selector) {
            if (!(selector in domCache)) domCache[selector] = document.querySelector(selector);
            return domCache[selector];
        },
        $$(selector) {
            if (!(selector in domCache)) domCache[selector] = Array.from(document.querySelectorAll(selector));
            return domCache[selector];
        },
        storage: {
            get: (key, defaultValue = null) => {
                try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : defaultValue; }
                catch (e) { return defaultValue; }
            },
            set: (key, value) => {
                try { localStorage.setItem(key, JSON.stringify(value)); }
                catch (e) { console.warn('Error saving to localStorage', e); }
            }
        },
        scrollTo(element) {
            if (!element) return;
            const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - CONFIG.SCROLL_OFFSET;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        },
        addEventListener: (element, event, handler, opts) => {
            if (element) element.addEventListener(event, handler, opts);
        }
    };

    // ==================================
    // == THEME MANAGER
    // ==================================
    const themeManager = {
        init() {
            // Respect the theme already applied by the inline <head> script
            // (which read localStorage). Fall back to the saved value or dark.
            const current = document.documentElement.getAttribute('data-theme')
                || utils.storage.get(CONFIG.STORAGE_KEYS.THEME, 'dark');
            this.setTheme(current === 'light' ? 'light' : 'dark');
            this.bindEvents();
        },
        setTheme(theme) {
            state.theme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            // Keep a body class too for any legacy hooks/extensions.
            document.body.className = `${theme}-theme`;
            utils.storage.set(CONFIG.STORAGE_KEYS.THEME, theme);
            document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
        },
        toggleTheme() {
            this.setTheme(state.theme === 'light' ? 'dark' : 'light');
        },
        bindEvents() {
            utils.$$(SELECTORS.THEME_TOGGLES).forEach(toggle => {
                utils.addEventListener(toggle, 'click', () => this.toggleTheme());
            });
        }
    };

    // ==================================
    // == NAVIGATION MANAGER
    // ==================================
    const navigationManager = {
        init() {
            this.updateHeaderState();
            utils.addEventListener(window, 'scroll', utils.rafThrottle(() => this.updateHeaderState()), { passive: true });
            this.bindNavLinks();
            this.bindMobileMenu();
            this.bindScrollToTop();
        },
        updateHeaderState() {
            const header = utils.$(SELECTORS.HEADER);
            if (!header) return;
            const shouldBeScrolled = window.scrollY > 50;
            if (shouldBeScrolled !== state.hasScrolled) {
                state.hasScrolled = shouldBeScrolled;
                header.classList.toggle('scrolled', shouldBeScrolled);
            }
        },
        bindNavLinks() {
            utils.$$(SELECTORS.NAV_LINKS).forEach(link => {
                utils.addEventListener(link, 'click', (e) => {
                    const href = link.getAttribute('href');
                    if (href && href.startsWith('#') && href.length > 1) {
                        e.preventDefault();
                        const target = document.querySelector(href);
                        if (target) {
                            utils.scrollTo(target);
                            if (state.isMobileMenuOpen) this.closeMobileMenu();
                        }
                    }
                });
            });
        },
        bindMobileMenu() {
            const toggle = utils.$(SELECTORS.MOBILE_MENU_TOGGLE);
            utils.addEventListener(toggle, 'click', () => this.toggleMobileMenu());
            // Close on Escape for accessibility
            utils.addEventListener(document, 'keydown', (e) => {
                if (e.key === 'Escape' && state.isMobileMenuOpen) this.closeMobileMenu();
            });
        },
        toggleMobileMenu() {
            state.isMobileMenuOpen ? this.closeMobileMenu() : this.openMobileMenu();
        },
        openMobileMenu() {
            const toggle = utils.$(SELECTORS.MOBILE_MENU_TOGGLE);
            const menu = utils.$(SELECTORS.MOBILE_NAV);
            state.isMobileMenuOpen = true;
            if (toggle) toggle.setAttribute('aria-expanded', 'true');
            if (menu) menu.classList.add('open');
            document.body.style.overflow = 'hidden';
        },
        closeMobileMenu() {
            const toggle = utils.$(SELECTORS.MOBILE_MENU_TOGGLE);
            const menu = utils.$(SELECTORS.MOBILE_NAV);
            state.isMobileMenuOpen = false;
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
            if (menu) menu.classList.remove('open');
            document.body.style.overflow = '';
        },
        bindScrollToTop() {
            utils.addEventListener(utils.$(SELECTORS.SCROLL_TOP), 'click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    };

    // ==================================
    // == SCROLL PROGRESS BAR
    // ==================================
    const scrollProgress = {
        init() {
            this.bar = utils.$(SELECTORS.SCROLL_PROGRESS);
            if (!this.bar) return;
            const update = utils.rafThrottle(() => this.update());
            utils.addEventListener(window, 'scroll', update, { passive: true });
            utils.addEventListener(window, 'resize', update, { passive: true });
            this.update();
        },
        update() {
            const doc = document.documentElement;
            const max = doc.scrollHeight - doc.clientHeight;
            const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
            this.bar.style.transform = `scaleX(${ratio})`;
        }
    };

    // ==================================
    // == SCROLL SPY (active nav link)
    // ==================================
    const scrollSpy = {
        init() {
            const sections = utils.$$(SELECTORS.SECTIONS);
            const links = utils.$$(SELECTORS.SPY_LINKS);
            if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

            const linkFor = (id) => links.filter(l => l.getAttribute('href') === `#${id}`);
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        links.forEach(l => l.classList.remove('active'));
                        linkFor(entry.target.id).forEach(l => l.classList.add('active'));
                    }
                });
            }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

            sections.forEach(s => observer.observe(s));
        }
    };

    // ==================================
    // == ANIMATION MANAGER (reveals, bars, counters)
    // ==================================
    const animationManager = {
        init() {
            if (!('IntersectionObserver' in window)) {
                // No IO support: just show everything and fill bars.
                utils.$$(SELECTORS.ANIMATE_ON_SCROLL).forEach(el => el.classList.add('visible'));
                utils.$$(SELECTORS.PROGRESS_BARS).forEach(b => (b.style.width = b.style.getPropertyValue('--progress')));
                return;
            }
            this.observer = new IntersectionObserver(this.handleIntersect.bind(this), {
                threshold: CONFIG.INTERSECTION_THRESHOLD
            });
            utils.$$(SELECTORS.ANIMATE_ON_SCROLL).forEach(el => this.observer.observe(el));
        },
        handleIntersect(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    if (entry.target.matches(SELECTORS.SKILLS_GRID)) this.animateProgressBars(entry.target);
                    if (entry.target.matches(SELECTORS.SUMMARY_STATS)) this.animateCounters(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        },
        animateProgressBars(container) {
            container.querySelectorAll(SELECTORS.PROGRESS_BARS).forEach(bar => {
                bar.style.width = bar.style.getPropertyValue('--progress');
            });
        },
        animateCounters(container) {
            container.querySelectorAll(SELECTORS.STAT_NUMBERS).forEach(el => {
                const finalText = el.textContent;
                const numMatch = finalText.match(/(\d+)/);
                if (!numMatch) return;
                if (prefersReducedMotion) return; // leave final value as-is

                const finalNumber = parseInt(numMatch[0], 10);
                const prefix = finalText.substring(0, numMatch.index);
                const suffix = finalText.substring(numMatch.index + numMatch[0].length);
                const duration = 2000;
                let startTime = null;

                const step = (timestamp) => {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = `${prefix}${Math.floor(eased * finalNumber)}${suffix}`;
                    if (progress < 1) window.requestAnimationFrame(step);
                    else el.textContent = finalText;
                };
                window.requestAnimationFrame(step);
            });
        }
    };

    // ==================================
    // == HERO REVEAL (staggered entrance)
    // ==================================
    const heroReveal = {
        init() {
            const els = utils.$$(SELECTORS.FADE_IN);
            els.forEach(el => {
                const delay = parseInt(el.getAttribute('data-animation-delay'), 10) || 0;
                if (prefersReducedMotion) { el.classList.add('revealed'); return; }
                window.setTimeout(() => el.classList.add('revealed'), delay);
            });
        }
    };

    // ==================================
    // == TILT MANAGER (subtle 3D on [data-tilt])
    // ==================================
    const tiltManager = {
        init() {
            if (prefersReducedMotion || isCoarsePointer) return;
            const MAX = 9; // max degrees
            utils.$$(SELECTORS.TILT).forEach(el => {
                const onMove = utils.rafThrottle((e) => {
                    const rect = el.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width;
                    const py = (e.clientY - rect.top) / rect.height;
                    const ry = (px - 0.5) * (MAX * 2);
                    const rx = (0.5 - py) * (MAX * 2);
                    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
                });
                utils.addEventListener(el, 'mouseenter', () => (el.style.willChange = 'transform'));
                utils.addEventListener(el, 'mousemove', onMove);
                utils.addEventListener(el, 'mouseleave', () => {
                    el.style.transform = '';
                    el.style.willChange = 'auto';
                });
            });
        }
    };

    // ==================================
    // == CONSTELLATION BACKGROUND
    // ==================================
    const constellation = {
        init() {
            this.canvas = utils.$(SELECTORS.CONSTELLATION);
            if (!this.canvas || !this.canvas.getContext) return;
            this.ctx = this.canvas.getContext('2d', { alpha: true });
            if (!this.ctx) return;

            this.dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.mouse = { x: -9999, y: -9999 };
            this.particles = [];
            this.rafId = null;
            this.running = false;

            this.setColors();
            this.resize();
            this.seed();

            // Pointer + resize + theme + visibility handlers
            utils.addEventListener(window, 'pointermove', (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; }, { passive: true });
            utils.addEventListener(window, 'pointerleave', () => { this.mouse.x = -9999; this.mouse.y = -9999; });
            utils.addEventListener(window, 'resize', utils.debounce(() => { this.resize(); this.seed(); if (prefersReducedMotion) this.drawStatic(); }, 200));
            utils.addEventListener(document, 'themechange', () => this.setColors());
            utils.addEventListener(document, 'visibilitychange', () => {
                if (document.hidden) this.stop();
                else if (!prefersReducedMotion) this.start();
            });

            if (prefersReducedMotion) this.drawStatic();
            else this.start();
        },
        setColors() {
            const dark = document.documentElement.getAttribute('data-theme') !== 'light';
            this.dotColor = dark ? 'rgba(170, 180, 255, 0.75)' : 'rgba(98, 68, 224, 0.6)';
            this.lineRGB = dark ? '170, 180, 255' : '98, 68, 224';
        },
        resize() {
            const w = window.innerWidth, h = window.innerHeight;
            this.w = w; this.h = h;
            this.canvas.width = Math.floor(w * this.dpr);
            this.canvas.height = Math.floor(h * this.dpr);
            this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
            this.linkDist = Math.min(140, Math.max(90, w / 12));
            this.mouseDist = 170;
        },
        seed() {
            const area = this.w * this.h;
            const count = Math.max(18, Math.min(70, Math.floor(area / 24000)));
            this.particles = Array.from({ length: count }, () => ({
                x: Math.random() * this.w,
                y: Math.random() * this.h,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.6 + 0.8
            }));
        },
        step() {
            const { ctx, w, h, particles } = this;
            ctx.clearRect(0, 0, w, h);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = this.dotColor;
                ctx.fill();

                // links to neighbours
                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x, dy = p.y - q.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < this.linkDist) {
                        ctx.strokeStyle = `rgba(${this.lineRGB}, ${0.18 * (1 - dist / this.linkDist)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }

                // link to cursor
                const mdx = p.x - this.mouse.x, mdy = p.y - this.mouse.y;
                const mdist = Math.hypot(mdx, mdy);
                if (mdist < this.mouseDist) {
                    ctx.strokeStyle = `rgba(${this.lineRGB}, ${0.35 * (1 - mdist / this.mouseDist)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(this.mouse.x, this.mouse.y);
                    ctx.stroke();
                }
            }
            this.rafId = window.requestAnimationFrame(() => this.step());
        },
        drawStatic() {
            // Single non-animated frame for reduced-motion users.
            const { ctx, w, h, particles } = this;
            ctx.clearRect(0, 0, w, h);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = this.dotColor;
                ctx.fill();
            });
        },
        start() {
            if (this.running) return;
            this.running = true;
            this.step();
        },
        stop() {
            this.running = false;
            if (this.rafId) window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    };

    // ==================================
    // == MODAL MANAGER
    // ==================================
    const modalManager = {
        init() {
            this.bindProjectCards();
            this.bindModalEvents();
        },
        bindProjectCards() {
            utils.$$(SELECTORS.PROJECT_CARDS).forEach(card => {
                const openModal = () => {
                    const projectId = card.dataset.project;
                    if (projectId) this.openProjectModal(projectId);
                };
                utils.addEventListener(card, 'click', openModal);
                utils.addEventListener(card, 'keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
                });
            });
        },
        bindModalEvents() {
            const modal = utils.$(SELECTORS.MODAL_OVERLAY);
            utils.addEventListener(modal, 'click', (e) => { if (e.target === modal) this.closeModal(); });
            utils.addEventListener(utils.$(SELECTORS.MODAL_CLOSE), 'click', () => this.closeModal());
            utils.addEventListener(document, 'keydown', (e) => {
                if (!state.isModalOpen) return;
                if (e.key === 'Escape') { this.closeModal(); return; }
                if (e.key === 'Tab') this.trapFocus(e);
            });
        },
        // Keep keyboard focus inside the dialog while it is open.
        trapFocus(e) {
            const container = utils.$(SELECTORS.MODAL_CONTAINER);
            if (!container) return;
            const focusable = container.querySelectorAll(
                'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
            );
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        },
        openProjectModal(projectId) {
            const project = state.projectData.find(p => p.id === projectId);
            if (!project) return;

            state.lastFocusedElement = document.activeElement;
            state.isModalOpen = true;

            utils.$(SELECTORS.MODAL_TITLE).textContent = project.title;
            utils.$(SELECTORS.MODAL_CONTENT).innerHTML = this.generateProjectContent(project);
            utils.$(SELECTORS.MODAL_OVERLAY).classList.add('open');
            document.body.style.overflow = 'hidden';

            utils.$(SELECTORS.MODAL_CONTAINER).scrollTop = 0;
            utils.$(SELECTORS.MODAL_CLOSE).focus();
        },
        generateProjectContent(project) {
            const details = project.details || {};
            const availability = details.availability || {};

            const hasRating = details.rating;
            const hasDownloads = details.downloads && details.downloads !== 'N/A';
            let statsGridHtml = '';

            if (hasRating || hasDownloads) {
                statsGridHtml += '<div class="stats-grid">';
                if (hasRating) {
                    statsGridHtml += `<div class="stat-box">
                                        <span class="stat-label">Avg. Rating</span>
                                        <span class="stat-value">${details.rating} ★</span>
                                      </div>`;
                }
                if (hasDownloads) {
                    statsGridHtml += `<div class="stat-box">
                                        <span class="stat-label">Downloads</span>
                                        <span class="stat-value">${details.downloads}</span>
                                      </div>`;
                }
                statsGridHtml += '</div>';
            }

            const availabilityHtml = `
                ${availability.ios ? `<a href="${availability.ios}" class="availability-card" aria-label="Download on the Apple App Store" target="_blank" rel="noopener noreferrer">
                    <img width="48" height="48" src="https://img.icons8.com/fluency/96/mac-os.png" alt="mac-os icon" class="card-icon">
                    <span class="card-title">App Store</span>
                </a>` : ''}
                ${availability.android ? `<a href="${availability.android}" class="availability-card" aria-label="Get it on Google Play" target="_blank" rel="noopener noreferrer">
                    <img width="48" height="48" src="https://img.icons8.com/fluency/96/google-play-store-new.png" alt="google-play-store-new icon" class="card-icon">
                    <span class="card-title">Google Play</span>
                </a>` : ''}
                ${availability.web ? `<a href="${availability.web}" class="availability-card" aria-label="Visit project website" target="_blank" rel="noopener noreferrer">
                    <img width="48" height="48" src="https://img.icons8.com/fluency/96/internet.png" alt="internet icon" class="card-icon">
                    <span class="card-title">Website</span>
                </a>` : ''}
            `;

            return `
                <div class="modal-banner">
                    <img src="${project.bannerImage}" alt="${project.title} project banner" class="modal-project-image" width="1200" height="400" loading="lazy">
                </div>
                <div class="modal-body-layout">
                    <div class="modal-main-content">
                        <h3>Project Overview</h3>

                        <h4>Project Description</h4>
                        <p class="project-description-text">${project.problem}</p>


                        ${project.solution ? `<h4>Deliverable Solution</h4><p class="solution-text">${project.solution}</p>` : ''}

                    </div>
                    <aside class="modal-info-panel">
                        <h3>Project Details</h3>
                        <dl class="info-list">
                            <div><dt>Category</dt><dd>${details.category || 'N/A'}</dd></div>
                            <div><dt>Technology/Tools</dt><dd>${(details.technologies || []).join(', ')}</dd></div>
                        </dl>
                        ${statsGridHtml}
                        ${availabilityHtml ? `<div class="availability-section"><h4>Availability</h4><div class="store-buttons">${availabilityHtml}</div></div>` : ''}
                    </aside>
                </div>`;
        },
        closeModal() {
            if (!state.isModalOpen) return;
            state.isModalOpen = false;
            utils.$(SELECTORS.MODAL_OVERLAY).classList.remove('open');
            document.body.style.overflow = '';
            if (state.lastFocusedElement) {
                state.lastFocusedElement.focus();
                state.lastFocusedElement = null;
            }
        }
    };

    // ==================================
    // == LOADING MANAGER
    // ==================================
    const loadingManager = {
        init() {
            utils.addEventListener(window, 'load', () => this.hideLoading());
            // Safety net: never trap the user if `load` is delayed/blocked.
            window.setTimeout(() => this.hideLoading(), 3500);
        },
        hideLoading() {
            if (!state.isLoading) return;
            const overlay = utils.$(SELECTORS.LOADING_OVERLAY);
            if (overlay) {
                overlay.classList.add('hidden');
                document.body.style.overflow = '';
                state.isLoading = false;
            }
        }
    };

    // ==================================
    // == MAIN APPLICATION
    // ==================================
    class PortfolioApp {
        init() {
            document.addEventListener('DOMContentLoaded', () => {
                loadingManager.init();
                themeManager.init();
                navigationManager.init();
                scrollProgress.init();
                scrollSpy.init();
                animationManager.init();
                heroReveal.init();
                tiltManager.init();
                constellation.init();
                modalManager.init();
                this.initCardGlowEffect();
            });
        }

        // Cursor-tracked glow used by the card ::after highlight.
        initCardGlowEffect() {
            if (isCoarsePointer) return; // no hover on touch devices
            const cards = utils.$$(SELECTORS.GLOW_CARDS);
            cards.forEach(card => {
                const handleMouseMove = (e) => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                };
                utils.addEventListener(card, 'mousemove', utils.throttle(handleMouseMove, CONFIG.THROTTLE_DELAY));
            });
        }
    }

    // Initialize the portfolio
    new PortfolioApp().init();

})();