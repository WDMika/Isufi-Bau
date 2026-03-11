/**
 * Isufi-Bau Website Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavClose = document.getElementById('mobile-nav-close');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    if (mobileMenuToggle && mobileNavClose && mobileNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        const closeNav = () => {
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        };

        mobileNavClose.addEventListener('click', closeNav);

        // Close when clicking a link
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeNav);
        });
    }

    // 3. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealCallback = function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px" // Slight offset
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Update Copyright Year (if dynamic needed)
    const yearSpan = document.getElementById('current-year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// 5. Job Accordion Toggle
function toggleJob(jobId) {
    const details = document.getElementById(jobId);
    const icon = document.getElementById('icon-' + jobId);
    
    // Check if currently open
    const isOpen = details.style.maxHeight && details.style.maxHeight !== '0px';
    
    // Close all open descriptions (optional, if you want only one open at a time)
    // document.querySelectorAll('.job-details').forEach(el => el.style.maxHeight = null);
    // document.querySelectorAll('.toggle-icon').forEach(icon => icon.classList.remove('open'));
    
    if (isOpen) {
        details.style.maxHeight = null;
        if(icon) icon.classList.remove('open');
    } else {
        // Calculate the full height needed
        details.style.maxHeight = details.scrollHeight + "px";
        if(icon) icon.classList.add('open');
    }
}

// 6. Modal Functions (Impressum/Datenschutz)
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.style.display = "block";
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.style.display = "none";
        document.body.style.overflow = '';
    }
}

// Close modal if clicking outside
window.onclick = function(event) {
    if (event.target.className === "modal") {
        event.target.style.display = "none";
        document.body.style.overflow = '';
    }
}

// 7. Cookie Banner Logic
document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookie-banner');
    if (!localStorage.getItem('cookiesAccepted') && cookieBanner) {
        // Show after a short delay
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1500);
    }
});

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) {
        cookieBanner.classList.remove('show');
    }
}

function openCookieSettings(e) {
    e.preventDefault();
    const cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) {
        cookieBanner.classList.add('show');
    }
}
