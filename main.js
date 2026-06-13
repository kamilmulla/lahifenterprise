/* ==========================================================================
   Lahif Enterprise - Interactive Interactions & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navigation & Active State Handling
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links .nav-item:not(.btn-nav)');

    window.addEventListener('scroll', () => {
        // Sticky class toggle
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Section activation on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // 2. Mobile Nav Toggle Drawer
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const mobileLinks = document.querySelectorAll('.nav-links a');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const isOpen = navLinks.classList.contains('open');
            navToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });

        // Close drawer when link clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class active to reveal
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 4. Stats Counter Animation
    const counterItems = document.querySelectorAll('.counter-number');
    let countersStarted = false;

    const startCounters = () => {
        counterItems.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // Animation duration in ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    counter.innerText = target;
                    clearInterval(timer);
                } else {
                    counter.innerText = current;
                }
            }, stepTime);
        });
    };

    // Trigger counters when scrolled into view
    const countersSection = document.querySelector('.counters-section');
    if (countersSection) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        counterObserver.observe(countersSection);
    }

    // 5. Enterprise Progress Bars Animation
    const solutionsSection = document.querySelector('.solutions-section');
    const progressBars = document.querySelectorAll('.progress-bar');
    
    // Set initial width to 0% so it can grow
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        bar.setAttribute('data-target-width', width);
    });

    if (solutionsSection) {
        const progressObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-target-width');
                        bar.style.width = targetWidth;
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        progressObserver.observe(solutionsSection);
    }

    // 6. Contact Form Validation & Submission mockup
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !phone || !message) {
                showFeedback('Please fill in all required fields.', 'error');
                return;
            }

            // Animate button sending state
            submitBtn.disabled = true;
            const btnSpan = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            const originalText = btnSpan.innerText;
            const originalIcon = btnIcon.className;

            btnSpan.innerText = 'Sending Inquiry...';
            btnIcon.className = 'fa-solid fa-spinner fa-spin';

            // Simulate server response delay
            setTimeout(() => {
                submitBtn.disabled = false;
                btnSpan.innerText = originalText;
                btnIcon.className = originalIcon;
                
                showFeedback('Inquiry sent successfully! Yusuf Mulla\'s team will contact you shortly.', 'success');
                contactForm.reset();
            }, 1800);
        });
    }

    function showFeedback(msg, type) {
        if (formFeedback) {
            formFeedback.innerText = msg;
            formFeedback.className = `form-feedback ${type}`;
            
            // Clear message after 6 seconds if success
            if (type === 'success') {
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 6000);
            }
        }
    }
});
