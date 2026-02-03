const faqs = [
    { 
        q: "What types of courses do you offer?", 
        a: "We offer a wide range of online courses in categories such as business management, technology, agriculture business, visual design, and finance. Each course is designed to provide in-depth knowledge and practical skills to help you succeed in your chosen field." 
    },
    { 
        q: "How can I enroll in a course?", 
        a: "To enroll, simply browse our catalog, select your course, and click the 'Enroll Now' button to complete the registration and payment process." 
    },
    { 
        q: "What are the payment options for courses?", 
        a: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and direct bank transfers for your convenience." 
    },
    { 
        q: "Can I get a refund if I'm not satisfied with the course?", 
        a: "Yes, we offer a 14-day money-back guarantee. If you are not satisfied with the course content within the first two weeks, you can request a full refund." 
    },
    { 
        q: "Do you provide certificates upon course completion?", 
        a: "Absolutely! Upon successfully finishing all modules and passing the final assessment, you will receive a digital certificate of completion." 
    }
];

function renderFaqs() {
    const container = document.getElementById('faqAccordionContainer');
    if (!container) return;

    container.innerHTML = faqs.map((item, index) => `
        <div class="edu-acc-item ${index === 0 ? 'active' : ''}">
            <div class="edu-acc-header" onclick="toggleFaq(this)">
                <span>${item.q}</span>
                <i class="ri-arrow-down-s-line"></i>
            </div>
            <div class="edu-acc-body">
                <div class="edu-acc-inner">
                    <p>${item.a}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleFaq(element) {
    const parent = element.parentElement;
    const isActive = parent.classList.contains('active');
    
    // Close all other items
    document.querySelectorAll('.edu-acc-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle the clicked one
    if (!isActive) {
        parent.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', renderFaqs);

// ===============
const faqData = [
    { q: "What types of courses do you offer?", a: "We offer business, tech, agriculture, design, and finance courses." },
    { q: "How can I enroll in a course?", a: "Browse our catalog and click 'Enroll Now'." },
    { q: "What are the payment options for courses?", a: "We accept cards, PayPal, and bank transfers." },
    { q: "Can I get a refund if I'm not satisfied?", a: "Yes, we offer a 14-day money-back guarantee." },
    { q: "Do you provide certificates?", a: "Yes, you get a digital certificate upon completion." }
];

function initPage() {
    // Init FAQ Accordion
    const container = document.getElementById('faqAccordionContainer');
    if (container) {
        container.innerHTML = faqData.map((item, index) => `
            <div class="edu-acc-item ${index === 0 ? 'active' : ''}">
                <div class="edu-acc-header" onclick="toggleAccordion(this)">
                    <span>${item.q}</span>
                    <i class="ri-arrow-down-s-line"></i>
                </div>
                <div class="edu-acc-body">
                    <div class="edu-acc-inner"><p>${item.a}</p></div>
                </div>
            </div>
        `).join('');
    }

    // Init Contact Form Handler
    const form = document.querySelector('.edu-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you! Your message has been sent.");
            form.reset();
        });
    }
}

function toggleAccordion(element) {
    const item = element.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.edu-acc-item').forEach(el => el.classList.remove('active'));
    if (!isActive) item.classList.add('active');
}

document.addEventListener('DOMContentLoaded', initPage);


document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  document.querySelectorAll(".dropdown").forEach(dropdown => {
    dropdown.addEventListener("click", function (e) {
      e.stopPropagation();
      this.classList.toggle("active");
    });
  });

});
