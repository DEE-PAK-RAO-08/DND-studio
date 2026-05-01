// components.js — $50K Premium: nav, footer, cursor, transitions, scroll reveals, magnetic buttons, hamburger menu, smooth scroll, scroll progress

const Navigation = `
<nav>
    <a href="index.html" class="logo-text"><span style="color: var(--gold);">DND</span> STUDIO</a>
    <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="mobile.html">Mobile</a>
        <a href="laptop.html">Laptop</a>
        <a href="portfolio.html">Portfolio</a>
        <a href="about.html">About</a>
        <a href="projects.html">Projects</a>
        <a href="contact.html">Contact</a>
        <a href="privacy.html">Privacy Policy</a>
    </div>
    <button id="hamburger" class="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
    </button>
</nav>

<!-- Mobile Menu Overlay -->
<div id="mobileMenu" class="mobile-menu">
    <div class="mobile-menu-content">
        <a href="index.html">Home</a>
        <a href="mobile.html">Mobile</a>
        <a href="laptop.html">Laptop</a>
        <a href="portfolio.html">Portfolio</a>
        <a href="about.html">About</a>
        <a href="projects.html">Projects</a>
        <a href="contact.html">Contact</a>
        <a href="privacy.html">Privacy Policy</a>
    </div>
</div>

<!-- Floating AI Assistant -->
<div class="ai-assistant-wrapper">
    <button class="ai-bubble" id="aiBubble" aria-label="Chat with us">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    </button>
    
    <div class="ai-chat-window" id="aiChatWindow">
        <div class="ai-chat-header">
            <div class="ai-status">
                <span class="ai-dot"></span>
                <span>DND Studio AI</span>
            </div>
            <button class="ai-close" id="aiClose">&times;</button>
        </div>
        <div class="ai-chat-body">
            <div class="ai-message bot">Hello! I'm the DND Studio AI assistant. How can I help you elevate your digital presence today?</div>
        </div>
        <div class="ai-chat-footer">
            <input type="text" id="aiInput" placeholder="Type your message..." class="ai-input">
            <button class="ai-send" id="aiSendBtn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
        </div>
    </div>
</div>

<div class="page-transition"></div>
<div class="cursor-dot"></div>
<div class="cursor-ring"></div>
`;

