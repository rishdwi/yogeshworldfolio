import * as THREE from 'three';

export class HeroObject {
    constructor(scene) {
        this.scene = scene;
        this.model = new THREE.Group();
        this.scene.add(this.model);
        
        // Colors from theme
        this.primaryColor = 0x22d3ee; // Cyber Cyan
        this.accentColor = 0xb829ea; // Synthwave Pink
        
        this.init();
    }

    init() {
        // Neon Wireframe Floor Grid
        const gridGeo = new THREE.PlaneGeometry(200, 200, 40, 40);
        const gridMat = new THREE.MeshBasicMaterial({
            color: this.primaryColor,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        this.grid = new THREE.Mesh(gridGeo, gridMat);
        this.grid.rotation.x = -Math.PI / 2;
        this.grid.position.y = -4;
        this.scene.add(this.grid);

        // Core 1: Glowing Icosahedron (The "Brain")
        const coreGeo = new THREE.IcosahedronGeometry(1.2, 0);
        const coreMat = new THREE.MeshStandardMaterial({
            color: this.primaryColor,
            emissive: this.primaryColor,
            emissiveIntensity: 0.8,
            wireframe: false,
            transparent: true,
            opacity: 0.9,
            roughness: 0.1,
            metalness: 0.8
        });
        this.core = new THREE.Mesh(coreGeo, coreMat);
        this.model.add(this.core);

        // Core 2: Wireframe Outer Shell
        const shellGeo = new THREE.IcosahedronGeometry(1.8, 1);
        const shellMat = new THREE.MeshBasicMaterial({
            color: this.accentColor,
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        this.shell = new THREE.Mesh(shellGeo, shellMat);
        this.model.add(this.shell);

        // Orbiting Rings
        this.rings = [];
        for (let i = 0; i < 3; i++) {
            const ringGeo = new THREE.TorusGeometry(2.5 + (i * 0.8), 0.02, 16, 100);
            const ringMat = new THREE.MeshBasicMaterial({
                color: i % 2 === 0 ? this.primaryColor : this.accentColor,
                transparent: true,
                opacity: 0.6
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            
            // Random initial rotation
            ring.rotation.x = Math.random() * Math.PI;
            ring.rotation.y = Math.random() * Math.PI;
            
            this.rings.push({
                mesh: ring,
                speedX: (Math.random() - 0.5) * 0.02,
                speedY: (Math.random() - 0.5) * 0.02
            });
            this.model.add(ring);
        }

        // Floating Data Particles around the core
        const particleGeo = new THREE.BufferGeometry();
        const particleCount = 200;
        const posArray = new Float32Array(particleCount * 3);
        
        for(let i = 0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 8;
        }
        
        particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particleMat = new THREE.PointsMaterial({
            size: 0.05,
            color: this.primaryColor,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        this.coreParticles = new THREE.Points(particleGeo, particleMat);
        this.model.add(this.coreParticles);

        // Dynamic Lighting
        this.glowLight = new THREE.PointLight(this.primaryColor, 4, 20);
        this.model.add(this.glowLight);

        // Initial Position
        this.model.position.set(0, -1, 0);
    }

    update(time, scrollProgress) {
        if (!this.model) return;

        // Animate grid moving towards viewer
        if (this.grid) {
            this.grid.position.z = (time * 2) % 5;
        }

        // Core pulsing and rotation
        this.core.rotation.y = time * 0.5;
        this.core.rotation.x = time * 0.2;
        const scale = 1 + Math.sin(time * 3) * 0.05;
        this.core.scale.set(scale, scale, scale);

        // Shell opposite rotation
        this.shell.rotation.y = -time * 0.3;
        this.shell.rotation.z = time * 0.1;

        // Animate Rings
        this.rings.forEach(ringData => {
            ringData.mesh.rotation.x += ringData.speedX;
            ringData.mesh.rotation.y += ringData.speedY;
        });

        // Rotate particles slowly
        this.coreParticles.rotation.y = time * 0.1;

        // Pulse the light
        if (this.glowLight) {
            this.glowLight.intensity = 3 + Math.sin(time * 4) * 1.5;
        }

        // Scroll-based parallax and movement
        if (scrollProgress < 0.1) {
            // Idle floating
            this.model.position.y = -1 + Math.sin(time) * 0.3;
        } else {
            // Move into the background as user scrolls
            this.model.position.z = -scrollProgress * 25;
            this.model.position.y = -1 + (scrollProgress * 15);
            this.model.rotation.y = scrollProgress * Math.PI * 4;
        }
    }

    onMouseMove(x, y) {
        if (this.model && window.gsap) {
            // Smoothly rotate the entire construct towards mouse
            window.gsap.to(this.model.rotation, {
                x: y * 0.3,
                y: x * 0.5,
                duration: 2,
                ease: 'power2.out'
            });
        }
    }
}
