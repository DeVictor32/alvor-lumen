const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

reveals.forEach((section) => observer.observe(section));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const photos = document.querySelectorAll('.gallery .photo');


photos.forEach((photo) => {
    photo.addEventListener('click', () => {
        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;
        lightbox.classList.add('open');
        lightbox.classList.add('open');
        document.body.classList.add('lightbox-open');
    });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.classList.remove('lightbox-open');
}
lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeLightbox();
    }
});

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.dataset.filter;

        photos.forEach((photo) => {
            const show = filter === 'all' || photo.dataset.category === filter;
            photo.classList.toggle('hide', !show);
        });
    });
});

const heroImage = document.querySelector('.hero-image');
const heroTitle = document.querySelector('.hero-intro h1');
let ticking = false;

function updateParallax() {
    const progress = Math.min(window.scrollY / window.innerHeight, 1);
    const offset = Math.min(window.scrollY * 0.08, 60);

    heroImage.style.transform = `translateY(calc(-8% + ${offset}px)) scale(1.08)`;
    heroTitle.style.transform = `translateY(${-20 * progress}px)`;

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}, { passive: true });

const header = document.querySelector('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    header.classList.toggle('header-scrolled', currentScrollY > 40);

    if (currentScrollY > 160 && currentScrollY > lastScrollY) {
        header.classList.add('header-hidden');
    } else {
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;
}, { passive: true });

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        faqItems.forEach((other) => {
            other.classList.remove('open');
            other.querySelector('.faq-answer').style.maxHeight = null;
            other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
            item.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            question.setAttribute('aria-expanded', 'true');
        }
    });
});