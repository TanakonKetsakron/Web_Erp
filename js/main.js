const posterList = document.getElementById("posterList");

posters.forEach(poster => {
    posterList.innerHTML += `
        <div class="poster-card" onclick="goDetail(${poster.id})">
            <img src="${poster.image}">
            <h3>${poster.title}</h3>
        </div>
    `;
});

function goDetail(id) {
    window.location.href = `detail.html?id=${id}`;
}

// Speaker modal logic
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('speakerModal');
    const modalImg = document.getElementById('modalImg');
    const modalName = document.getElementById('modalName');
    const modalPos = document.getElementById('modalPos');
    const modalClose = document.querySelector('.modal-close');

    function openModal(card) {
        const img = card.dataset.image || card.querySelector('img')?.src || '';
        const name = card.dataset.name || '';
        const pos = card.dataset.position || '';
        modalImg.src = img;
        modalImg.alt = name;
        modalName.textContent = name;
        modalPos.textContent = pos;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.speaker-card').forEach(card => {
        card.addEventListener('click', () => openModal(card));
    });

    modalClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});
