/* ================= NAV DATA ================= */
const menuData = [
    { name: "HOME", link: "login.html" },
    { name: "ABOUT", link: "login.html" },
    { name: "COURSE", link: "login.html" },
    { name: "PAGES", link: "login.html" },
    { name: "CONTACT", link: "login.html" }
];

function initNav() {
    const menu = document.getElementById("main-menu");

    menu.innerHTML = menuData.map(item => `
        <li><a href="${item.link}">${item.name}</a></li>
    `).join("");

    const toggle = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        toggle.innerHTML = navLinks.classList.contains("active")
            ? '<i class="ri-close-line"></i>'
            : '<i class="ri-menu-line"></i>';
    });
}

/* ================= HERO ================= */
const heroData = {
    title: "Transform Your Future with Expert-Led Courses",
    description: "Learn anywhere, anytime with industry professionals.",
    image: "https://templates.sparklethings.com/eduvera/wp-content/uploads/sites/14/2024/07/images-7QKULRY.png",
    stats: [
        { label: "INSTRUCTORS", value: 250 },
        { label: "COURSES", value: 2000 },
        { label: "STUDENTS", value: 10000 }
    ]
};

function initHero() {
    const hero = document.getElementById("hero-section");

    hero.innerHTML = `
        <div class="hero-wrapper">
            <div class="hero-left">
                <h1>${heroData.title}</h1>
                <p>${heroData.description}</p>
                <div class="hero-buttons">
                    <a href="login.html"><button class="btn-fill">Get Started</button></a>
                    <a href="login.html"><button class="outline">Browse Course</button></a>
                </div>
            </div>

            <div class="hero-middle">
                <img src="${heroData.image}">
            </div>

            <div class="hero-right">
                ${heroData.stats.map(s => `
                    <div class="stat-box">
                        <h3 class="counter" data-target="${s.value}">0</h3>
                        <p>${s.label}</p>
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    startCounters();
}

/* ================= COUNTER ================= */
function startCounters() {
    document.querySelectorAll(".counter").forEach(counter => {
        const target = +counter.dataset.target;
        let count = 0;

        const update = () => {
            count += target / 100;
            if (count < target) {
                counter.textContent = Math.ceil(count) + "+";
                requestAnimationFrame(update);
            } else {
                counter.textContent = target + "+";
            }
        };
        update();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initHero();
});
