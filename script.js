// Original Parallax Animation
let dubaiText = document.getElementById('dubaitext');
let burjkhalifa = document.getElementById('burjkhalifa');
let stars = document.getElementById('stars');
let navbar = document.querySelector("header"); // navbar reference
let prevScroll = window.pageYOffset;

// Function to add 'visible' class when element is in view
function showOnScroll() {
    let elements = document.querySelectorAll('.about, .packages h2, .package-cards .card, .gallery h2, .contact');

    elements.forEach(el => {
        let elementTop = el.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add('visible'); // Add class permanently
        }
    });
}

// Scroll Event
window.addEventListener('scroll', () => {
    let value = window.scrollY;

    // Original Parallax Movements
    dubaiText.style.left = value * -2 + 'px';
    burjkhalifa.style.top = value * 1 + 'px';
    stars.style.top = value * 1 + 'px';

    // Animate new sections
    showOnScroll();

    // Navbar hide/show
    let currentScroll = window.pageYOffset;
    if (prevScroll < currentScroll) {
        navbar.style.top = "-100px"; // hide
    } else {
        navbar.style.top = "0"; // show
    }
    prevScroll = currentScroll;
});

// Run on load as well
window.addEventListener('load', showOnScroll);
