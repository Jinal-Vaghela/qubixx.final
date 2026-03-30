document.addEventListener('DOMContentLoaded', () => {

    // Parallax logic (Only for desktop)
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 1024) return;
        const containers = document.querySelectorAll('.graphic-container, .graphic-container-about');
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        
        containers.forEach(container => {
            container.style.transform = `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        });
    });

    // Content entry animation
    const content = document.querySelector('.max-w-3xl');
    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(30px)';
        content.style.transition = 'all 1s cubic-bezier(0.22, 1, 0.36, 1)';
        
        setTimeout(() => {
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 300);
    }

    // Smooth scroll logic
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetId === '#home' ? 0 : targetElement.offsetTop - (navHeight + 20);
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle Logic
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const mobileClose = document.getElementById('mobile-menu-close');
    const menuIcon = document.getElementById('menu-icon');

    function toggleMenu() {
        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => mobileMenu.classList.add('opacity-100'), 10);
            document.body.style.overflow = 'hidden';
            if (menuIcon) menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        } else {
            mobileMenu.classList.remove('opacity-100');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
                document.body.style.overflow = 'auto';
                if (menuIcon) menuIcon.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
            }, 300);
        }
    }

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', toggleMenu);
        if (mobileClose) mobileClose.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
    }
});

// Stats Counter Animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat-number');
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50; 
                const update = () => {
                    current += increment;
                    if (current < target) {
                        stat.innerText = (target === 500 ? Math.floor(current) + '+' : Math.floor(current) + '%');
                        requestAnimationFrame(update);
                    } else {
                        stat.innerText = (target === 500 ? target + '+' : target + '%');
                    }
                };
                update();
            });
            
            const blast = entry.target.querySelector('#stats-blast');
            if (blast) {
                setTimeout(() => {
                    blast.classList.add('blast-active');
                    createBlastBubbles(blast);
                }, 500);
            }
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

function createBlastBubbles(container) {
    const colors = ['#06b6d4', '#ec4899', '#3b82f6', '#ffffff'];
    
    for (let i = 0; i < 30; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'blast-bubble';
        
        const size = Math.random() * 60 + 20; // Larger bubbles
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Random trajectory
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 400 + 100;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const scale = Math.random() * 2 + 1.5;
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.background = color;
        bubble.style.left = '50%';
        bubble.style.top = '50%';
        bubble.style.setProperty('--dx', `${dx}px`);
        bubble.style.setProperty('--dy', `${dy}px`);
        bubble.style.setProperty('--scale', scale);
        bubble.style.opacity = Math.random() * 0.4 + 0.2;
        bubble.style.animationDelay = `${Math.random() * 0.5}s`;
        
        container.appendChild(bubble);
        setTimeout(() => bubble.remove(), 4000);
    }
}



const statsSection = document.getElementById('stats');
if (statsSection) statsObserver.observe(statsSection);

// Parallax Effect for CTA Background
window.addEventListener('scroll', () => {
    const parallaxBg = document.getElementById('parallax-bg');
    if (parallaxBg) {
        const scrolled = window.pageYOffset;
        const sectionTop = document.getElementById('contact').offsetTop;
        if (scrolled > sectionTop - window.innerHeight) {
            const val = (scrolled - sectionTop) * 0.15;
            parallaxBg.style.transform = `translateY(${val}px) scale(1.1)`;
        }
    }
});
