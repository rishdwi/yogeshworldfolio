import { SceneManager } from './js/scene.js';
import { HeroObject } from './js/heroObject.js';
import { Particles } from './js/particles.js';
import { AnimationManager } from './js/animations.js';

class App {
    constructor() {
        this.sceneManager = new SceneManager('three-canvas');
        this.heroObject = new HeroObject(this.sceneManager.scene);
        this.particles = new Particles(500);
        
        // Character adds itself to the scene in its constructor/loader
        this.sceneManager.add(this.particles.mesh);
        
        this.animations = new AnimationManager(this.sceneManager, this.heroObject, this.particles);
        
        this.tick = this.tick.bind(this);
        this.tick();
    }

    tick() {
        const time = performance.now() * 0.001;
        this.animations.update(time);
        requestAnimationFrame(this.tick);
    }
}

// Start the app when the window loads
window.onload = () => {
    new App();
    console.log("3D Portfolio initialized");
};
