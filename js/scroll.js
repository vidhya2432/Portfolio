const scrollBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (!scrollBtn) return;
    scrollBtn.hidden = window.scrollY <= 400;
}, { passive: true });

scrollBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
