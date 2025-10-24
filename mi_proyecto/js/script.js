// ===== MODALES MENÚ Y ABOUT =====
const menuModal = document.getElementById('menuModal');
const aboutModal = document.getElementById('aboutModal');
const menuClose = document.getElementById('menuClose');
const aboutClose = document.getElementById('aboutClose');

// Botones que abren modales
const menuTriggers = document.querySelectorAll('.menu-trigger');
const aboutTriggers = document.querySelectorAll('.about-trigger');

// Abrir Menú Modal
menuTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
        menuModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevenir scroll
        // Scroll a categoría específica si tiene data-category
        const category = btn.dataset.category;
        if (category) {
            const categoryEl = menuModal.querySelector(`[data-category="${category}"]`);
            if (categoryEl) {
                categoryEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    });
});

// Abrir About Modal
aboutTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
        aboutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Cerrar modales
menuClose.addEventListener('click', () => {
    menuModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

aboutClose.addEventListener('click', () => {
    aboutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Cerrar al hacer clic fuera del modal
window.addEventListener('click', (e) => {
    if (e.target === menuModal) {
        menuModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (e.target === aboutModal) {
        aboutModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuModal.classList.remove('active');
        aboutModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// FORMULARIO CONTACTO
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (name && email && message) {
        const btn = this.querySelector('.btn-primary');
        const originalText = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert(`¡Gracias ${name}! 😊\nTu mensaje ha sido enviado exitosamente.\nTe contactaremos en 24hs.`);
            this.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 2000);
    } else {
        alert('❌ Por favor, completa todos los campos correctamente.');
    }
});

// NAVEGACIÓN SUAVE (solo para links normales)
document.querySelectorAll('a[href^="#"]:not(.nav-btn):not(.hero-cta)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// HEADER TRANSPARENTE
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.boxShadow = '0 5px 40px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.boxShadow = '0 2px 30px rgba(0,0,0,0.08)';
    }
});

// ANIMACIONES SCROLL PARA CARDS PRINCIPALES
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 200);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Botones hover
    document.querySelectorAll('.feature-btn, .nav-btn, .footer-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });
});