/* Scroll Reveal */
document.querySelectorAll(".reveal").forEach(el => {
    window.addEventListener("scroll", () => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

/* Dark Mode */
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("dark") === "true") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    localStorage.setItem("dark", dark);
    themeToggle.textContent = dark ? "☀️" : "🌙";
};

/* Color Theme */
const colorSelect = document.getElementById("colorTheme");
const savedTheme = localStorage.getItem("color");

if (savedTheme) {
    document.body.classList.add(`theme-${savedTheme}`);
    colorSelect.value = savedTheme;
}

colorSelect.onchange = () => {
    document.body.classList.remove("theme-blue", "theme-purple", "theme-green");
    document.body.classList.add(`theme-${colorSelect.value}`);
    localStorage.setItem("color", colorSelect.value);
};

/* High Contrast */
document.getElementById("contrastToggle").onclick = () => {
    document.body.classList.toggle("high-contrast");
};

/* Mobile Navbar Auto Close */
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("menu");
        if (menu.classList.contains("show")) {
            new bootstrap.Collapse(menu).hide();
        }
    });
});

/* Contact */
document.querySelector(".contact-form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully!");
    e.target.reset();
});
