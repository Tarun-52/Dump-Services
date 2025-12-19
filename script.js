// Capital Dumper Hub - Main JavaScript File

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Sticky Header
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        });
    }

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all slide-up elements
    document.querySelectorAll('.slide-up').forEach(el => {
        observer.observe(el);
    });

    // Observe step items
    document.querySelectorAll('.step-item').forEach(el => {
        observer.observe(el);
    });

    // Form Submissions
    const quickBookingForm = document.getElementById('quickBookingForm');
    if (quickBookingForm) {
        quickBookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show success message
            alert('Booking request received! Our team will contact you shortly.');
            this.reset();
        });
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show success message
            alert('Booking confirmed! You will receive a confirmation call shortly.');
            this.reset();
        });
    }

    const partnerForm = document.getElementById('partnerForm');
    if (partnerForm) {
        partnerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show success message
            alert('Registration successful! Our team will verify your details and contact you soon.');
            this.reset();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show success message
            alert('Thank you for contacting us! We will get back to you soon.');
            this.reset();
        });
    }

    // OTP Verification (Mock)
    const otpBtn = document.getElementById('sendOtpBtn');
    if (otpBtn) {
        otpBtn.addEventListener('click', function() {
            const phoneInput = document.getElementById('phoneNumber');
            if (phoneInput && phoneInput.value.length === 10) {
                this.textContent = 'OTP Sent!';
                this.disabled = true;
                setTimeout(() => {
                    this.textContent = 'Send OTP';
                    this.disabled = false;
                }, 3000);
            } else {
                alert('Please enter a valid 10-digit phone number');
            }
        });
    }

    // Price Calculator
    const calculatePriceBtn = document.getElementById('calculatePrice');
    if (calculatePriceBtn) {
        calculatePriceBtn.addEventListener('click', function() {
            const dumperType = document.getElementById('dumperType')?.value;
            const distance = document.getElementById('distance')?.value;
            const trips = document.getElementById('trips')?.value || 1;
            
            if (dumperType && distance) {
                // Mock price calculation
                const basePrices = {
                    '10-tyre': 2500,
                    '12-tyre': 3500,
                    '14-tyre': 4500,
                    'hyva': 5500
                };
                
                const basePrice = basePrices[dumperType] || 3000;
                const distanceMultiplier = Math.max(1, distance / 10);
                const totalPrice = Math.round(basePrice * distanceMultiplier * trips);
                
                const priceDisplay = document.getElementById('priceDisplay');
                if (priceDisplay) {
                    priceDisplay.innerHTML = `
                        <div class="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                            <h3 class="text-xl font-bold text-green-800 mb-2">Estimated Price</h3>
                            <p class="text-3xl font-bold text-green-600">₹${totalPrice.toLocaleString('en-IN')}</p>
                            <p class="text-sm text-gray-600 mt-2">*Final price may vary based on actual distance</p>
                        </div>
                    `;
                }
            } else {
                alert('Please fill in all required fields');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const answer = item.querySelector('.faq-answer');
                const icon = question.querySelector('i');
                
                // Close other open FAQs
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-question i');
                        if (otherAnswer) {
                            otherAnswer.classList.add('hidden');
                        }
                        if (otherIcon) {
                            otherIcon.classList.remove('fa-minus');
                            otherIcon.classList.add('fa-plus');
                        }
                    }
                });
                
                // Toggle current FAQ
                if (answer) {
                    answer.classList.toggle('hidden');
                }
                if (icon) {
                    icon.classList.toggle('fa-plus');
                    icon.classList.toggle('fa-minus');
                }
            });
        }
    });
});

