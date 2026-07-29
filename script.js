// ===== MENU BURGER / MOBILE =====
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fermer le menu au clic sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== ACTIVE LINK SELON LE SCROLL =====
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== FILTRAGE DES PROJETS =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        
        projectItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ===== ANIMATION FADEIN AU SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, { threshold: 0.1 });

const elementsToAnimate = document.querySelectorAll('.section, .service-card, .project-item, .contact-card, .about-text, .about-quote');
elementsToAnimate.forEach(el => observer.observe(el));

// Ajout du style d'animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .section, .service-card, .project-item, .contact-card, .about-text, .about-quote {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.7s ease, transform 0.6s ease;
    }
    .fade-in-up {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animationStyle);

// ===== FORMULAIRE DE CONTACT =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            formMessage.textContent = '✨ Merci de remplir tous les champs ✨';
            formMessage.style.color = '#ff6b8b';
            return;
        }
        
        formMessage.textContent = '💌 Message envoyé avec succès ! Je te répondrai très vite. 💌';
        formMessage.style.color = '#2b7a4b';
        contactForm.reset();
        
        setTimeout(() => {
            formMessage.textContent = '';
        }, 4000);
    });
}

// ===== ANIMATION DES ICÔNES FLOTTANTES =====
document.querySelectorAll('.floating-icon').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.2) rotate(5deg)';
        icon.style.transition = '0.2s';
    });
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = '';
    });
});

// ===== INITIALISATION DU FILTRAGE AU CHARGEMENT =====
window.addEventListener('load', () => {
    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) {
        activeFilter.click();
    }
});
