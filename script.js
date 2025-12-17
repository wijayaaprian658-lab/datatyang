// Typing Effect removed as per user request to have static title

// Smooth Scroll with Header Offset
// Navigation - Switch Pages instead of Scroll
document.querySelectorAll('.nav-links a, .cta-buttons a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);

        // Hide all sections
        document.querySelectorAll('section').forEach(sec => {
            sec.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update Navbar Active State
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + targetId) {
                link.classList.add('active');
            }
        });

        // Mobile menu close logic could go here if implemented
        window.scrollTo(0, 0); // Reset scroll to top
    });
});

// Initialize first section (Beranda) as active if no hash
if (!window.location.hash) {
    document.getElementById('beranda').classList.add('active');
} else {
    // Handle direct link with hash
    const hash = window.location.hash.substring(1);
    const sec = document.getElementById(hash);
    if (sec) {
        sec.classList.add('active');
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + hash) link.classList.add('active');
        });
    } else {
        document.getElementById('beranda').classList.add('active');
    }
}

// Create Stars Background
// Create Stars Background
function createStars() {
    const starContainers = ['stars', 'stars2', 'stars3'];

    starContainers.forEach((id, index) => {
        const container = document.getElementById(id);
        if (!container) return; // Guard clause in case element is missing

        const starCount = 50 + (index * 20); // Different density

        let boxShadow = '';
        const height = 2000; // Match the keyframe translation distance

        for (let i = 0; i < starCount; i++) {
            const x = Math.floor(Math.random() * window.innerWidth);
            const y = Math.floor(Math.random() * height); // Use fixed height to ensure distribution across the loop area
            // Add duplicate star for seamless looping
            boxShadow += `${x}px ${y}px #FFF, ${x}px ${y + height}px #FFF, `;
        }

        container.style.width = index === 0 ? '1px' : index === 1 ? '2px' : '3px';
        container.style.height = index === 0 ? '1px' : index === 1 ? '2px' : '3px';
        container.style.background = 'transparent';
        container.style.boxShadow = boxShadow.slice(0, -2);
        container.style.animation = `animStar ${50 + (index * 50)}s linear infinite`;
    });
}

// Add animation keyframes via JS (since we're dynamically setting box-shadow)
// Check if style already exists to avoid duplicates on reload
if (!document.getElementById('star-style')) {
    const styleSheet = document.createElement("style");
    styleSheet.id = 'star-style';
    styleSheet.innerText = `
    @keyframes animStar {
        from { transform: translateY(0px); }
        to { transform: translateY(-2000px); }
    }`;
    document.head.appendChild(styleSheet);
}

createStars();
window.addEventListener('resize', createStars);

// Navbar Active State on Scroll
// Navbar Active State - Managed by click events now
// Scroll listener removed as pages are distinct views
