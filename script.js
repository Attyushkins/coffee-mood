const elements = document.querySelectorAll('.animate');

function showOnScroll() {
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();

        if (rect.top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('load', showOnScroll);
window.addEventListener('scroll', showOnScroll);