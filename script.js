// State Management Strategy (SPA Page Routing Simulation)
function switchPage(pageId) {
    // Hide all existing view scopes
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active-section');
    });

    // Handle dropdown context routing paths gracefully
    let targetId = pageId;
    if(['daily-challenge', 'contests', 'practice'].includes(pageId)) targetId = 'challenges';
    if(['web-dev', 'python', 'dsa', 'ai'].includes(pageId)) targetId = 'courses';
    if(['faq', 'privacy', 'terms', 'careers'].includes(pageId)) targetId = 'about';

    const targetSection = document.getElementById(targetId);
    if(targetSection) {
        targetSection.classList.add('active-section');
        window.scrollTo(0, 0);
    }

    // Toggle active markers cleanly inside Navbar
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${targetId}`) {
            link.classList.add('active');
        }
    });
}

// Intercept clicks on links for local application loop evaluation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            switchPage(pageId);
        });
    });

    // Simulated Web Compiler Execution Loop 
    const runBtn = document.getElementById('runCodeBtn');
    if(runBtn) {
        runBtn.addEventListener('click', () => {
            const consoleOutput = document.getElementById('consoleOutput');
            consoleOutput.innerText = "Compiling code architecture...\n";
            setTimeout(() => {
                consoleOutput.innerText += "[INFO] Initializing runtime evaluation loop.\n> Arena evaluation completed smoothly!\n> Output status: SUCCESS (Returned '0')";
            }, 800);
        });
    }

    // Interactive Tabbed Auth Modals Management
    const modal = document.getElementById('authModal');
    const authBtn = document.getElementById('authBtn');
    const closeBtn = document.getElementById('closeModalBtn');

    if(authBtn && modal && closeBtn) {
        authBtn.addEventListener('click', () => modal.style.display = 'flex');
        closeBtn.addEventListener('click', () => modal.style.display = 'none');
        window.addEventListener('click', (e) => {
            if(e.target === modal) modal.style.display = 'none';
        });
    }
});

// Authentication System Tab Switching Strategy
function toggleAuthTab(tab) {
    const loginTab = document.getElementById('loginTabContent');
    const signupTab = document.getElementById('signupTabContent');
    const tabBtns = document.querySelectorAll('.modal-tabs .tab-btn');

    tabBtns.forEach(btn => btn.classList.remove('active'));

    if(tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        tabBtns[0].classList.add('active');
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        tabBtns[1].classList.add('active');
    }
}

// Transactional State & E-Commerce Cart Manager
let cart = [];
function addToCart(courseName, price) {
    cart.push({ name: courseName, price: price });
    updateCartUI();
    switchPage('checkout');
}

function updateCartUI() {
    const listContainer = document.getElementById('cartItemsList');
    const totalContainer = document.getElementById('cartTotalValue');
    
    if(!listContainer || !totalContainer) return;

    if(cart.length === 0) {
        listContainer.innerHTML = '<p class="empty-cart-text">No courses or tiers currently added to cart.</p>';
        totalContainer.innerText = '$0.00';
        return;
    }

    listContainer.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const itemRow = document.createElement('div');
        itemRow.style.display = 'flex';
        itemRow.style.justifyContent = 'space-between';
        itemRow.style.marginBottom = '0.5rem';
        itemRow.innerHTML = `<span>${item.name}</span><strong>$${item.price}.00</strong>`;
        listContainer.appendChild(itemRow);
    });

    totalContainer.innerText = `$${total}.00`;
}

// FOOTER

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterFeedback = document.getElementById("newsletterFeedback");

    newsletterForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        newsletterFeedback.textContent = "Subscribed. Check your inbox for the next digest.";
        newsletterForm.reset();
    });
//  function to switch between different page sections
    function switchPage(sectionId) {
    // تمام page-section ایلیمنٹس حاصل کریں
    const sections = document.querySelectorAll(".page-section");

    // سب سے active-section کلاس ہٹائیں
    sections.forEach((section) => {
        section.classList.remove("active-section");
    });

    // مطلوبہ سیکشن تلاش کریں اور اسے فعال کریں
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add("active-section");
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

//  BUTTON CLICK EVENT LISTENER FOR NAVIGATION LINKS
const authBtn = document.getElementById("authBtn");

authBtn?.addEventListener("click", () => {
    window.location.href = "login.html";
});

//  DAILY CHALLENGES CONTENT LOGIC

const filterButtons = document.querySelectorAll(".filter-btn");
        const searchInput = document.getElementById("challengeSearch");
        const cards = document.querySelectorAll(".challenge-card");

        let activeDifficulty = "all";

        function applyFilters() {
            const query = searchInput.value.trim().toLowerCase();

            cards.forEach((card) => {
                const difficulty = card.dataset.difficulty;
                const searchableText = `${card.dataset.title} ${card.textContent}`.toLowerCase();

                const matchesDifficulty = activeDifficulty === "all" || difficulty === activeDifficulty;
                const matchesSearch = searchableText.includes(query);

                card.style.display = matchesDifficulty && matchesSearch ? "flex" : "none";
            });
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeDifficulty = btn.dataset.filter;
                applyFilters();
            });
        });

        searchInput.addEventListener("input", applyFilters);

        // PRACTICE AND CONTESTS PAGE LOGIC 
        // Toggle contest registration state
        document.querySelectorAll(".btn-register").forEach((btn) => {
            btn.addEventListener("click", () => {
                const isRegistered = btn.dataset.registered === "true";
                btn.dataset.registered = String(!isRegistered);
                btn.textContent = !isRegistered ? "Registered ✓" : "Register Now";
                btn.classList.toggle("registered", !isRegistered);
            });
        });

        // Filter practice cards by topic
        const topicButtons = document.querySelectorAll(".topic-btn");
        const practiceCards = document.querySelectorAll(".practice-card");

        topicButtons.forEach((button) => {
            button.addEventListener("click", () => {
                topicButtons.forEach((b) => b.classList.remove("active"));
                button.classList.add("active");

                const selected = button.dataset.category;
                practiceCards.forEach((card) => {
                    const match = selected === "all" || card.dataset.category === selected;
                    card.style.display = match ? "flex" : "none";
                });
            });
        });