const Footer = `
<!-- Main Footer -->
<footer class="premium-footer">
    <div class="footer-gradient-fade"></div>
    <div class="footer-main">
        <div class="footer-col footer-brand">
            <a href="index.html" class="footer-logo"><span style="color:var(--gold);">DND</span> STUDIO</a>
            <p class="footer-tagline">Design. Network. Develop.</p>
            <div class="footer-social">
                <a href="https://www.instagram.com/the.dnd.studio/" target="_blank" aria-label="Instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.linkedin.com/company/dnd-studio-in" target="_blank" aria-label="LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="mailto:dnd.studio.in@gmail.com" aria-label="Email">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </a>
            </div>
        </div>
        <div class="footer-col footer-nav-col">
            <h4>Navigation</h4>
            <div class="footer-nav-links">
                <a href="index.html">Home</a>
                <a href="mobile.html">Mobile</a>
                <a href="laptop.html">Laptop</a>
                <a href="portfolio.html">Portfolio</a>
                <a href="about.html">About</a>
                <a href="projects.html">Projects</a>
                <a href="contact.html">Contact</a>
            </div>
        </div>
        <div class="footer-col footer-contact-col">
            <h4>Get In Touch</h4>
            <div class="footer-contact-item">
                <span class="footer-contact-label">Phone</span>
                <p>+91 9597574989</p>
                <p>+91 6374160068</p>
                <p>+91 9342626096</p>
            </div>
            <div class="footer-contact-item">
                <span class="footer-contact-label">Email</span>
                <p>dnd.studio.in@gmail.com</p>
            </div>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} DND Studio. All rights reserved.</p>
        <a href="privacy.html">Privacy Policy</a>
    </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
    // Inject Nav & Footer
    document.body.insertAdjacentHTML('afterbegin', Navigation);
    
    // Conditionally inject Pre-Footer CTA (hide on Contact page)
    const pagePath = window.location.pathname.split('/').pop() || 'index.html';
    if (pagePath !== 'contact.html' && pagePath !== 'privacy.html') {
        const PreFooter = `
        <section class="pre-footer-cta">
            <div class="pre-footer-glow"></div>
            <div class="pre-footer-content">
                <span class="label reveal">Ready?</span>
                <h2 class="pre-footer-headline split-text">Let's Build Something Amazing</h2>
                <p class="reveal reveal-delay-1" style="max-width:500px; margin:1.5rem auto 2.5rem; text-align:center;">Your vision deserves world-class execution. Let's make it happen.</p>
                <div class="reveal reveal-delay-2">
                    <div class="btn-magnetic">
                        <a href="contact.html" class="btn">Start Your Project <span class="arrow">→</span></a>
                    </div>
                </div>
            </div>
        </section>`;
        document.body.insertAdjacentHTML('beforeend', PreFooter);
    }
    
    document.body.insertAdjacentHTML('beforeend', Footer);

    // Active link
    document.querySelectorAll('.nav-links a').forEach(a => {
        if (a.getAttribute('href') === pagePath) a.classList.add('active');
    });

    // ─── HAMBURGER MOBILE MENU ───
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        // Close on link click
        mobileMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ─── LENIS SMOOTH SCROLL ───
    try {
        const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
        function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
        // Sync with GSAP ScrollTrigger
        if (typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        }
    } catch(e) {}

    // ─── CUSTOM CURSOR ───
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (dot && ring && window.innerWidth > 768) {
        let mx = 0, my = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

        const animateCursor = () => {
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        const hoverTargets = 'a, button, .btn, .preview-card, .project-card, .service-card, .tech-badge, .testimonial-card';
        const hideTargets = 'input, textarea';
        document.addEventListener('mouseover', e => {
            if (e.target.closest(hoverTargets)) {
                dot.classList.add('hover');
                ring.classList.add('hover');
            }
            if (e.target.closest(hideTargets)) {
                dot.style.opacity = '0';
                ring.style.opacity = '0';
            }
        });
        document.addEventListener('mouseout', e => {
            if (e.target.closest(hoverTargets)) {
                dot.classList.remove('hover');
                ring.classList.remove('hover');
            }
            if (e.target.closest(hideTargets)) {
                dot.style.opacity = '1';
                ring.style.opacity = '1';
            }
        });
    }
    
    // ─── SPOTLIGHT EFFECT ON CARDS ───
    document.addEventListener('mousemove', e => {
        const cards = document.querySelectorAll('.service-card, .preview-card, .testimonial-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ─── MAGNETIC BUTTON EFFECT ───
    document.querySelectorAll('.btn-magnetic').forEach(magnet => {
        magnet.addEventListener('mousemove', e => {
            const rect = magnet.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        magnet.addEventListener('mouseleave', () => {
            magnet.style.transform = 'translate(0, 0)';
        });
    });

    // ─── PAGE TRANSITIONS ───
    const transition = document.querySelector('.page-transition');
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto')) {
            link.addEventListener('click', e => {
                e.preventDefault();
                transition.classList.add('active');
                setTimeout(() => { window.location.href = href; }, 400);
            });
        }
    });

    // ─── SCROLL REVEAL (AnimatedContent Logic) ───
    let revealObs;
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        // Mock observer that uses GSAP ScrollTrigger for consistency
        revealObs = {
            observe: (el) => {
                if (el.classList.contains('split-line') || el.classList.contains('gold-line')) {
                    ScrollTrigger.create({
                        trigger: el,
                        start: "top 95%",
                        once: true,
                        onEnter: () => el.classList.add('visible')
                    });
                }
            }
        };

        const animatedBoxes = document.querySelectorAll('.reveal, .blur-reveal');
        animatedBoxes.forEach(el => {
            const distance = 100;
            const duration = 0.8;
            const ease = "power3.out";
            const initialOpacity = 0;
            const delay = el.classList.contains('reveal-delay-1') ? 0.1 : 
                          el.classList.contains('reveal-delay-2') ? 0.2 :
                          el.classList.contains('reveal-delay-3') ? 0.3 : 0;

            gsap.set(el, {
                y: distance,
                opacity: initialOpacity,
                visibility: 'visible'
            });

            ScrollTrigger.create({
                trigger: el,
                start: "top 90%",
                once: true,
                onEnter: () => {
                    gsap.to(el, {
                        y: 0,
                        opacity: 1,
                        duration: duration,
                        ease: ease,
                        delay: delay
                    });
                }
            });
        });
    } else {
        // Fallback to simple Observer if GSAP missing
        revealObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal, .blur-reveal, .gold-line, .split-line').forEach(el => revealObs.observe(el));
    }

    // ─── SPLIT TEXT INIT ───
    document.querySelectorAll('.split-text').forEach(el => {
        const words = el.textContent.trim().split(/\s+/);
        el.innerHTML = '';
        el.classList.add('split-line');
        words.forEach((w, idx) => {
            const span = document.createElement('span');
            span.classList.add('word');
            span.style.transitionDelay = `${idx * 0.05}s`;
            span.textContent = w + '\u00A0';
            el.appendChild(span);
        });
    });
    document.querySelectorAll('.split-line').forEach(el => revealObs.observe(el));

    // ─── SMART NAV HIDE ON SCROLL ───
    let lastScroll = 0;
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        const st = window.scrollY;
        if (st > 100) {
            nav.classList.add('scrolled');
            if (st > lastScroll && st > 300) nav.classList.add('hidden');
            else nav.classList.remove('hidden');
        } else {
            nav.classList.remove('scrolled');
            nav.classList.remove('hidden');
        }
        lastScroll = st;
    });

    // ─── SCROLL PROGRESS BAR ───
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const frac = max > 0 ? window.scrollY / max : 0;
            scrollProgress.style.transform = `scaleX(${frac})`;
            scrollProgress.style.width = '100%';
        });
    }

    // ─── SCROLL TO TOP BUTTON ───
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) scrollTopBtn.classList.add('visible');
            else scrollTopBtn.classList.remove('visible');
            // Update progress ring
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const frac = max > 0 ? window.scrollY / max : 0;
            const circle = scrollTopBtn.querySelector('circle');
            if (circle) circle.style.strokeDashoffset = 138 - (138 * frac);
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ─── COUNTER ANIMATION (EASED) ───
    const counterObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                const suffix = el.dataset.suffix || '';
                const duration = 2000;
                const start = performance.now();
                const animate = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const countVal = Math.floor(eased * target);
                    el.textContent = countVal + suffix;
                    if (progress < 1) requestAnimationFrame(animate);
                    else el.textContent = target + suffix;
                };
                requestAnimationFrame(animate);
                counterObs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));

    // ─── AI Assistant Logic ───
    const aiBubble = document.getElementById('aiBubble');
    const aiChatWindow = document.getElementById('aiChatWindow');
    const aiClose = document.getElementById('aiClose');
    const aiInput = document.getElementById('aiInput');
    const aiSendBtn = document.getElementById('aiSendBtn');
    const aiChatBody = document.querySelector('.ai-chat-body');

    if (aiBubble && aiChatWindow && aiClose) {
        aiBubble.addEventListener('click', () => {
            aiChatWindow.classList.add('active');
            aiBubble.style.transform = 'scale(0)';
            setTimeout(() => aiInput.focus(), 300);
        });

        aiClose.addEventListener('click', () => {
            aiChatWindow.classList.remove('active');
            aiBubble.style.transform = 'scale(1)';
        });
    }

    // Chatbot Logic based on User Persona Rules
    const handleChat = () => {
        const text = aiInput.value.trim();
        if (!text) return;

        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'ai-message user';
        userMsg.textContent = text;
        aiChatBody.appendChild(userMsg);
        
        aiInput.value = '';
        aiChatBody.scrollTop = aiChatBody.scrollHeight;

        // Add typing indicator or delay before response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'ai-message bot';
            botMsg.textContent = getAIResponse(text.toLowerCase());
            aiChatBody.appendChild(botMsg);
            aiChatBody.scrollTop = aiChatBody.scrollHeight;
        }, 600);
    };

    if (aiSendBtn) aiSendBtn.addEventListener('click', handleChat);
    if (aiInput) aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    const getAIResponse = (query) => {
        const q = query.toLowerCase();
        
        // Identity & About
        if (q.includes("what is this site") || q.includes("about dnd") || q.includes("what do you do") || q.includes("who are you")) {
            return "This is DND Studio, a premium digital agency. We specialize in building cinematic websites, mobile apps, and high-end digital experiences inspired by product-driven storytelling.";
        }
        if (q.includes("founder") || q.includes("who made this") || q.includes("team") || q.includes("owner") || q.includes("dinesh") || q.includes("nirmal") || q.includes("deepak") || q.includes("ceo") || q.includes("cto")) {
            return "DND Studio is led by an expert team: Dinesh C (Founder & Creative Director), Nirmal Kumar N (Co-Founder & Operations Lead), and Deepak Rao L (Chief Technology Officer). We blend high-end design with robust development.";
        }
        
        // Navigation & Usage
        if (q.includes("how to use") || q.includes("navigate") || q.includes("where is")) {
            return "You can use the top navigation menu to explore our Services, Projects, and About page. If you're ready to start a project, click 'Start Your Project' or visit the Contact page.";
        }

        // Services & Features
        if (q.includes("feature") || q.includes("services") || q.includes("what can you do") || q.includes("offer")) {
            return "We offer Custom Website Development, Mobile App Design (iOS & Android), UI/UX Brand Identity, E-Commerce Solutions, and 3D Interactive Web Experiences.";
        }
        if (q.includes("tech") || q.includes("stack") || q.includes("react") || q.includes("gsap") || q.includes("three")) {
            return "We build using modern, high-performance tech stacks including React, Next.js, WebGL/Three.js for 3D graphics, GSAP for cinematic animations, and Node.js for scalable backends.";
        }

        // Projects
        if (q.includes("project") || q.includes("portfolio") || q.includes("work") || q.includes("built")) {
            return "Our portfolio includes premium apps and sites like MindMeter, CivicShield, and Edu AI. You can view interactive demos in our 'Projects' or 'Portfolio' sections.";
        }
        if (q.includes("mindmeter") || q.includes("mind meter")) {
            return "MindMeter is one of our flagship mobile applications. You can view its live preview in the 'Projects' section under the 'Mobile' category.";
        }
        if (q.includes("civicshield") || q.includes("civic shield")) {
            return "CivicShield is a cutting-edge project we developed. Check it out in the 'Projects' section!";
        }
        if (q.includes("edu ai") || q.includes("eduai")) {
            return "Edu AI is an innovative educational platform we built for the web. You can explore it in the 'Projects' section under 'Website'.";
        }

        // Business & Contact
        if (q.includes("pricing") || q.includes("cost") || q.includes("how much") || q.includes("quote")) {
            return "Since every project is unique, our pricing is tailored to your specific requirements and the scope of work. Please head over to the Contact page to get a custom quote!";
        }
        if (q.includes("problem") || q.includes("error") || q.includes("issue") || q.includes("bug")) {
            return "I'm sorry you're having an issue! You can try refreshing the page. If the problem persists, please reach out directly via our Contact page for technical support.";
        }
        if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach") || q.includes("hire")) {
            return "You can contact us via the Contact page, or reach out directly at dnd.studio.in@gmail.com. You can also call us at +91 9597574989, +91 6374160068, or +91 9342626096.";
        }
        
        // Greetings
        if (q === "hi" || q === "hello" || q === "hey" || q.includes("good morning") || q.includes("good evening")) {
            return "Hello there! I'm the DND Studio AI. How can I help you elevate your digital presence today?";
        }
        if (q.includes("thank") || q.includes("thanks") || q.includes("awesome") || q.includes("cool")) {
            return "You're welcome! Let me know if there's anything else I can help you with.";
        }

        // Fallback
        return "That's an interesting question! I am specifically trained to help you with DND Studio's services, projects, team, and contact info. Could you ask about one of those, or visit our Contact page to speak with our human team?";
    };

    // ─── PROFILE CARD TILT ENGINE ───
    const pcCards = document.querySelectorAll('.pc-card-wrapper');
    pcCards.forEach(wrapper => {
        wrapper.addEventListener('mousemove', e => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            const centerX = percentX - 50;
            const centerY = percentY - 50;

            wrapper.style.setProperty('--pointer-x', `${percentX}%`);
            wrapper.style.setProperty('--pointer-y', `${percentY}%`);
            wrapper.style.setProperty('--rotate-x', `${centerX / 5}deg`);
            wrapper.style.setProperty('--rotate-y', `${-centerY / 5}deg`);
        });
        wrapper.addEventListener('mouseleave', () => {
            wrapper.style.setProperty('--rotate-x', `0deg`);
            wrapper.style.setProperty('--rotate-y', `0deg`);
        });
    });

    // ─── GSAP ANIMATIONS (if available) ───
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Parallax hero label
        gsap.to('.hero-section .label', {
            yPercent: -50, ease: 'none',
            scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
        });
    }
});
