// ==========================================================================
// Muhammad Saif ur Rehman - Portfolio JavaScript
// Interactive UX features and core logic
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Initialize functions
    initTypewriter();
    initThemeToggle();
    initMobileMenu();
    initScrollEffects();
    initProjectFilter();
    initMessageHistory();
    initStatsCounter();
    initInteractiveNodes();
});

// 1. Typewriter Effect
function initTypewriter() {
    const typewriter = document.getElementById("typewriter");
    const words = [
        "AI Voice Agents.",
        "RAG Applications.",
        "Machine Learning Models.",
        "Clinical Workflow Automations.",
        "Generative AI Solutions."
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(type, typingSpeed);
    }
    
    type();
}

// 2. Light / Dark Mode Toggle
function initThemeToggle() {
    const themeToggleBtn = document.getElementById("themeToggle");
    const body = document.body;
    
    // Check local storage for preference
    const savedTheme = localStorage.getItem("theme") || "dark-mode";
    body.className = savedTheme;
    updateThemeIcon(savedTheme);
    
    themeToggleBtn.addEventListener("click", () => {
        if (body.classList.contains("dark-mode")) {
            body.classList.replace("dark-mode", "light-mode");
            localStorage.setItem("theme", "light-mode");
            updateThemeIcon("light-mode");
        } else {
            body.classList.replace("light-mode", "dark-mode");
            localStorage.setItem("theme", "dark-mode");
            updateThemeIcon("dark-mode");
        }
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector("i");
        if (theme === "light-mode") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    }
}

// 3. Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = menuToggle.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.className = "fa-solid fa-xmark";
        } else {
            icon.className = "fa-solid fa-bars";
        }
    });
    
    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.querySelector("i").className = "fa-solid fa-bars";
        });
    });
}

// 4. Scroll Effects: Scrolled Navbar, Active Navigation Links, Skills Progress animation, Back to Top
function initScrollEffects() {
    const navbar = document.querySelector(".navbar");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    const progressBars = document.querySelectorAll(".progress");
    
    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;
        
        // 1. Scrolled navbar
        if (scrollPosition > 50) {
            navbar.classList.add("scrolled");
            backToTopBtn.classList.add("active");
        } else {
            navbar.classList.remove("scrolled");
            backToTopBtn.classList.remove("active");
        }
        
        // 2. Active navigation links on scroll
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
        
        // 3. Trigger skills bar animation when in viewport
        progressBars.forEach(bar => {
            const barPosition = bar.getBoundingClientRect().top;
            const screenPosition = window.innerHeight * 0.9;
            
            if (barPosition < screenPosition) {
                const width = bar.getAttribute("data-width");
                bar.style.width = width;
            }
        });
    });
    
    // Back to top click event
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 5. Timeline Accordions
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    button.classList.toggle("active");
    
    if (button.classList.contains("active")) {
        content.style.maxHeight = content.scrollHeight + "px";
        button.querySelector("span").textContent = "Hide Details";
    } else {
        content.style.maxHeight = 0;
        button.querySelector("span").textContent = "Show Key Achievements";
    }
}

// 6. Project Filter Controls
function initProjectFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const filterValue = btn.getAttribute("data-filter");
            
            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                    // trigger animation
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transition = "opacity 0.4s ease";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

// 7. Stats Counter Animation (Trigger when scrolled into view)
function initStatsCounter() {
    const statsSection = document.querySelector(".stats-section");
    const statNumbers = document.querySelectorAll(".stat-number");
    let animated = false;
    
    function animateCounters() {
        statNumbers.forEach(num => {
            const target = +num.getAttribute("data-target");
            const increment = target / 50; // speed control
            let current = 0;
            
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    num.textContent = Math.ceil(current) + (target > 4 ? "+" : "");
                    setTimeout(updateCount, 25);
                } else {
                    num.textContent = target + "+";
                }
            };
            
            updateCount();
        });
    }
    
    window.addEventListener("scroll", () => {
        if (!statsSection) return;
        
        const sectionPosition = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight * 0.95;
        
        if (sectionPosition < screenPosition && !animated) {
            animateCounters();
            animated = true;
        }
    });
}

// 8. Contact Form and Message History
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    
    // Save to LocalStorage
    const messages = JSON.parse(localStorage.getItem("sent_messages") || "[]");
    const newMessage = {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toLocaleString()
    };
    messages.push(newMessage);
    localStorage.setItem("sent_messages", JSON.stringify(messages));
    
    // Show success modal overlay
    const successOverlay = document.getElementById("successOverlay");
    successOverlay.classList.add("active");
    
    // Reset Form
    document.getElementById("contactForm").reset();
    
    // Refresh Message History Card
    displayMessageHistory();
}

function closeSuccessModal() {
    const successOverlay = document.getElementById("successOverlay");
    successOverlay.classList.remove("active");
}

function initMessageHistory() {
    displayMessageHistory();
}

function displayMessageHistory() {
    const historyCard = document.getElementById("messageHistoryCard");
    const historyList = document.getElementById("messageHistoryList");
    const messages = JSON.parse(localStorage.getItem("sent_messages") || "[]");
    
    if (messages.length > 0) {
        historyCard.style.display = "block";
        historyList.innerHTML = "";
        
        // Show reverse chronological
        messages.slice().reverse().forEach(msg => {
            const item = document.createElement("div");
            item.className = "history-item";
            item.innerHTML = `
                <div class="history-item-header">
                    <span>Subject: ${escapeHTML(msg.subject)}</span>
                    <span>${msg.timestamp}</span>
                </div>
                <p><strong>Message:</strong> ${escapeHTML(msg.message)}</p>
            `;
            historyList.appendChild(item);
        });
    } else {
        historyCard.style.display = "none";
    }
}

function clearMessageHistory() {
    if (confirm("Are you sure you want to clear your message log?")) {
        localStorage.removeItem("sent_messages");
        displayMessageHistory();
    }
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// 9. Interactive Avatar Node Popups
function initInteractiveNodes() {
    const nodes = document.querySelectorAll(".interactive-node");
    
    const nodeMessages = {
        "node-1": "🧠 Artificial Intelligence Specialist (NLP, RAG, Machine Learning)",
        "node-2": "🎙️ AI Voice Agent Developer (LiveKit, WebRTC, OpenAI)",
        "node-3": "🗄️ Full-Stack Backend Integration (Supabase, MySQL, Python/JS)"
    };
    
    nodes.forEach(node => {
        node.addEventListener("click", () => {
            const nodeClass = Array.from(node.classList).find(c => c.startsWith("node-"));
            const message = nodeMessages[nodeClass];
            
            // Create a temporary toast bubble
            showToast(message);
        });
    });
}

function showToast(message) {
    // Remove existing toasts
    const existing = document.querySelectorAll(".toast-bubble");
    existing.forEach(t => t.remove());
    
    const toast = document.createElement("div");
    toast.className = "toast-bubble";
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: rgba(124, 58, 237, 0.95);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 600;
        font-size: 0.9rem;
        box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
        border: 1px solid rgba(255, 255, 255, 0.25);
        z-index: 2000;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.1, 0.8, 0.3, 1);
        pointer-events: none;
        text-align: center;
        max-width: 90%;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // trigger animation
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateX(-50%) translateY(0)";
    }, 50);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-50%) translateY(-20px)";
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}
