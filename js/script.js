// Project Data - Edit this array with your actual projects
const projects = [
    {
        id: 1,
        title: "Bishop Ranch Digital Billboard",
        category: "Digital Campaign",
        date: "October 2024",
        client: "UC Davis Bay Area MBA",
        description: "Created digital lobby signage for UC Davis MBA at the Bishop Ranch office buildings, adapting campaign assets to 22x28” portrait specifications.",
        longDescription: `This project involved creating digital lobby signage for the UC Davis MBA program at Bishop Ranch office buildings. I adapted existing campaign assets to meet the 22x28” portrait specifications required for the digital displays. The process involved multiple layout variations to ensure optimal visual impact in a corporate lobby environment. Final deliverables included production-ready graphics optimized for high-resolution displays while maintaining brand consistency across all materials.`,
        process: [
            "Analysis of existing campaign assets and brand guidelines",
            "Adaptation of landscape-oriented materials to portrait format",
            "Creation of multiple layout variations for client review",
            "Optimization for high-resolution digital displays",
            "Delivery of production-ready graphics in required formats",
            "Quality assurance testing on simulated display environments"
        ],
        tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "After Effects"],
        images: [
            "images/projects/Recent banner 1.png",
            "images/projects/Recent banner 2.png", 
            "images/projects/Recent banner 3.png"
        ],
        placeholderColor: "667eea,764ba2",
        tags: ["Digital", "Campaign", "Signage", "Branding"]
    },
    {
        id: 2,
        title: "Website Banner Redesign",
        category: "Web Design",
        date: "May - August 2024",
        client: "Child Survival Aid Ghana",
        description: "Redesigned CSAG's website banner and created high-resolution logo versions for digital implementation.",
        longDescription: `This project involved redesigning the website banner for Child Survival Aid Ghana and creating high-resolution versions of their logo. I recreated their original concept featuring two children on an open book, refining spacing and clarity for better visual impact. The redesign focused on creating a banner that would work effectively on both desktop and mobile devices while maintaining the organization's mission-focused messaging and emotional appeal.`,
        process: [
            "Analysis of existing website and brand assets",
            "User experience research and competitor analysis",
            "Recreation of original concept with improved spacing and clarity",
            "Development of multiple layout options for different screen sizes",
            "Optimization for responsive web design",
            "Creation of high-resolution assets for developer implementation",
            "Collaboration with web development team for seamless integration"
        ],
        tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Procreate"],
        images: [
            "images/projects/csag-banner-1.jpg",
            "images/projects/csag-banner-2.jpg",
            "images/projects/csag-banner-3.jpg",
            "images/projects/csag-banner-4.jpg"
        ],
        placeholderColor: "f093fb,f5576c",
        tags: ["Web", "Banner", "Logo", "UI/UX"]
    },
    {
        id: 3,
        title: "Logo Redesign",
        category: "Brand Identity",
        date: "May - August 2024",
        client: "Child Survival Aid Ghana",
        description: "Modernized organizational logo with clean vector artwork and improved color palette for multi-platform use.",
        longDescription: `This project involved modernizing Child Survival Aid Ghana's organizational logo. I created clean vector artwork and improved the color palette and typography to create a more contemporary and versatile identity. The redesign focused on creating a logo system that would work effectively across digital, print, and social media platforms while maintaining the organization's humanitarian focus and emotional resonance.`,
        process: [
            "Research and analysis of existing logo and brand perception",
            "Stakeholder interviews and brand positioning workshops",
            "Development of modernized color palette and typography system",
            "Creation of vector-based logo artwork with multiple variations",
            "Development of logo variations for different use cases (print, digital, social)",
            "Production of comprehensive brand asset package",
            "Creation of brand guidelines document for consistent usage"
        ],
        tools: ["Adobe Illustrator", "Adobe InDesign", "Figma", "Procreate"],
        images: [
            "images/projects/FilAm Logo 1.png",
            "images/projects/FilAm Logo 2.png",
            "images/projects/FilAm Logo 1.png",
            "images/projects/FilAm Logo 2.png"
        ],
        placeholderColor: "4facfe,00f2fe",
        tags: ["Logo", "Branding", "Identity", "Vector"]
    },
    {
        id: 4,
        title: "FilAm Teen Council Logo System",
        category: "Logo System",
        date: "July - August 2025",
        client: "Association for Filipino American Arts & Culture",
        description: "Created a comprehensive three-part logo system including full-color, black-and-white, and animated versions.",
        longDescription: `Developed a comprehensive three-part logo system for the FilAm Teen Council, including full-color, black-and-white, and animated GIF versions. The project involved extensive collaboration with the client, with multiple rounds of feedback and refinement to ensure the logo system authentically represented Filipino American youth culture while maintaining professional appeal. The final system provides versatility for various applications while maintaining strong brand recognition.`,
        process: [
            "Initial research into Filipino American youth culture and visual trends",
            "Concept sketching and mood board development",
            "Client workshops and feedback sessions",
            "Development of color concepts and typography options",
            "Multiple rounds of refinement based on stakeholder feedback",
            "Creation of final logo variations (full-color, monochrome, simplified)",
            "Development of animated GIF version for digital platforms",
            "Delivery of comprehensive logo package with usage guidelines"
        ],
        tools: ["Adobe Illustrator", "Adobe After Effects", "Procreate", "Photoshop"],
        images: [
            "images/projects/filam-logo-1.jpg",
            "images/projects/filam-logo-2.jpg",
            "images/projects/filam-logo-3.jpg",
            "images/projects/filam-logo-4.jpg",
            "images/projects/filam-logo-5.jpg"
        ],
        placeholderColor: "43e97b,38f9d7",
        tags: ["Logo System", "Animation", "Identity", "Cultural"]
    },
    {
        id: 5,
        title: "Un/Do Mindset Social Content",
        category: "Social Media",
        date: "July - September 2025",
        client: "Un/Do Mindset",
        description: "Created visual content supporting mental health mission through emotionally resonant, mobile-optimized design.",
        longDescription: `As a social media designer for Un/Do Mindset, I created visual content supporting their mental health mission. Collaborating with the Creative Director, Assistant Creative Director, and writing team, I focused on creating clear, accessible, and emotionally resonant designs aligned with their visual identity. The work involved maintaining consistency across colors, typography, and layout while producing mobile-optimized graphics and storytelling-driven visuals that effectively communicated complex mental health concepts.`,
        process: [
            "Collaboration with creative and writing teams on content strategy",
            "Development of visual concepts aligned with mental health messaging",
            "Creation of mobile-optimized graphics for various social platforms",
            "Maintenance of brand consistency across all content",
            "Production of storytelling-driven visual sequences",
            "A/B testing of different visual approaches",
            "Performance analysis and iterative improvement",
            "Creation of template systems for consistent future content"
        ],
        tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Procreate", "After Effects"],
        images: [
            "images/projects/undo-1.jpg",
            "images/projects/undo-2.jpg",
            "images/projects/undo-3.jpg",
            "images/projects/undo-4.jpg",
            "images/projects/undo-5.jpg"
        ],
        placeholderColor: "fa709a,fee140",
        tags: ["Social Media", "Mental Health", "Content", "Animation"]
    }
];

