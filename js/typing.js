document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('typing-text');
    if (!el || typeof Typed === 'undefined') return;

    new Typed('#typing-text', {
        strings: [
            'AI & Data Science Student',
            'Frontend Developer',
            'UI / UX Designer',
            'Machine Learning Enthusiast',
            'Python Developer'
        ],
        typeSpeed: 65,
        backSpeed: 35,
        backDelay: 1800,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
});
