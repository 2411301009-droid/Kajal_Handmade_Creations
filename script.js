document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navigation ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close mobile menu if open
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust scroll position for sticky navbar
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });

    // --- Shopping Cart Logic ---
    let cartCount = 0;
    const cartCounterEl = document.getElementById('cart-counter');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Increment logic
            cartCount++;
            cartCounterEl.textContent = cartCount;

            // Simple animation
            cartCounterEl.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCounterEl.style.transform = 'scale(1)';
            }, 200);

            // Get product name
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;

            // Alert user
            alert(`🎉 ${productName} added to your cart successfully!`);
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Form Validation ---
    const contactForm = document.getElementById('formSubmit');
    
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;

            // Basic Name Validation
            if (name === '') {
                document.getElementById('name-error').textContent = 'Please enter your name.';
                isValid = false;
            } else {
                document.getElementById('name-error').textContent = '';
            }

            // Basic Email Validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                document.getElementById('email-error').textContent = 'Please enter your email.';
                isValid = false;
            } else if (!emailRegex.test(email)) {
                document.getElementById('email-error').textContent = 'Please enter a valid email format.';
                isValid = false;
            } else {
                document.getElementById('email-error').textContent = '';
            }

            // Basic Message Validation
            if (message === '') {
                document.getElementById('message-error').textContent = 'Please enter a message.';
                isValid = false;
            } else {
                document.getElementById('message-error').textContent = '';
            }

            if (isValid) {
                alert(`Thank you, ${name}! Your message has been sent successfully.`);
                contactForm.reset();
            }
        });
    }

});
