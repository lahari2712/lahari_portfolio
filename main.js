document.addEventListener('DOMContentLoaded', () => {
    // Initialize standard animations, events, and WebGL renders
    initNavbar();
    initMobileMenu();
    initTypingEffect();
    initScrollReveal();
    initSkillBars();
    initContactForm();
    
    // WebGL Three.js Visualizers
    initBackgroundParticles();
    initBrainVisualizer();
});

/* =========================================================================
   1. NAVIGATION BAR EFFECTS
   ========================================================================= */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Change navbar styling on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Highlight active link in navbar
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    });
}

/* =========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================= */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

/* =========================================================================
   3. HERO TYPING EFFECT
   ========================================================================= */
function initTypingEffect() {
    const typingText = document.getElementById('typing-text');
    const words = [
        'Machine Learning Models',
        'Deep Neural Networks',
        'Data Analysis & Insight',
        'Computer Vision Apps'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 200;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            delay = 80;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            delay = 150;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at full word
            delay = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 500;
        }
        
        setTimeout(type, delay);
    }
    
    if (typingText) {
        type();
    }
}

/* =========================================================================
   4. SCROLL REVEAL ANIMATIONS
   ========================================================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.glass-card, .timeline-item, .section-header');
    
    const revealOnScroll = () => {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 100;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('reveal', 'active');
            } else {
                // Keep reveal structure
                reveal.classList.add('reveal');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

/* =========================================================================
   5. SKILL METER PROGRESS ANIMATIONS
   ========================================================================= */
function initSkillBars() {
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    if (skillsSection && skillBars.length > 0) {
        const animateSkillBars = () => {
            const sectionTop = skillsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 150) {
                skillBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress;
                });
                // Remove listener once animated to avoid repeated triggers
                window.removeEventListener('scroll', animateSkillBars);
            }
        };
        
        window.addEventListener('scroll', animateSkillBars);
        animateSkillBars(); // Initial check
    }
}

/* =========================================================================
   6. CONTACT FORM SUBMISSION
   ========================================================================= */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Inputs
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;
            
            // Visual success display (since this is client-side)
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            
            setTimeout(() => {
                submitBtn.innerHTML = `<span>Sent Successfully!</span> <i class="fa-solid fa-check"></i>`;
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                alert(`Thank you, ${name}! Your message regarding "${subject}" has been noted. (Demo form submit)`);
                form.reset();
                
                // Restore button after delay
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = '';
                    submitBtn.innerHTML = originalContent;
                }, 3000);
            }, 1500);
        });
    }
}

/* =========================================================================
   7. WEBGL: 3D FLOATING PARTICLES BACKGROUND
   ========================================================================= */
function initBackgroundParticles() {
    const canvas = document.getElementById('canvas-3d');
    if (!canvas) return;
    
    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 30;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Particle Geometry
    const particleCount = 1400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        // Distribute in a box space
        positions[i] = (Math.random() - 0.5) * 80;     // X
        positions[i+1] = (Math.random() - 0.5) * 80;   // Y
        positions[i+2] = (Math.random() - 0.5) * 80;   // Z
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02 + 0.005, // drifting slightly upwards
            z: (Math.random() - 0.5) * 0.02
        });
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Glowing Particle Texture creation
    const particleCanvas = document.createElement('canvas');
    particleCanvas.width = 16;
    particleCanvas.height = 16;
    const pCtx = particleCanvas.getContext('2d');
    const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.3, 'rgba(6, 182, 212, 0.6)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 16, 16);
    
    const pTexture = new THREE.CanvasTexture(particleCanvas);
    
    // Material
    const material = new THREE.PointsMaterial({
        size: 0.28,
        map: pTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.6
    });
    
    // Points
    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);
    
    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.05;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    });
    
    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Update particles drifting
        const posAttr = particleSystem.geometry.attributes.position;
        const rawPositions = posAttr.array;
        
        for (let i = 0; i < particleCount; i++) {
            const idx = i * 3;
            // Apply velocity
            rawPositions[idx] += velocities[i].x;
            rawPositions[idx+1] += velocities[i].y;
            rawPositions[idx+2] += velocities[i].z;
            
            // Boundary wrapping check
            if (rawPositions[idx+1] > 40) {
                rawPositions[idx+1] = -40;
            }
            if (Math.abs(rawPositions[idx]) > 40) {
                rawPositions[idx] *= -0.99;
            }
        }
        posAttr.needsUpdate = true;
        
        // Smooth camera drift based on mouse
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        
        camera.position.x = targetX * 0.1;
        camera.position.y = -targetY * 0.1;
        camera.lookAt(scene.position);
        
        // Rotate the space slowly
        particleSystem.rotation.y += 0.0006;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Resize Listener
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* =========================================================================
   8. WEBGL: 3D ROTATING AI BRAIN GEOMETRY
   ========================================================================= */
