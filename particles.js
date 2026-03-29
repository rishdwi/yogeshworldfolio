import * as THREE from 'three';

export class Particles {
    constructor(count) {
        this.count = count;
        this.geometry = new THREE.BufferGeometry();
        this.positions = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i++) {
            this.positions[i] = (Math.random() - 0.4) * 15;
        }
        
        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
        
        this.material = new THREE.PointsMaterial({
            size: 0.04,
            color: 0x22d3ee, // Cyber Cyan
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });
        
        // Add a soft glow point light to make them look like digital fireflies
        this.particleLight = new THREE.PointLight(0x22d3ee, 2, 20);
        this.scene.add(this.particleLight);
        
        this.mesh = new THREE.Points(this.geometry, this.material);
    }

    update(time) {
        this.mesh.rotation.y = time * 0.05;
        this.mesh.rotation.x = time * 0.02;
    }
}
