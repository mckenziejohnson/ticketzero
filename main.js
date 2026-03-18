// Initialize Lucide Icons
lucide.createIcons();

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animation Flow
const tl = gsap.timeline();

// Fade-in Navbar
tl.from('.navbar', {
    y: -20,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
});

// Staggered text fade-ups
tl.from('.hero-badge, .hero-title, .hero-subtitle, .hero-ctas', {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out"
}, "-=0.4");

// 3D Visual popup on scroll
gsap.to('#hero-visual', {
    scrollTrigger: {
        trigger: '.hero-visual-section',
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: "power2.out"
});


// Scroll-triggered animations for Feature Cards
const features = gsap.utils.toArray('.feature-card');

features.forEach((feature, index) => {
    gsap.from(feature, {
        scrollTrigger: {
            trigger: feature,
            start: "top 85%", // starts when element is 85% down viewport
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.15, // stagger effect
        ease: "power3.out"
    });
});

// Magnetic Buttons
const magButtons = document.querySelectorAll('.magnetic');
magButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        
        gsap.to(btn, {
            x: x,
            y: y,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// Navbar background transition on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(252, 252, 252, 0.85)';
        navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.04)';
    } else {
        navbar.style.background = 'rgba(252, 252, 252, 0.72)';
        navbar.style.boxShadow = 'none';
    }
});

// Philosophy Animation
gsap.from('.philosophy-text', {
    scrollTrigger: {
        trigger: '#about',
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

gsap.from('#about .btn', {
    scrollTrigger: {
        trigger: '#about',
        start: "top 60%",
        toggleActions: "play none none reverse"
    },
    y: 20,
    opacity: 0,
    duration: 0.8,
    delay: 0.4,
    ease: "power2.out"
});

// Pricing Animation
gsap.from('.pricing-card', {
    scrollTrigger: {
        trigger: '#pricing',
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 40,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    ease: "power3.out"
});

// Mock Chat Typing Effect
ScrollTrigger.create({
    trigger: '#hero-visual',
    start: "top 75%",
    onEnter: () => {
        const typingBubble = document.querySelector('.chat-bubble.typing');
        if(typingBubble && !typingBubble.classList.contains('done')) {
            typingBubble.classList.add('done');
            setTimeout(() => {
                typingBubble.classList.remove('typing');
                typingBubble.innerHTML = "On it. I've sent personalized follow-ups to 43 targets and scheduled 2 meetings for next Tuesday.";
            }, 2500);
        }
    }
});



// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const button = item.querySelector('.faq-question');
    button.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all
        faqItems.forEach(faq => {
            faq.classList.remove('active');
            faq.querySelector('.faq-answer').style.maxHeight = null;
        });

        // Open if wasn't active
        if (!isActive) {
            item.classList.add('active');
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// FAQ Section Animation
gsap.from('.faq-item', {
    scrollTrigger: {
        trigger: '#faq',
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out"
});

// Contact Section Overlay Animation
gsap.from('.contact-glass-card', {
    scrollTrigger: {
        trigger: '#contact',
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    scale: 0.98,
    duration: 1,
    ease: "power3.out"
});
