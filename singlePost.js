const postData = {
    title: "Developing Critical Thinking Skills in Students",
    date: "July 18, 2024",
    category: "Curriculum",
    featuredImg: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655"
};

const contentAssets = {
    mainImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
};

function initSinglePost() {
    const header = document.getElementById('dynamicPostHeader');
    if (!header) return;

    header.style.backgroundImage = `
        linear-gradient(to top, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 40%),
        url('${postData.featuredImg}')
    `;
    
    header.innerHTML = `
        <div class="edu-text-center">
            <div class="edu-post-meta-centered">
                <span>${postData.date}</span>
                <span class="edu-meta-dot"></span>
                <span>${postData.category}</span>
            </div>
            <h1 class="edu-post-title-centered">${postData.title}</h1>
        </div>
        <div class="edu-header-curve"></div>
    `;
}

function renderBodyImage() {
    const container = document.getElementById('postFeaturedImageSection');
    if (!container) return;

    container.innerHTML = `
        <div class="edu-featured-image-wrapper">
            <img src="${contentAssets.mainImage}" alt="Classroom Discussion">
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    initSinglePost();
    renderBodyImage();
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Dropdown toggle for mobile
dropdowns.forEach(dropdown => {
    const header = dropdown.querySelector('i'); // the arrow icon
    header.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });
});
