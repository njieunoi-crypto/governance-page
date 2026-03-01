/* ==========================================
   JavaScript — Seven & i Governance Page
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initKPICountUp();
    initDonutChart();
    initEffectivenessChart();
    initCGCodeFilter();
    initBackToTop();
    initSmoothScroll();
});

/* --- Sticky Header --- */
function initHeader() {
    const header = document.getElementById('site-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });
}

/* --- Mobile Menu --- */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('header-nav');

    btn.addEventListener('click', () => {
        btn.classList.toggle('open');
        nav.classList.toggle('open');
    });

    // Close on link click
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('open');
            nav.classList.remove('open');
        });
    });
}

/* --- Scroll Animations (Intersection Observer) --- */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation delay
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-animate
    document.querySelectorAll('[data-animate]').forEach((el, i) => {
        el.dataset.delay = i % 5 * 100; // stagger within groups
        observer.observe(el);
    });
}

/* --- KPI Count-Up Animation --- */
function initKPICountUp() {
    const kpiCards = document.querySelectorAll('.kpi-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueEl = entry.target.querySelector('.kpi-value');
                const target = parseInt(valueEl.dataset.count);
                animateValue(valueEl, 0, target, 1500);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    kpiCards.forEach(card => observer.observe(card));
}

function animateValue(el, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);

        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* --- Donut Chart Animation --- */
function initDonutChart() {
    const chart = document.getElementById('donut-chart');
    if (!chart) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    chart.querySelectorAll('.donut-segment').forEach(seg => {
                        seg.classList.add('animated');
                    });
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(chart);
}

/* --- Effectiveness Chart Animation --- */
function initEffectivenessChart() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate progress circle
                const progressCircle = entry.target.querySelector('.eff-progress');
                if (progressCircle) {
                    setTimeout(() => {
                        progressCircle.classList.add('animated');
                    }, 400);
                }

                // Animate bar fills
                entry.target.querySelectorAll('.eff-bar-fill').forEach((bar, i) => {
                    setTimeout(() => {
                        bar.style.width = bar.dataset.width + '%';
                        bar.classList.add('animated');
                    }, 300 + i * 150);
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.effectiveness-card').forEach(card => {
        observer.observe(card);
    });
}

/* --- CG Code Filter --- */
function initCGCodeFilter() {
    const searchInput = document.getElementById('cgcode-search');
    const tagButtons = document.querySelectorAll('.cgcode-tag');
    const items = document.querySelectorAll('.cgcode-item');

    if (!searchInput) return;

    let activeFilter = 'all';

    // Tag filter
    tagButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tagButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            filterItems();
        });
    });

    // Search filter
    searchInput.addEventListener('input', () => {
        filterItems();
    });

    function filterItems() {
        const query = searchInput.value.toLowerCase().trim();

        items.forEach(item => {
            const type = item.dataset.type;
            const number = item.querySelector('.cgcode-number').textContent.toLowerCase();
            const title = item.querySelector('.cgcode-title').textContent.toLowerCase();

            const matchesFilter = activeFilter === 'all' || type === activeFilter;
            const matchesSearch = !query ||
                number.includes(query) ||
                title.includes(query);

            if (matchesFilter && matchesSearch) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }
}

/* --- Back to Top --- */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 600) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* --- Smooth Scroll for anchor links --- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const headerHeight = 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });
}
