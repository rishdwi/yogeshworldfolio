import * as THREE from 'three';

export class SceneManager {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 5;
        
        this.lights = [];
        this.initLights();
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    initLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.1); // Very low ambient
        this.scene.add(ambientLight);

        const neonPrimary = new THREE.PointLight(0x22d3ee, 25); // Cyber Cyan
        neonPrimary.position.set(5, 5, 5);
        this.scene.add(neonPrimary);

        const neonSecondary = new THREE.PointLight(0x0071e3, 15); // Electric Blue
        neonSecondary.position.set(-5, -5, 5);
        this.scene.add(neonSecondary);
        
        this.lights.push(ambientLight, neonPrimary, neonSecondary);
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(this.width, this.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }

    add(object) {
        this.scene.add(object);
    }
}