function initBrainVisualizer() {
    const container = document.getElementById('brain-container');
    if (!container) return;
    
    // Size settings
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10);
    camera.position.z = 5.2;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    
    // Generate Brain mathematical points
    const pointsArray = [];
    const colorsArray = [];
    const nodeCount = 1350;
    
    const colorPurple = new THREE.Color('#a855f7');
    const colorCyan = new THREE.Color('#06b6d4');
    
    for (let i = 0; i < nodeCount; i++) {
        // Uniform spherical coordinates
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        
        // Mathematical representation of brain wrinkling folds
        let r = 1.45;
        
        // Large folds mapping
        r += 0.22 * Math.sin(theta * 5.0) * Math.cos(phi * 5.0);
        // Medium fissures
        r += 0.12 * Math.sin(theta * 10.0) * Math.sin(phi * 10.0);
        // Sub-details
        r += 0.04 * Math.cos(theta * 24.0) * Math.cos(phi * 24.0);
        
        // Convert to Cartesian
        let x = r * Math.sin(phi) * Math.cos(theta);
        let y = r * Math.sin(phi) * Math.sin(theta);
        let z = r * Math.cos(phi);
        
        // Structural modifications to look like actual human brain lobes
        z *= 1.35; // Elongate front-to-back
        y *= 0.90; // Flatten slightly vertically
        
        // Separate left and right hemispheres along X axis
        const isRightLobe = x >= 0;
        const splitOffset = 0.16;
        x += isRightLobe ? splitOffset : -splitOffset;
        
        // Longitudinal fissure depression
        const centerDistance = Math.abs(x) - splitOffset;
        if (centerDistance < 0.15) {
            y -= 0.08; 
        }
        
        // Lower bottom lobes (temporal & cerebellum adjustments)
        if (z > 0.2 && y < 0) {
            x *= 1.1; // temporal lobes expand outward
        }
        if (z < -0.4 && y < -0.1) {
            y *= 0.8; // flatter bottom cerebellum
            x *= 0.85;
        }
        
        const point = new THREE.Vector3(x, y, z);
        pointsArray.push(point);
        
        // Gradient color: Purple on one side, transitioning to Cyan on the other
        const t = (x + 1.8) / 3.6; // normalized X
        const lerpColor = new THREE.Color().lerpColors(colorPurple, colorCyan, THREE.MathUtils.clamp(t, 0, 1));
        colorsArray.push(lerpColor);
    }
    
    // 1. Brain Point Cloud Node System
    const brainGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);
    const colorData = new Float32Array(nodeCount * 3);
    
    pointsArray.forEach((p, idx) => {
        positions[idx * 3] = p.x;
        positions[idx * 3 + 1] = p.y;
        positions[idx * 3 + 2] = p.z;
        
        colorData[idx * 3] = colorsArray[idx].r;
        colorData[idx * 3 + 1] = colorsArray[idx].g;
        colorData[idx * 3 + 2] = colorsArray[idx].b;
    });
    
    brainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    brainGeometry.setAttribute('color', new THREE.BufferAttribute(colorData, 3));
    
    // Canvas texture for smooth glowing circular nodes
    const nodeCanvas = document.createElement('canvas');
    nodeCanvas.width = 32;
    nodeCanvas.height = 32;
    const nCtx = nodeCanvas.getContext('2d');
    const nGrad = nCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    nGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    nGrad.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    nGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.35)');
    nGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    nCtx.fillStyle = nGrad;
    nCtx.fillRect(0, 0, 32, 32);
    
    const nodeTexture = new THREE.CanvasTexture(nodeCanvas);
    
    const nodeMaterial = new THREE.PointsMaterial({
        size: 0.09,
        map: nodeTexture,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    
    const brainPointSystem = new THREE.Points(brainGeometry, nodeMaterial);
    scene.add(brainPointSystem);
    
    // 2. Brain Neural Wireframe Network (Line Segments)
    const linePositions = [];
    const lineColors = [];
    const connectionLimit = 4;
    const maxDistance = 0.33;
    
    for (let i = 0; i < pointsArray.length; i++) {
        const p1 = pointsArray[i];
        const c1 = colorsArray[i];
        let connectionCount = 0;
        
        for (let j = i + 1; j < pointsArray.length; j++) {
            if (connectionCount >= connectionLimit) break;
            
            const p2 = pointsArray[j];
            const dist = p1.distanceTo(p2);
            
            // Connection validation: ensure we don't connect across hemispheres except in the corpus callosum area
            const sameHemisphere = (p1.x > 0 && p2.x > 0) || (p1.x < 0 && p2.x < 0);
            const isCorpusCallosum = Math.abs(p1.y) < 0.25 && Math.abs(p1.z) < 0.5 && dist < 0.4;
            
            if (dist < maxDistance && (sameHemisphere || isCorpusCallosum)) {
                linePositions.push(p1.x, p1.y, p1.z);
                linePositions.push(p2.x, p2.y, p2.z);
                
                const c2 = colorsArray[j];
                lineColors.push(c1.r, c1.g, c1.b);
                lineColors.push(c2.r, c2.g, c2.b);
                
                connectionCount++;
            }
        }
    }
    
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    
    const brainNetworkLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(brainNetworkLines);
    
    // 3. Floating Orbitting Synaptic Spark Particles
    const sparkCount = 60;
    const sparkGeometry = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    
    const sparkAngles = [];
    const sparkSpeeds = [];
    const sparkOrbits = [];
    const sparkElevationAngles = [];
    
    for (let i = 0; i < sparkCount; i++) {
        // Orbit radius surrounding the brain
        const orbitRadius = 1.8 + Math.random() * 0.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        
        const x = orbitRadius * Math.sin(phi) * Math.cos(theta);
        const y = orbitRadius * Math.sin(phi) * Math.sin(theta);
        const z = orbitRadius * Math.cos(phi);
        
        sparkPositions[i*3] = x;
        sparkPositions[i*3+1] = y;
        sparkPositions[i*3+2] = z;
        
        // Sparks match the cyber purple/cyan styling
        const chooseColor = Math.random() > 0.5 ? colorCyan : colorPurple;
        sparkColors[i*3] = chooseColor.r;
        sparkColors[i*3+1] = chooseColor.g;
        sparkColors[i*3+2] = chooseColor.b;
        
        sparkAngles.push(theta);
        sparkElevationAngles.push(phi);
        sparkSpeeds.push(0.005 + Math.random() * 0.015);
        sparkOrbits.push(orbitRadius);
    }
    
    sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
    
    const sparkCanvas = document.createElement('canvas');
    sparkCanvas.width = 16;
    sparkCanvas.height = 16;
    const sCtx = sparkCanvas.getContext('2d');
    const sGrad = sCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    sGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    sGrad.addColorStop(0.3, 'rgba(34, 211, 238, 0.7)');
    sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 16, 16);
    
    const sparkTexture = new THREE.CanvasTexture(sparkCanvas);
    
    const sparkMaterial = new THREE.PointsMaterial({
        size: 0.11,
        map: sparkTexture,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    
    const brainSparks = new THREE.Points(sparkGeometry, sparkMaterial);
    scene.add(brainSparks);
    
    // Group all brain parts to spin together
    const brainGroup = new THREE.Group();
    brainGroup.add(brainPointSystem);
    brainGroup.add(brainNetworkLines);
    brainGroup.add(brainSparks);
    scene.add(brainGroup);
    
    // Mouse Interactive Tilting
    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;
    
    window.addEventListener('mousemove', (e) => {
        // Determine offset from center of window
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        
        targetRotationY = (e.clientX - windowHalfX) * 0.001;
        targetRotationX = (e.clientY - windowHalfY) * 0.001;
    });
    
    // Animation tick
    function tick() {
        requestAnimationFrame(tick);
        
        // Base constant rotation
        brainGroup.rotation.y += 0.006;
        brainGroup.rotation.x = Math.sin(Date.now() * 0.0004) * 0.12; // slow rocking
        
        // Blend in mouse movement rotations (smooth interpolation)
        currentRotationX += (targetRotationX - currentRotationX) * 0.05;
        currentRotationY += (targetRotationY - currentRotationY) * 0.05;
        
        brainGroup.rotation.x += currentRotationX;
        brainGroup.rotation.y += currentRotationY;
        
        // Update orbiting spark positions
        const sparkPosAttr = brainSparks.geometry.attributes.position;
        const rawSparkPositions = sparkPosAttr.array;
        
        for (let i = 0; i < sparkCount; i++) {
            // increment movement angle
            sparkAngles[i] += sparkSpeeds[i];
            
            const r = sparkOrbits[i];
            const theta = sparkAngles[i];
            const phi = sparkElevationAngles[i];
            
            rawSparkPositions[i*3] = r * Math.sin(phi) * Math.cos(theta);
            rawSparkPositions[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
            rawSparkPositions[i*3+2] = r * Math.cos(phi);
        }
        sparkPosAttr.needsUpdate = true;
        
        renderer.render(scene, camera);
    }
    
    tick();
    
    // Resize inside container
    window.addEventListener('resize', () => {
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    });
}
