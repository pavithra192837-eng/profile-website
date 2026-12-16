
// Select the Back to Top button
const backToTop = document.getElementById("backToTop");

// Listen for page scrolling
window.addEventListener("scroll", function () {

    // Check how far the user has scrolled
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

// Scroll to the top when the button is clicked
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Select the menu button
const menuToggle = document.getElementById("menuToggle");

// Select the navigation links container
const navLinks = document.getElementById("navLinks");

// Handle menu button click
menuToggle.addEventListener("click", function () {

    // Toggle the active class
    navLinks.classList.toggle("active");

    // Update accessibility state
    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
    });

});
