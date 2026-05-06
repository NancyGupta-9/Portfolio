document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    // Trigger once on load
    revealOnScroll();
    
    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                // Adjust for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Interactive Code Block Mouse Move Effect (Parallax)
    const codeWindow = document.querySelector('.code-window');
    const heroImage = document.querySelector('.hero-image');
    
    if (codeWindow && heroImage) {
        heroImage.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            codeWindow.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        heroImage.addEventListener('mouseenter', () => {
            codeWindow.style.transition = 'none';
        });

        heroImage.addEventListener('mouseleave', () => {
            codeWindow.style.transition = 'transform 0.5s ease';
            codeWindow.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }

    // --- NEW COOL EFFECTS ---

    // 1. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add a slight delay to the follower using requestAnimationFrame for smoothness
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        });

        // Hover effects for links and buttons
        const interactables = document.querySelectorAll('a, button, .skill-card, .project-card, .code-window');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                cursorFollower.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                cursorFollower.classList.remove('active');
            });
        });
    }

    // 2. Typing Effect for Subtitle
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const textToType = "B.Tech CSE Student and Web Developer";
        let charIndex = 0;
        
        function type() {
            if (charIndex < textToType.length) {
                typingText.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                // Add blinking cursor at the end
                typingText.innerHTML += '<span class="cursor-blink">|</span>';
            }
        }
        
        // Start typing after a short delay
        setTimeout(type, 1000);
    }
});
