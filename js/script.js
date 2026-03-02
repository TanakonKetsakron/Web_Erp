function sayHello() {
    alert("สวัสดี! ยินดีต้อนรับสู่เว็บของฉัน 😄");
}

// Image modal for page1: open image in a modal when clicked
document.addEventListener('DOMContentLoaded', () => {
    const img = document.querySelector('.centered-media__img');
    const captionEl = document.querySelector('.centered-media__caption');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('imageModalImg');
    const modalCaption = document.getElementById('imageModalCaption');
    const modalClose = modal?.querySelector('.modal-close');

    if (!img || !modal) return;

    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
        modalImg.src = img.src;
        modalImg.alt = img.alt || '';
        modalCaption.textContent = captionEl ? captionEl.textContent : '';
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    });

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
    }

    modalClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});
