
// Fade out the preloader when the page is fully loaded
window.addEventListener('load', function () {
    // small delay to show the animation; adjust or remove if you like
    setTimeout(function () {
        var el = document.getElementById('preloader');
        if (el) el.classList.add('loaded');
    }, 400);
});




// Header  
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');

mobileToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', function (event) {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnToggle = mobileToggle.contains(event.target);

    if (!isClickInsideMenu && !isClickOnToggle && mobileMenu.classList.contains('active')) {
        mobileToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Close mobile menu when window is resized to desktop
window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
        mobileToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Smooth scroll for navigation links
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

// Add loading animation
window.addEventListener('load', function () {
    document.body.style.opacity = '1';
});

// END Header  

// FOOTER 
// Newsletter form submission
document.querySelector('.newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('.newsletter-input').value;
    if (email) {
        alert('Thank you for subscribing! 🌊');
        this.reset();
    }
});

// Scroll animation for footer sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.footer-section').forEach(section => {
    observer.observe(section);
});

// Social links hover effect
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px) rotate(5deg)';
    });

    link.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Smooth scroll behavior for footer links
document.querySelectorAll('.footer-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        // Only prevent default for hash links
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
        }
    });
});

// END FOOTER 

// SEARCH BAR 
// Price range slider functionality
const priceRange = document.getElementById('priceRange');
const currentPrice = document.getElementById('currentPrice');

priceRange.addEventListener('input', function () {
    const value = parseInt(this.value);
    currentPrice.textContent = '$' + value.toLocaleString();
});

// Search button functionality
document.querySelector('.search-btn').addEventListener('click', function () {
    const destination = document.getElementById('destination').value;
    const price = document.getElementById('priceRange').value;
    const vacationType = document.getElementById('vacationType').value;

    if (!destination || !vacationType) {
        alert('Please select both destination and vacation type to search.');
        return;
    }

    // Simulate search action
    this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Searching...';

    setTimeout(() => {
        this.innerHTML = '<i class="fas fa-search me-2"></i>Search Deals';
        alert(`Searching for ${vacationType} trips to ${destination} with budget up to $${parseInt(price).toLocaleString()}`);
    }, 1500);
});
// END SEARCH BAR 


// HOTEL CARDS 
// Favorite button functionality
document.querySelectorAll('.hcard-favorite-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        if (this.classList.contains('active')) {
            icon.className = 'fas fa-heart';
        } else {
            icon.className = 'far fa-heart';
        }
    });
});

// Pause carousel on hover
document.querySelectorAll('.carousel').forEach(carousel => {
    carousel.addEventListener('mouseenter', function () {
        bootstrap.Carousel.getInstance(this).pause();
    });

    carousel.addEventListener('mouseleave', function () {
        bootstrap.Carousel.getInstance(this).cycle();
    });
});
// END HOTEL CARDS 