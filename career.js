// 1. Data for Open Positions (Screenshot 231 & 232)
const jobs = [
    {
        title: "Business Management Instructor",
        type: "Full Time Job",
        salary: "$2k - $5k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        title: "Technology and IT Specialist Instructor",
        type: "Full Time Job",
        salary: "$2k - $5k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        title: "Agriculture Business Educator Instructor",
        type: "Full Time Job",
        salary: "$2k - $5k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        title: "Digital Marketing Strategy Expert",
        type: "Full Time Job",
        salary: "$3k - $6k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        title: "Lead Web Development Instructor",
        type: "Full Time Job",
        salary: "$4k - $7k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        title: "Financial Analysis & Accounting Tutor",
        type: "Full Time Job",
        salary: "$2k - $5k",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
];

// 2. Data for Benefits (Screenshot 233 & 234)
const benefits = [
    {
        icon: "ri-edit-box-line",
        title: "Flexible Work Environment",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    },
    {
        icon: "ri-building-line",
        title: "Professional Growth Opportunities",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    },
    {
        icon: "ri-book-open-line",
        title: "Competitive Compensation",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    },
    {
        icon: "ri-edit-box-line",
        title: "Flexible Work Environment",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    },
    {
        icon: "ri-building-line",
        title: "Professional Growth Opportunities",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    },
    {
        icon: "ri-book-open-line",
        title: "Competitive Compensation",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec."
    }
];

// Function to render the Career Cards
// function renderJobs() {
//     const jobGrid = document.getElementById('job-grid');
//     jobGrid.innerHTML = jobs.map(job => `
//         <div class="job-card">
//             <h3>${job.title}</h3>
//             <div class="job-meta">
//                 <span><i class="ri-briefcase-line"></i> ${job.type}</span>
//                 <span><i class="ri-money-dollar-circle-line"></i> ${job.salary}</span>
//             </div>
//             <p>${job.desc}</p>
//             <a href="#" class="apply-link">APPLY NOW</a>
//         </div>
//     `).join('');
// }
function renderJobs() {
    const jobGrid = document.getElementById('job-grid');
    // .map() will now loop through all 6 items
    jobGrid.innerHTML = jobs.map(job => `
        <div class="job-card">
            <h3>${job.title}</h3>
            <div class="job-meta">
                <span><i class="ri-briefcase-line"></i> ${job.type}</span>
                <span><i class="ri-money-dollar-circle-line"></i> ${job.salary}</span>
            </div>
            <p>${job.desc}</p>
            <a href="#" class="apply-now">APPLY NOW</a>
        </div>
    `).join('');
}




// Function to render Benefits
function renderBenefits() {
    const benefitsList = document.getElementById('benefits-list');
    benefitsList.innerHTML = benefits.map(item => `
        <div class="benefit-item">
            <div class="benefit-icon"><i class="${item.icon}"></i></div>
            <div class="benefit-info">
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
            </div>
        </div>
    `).join('');
}

// Run functions on load
document.addEventListener('DOMContentLoaded', () => {
    renderJobs();
    renderBenefits();
});

// In index.js or career.js
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