// DOM Elements
const projectsContainer = document.getElementById('projectsContainer');
const projectModal = document.getElementById('projectModal');
const projectModalContent = document.getElementById('projectModalContent');
const closeModalBtn = document.getElementById('closeModal');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

// Initialize the portfolio
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    setupEventListeners();
    initializeAnimations();
});

// Render all projects
function renderProjects() {
    projectsContainer.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsContainer.appendChild(projectCard);
    });
    
    // Add event listeners to view buttons
    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = parseInt(e.target.getAttribute('data-id'));
            openProjectModal(projectId);
        });
    });
}

// Create individual project card
function createProjectCard(project) {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card fade-in';
    
    const projectImgDiv = document.createElement('div');
    projectImgDiv.className = 'project-img';
    
    // Create image with fallback
    const imgContainer = createImageWithFallback(
        project.images[0],
        project.placeholderColor,
        project.title
    );
    projectImgDiv.appendChild(imgContainer);
    
    projectCard.innerHTML = `
        <div class="project-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <button class="btn view-project-btn" data-id="${project.id}">View Case Study</button>
        </div>
    `;
    
    // Insert image at the beginning
    projectCard.insertBefore(projectImgDiv, projectCard.firstChild);
    
    return projectCard;
}

// Create image element with fallback placeholder
function createImageWithFallback(src, placeholderGradient, altText) {
    const container = document.createElement('div');
    container.style.position = 'relative';
    container.style.width = '100%';
    container.style.height = '100%';
    
    // Create actual image
    const img = document.createElement('img');
    img.src = src;
    img.alt = altText;
    img.loading = 'lazy';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    
    // Create placeholder
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    placeholder.style.display = 'none';
    placeholder.style.position = 'absolute';
    placeholder.style.top = '0';
    placeholder.style.left = '0';
    placeholder.style.width = '100%';
    placeholder.style.height = '100%';
    placeholder.style.background = `linear-gradient(135deg, #${placeholderGradient.split(',')[0]} 0%, #${placeholderGradient.split(',')[1]} 100%)`;
    placeholder.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <i class="fas fa-palette"></i>
            <p style="margin-top: 10px; font-size: 0.9rem;">${altText}</p>
        </div>
    `;
    
    // Handle image loading
    img.onload = () => {
        placeholder.style.display = 'none';
    };
    
    img.onerror = () => {
        img.style.display = 'none';
        placeholder.style.display = 'flex';
    };
    
    container.appendChild(img);
    container.appendChild(placeholder);
    
    return container;
}

// Open project modal with details
async function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    
    if (!project) return;
    
    // Create gallery HTML
    let galleryHTML = '';
    project.images.forEach((imgPath, index) => {
        galleryHTML += `
            <div class="gallery-img">
                <img src="${imgPath}" 
                     alt="${project.title} - Image ${index + 1}"
                     loading="lazy"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="image-placeholder" style="display: none; background: linear-gradient(135deg, #${project.placeholderColor.split(',')[0]} 0%, #${project.placeholderColor.split(',')[1]} 100%);">
                    <div style="text-align: center;">
                        <i class="fas fa-image"></i>
                        <p style="margin-top: 10px;">${project.title}</p>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Create modal content
    projectModalContent.innerHTML = `
        <div class="project-header fade-in">
            <a href="#" class="back-btn" id="backToProjects">
                <i class="fas fa-arrow-left"></i> Back to Projects
            </a>
            <div class="project-header-content">
                <h1>${project.title}</h1>
                <div class="project-meta">
                    <div class="meta-item">
                        <i class="far fa-calendar"></i>
                        <span>${project.date}</span>
                    </div>
                    <div class="meta-item">
                        <i class="far fa-user"></i>
                        <span>${project.client}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-tag"></i>
                        <span>${project.category}</span>
                    </div>
                </div>
                <p>${project.longDescription}</p>
            </div>
        </div>
        
        <div class="project-content-section">
            <div class="project-gallery">
                ${galleryHTML}
            </div>
            
            <div class="process-section fade-in">
                <h3>Design Process</h3>
                <ul>
                    ${project.process.map(step => `<li>${step}</li>`).join('')}
                </ul>
            </div>
            
            <div class="process-section fade-in">
                <h3>Tools & Technologies</h3>
                <div class="project-tags">
                    ${project.tools.map(tool => `<span class="tag">${tool}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Show modal
    projectModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${getScrollbarWidth()}px`;
    
    // Add event listeners for modal
    document.getElementById('backToProjects').addEventListener('click', (e) => {
        e.preventDefault();
        closeProjectModal();
    });
    
    // Add animation to skill bars when modal opens
    setTimeout(() => {
        animateSkillBars();
    }, 100);
}

// Close project modal
function closeProjectModal() {
    projectModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.body.style.paddingRight = '0';
}

// Calculate scrollbar width
function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
}

// Setup all event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Close modal events
    closeModalBtn.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.style.display === 'block') {
            closeProjectModal();
        }
    });
}

// Toggle mobile menu
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    const isActive = navLinks.classList.contains('active');
    mobileMenuBtn.innerHTML = isActive 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isActive ? 'hidden' : 'auto';
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all project cards
    document.querySelectorAll('.project-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { projects };
}