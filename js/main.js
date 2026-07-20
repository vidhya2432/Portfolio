/**
 * Main application logic — theme, navigation, counters, filters, contact, loader
 */

(function () {
    'use strict';

    // ─── Loader ───
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => loader.classList.add('hidden'), 600);
        }
    });

    // ─── Theme Toggle ───
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    themeToggle?.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (!icon) return;
        icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }

    // ─── Mobile Menu ───
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');

    menuBtn?.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn?.setAttribute('aria-expanded', 'false');
            if (menuBtn?.querySelector('i')) {
                menuBtn.querySelector('i').className = 'fa-solid fa-bars';
            }
        });
    });

    // ─── Sticky Header & Scroll Progress ───
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = progress + '%';
    }, { passive: true });

    // ─── Active Nav Link ───
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = 'home';
        sections.forEach(section => {
            const top = section.offsetTop - 150;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }, { passive: true });

    // ─── Animated Counters ───
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    let countersStarted = false;

    function animateCounter(el) {
        const target = parseFloat(el.dataset.count);
        const isDecimal = el.dataset.decimal === 'true';
        const duration = 1500;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;

            el.textContent = isDecimal ? value.toFixed(2) : Math.floor(value);
            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                statNumbers.forEach(animateCounter);
            }
        });
    }, { threshold: 0.5 });

    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) counterObserver.observe(statsBar);

    // ─── Skill Progress Bars ───
    const progressBars = document.querySelectorAll('.progress-bar[data-width]');

    const progressObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width + '%';
                progressObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    progressBars.forEach(bar => progressObserver.observe(bar));

    // ─── Project Filters ───
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterBtns.forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
            });

            projectCards.forEach(card => {
                const category = card.dataset.category;
                const show = filter === 'all' || category === filter;
                card.classList.toggle('hidden', !show);
            });
        });
    });

    // ─── Contact Form Validation ───
    const contactForm = document.getElementById('contactForm');

    contactForm?.addEventListener('submit', e => {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');
        const formSuccess = document.getElementById('formSuccess');

        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        formSuccess.hidden = true;

        [name, email, message].forEach(el => el?.classList.remove('error'));

        if (!name.value.trim()) {
            nameError.textContent = 'Name is required';
            name.classList.add('error');
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailPattern.test(email.value)) {
            emailError.textContent = 'Valid email is required';
            email.classList.add('error');
            valid = false;
        }

        if (!message.value.trim() || message.value.trim().length < 10) {
            messageError.textContent = 'Message must be at least 10 characters';
            message.classList.add('error');
            valid = false;
        }

        if (valid) {
            formSuccess.hidden = false;
            contactForm.reset();
            setTimeout(() => { formSuccess.hidden = true; }, 5000);
        }
    });

    // ─── GitHub Stats (public API) ───
    const GITHUB_USERNAME = 'vidhya2432';

    async function fetchGitHubStats() {
        try {
            const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
            if (!res.ok) return;
            const data = await res.json();

            const reposEl = document.getElementById('ghRepos');
            const followersEl = document.getElementById('ghFollowers');
            const contribEl = document.getElementById('ghContributions');

            if (reposEl) reposEl.textContent = data.public_repos ?? '—';
            if (followersEl) followersEl.textContent = data.followers ?? '—';
            if (contribEl) contribEl.textContent = '500+';
        } catch {
            // Silently fail — placeholders remain
        }
    }

    fetchGitHubStats();

})();
