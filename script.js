/* ===================================
   SKOOPY SCOOP — Main JavaScript
   ================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Loading Screen ---
    const loader = document.querySelector('.loader-overlay');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 1200);
        });
        // Fallback
        setTimeout(() => loader.classList.add('hidden'), 3000);
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        // Close on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
            }
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 80) {
                el.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Category Tabs ---
    const categoryTabs = document.querySelectorAll('.category-tab');
    const flavorCards = document.querySelectorAll('.flavor-card');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const category = tab.dataset.category;

            flavorCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = '';
                    card.style.animation = 'scaleIn 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Reviews Carousel ---
    const reviewsTrack = document.querySelector('.reviews-track');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (reviewsTrack && prevBtn && nextBtn) {
        let currentSlide = 0;
        const cards = reviewsTrack.querySelectorAll('.review-card');
        let cardsPerView = getCardsPerView();

        function getCardsPerView() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 1024) return 2;
            return 3;
        }

        function updateCarousel() {
            const maxSlide = Math.max(0, cards.length - cardsPerView);
            if (currentSlide > maxSlide) currentSlide = maxSlide;
            const cardWidth = 100 / cardsPerView;
            reviewsTrack.style.transform = `translateX(-${currentSlide * cardWidth}%)`;
        }

        prevBtn.addEventListener('click', () => {
            if (currentSlide > 0) {
                currentSlide--;
                updateCarousel();
            }
        });

        nextBtn.addEventListener('click', () => {
            const maxSlide = cards.length - cardsPerView;
            if (currentSlide < maxSlide) {
                currentSlide++;
                updateCarousel();
            }
        });

        // Auto-slide
        let autoSlide = setInterval(() => {
            const maxSlide = cards.length - cardsPerView;
            currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
            updateCarousel();
        }, 4000);

        reviewsTrack.parentElement.addEventListener('mouseenter', () => clearInterval(autoSlide));
        reviewsTrack.parentElement.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => {
                const maxSlide = cards.length - cardsPerView;
                currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
                updateCarousel();
            }, 4000);
        });

        window.addEventListener('resize', () => {
            cardsPerView = getCardsPerView();
            updateCarousel();
        });
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = '0';
            });
            // Open clicked
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // --- Gallery Lightbox ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

    if (lightbox && lightboxImg) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // --- Auth Tabs ---
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.dataset.tab;
            authForms.forEach(form => {
                form.style.display = form.id === target ? '' : 'none';
            });
        });
    });

    // --- Cart Functionality ---
    const cartQtyBtns = document.querySelectorAll('.cart-qty button');
    cartQtyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const qtySpan = btn.parentElement.querySelector('span');
            let qty = parseInt(qtySpan.textContent);
            if (btn.classList.contains('qty-minus')) {
                qty = Math.max(1, qty - 1);
            } else if (btn.classList.contains('qty-plus')) {
                qty++;
            }
            qtySpan.textContent = qty;
            updateCartTotal();
        });
    });

    const removeCartBtns = document.querySelectorAll('.cart-remove');
    removeCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cartItem = btn.closest('.cart-item');
            cartItem.style.animation = 'fadeInUp 0.4s ease reverse';
            setTimeout(() => {
                cartItem.remove();
                updateCartTotal();
            }, 400);
        });
    });

    function updateCartTotal() {
        const items = document.querySelectorAll('.cart-item');
        let subtotal = 0;
        items.forEach(item => {
            const price = parseFloat(item.querySelector('.cart-item-price').textContent.replace('$', ''));
            const qty = parseInt(item.querySelector('.cart-qty span').textContent);
            subtotal += price * qty;
        });
        const subtotalEl = document.querySelector('.cart-subtotal');
        const totalEl = document.querySelector('.cart-total-amount');
        if (subtotalEl) subtotalEl.textContent = '$' + subtotal.toFixed(2);
        if (totalEl) totalEl.textContent = '$' + (subtotal + 2.99).toFixed(2);
    }

    // --- Smooth Form Focus ---
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });

    // --- Contact Form Submit ---
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.textContent = '✓ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
            setTimeout(() => {
                btn.textContent = 'Send Message 💌';
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // --- Parallax on Hero ---
    const heroImage = document.querySelector('.hero-image-wrapper');
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < 800) {
                heroImage.style.transform = `translateY(${scrolled * 0.08}px)`;
            }
        });
    }

    // --- Add to Cart Animation ---
    const addToCartBtns = document.querySelectorAll('.btn-add-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const original = btn.innerHTML;
            btn.innerHTML = '✓ Added!';
            btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
            btn.style.transform = 'scale(1.1)';

            // Update cart badge
            const badge = document.querySelector('.nav-cart .badge');
            if (badge) {
                let count = parseInt(badge.textContent);
                badge.textContent = count + 1;
                badge.style.animation = 'scaleIn 0.3s ease';
                setTimeout(() => badge.style.animation = '', 300);
            }

            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.style.transform = '';
            }, 1500);
        });
    });

    // --- Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + (el.dataset.suffix || '');
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current) + (el.dataset.suffix || '');
            }
        }, 16);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // --- Live Chat Toggle ---
    const chatBtn = document.querySelector('.live-chat-btn');
    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            alert('💬 Live chat coming soon! For now, please use our contact form or email us.');
        });
    }
});
