/**
 * Personal Portfolio Website - JavaScript
 * Handles all interactive functionality
 */

// ========================================
// DOM Elements
// ========================================
const themeToggle = document.getElementById('themeToggle');
const languageToggle = document.getElementById('languageToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// ========================================
// Language Translations
// ========================================
const translations = {
    en: {
        search: "Search sections...",
        home: "Home",
        aboutMe: "About Me",
        skills: "Skills",
        tools: "Tools",
        projects: "Projects",
        experience: "Experience",
        certificates: "Certificates",
        cv: "CV",
        contact: "Contact"
    },
    ar: {
        search: "البحث في الأقسام...",
        home: "الرئيسية",
        aboutMe: "عني",
        skills: "المهارات",
        tools: "الأدوات",
        projects: "المشاريع",
        experience: "الخبرة",
        certificates: "الشهادات",
        cv: "السيرة الذاتية",
        contact: "اتصل بنا"
    }
};

// Current language state
let currentLang = localStorage.getItem('language') || 'en';

// ========================================
// Language Toggle Functionality
// ========================================
function initLanguage() {
    const savedLang = localStorage.getItem('language') || 'en';
    currentLang = savedLang;
    applyLanguage(savedLang);
    updateLanguageButton(savedLang);
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('language', currentLang);
    applyLanguage(currentLang);
    updateLanguageButton(currentLang);
    
    // Update search input placeholder
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.placeholder = currentLang === 'ar' ? 'البحث في الأقسام...' : 'Search sections...';
    }
}

function applyLanguage(lang) {
    // Set direction based on language
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    
    // Update all elements with data-en and data-ar attributes
    const elements = document.querySelectorAll('[data-en][data-ar]');
    elements.forEach(element => {
        const enText = element.getAttribute('data-en');
        const arText = element.getAttribute('data-ar');
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = lang === 'ar' ? arText : enText;
        } else {
            element.textContent = lang === 'ar' ? arText : enText;
        }
    });
    
    // Update body font family
    document.body.style.fontFamily = lang === 'ar' 
        ? "'Cairo', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        : "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
}

function updateLanguageButton(lang) {
    const langLabel = languageToggle.querySelector('.lang-label');
    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }
}

// Language toggle event listener
if (languageToggle) {
    languageToggle.addEventListener('click', toggleLanguage);
}

// ========================================
// Theme Toggle Functionality
// ========================================
function initTheme() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Check for system preference
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDarkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            updateThemeIcon('dark');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Theme toggle event listener
themeToggle.addEventListener('click', toggleTheme);

// ========================================
// Mobile Menu Toggle
// ========================================
function toggleMobileMenu() {
    sidebar.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    if (sidebar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

mobileMenuToggle.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// ========================================
// Search Functionality
// ========================================
const sections = [
    { id: 'home', title: 'Home', description: 'Welcome page with introduction' },
    { id: 'about', title: 'About Me', description: 'Personal background and education' },
    { id: 'skills', title: 'Skills', description: 'Technical and soft skills' },
    { id: 'tools', title: 'Tools', description: 'Development tools and software' },
    { id: 'projects', title: 'Projects', description: 'Portfolio of completed projects' },
    { id: 'experience', title: 'Experience', description: 'Work experience and training' },
    { id: 'certificates', title: 'Certificates', description: 'Professional certifications' },
    { id: 'cv', title: 'CV', description: 'Curriculum Vitae download' },
    { id: 'contact', title: 'Contact', description: 'Contact form and links' }
];

function performSearch(query) {
    if (query.length < 2) {
        searchResults.classList.remove('active');
        return;
    }
    
    const filteredSections = sections.filter(section => 
        section.title.toLowerCase().includes(query.toLowerCase()) ||
        section.description.toLowerCase().includes(query.toLowerCase())
    );
    
    displaySearchResults(filteredSections);
}

function displaySearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><p>No results found</p></div>';
    } else {
        searchResults.innerHTML = results.map(section => `
            <div class="search-result-item" onclick="navigateToSection('${section.id}')">
                <h4>${section.title}</h4>
                <p>${section.description}</p>
            </div>
        `).join('');
    }
    searchResults.classList.add('active');
}

function navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        searchResults.classList.remove('active');
        searchInput.value = '';
        
        // Close mobile menu if open
        sidebar.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

searchInput.addEventListener('input', (e) => {
    performSearch(e.target.value);
});

// Close search results when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResults.classList.remove('active');
    }
});

// ========================================
// Active Navigation Highlighting
// ========================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            
            // Close mobile menu after clicking
            sidebar.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// ========================================
// Contact Form Handling
// ========================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !phone || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Show success message (in a real app, you would send this to a server)
        alert(`Thank you, ${name}! Your message has been received.\n\nWe will contact you at ${phone} shortly.`);
        
        // Reset form
        contactForm.reset();
    });
}

