/* ==========================================================================
   Cheviti Vinay Kumar - Premium Portfolio Interactions & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Features ---
    initParticlesBackground();
    initCustomCursor();
    initTypewriter();
    initTabs();
    initScrollInteractions();
    initMobileMenu();
    initContactForm();
});

/* ==========================================================================
   1. Interactive Particles Canvas Background (Constellation Effect)
   ========================================================================== */
function initParticlesBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    
    // Mouse state
    const mouse = {
        x: null,
        y: null,
        radius: 150 // Connection radius for mouse
    };
    
    // Particle class
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 2 + 1;
            // Velocity
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.color = '#00f0ff';
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 5;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
        
        update() {
            // Boundary collision
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
            
            // Move
            this.x += this.vx;
            this.y += this.vy;
            
            // React to mouse (subtle push)
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.hypot(dx, dy);
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 0.5;
                    this.y += Math.sin(angle) * force * 0.5;
                }
            }
        }
    }
    
    // Setup and resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    
    function initParticles() {
        particles = [];
        // Particle density based on screen area
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 9000);
        const cappedParticles = Math.min(numberOfParticles, 120); // Cap to avoid lag
        
        for (let i = 0; i < cappedParticles; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            particles.push(new Particle(x, y));
        }
    }
    
    // Draw lines between close particles
    function connectParticles() {
        const maxDistance = 110;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.hypot(dx, dy);
                
                if (distance < maxDistance) {
                    // Line alpha gets weaker as distance increases
                    const alpha = (maxDistance - distance) / maxDistance * 0.15;
                    ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
            
            // Connect to mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particles[a].x - mouse.x;
                const dy = particles[a].y - mouse.y;
                const distance = Math.hypot(dx, dy);
                if (distance < mouse.radius) {
                    const alpha = (mouse.radius - distance) / mouse.radius * 0.25;
                    // Gradient lines between mouse and particle
                    ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`; // purple connection
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        connectParticles();
        animationFrameId = requestAnimationFrame(animate);
    }
    
    // Listeners
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Kickoff
    resizeCanvas();
    animate();
}

/* ==========================================================================
   2. Custom Fluid Cursor Follower
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const dot = document.getElementById('custom-cursor-dot');
    if (!cursor || !dot) return;
    
    let targetX = 0, targetY = 0; // mouse coordinates
    let currentX = 0, currentY = 0; // cursor coordinates with interpolation
    
    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        
        // Immediate position for inner dot
        dot.style.left = `${targetX}px`;
        dot.style.top = `${targetY}px`;
    });
    
    // Smooth lerp animation loop for outer circle
    function updateCursor() {
        // Interpolation formula: current = current + (target - current) * ease
        const ease = 0.12; 
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        
        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
        
        requestAnimationFrame(updateCursor);
    }
    updateCursor();
    
    // Hover event listeners on interactive elements
    const hoverElements = 'a, button, input, textarea, select, .btn, .tab-btn, .project-card-outer';
    document.querySelectorAll(hoverElements).forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });
}

/* ==========================================================================
   3. Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const textElement = document.getElementById('typewriter');
    if (!textElement) return;
    
    const words = [
        "AI & Machine Learning Systems.",
        "Python Full-Stack Applications.",
        "Generative AI & RAG Workflows.",
        "Computer Vision & YOLO Architectures."
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Erase letter
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            // Add letter
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // normal writing
        }
        
        // Handle transitions
        if (!isDeleting && charIndex === currentWord.length) {
            // Hold full word
            typingSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // brief pause before writing next
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing
    setTimeout(type, 1000);
}

/* ==========================================================================
   4. Skill Tabs Switching
   ========================================================================== */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle active classes on buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle active content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('id') === targetTab) {
                    // Trigger reflow for animation restart
                    content.style.display = 'none';
                    content.offsetHeight; // trigger reflow
                    content.style.display = 'block';
                    setTimeout(() => {
                        content.classList.add('active');
                    }, 20);
                }
            });
        });
    });
}

/* ==========================================================================
   5. Scroll Interactions (Indicators, sticky nav, active links, scroll reveal)
   ========================================================================== */
function initScrollInteractions() {
    const header = document.querySelector('.header');
    const progressBar = document.getElementById('progress-bar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    // Initialize Scroll Reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target); // stop observing once shown
            }
        });
    }, {
        threshold: 0.15
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Active navigation observer
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -60% 0px' // Focus centered sections
    });
    
    sections.forEach(sec => navObserver.observe(sec));
    
    // Scroll event listener
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // 1. Scroll Progress
        if (progressBar && documentHeight > 0) {
            const percentage = (scrollTop / documentHeight) * 100;
            progressBar.style.width = `${percentage}%`;
        }
        
        // 2. Sticky Header
        if (header) {
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });
}

/* ==========================================================================
   6. Mobile Menu Toggling
   ========================================================================== */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav-link');
    
    if (!hamburger || !navMenu) return;
    
    // Toggle active state
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu on links click
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   7. Form Submission Handler
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const responseMsg = document.getElementById('form-response');
    
    if (!form || !responseMsg) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Fetch submit button to toggle states
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';
        
        // Simulate asynchronous submission
        setTimeout(() => {
            responseMsg.style.display = 'block';
            responseMsg.className = 'form-response-msg success';
            responseMsg.innerHTML = 'Thank you! Your message has been sent successfully. <i class="fa-solid fa-circle-check"></i>';
            
            // Reset form
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Fade out response after 5 seconds
            setTimeout(() => {
                responseMsg.style.opacity = '0';
                setTimeout(() => {
                    responseMsg.style.display = 'none';
                    responseMsg.style.opacity = '1';
                }, 400);
            }, 5000);
        }, 1500);
    });
}
