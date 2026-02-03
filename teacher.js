const teachers = [
    {
        name: "Estelle Darcy",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        name: "Isabel Mercado",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        name: "Yael Amari",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        // CHANGED IMAGE 4
        name: "Claudia Alves",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        // CHANGED IMAGE 5
        name: "Ndemi Otieno",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        name: "Cia Rodriguez",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        name: "Chiaki Sato",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    },
    {
        name: "Francois Mercer",
        role: "TEACHER",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
    }
];

function renderTeachers() {
    const grid = document.getElementById('teacherGrid');
    if (!grid) {
        console.error("Could not find element with id 'teacherGrid'");
        return;
    }
    
    console.log("Rendering " + teachers.length + " teachers...");
    
    grid.innerHTML = teachers.map((teacher, index) => `
        <div class="teacher-card">
            <div class="teacher-image">
                <img src="${teacher.image}" alt="${teacher.name}" loading="lazy">
            </div>
            <div class="teacher-info">
                <h3>${teacher.name}</h3>
                <p class="teacher-role">${teacher.role}</p>
                <div class="social-links">
                    <a href="${teacher.social.facebook}"><i class="ri-facebook-fill"></i></a>
                    <a href="${teacher.social.twitter}"><i class="ri-twitter-fill"></i></a>
                    <a href="${teacher.social.linkedin}"><i class="ri-linkedin-fill"></i></a>
                </div>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderTeachers);


// Data for the Our Value Section
const valueData = {
    tag: "OUR VALUE",
    title: "Empowering Minds, Shaping Futures",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    // New verified image link
    image: "https://thumbs.dreamstime.com/b/teacher-working-office-27208365.jpg", 
    features: [
        { title: "Vision", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { title: "Mission", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }
    ]
};

// Data for the Join Team Section
const joinData = {
    tag: "JOIN US",
    title: "Shape the Future: Join Our Teaching Team",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    backgroundImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070"
};

function renderNewSections() {
    // 1. Render Our Value Section
    const valueSection = document.getElementById('valueSection');
    if (valueSection) {
        valueSection.innerHTML = `
            <div class="value-container">
                <div class="value-image">
                    <img src="${valueData.image}" alt="Values">
                </div>
                <div class="value-content">
                    <span class="section-tag">${valueData.tag}</span>
                    <h2>${valueData.title}</h2>
                    <p class="section-desc">${valueData.description}</p>
                    <div class="feature-grid">
                        ${valueData.features.map(f => `
                            <div class="feature-box">
                                <h4>${f.title}</h4>
                                <p>${f.desc}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // 2. Render Join Hero Section
    const joinHero = document.getElementById('joinHeroSection');
    if (joinHero) {
        joinHero.style.backgroundImage = `linear-gradient(rgba(30, 29, 77, 0.8), rgba(30, 29, 77, 0.8)), url('${joinData.backgroundImage}')`;
        joinHero.innerHTML = `
            <div class="container">
                <div class="join-content">
                    <span class="tag-white">${joinData.tag}</span>
                    <h1>${joinData.title}</h1>
                    <p>${joinData.description}</p>
                    <button class="btn-light">LEARN MORE</button>
                </div>
            </div>
        `;
    }
}

// Ensure this runs alongside your existing renderTeachers function
document.addEventListener('DOMContentLoaded', () => {
    renderTeachers(); // Your existing function
    renderNewSections();
});



// MOBILE MENU TOGGLE
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// MOBILE DROPDOWN TOGGLE
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(drop => {
    drop.addEventListener('click', function(e) {
        // Only toggle on mobile
        if (window.innerWidth <= 1024) {
            e.preventDefault(); // prevent page jump
            this.classList.toggle('open');
            const submenu = this.querySelector('.dropdown-menu');
            if (submenu) {
                submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
            }
        }
    });
});

// OPTIONAL: Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    dropdowns.forEach(drop => {
        if (!drop.contains(e.target) && window.innerWidth <= 1024) {
            drop.classList.remove('open');
            const submenu = drop.querySelector('.dropdown-menu');
            if (submenu) submenu.style.display = 'none';
        }
    });
});
