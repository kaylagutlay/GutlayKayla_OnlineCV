function showSection(sectionId, element) {
    const sections = document.querySelectorAll('.interactive-section');
    sections.forEach(s => s.classList.remove('active'));

    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');

    const links = document.querySelectorAll('.sidebar-menu-list a');
    links.forEach(l => l.classList.remove('active'));
    
    if (element) {
        element.classList.add('active');
    }
}

function knowMeMore() {
    showSection('about-me', document.getElementById('link-about-me'));
    document.querySelector('.main-resume-container').scrollIntoView({ behavior: 'smooth' });
}

function scrollToHome() {
    document.getElementById('home-hero').scrollIntoView({ behavior: 'smooth' });
    const links = document.querySelectorAll('.sidebar-menu-list a');
    links.forEach(l => l.classList.remove('active'));
}

function openModal(imgSrc) {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("expandedImg");
    modal.style.display = "block";
    modalImg.src = imgSrc;
}

function closeModal() {
    document.getElementById("certModal").style.display = "none";
}

document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeModal();
});