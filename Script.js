// ==============================
// PREMIUM GALLERY - JAVASCRIPT
// ==============================

// DARK MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
document.body.classList.toggle("dark-mode");

// Change the button icon
if (document.body.classList.contains("dark-mode")) {
themeToggle.textContent = "";
} else {
themeToggle.textContent = "";
}
});


// FADE-IN ANIMATION

const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
}
});
}, {
threshold: 0.2
});

document.querySelectorAll(".product-card").forEach((card) => {
observer.observe(card);
});


// WELCOME MESSAGE

console.log("Welcome to Premium Gallery!");
console.log("Your premium shopping experience starts here."); 