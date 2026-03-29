import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class HeroObject {
    constructor(scene) {
        this.scene = scene;
        this.loader = new GLTFLoader();
        this.mixer = null;
        this.actions = {};
        this.activeAction = null;
        this.model = null;
        this.glowLight = null;
        
        this.init();
    }

    async init() {
        // Neon Wireframe Floor
        const gridGeo = new THREE.PlaneGeometry(100, 100, 50, 50);
        const gridMat = new THREE.MeshBasicMaterial({
            color: 0x0071e3,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });
        this.grid = new THREE.Mesh(gridGeo, gridMat);
        this.grid.rotation.x = -Math.PI / 2;
        this.grid.position.y = -3.5;
        this.scene.add(this.grid);

        // Official stable source from Three.js repository
        const glbUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Xbot.glb';
        
        this.loader.load(glbUrl, (gltf) => {
            this.model = gltf.scene;
            this.model.scale.set(3, 3, 3);
            this.model.position.set(0, -3.5, 0);

            // Night Vision Glow Effect
            this.model.traverse(n => {
                if (n.isMesh) {
                    n.castShadow = true;
                    n.receiveShadow = true;
                    // Add a subtle cyan edge glow to the material
                    if (n.material) {
                        n.material.emissive = new THREE.Color(0x22d3ee);
                        n.material.emissiveIntensity = 0.5;
                    }
                }
            });

            this.scene.add(this.model);

            // Add a glowing point light that follows the character
            this.glowLight = new THREE.PointLight(0x22d3ee, 5, 10);
            this.glowLight.position.set(0, 1, 0);
            this.model.add(this.glowLight);

            this.mixer = new THREE.AnimationMixer(this.model);
            gltf.animations.forEach((clip) => {
                this.actions[clip.name] = this.mixer.clipAction(clip);
            });

            // Start with Idle animation (Xbot names vary, usually index 0 is idle)
            if (this.actions['idle']) {
                this.setAnimation('idle');
            } else if (gltf.animations.length > 0) {
                this.setAnimation(gltf.animations[0].name);
            }

            console.log("Night Vision Character Activated.");
        }, undefined, (error) => {
            console.error('Error loading 3D Xbot:', error);
            this.createProfessionalWorkstation();
        });
    }

    createProfessionalWorkstation() {
        // Fallback: A high-end digital workstation console
        const group = new THREE.Group();
        const mat = new THREE.MeshStandardMaterial({ 
            color: 0x22d3ee, 
            metalness: 0.9, 
            roughness: 0.1,
            emissive: 0x22d3ee,
            emissiveIntensity: 0.2
        });
        
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), mat);
        group.add(core);

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(2, 0.05, 16, 100),
            new THREE.MeshStandardMaterial({ color: 0x0071e3, metalness: 1, emissive: 0x0071e3, emissiveIntensity: 0.5 })
        );
        ring.rotation.x = Math.PI / 2;
        group.add(ring);

        this.model = group;
        this.scene.add(this.model);
    }

    setAnimation(name) {
        const nextAction = this.actions[name];
        if (this.activeAction === nextAction) return;
        if (this.activeAction) this.activeAction.fadeOut(0.4);
        if (nextAction) nextAction.reset().fadeIn(0.4).play();
        this.activeAction = nextAction;
    }

    update(time, scrollProgress) {
        if (!this.model) return;

        if (this.grid) {
            // Scroll the grid to simulate forward movement
            this.grid.position.z = (time * 2) % 2;
        }

        if (this.mixer) this.mixer.update(0.016);

        // Character dynamic pathing based on scroll
        if (scrollProgress < 0.05) {
            this.model.position.y = -3.5 + Math.sin(time) * 0.1;
            this.model.rotation.y = Math.sin(time * 0.5) * 0.3;
        } else {
            this.model.position.x = Math.sin(scrollProgress * 4) * 5;
            this.model.position.z = -scrollProgress * 20;
            this.model.rotation.y = scrollProgress * Math.PI * 2;
        }

        // Pulse the glow
        if (this.glowLight) {
            this.glowLight.intensity = 5 + Math.sin(time * 2) * 2;
        }
    }

    onMouseMove(x, y) {
        if (this.model) {
            gsap.to(this.model.rotation, {
                y: x * 0.5,
                duration: 1
            });
        }
    }
}
