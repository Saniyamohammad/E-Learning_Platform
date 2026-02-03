// document.addEventListener("DOMContentLoaded", () => {
//     const counters = document.querySelectorAll(".counter");

//     const options = { threshold: 0.4 };

//     const startCounter = (counter) => {
//         const target = +counter.dataset.target;
//         let count = 0;
//         const speed = 120; // ⬅ faster

//         const updateCount = () => {
//             const increment = target / speed;

//             if (count < target) {
//                 count += increment;
//                 counter.textContent =
//                     Math.ceil(count).toLocaleString() + "+";
//                 requestAnimationFrame(updateCount);
//             } else {
//                 counter.textContent =
//                     target.toLocaleString() + "+";
//             }
//         };

//         updateCount();
//     };

//     const observer = new IntersectionObserver((entries, obs) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 startCounter(entry.target);
//                 obs.unobserve(entry.target);
//             }
//         });
//     }, options);

//     counters.forEach(counter => observer.observe(counter));
// });


// // ===============
// // const menuToggle = document.querySelector(".menu-toggle");
// // const navLinks = document.querySelector(".nav-links");

// // menuToggle.addEventListener("click", () => {
// //     navLinks.classList.toggle("active");
// // });


// document.addEventListener("DOMContentLoaded", function () {

//     const menuToggle = document.querySelector(".menu-toggle");
//     const navLinks = document.querySelector(".nav-links");

//     if (!menuToggle || !navLinks) {
//         console.log("Menu elements not found");
//         return;
//     }

//     menuToggle.addEventListener("click", function () {
//         navLinks.classList.toggle("active");
//     });

// });


document.addEventListener("DOMContentLoaded", () => {
    // ====== Counter Animation ======
    const counters = document.querySelectorAll(".counter");
    const options = { threshold: 0.4 };

    const startCounter = (counter) => {
        const target = +counter.dataset.target;
        let count = 0;
        const speed = 120;

        const updateCount = () => {
            const increment = target / speed;
            if (count < target) {
                count += increment;
                counter.textContent = Math.ceil(count).toLocaleString() + "+";
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target.toLocaleString() + "+";
            }
        };
        updateCount();
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, options);

    counters.forEach(counter => observer.observe(counter));

    // ====== Mobile Menu Toggle ======
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // ====== Mobile Dropdown Toggle ======
    // Mobile Dropdown Toggle
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector("a"); // click on the link
    link.addEventListener("click", (e) => {
        e.preventDefault(); // prevent page jump
        dropdown.classList.toggle("open");
    });
});

});


// =========
