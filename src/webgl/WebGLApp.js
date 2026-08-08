import * as THREE from 'three';
import { CameraPath } from './CameraPath';
import { Particles } from './Particles';
import { Planets } from './Planets';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class WebGLApp {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.scene = new THREE.Scene();
    
    this.camera = new THREE.PerspectiveCamera(70, this.width / this.height, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true 
    });

    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.cameraPath = new CameraPath();
    this.particles = new Particles();
    this.planets = new Planets();
    
    // Add WebGL elements to scene
    this.scene.add(this.particles.starMesh);
    this.scene.add(this.particles.mesh);
    if (this.particles.logoLines) {
      this.scene.add(this.particles.logoLines);
    }
    this.scene.add(this.planets.group);

    this.scrollProgress = { value: 0 };
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    // Interactive 360° Drag Orbit State
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.orbitOffset = { x: 0, y: 0, targetX: 0, targetY: 0 };

    this.initEvents();
    this.initScroll();
  }

  initEvents() {
    window.addEventListener('resize', () => {
      this.width = window.innerWidth;
      this.height = window.innerHeight;

      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    // Mouse Move & Drag Listener
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX / this.width) * 2 - 1;
      this.mouse.targetY = -(e.clientY / this.height) * 2 + 1;
      
      this.particles.onMouseMove(this.mouse.targetX, this.mouse.targetY, this.scrollProgress.value);

      if (this.isDragging && this.scrollProgress.value > 0.7) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.orbitOffset.targetX += deltaX * 0.005;
        this.orbitOffset.targetY += deltaY * 0.005;
        
        // Clamp vertical pitch to prevent flipping upside down
        this.orbitOffset.targetY = Math.max(-0.6, Math.min(0.6, this.orbitOffset.targetY));

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    });

    // Mouse Down (Hold Click)
    window.addEventListener('mousedown', (e) => {
      if (e.button === 0) { // Left click
        this.isDragging = true;
        this.previousMousePosition = { x: e.clientX, y: e.clientY };
        document.body.style.cursor = 'grabbing';
      }
    });

    // Mouse Up / Release Hold
    window.addEventListener('mouseup', () => {
      this.isDragging = false;
      document.body.style.cursor = 'default';
    });

    window.addEventListener('mouseleave', () => {
      this.isDragging = false;
      document.body.style.cursor = 'default';
    });

    // Touch Support for Mobile Drag Orbit
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.isDragging = true;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    });

    window.addEventListener('touchmove', (e) => {
      if (this.isDragging && e.touches.length > 0 && this.scrollProgress.value > 0.7) {
        const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
        const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

        this.orbitOffset.targetX += deltaX * 0.006;
        this.orbitOffset.targetY += deltaY * 0.006;
        this.orbitOffset.targetY = Math.max(-0.6, Math.min(0.6, this.orbitOffset.targetY));

        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  initScroll() {
    ScrollTrigger.create({
      trigger: '.scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2, 
      onUpdate: (self) => {
        this.scrollProgress.value = self.progress;
      }
    });

    const cards = document.querySelectorAll('.double-bezel');
    cards.forEach((card, index) => {
      if (index === 0) return;
      
      gsap.fromTo(card, 
        {
          opacity: 0,
          y: 60,
          scale: 0.94,
          filter: 'blur(10px)'
        },
        {
          scrollTrigger: {
            trigger: card.parentElement,
            start: 'top 75%',
            end: 'bottom 25%',
            toggleActions: 'play reverse play reverse',
          },
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out'
        }
      );
    });
  }

  update() {
    // Smooth mouse lerp
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Dampen Orbit Drag Offset (spring back if mouse released, or hold smoothly)
    if (!this.isDragging) {
      this.orbitOffset.targetX *= 0.95;
      this.orbitOffset.targetY *= 0.95;
    }
    this.orbitOffset.x += (this.orbitOffset.targetX - this.orbitOffset.x) * 0.08;
    this.orbitOffset.y += (this.orbitOffset.targetY - this.orbitOffset.y) * 0.08;

    // Update camera position on 3D path with mouse parallax tilt & 360 orbit drag
    this.cameraPath.updateCamera(this.camera, this.scrollProgress.value, this.orbitOffset);
    if (!this.isDragging) {
      this.camera.position.x += this.mouse.x * 0.35;
      this.camera.position.y += this.mouse.y * 0.35;
    }

    // Update particles, starfield & 3D planets/Black Hole
    this.particles.update(this.scrollProgress.value);
    this.planets.update(this.scrollProgress.value);

    this.renderer.render(this.scene, this.camera);
  }

  start() {
    this.renderer.setAnimationLoop(() => {
      this.update();
    });
  }
}
