
        // Wait for DOM to load
        document.addEventListener('DOMContentLoaded', function() {
            // Loading screen
            const loading = document.getElementById('loading');
            setTimeout(() => {
                loading.classList.add('hidden');
            }, 1500);
            
            // Theme toggle functionality
            const themeToggle = document.getElementById('themeToggle');
            const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
            
            // Check for saved theme or preferred scheme
            const savedTheme = localStorage.getItem('portfolio-theme');
            if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
                document.body.classList.add('dark-theme');
            }
            
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-theme');
                const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
                localStorage.setItem('portfolio-theme', theme);
            });
            
            // Mobile menu toggle
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close mobile menu when clicking a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
            // Update active nav link on scroll
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            function updateActiveNavLink() {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (scrollY >= (sectionTop - 200)) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }
            
            window.addEventListener('scroll', updateActiveNavLink);
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Back to top button
            const backToTop = document.getElementById('backToTop');
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
            
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            // Resume tabs functionality
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons and contents
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabContents.forEach(c => c.classList.remove('active'));
                    
                    // Add active class to clicked button
                    btn.classList.add('active');
                    
                    // Show corresponding content
                    const tabId = btn.getAttribute('data-tab');
                    document.getElementById(tabId).classList.add('active');
                });
            });
            
            // Animate skill bars when in viewport
            const skillBars = document.querySelectorAll('.skill-progress-bar');
            
            function animateSkillBars() {
                skillBars.forEach(bar => {
                    const barPosition = bar.getBoundingClientRect().top;
                    const screenPosition = window.innerHeight / 1.3;
                    
                    if (barPosition < screenPosition) {
                        const width = bar.getAttribute('data-width');
                        bar.style.width = width + '%';
                    }
                });
            }
            
            // Initial check
            animateSkillBars();
            window.addEventListener('scroll', animateSkillBars);
            
            // Testimonial carousel
            const track = document.getElementById('testimonialTrack');
            const dots = document.querySelectorAll('.slider-dot');
            let currentSlide = 0;
            const slideCount = document.querySelectorAll('.testimonial-slide').length;
            let autoSlideInterval;
            
            function goToSlide(index) {
                currentSlide = index;
                track.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                // Update active dot
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === currentSlide);
                });
                
                // Reset autoslide timer
                resetAutoSlide();
            }
            
            function nextSlide() {
                currentSlide = (currentSlide + 1) % slideCount;
                goToSlide(currentSlide);
            }
            
            function resetAutoSlide() {
                clearInterval(autoSlideInterval);
                autoSlideInterval = setInterval(nextSlide, 5000);
            }
            
            // Initialize carousel
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
            });
            
            // Start autosliding
            resetAutoSlide();
            
            // Pause autoslide on hover
            track.addEventListener('mouseenter', () => {
                clearInterval(autoSlideInterval);
            });
            
            track.addEventListener('mouseleave', resetAutoSlide);
            
            // === ANIMATED TYPING TEXT ===
            const typedTextElement = document.getElementById('typed-text');
            const phrases = [
                "Full Stack Developer",
                "UI/UX Designer",
                "Problem Solver",
                "Tech Innovator",
                "Code Artist"
            ];
            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let isEnd = false;
            
            function typeText() {
                const currentPhrase = phrases[phraseIndex];
                
                if (isDeleting) {
                    // Deleting text
                    typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    // Typing text
                    typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                // Speed of typing
                let typeSpeed = 100;
                
                if (isDeleting) {
                    typeSpeed /= 2;
                }
                
                // When word is complete
                if (!isDeleting && charIndex === currentPhrase.length) {
                    isEnd = true;
                    typeSpeed = 1500; // Pause at end
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typeSpeed = 500;
                }
                
                // Start deleting
                if (isEnd) {
                    isDeleting = true;
                    isEnd = false;
                    typeSpeed = 100;
                }
                
                setTimeout(typeText, typeSpeed);
            }
            
            // Start typing effect
            setTimeout(typeText, 1000);
            
            // === ANIMATED STATS COUNTER ===
            function animateStats() {
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, 30);
                });
            }
            
            // Trigger stats animation when hero section is in view
            const heroObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(animateStats, 500);
                        heroObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            const heroSection = document.getElementById('home');
            if (heroSection) {
                heroObserver.observe(heroSection);
            }
            
            // === TELEGRAM BOT INTEGRATION for Contact Form ===
            const contactForm = document.getElementById('contactForm');
            const submitBtn = document.getElementById('submitBtn');
            const formMessage = document.getElementById('formMessage');
            
            // ⚠️ CONFIGURATION: Replace with your actual Telegram credentials ⚠️
            const TELEGRAM_BOT_TOKEN = '8354900534:AAGZsnTKiZesgHeeuXZkmn4co6PHMC4eF1w';
            // Replace with your actual chat_id (get it by messaging your bot and checking: https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates)
            const TELEGRAM_CHAT_ID = '1184648078';
            
            contactForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value.trim();
                
                // Validation
                if (!name || !email || !subject || !message) {
                    showFormMessage('Please fill in all fields.', 'error');
                    return;
                }
                
                if (!validateEmail(email)) {
                    showFormMessage('Please enter a valid email address.', 'error');
                    return;
                }
                
                // Prepare Telegram message
                const telegramMessage = `
🎉 <b>New Contact Form Submission!</b>

👤 <b>Name:</b> ${name}
📧 <b>Email:</b> <a href="mailto:${email}">${email}</a>
📋 <b>Subject:</b> ${subject}
💬 <b>Message:</b>
${message}

📅 <i>Sent on: ${new Date().toLocaleString()}</i>
                `;
                
                // Prepare API request
                const apiUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
                const requestData = {
                    chat_id: TELEGRAM_CHAT_ID,
                    text: telegramMessage,
                    parse_mode: 'HTML',
                    disable_web_page_preview: true
                };
                
                // Update UI to show loading state
                submitBtn.disabled = true;
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                try {
                    // Send to Telegram API
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(requestData)
                    });
                    
                    const result = await response.json();
                    
                    if (result.ok) {
                        showFormMessage('✅ Thank you! Your message has been sent successfully. I\'ll contact you soon.', 'success');
                        contactForm.reset();
                        console.log('Message sent to Telegram:', result);
                    } else {
                        console.error('Telegram API error:', result);
                        showFormMessage('⚠️ Message could not be sent. Please try again later.', 'error');
                    }
                } catch (error) {
                    console.error('Network error:', error);
                    showFormMessage('⚠️ Network error. Please check your connection.', 'error');
                } finally {
                    // Reset button state
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }
            });
            
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            function showFormMessage(text, type) {
                formMessage.textContent = text;
                formMessage.style.color = type === 'error' ? '#ff6b6b' : '#2A4B8C';
                formMessage.style.fontWeight = '500';
                formMessage.style.padding = '10px';
                formMessage.style.borderRadius = 'var(--border-radius)';
                formMessage.style.backgroundColor = type === 'error' ? 'rgba(255, 107, 107, 0.1)' : 'rgba(42, 75, 140, 0.1)';
                
                setTimeout(() => {
                    formMessage.textContent = '';
                    formMessage.style.backgroundColor = '';
                }, 7000);
            }
            
            // Resume download simulation
            const downloadResume = document.getElementById('downloadResume');
            downloadResume.addEventListener('click', function(e) {
                e.preventDefault();
                showFormMessage('📄 In a real implementation, this would download a PDF resume. For this demo, the download is simulated.', 'success');
                console.log('Resume download event tracked');
                
                // Simulate download with animation
                const originalText = downloadResume.innerHTML;
                downloadResume.innerHTML = '<i class="fas fa-check"></i> Download Simulated';
                downloadResume.style.backgroundColor = 'var(--secondary-color)';
                downloadResume.style.color = '#000';
                
                setTimeout(() => {
                    downloadResume.innerHTML = originalText;
                    downloadResume.style.backgroundColor = '';
                    downloadResume.style.color = '';
                }, 2000);
            });
            
            // Update copyright year
            document.getElementById('currentYear').textContent = new Date().getFullYear();
            
            // Console greeting
            console.log('🚀 Welcome to Alex Morgan\'s Modern Portfolio!');
            console.log('💼 Modern design with animated text and statistics');
            console.log('🤖 Telegram bot integration for contact form');
            console.log('🎨 Professional skill logos and floating animations');
            console.log('📧 Replace TELEGRAM_CHAT_ID with your actual chat_id in the JavaScript');
        });
