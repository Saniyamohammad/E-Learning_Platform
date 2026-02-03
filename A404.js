const errorContent = {
    status: "ERROR",
    code: "404",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    btnText: "BACK TO HOMEPAGE"
};

function renderErrorPage() {
    const container = document.getElementById('errorPageContainer');
    if (!container) return;

    container.innerHTML = `
        <div class="edu-error-content">
            <p class="edu-tag">${errorContent.status}</p>
            <h1 class="edu-error-code">${errorContent.code}</h1>
            <p class="edu-error-desc">${errorContent.desc}</p>
            <button onclick="window.location.href='index.html'" class="edu-btn">
                ${errorContent.btnText}
            </button>
        </div>
    `;
}

// Call this along with your initFaqs function
document.addEventListener('DOMContentLoaded', () => {
    renderErrorPage();
    // initFaqs(); // Call your other existing functions here
});