// ========================================
// View File Function (Experience - Aramco Certificate)
// ========================================
function viewFile(type) {
    // Open the Aramco certificate in a new tab
    window.open('Certificate of Completion.aramco2.pdf', '_blank');
}

// ========================================
// Download File Function (Experience - Aramco Certificate)
// ========================================
function downloadFile(type) {
    // Download the Aramco certificate
    const link = document.createElement('a');
    link.href = 'Certificate of Completion.aramco2.pdf';
    link.download = 'Certificate of Completion.aramco.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ========================================
// View Certificate Function (Certificates Section)
// ========================================
function viewCertificate(type) {
    // Open the Aramco certificate in a new tab
    window.open('Certificate of Completion.aramco2.pdf', '_blank');
}

// ========================================
// Download Certificate Function (Certificates Section)
// ========================================
function downloadCertificate(type) {
    // Download the Aramco certificate
    const link = document.createElement('a');
    link.href = 'Certificate of Completion.aramco2.pdf';
    link.download = 'Certificate of Completion.aramco.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ========================================
// View Certificate Function (Certificates Section)
// ========================================
function viewCert(type) {
    // Map certificate types to file paths
    const certFiles = {
        'aramco': 'Certificate of Completion.aramco2.pdf',
        'it-essentials': 'cert/it essentials-hardware software.pdf',
        'oracle': 'cert/oracle-database.pdf',
        'php': 'cert/marref-php.pdf',
        'html-app': 'cert/HTML-APP.jpg',
        'aramco-phishing': 'cert/aramco-phishing.pdf',
        'cert1': 'cert/5793903237718461346_120.jpg',
        'cert2': 'cert/5793903237718461348_120.jpg',
        'cert3': 'cert/5793903237718461350_120.jpg'
    };
    
    const file = certFiles[type];
    if (file) {
        window.open(file, '_blank');
    }
}

// ========================================
// Download Certificate Function (Certificates Section)
// ========================================
function downloadCert(type) {
    // Map certificate types to file paths
    const certFiles = {
        'aramco': { file: 'Certificate of Completion.aramco2.pdf', name: 'Aramco Certificate.pdf' },
        'it-essentials': { file: 'cert/it essentials-hardware software.pdf', name: 'IT Essentials Certificate.pdf' },
        'oracle': { file: 'cert/oracle-database.pdf', name: 'Oracle Database Certificate.pdf' },
        'php': { file: 'cert/marref-php.pdf', name: 'PHP Certificate.pdf' },
        'html-app': { file: 'cert/HTML-APP.jpg', name: 'HTML Application Certificate.jpg' },
        'aramco-phishing': { file: 'cert/aramco-phishing.pdf', name: 'Aramco Phishing Awareness Certificate.pdf' },
        'cert1': { file: 'cert/5793903237718461346_120.jpg', name: 'Certificate 1.jpg' },
        'cert2': { file: 'cert/5793903237718461348_120.jpg', name: 'Certificate 2.jpg' },
        'cert3': { file: 'cert/5793903237718461350_120.jpg', name: 'Certificate 3.jpg' }
    };
    
    const cert = certFiles[type];
    if (cert) {
        const link = document.createElement('a');
        link.href = cert.file;
        link.download = cert.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// ========================================
// View CV Function
// ========================================
function viewCV() {
    // Open the CV in a new tab
    window.open('ZAINAB ALALI.CV.pdf', '_blank');
}

// ========================================
// Download CV Function
// ========================================
function downloadCV() {
    // Download the CV
    const link = document.createElement('a');
    link.href = 'ZAINAB ALALI.CV.pdf';
    link.download = 'ZAINAB ALALI.CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ========================================
// Initialize on Page Load
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    updateActiveNavLink();
    
    // Add animation classes to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all section elements
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
});

// ========================================
// Additional Utility Functions
// ========================================

// Add loading animation to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('no-loading')) {
            const originalText = this.innerHTML;
            this.classList.add('loading');
            
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }, 250);
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Press Escape to close mobile menu
    if (e.key === 'Escape') {
        sidebar.classList.remove('active');
        searchResults.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Print functionality
function printPage() {
    window.print();
}

// Download Project function
function downloadProject(projectName) {
    const link = document.createElement('a');
    link.href = projectName + '.zip';
    link.download = projectName + '.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Export functions to global scope for onclick handlers
window.viewFile = viewFile;
window.downloadFile = downloadFile;
window.viewCert = viewCert;
window.downloadCert = downloadCert;
window.viewCV = viewCV;
window.downloadCV = downloadCV;
window.navigateToSection = navigateToSection;
window.printPage = printPage;
window.downloadProject = downloadProject;
