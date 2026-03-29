import * as THREE from 'three';

export class AnimationManager {
    constructor(sceneManager, heroObject, particles) {
        this.sceneManager = sceneManager;
        this.heroObject = heroObject;
        this.particles = particles;
        this.scroll = 0;
        this.mouse = { x: 0, y: 0 };
        
        this.initScroll();
        this.initMouse();
        this.initSectionReveals();
        this.initEducationAnimation();
    }

    initScroll() {
        window.addEventListener('scroll', () => {
            this.scroll = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress = this.scroll / maxScroll;
            this.scrollProgress = scrollProgress;
            
            const scrollPos = -this.scroll * 0.005;
            gsap.to(this.sceneManager.camera.position, {
                y: scrollPos,
                duration: 0.5,
                ease: 'power1.out'
            });
        });
    }

    initMouse() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) - 0.5;
            this.mouse.y = (e.clientY / window.innerHeight) - 0.5;
            this.heroObject.onMouseMove(this.mouse.x, this.mouse.y);
            
            gsap.to(this.sceneManager.camera.rotation, {
                y: -this.mouse.x * 0.1,
                x: -this.mouse.y * 0.1,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }

    initSectionReveals() {
        gsap.registerPlugin(ScrollTrigger);
        const sections = document.querySelectorAll('section > .content');
        sections.forEach(section => {
            gsap.from(section, {
                opacity: 0,
                y: 50,
                duration: 1.5,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
    }

    initEducationAnimation() {
        const eduItems = document.querySelectorAll('.edu-item');
        eduItems.forEach((item, i) => {
            gsap.fromTo(item, 
                { 
                    opacity: 0, 
                    x: -100,
                    filter: 'blur(10px)',
                    borderColor: 'transparent'
                },
                {
                    opacity: 1, 
                    x: 0,
                    filter: 'blur(0px)',
                    borderColor: 'var(--primary)',
                    duration: 1.2,
                    delay: i * 0.2,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    update(time) {
        this.heroObject.update(time, this.scrollProgress || 0);
        this.particles.update(time);
        this.sceneManager.render();
    }
}
