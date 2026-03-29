import * as THREE from 'three';

export class Particles {
    constructor(count) {
        // Increase count for a dense starfield
        this.count = 5000;
        this.geometry = new THREE.BufferGeometry();
        this.positions = new Float32Array(this.count * 3);
        this.sizes = new Float32Array(this.count);
        
        for (let i = 0; i < this.count * 3; i += 3) {
            // Huge radius for deep space
            this.positions[i] = (Math.random() - 0.5) * 100;     // x
            this.positions[i+1] = (Math.random() - 0.5) * 100;   // y
            this.positions[i+2] = (Math.random() - 0.5) * 100;   // z
            
            // Randomize star sizes so some twinkle brightly and some are faint
            this.sizes[i/3] = Math.random() * 0.15;
        }
        
        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
        this.geometry.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));
        
        this.material = new THREE.PointsMaterial({
            color: 0x88ccff, // Icy white-blue stars
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        // Use custom shader to read 'size' attribute if we wanted, but PointsMaterial uses dynamic size 
        // We'll just rely on the varying depths to create the 'size' illusion in PointsMaterial
        // but let's stick to standard material for compatibility
        this.material.size = 0.05;

        // Add a soft localized glow to the 'ambient' starlight
        this.particleLight = new THREE.PointLight(0x22d3ee, 3, 50);
        this.particleLight.position.set(0, 5, -10);
        
        this.mesh = new THREE.Points(this.geometry, this.material);
    }

    update(time) {
        // Very slow, majestic rotation to mimic the globe turning
        this.mesh.rotation.y = time * 0.01;
        this.mesh.rotation.x = time * 0.005;
        
        // Gentle pulse of the starfield overall light
        this.particleLight.intensity = 3 + Math.sin(time * 0.5) * 1;
    }
}
