import * as THREE from 'three';

export class Particles {
  constructor() {
    this.count = 5500; // Increased slightly for ultra-dense solid logo look
    this.starCount = 1500;

    // --- 1. STARFIELD PARTICLES ---
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(this.starCount * 3);
    const starColors = new Float32Array(this.starCount * 3);

    const colorWhite = new THREE.Color(0xf8fafc);
    const colorCyan = new THREE.Color(0x64ffda);
    const colorBlue = new THREE.Color(0x00b4d8);

    for (let i = 0; i < this.starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 2] = 20 - Math.random() * 100;

      let c = colorWhite;
      if (Math.random() < 0.2) c = colorCyan;
      else if (Math.random() < 0.1) c = colorBlue;

      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    this.starMesh = new THREE.Points(starGeo, starMat);

    // --- 2. MAIN LOGO PARTICLES (The Exact TRIQMA Q) ---
    const geometry = new THREE.BufferGeometry();
    
    this.basePositions = new Float32Array(this.count * 3);
    this.targetPositions = new Float32Array(this.count * 3);
    this.positions = new Float32Array(this.count * 3);
    this.colors = new Float32Array(this.count * 3);
    
    // Arrays for Stellar Stream Physics
    this.isStreamParticle = new Float32Array(this.count);
    this.streamPhase = new Float32Array(this.count);
    this.streamSpeed = new Float32Array(this.count);

    // Exact Logo Palette
    // Using a slightly brighter navy so it's visible against black space background
    const colorNavy = new THREE.Color(0x1a456b); 
    const colorTeal = new THREE.Color(0x12b5b0);
    
    // STRICT CONSTRAINT: USER POSITIONS (DO NOT ALTER!)
    const qOffsetX = -19.5;
    const qOffsetY = 7.7;
    const qOffsetZ = -50;
    
    for (let i = 0; i < this.count; i++) {
      // Base Scattering
      const x = (Math.random() - 0.5) * 22;
      const y = (Math.random() - 0.5) * 22;
      const z = 12 - Math.random() * 65;
      
      this.basePositions[i * 3] = x;
      this.basePositions[i * 3 + 1] = y;
      this.basePositions[i * 3 + 2] = z;
      
      this.positions[i * 3] = x;
      this.positions[i * 3 + 1] = y;
      this.positions[i * 3 + 2] = z;
      
      // Target Logo Q shape — Exact geometric mapping to match the image
      let tx = 0, ty = 0, tz = 0;
      let particleColor = colorTeal;
      const pIndex = i / this.count;
      
      if (pIndex < 0.60) {
        // 1. Deep Navy Outer Ring
        // Gap in bottom right, roughly from -15 deg to 285 deg
        const startAngle = -Math.PI * 0.10; 
        const endAngle = Math.PI * 1.60;   
        const angle = startAngle + Math.random() * (endAngle - startAngle);
        const innerR = 1.35;
        const outerR = 2.65;
        // Uniform distribution in ring
        const r = Math.sqrt(Math.random() * (outerR * outerR - innerR * innerR) + innerR * innerR);
        tx = Math.cos(angle) * r;
        ty = Math.sin(angle) * r;
        particleColor = colorNavy;
      }
      else if (pIndex < 0.69) {
        // 2. Teal Center Node
        const angle = Math.random() * Math.PI * 2;
        const r = 0.65 * Math.sqrt(Math.random());
        tx = Math.cos(angle) * r;
        ty = Math.sin(angle) * r;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.74) {
        // 3. Teal Bottom-Right Node (Junction)
        const angle = Math.random() * Math.PI * 2;
        const r = 0.55 * Math.sqrt(Math.random());
        tx = 2.45 + Math.cos(angle) * r;
        ty = -2.45 + Math.sin(angle) * r;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.77) {
        // 4. Teal Top-Right Node
        const angle = Math.random() * Math.PI * 2;
        const r = 0.4 * Math.sqrt(Math.random());
        tx = 2.45 + Math.cos(angle) * r;
        ty = 2.45 + Math.sin(angle) * r;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.80) {
        // 5. Teal Branch 1 Node (Right of BR Node)
        const angle = Math.random() * Math.PI * 2;
        const r = 0.35 * Math.sqrt(Math.random());
        tx = 3.65 + Math.cos(angle) * r;
        ty = -2.45 + Math.sin(angle) * r;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.83) {
        // 6. Teal Branch 2 Node (Down-Left of BR Node)
        const angle = Math.random() * Math.PI * 2;
        const r = 0.35 * Math.sqrt(Math.random());
        tx = 1.6 + Math.cos(angle) * r;
        ty = -3.45 + Math.sin(angle) * r;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.89) {
        // 7. Teal Bottom-Right Stem (Center to BR Node)
        const t = Math.random();
        const cx = t * 2.45;
        const cy = t * -2.45;
        const angle = Math.atan2(-2.45, 2.45) + Math.PI / 2;
        const offset = (Math.random() - 0.5) * 0.3; // Thickness
        tx = cx + Math.cos(angle) * offset;
        ty = cy + Math.sin(angle) * offset;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.94) {
        // 8. Teal Top-Right Stem (Center to TR Node)
        const t = Math.random();
        const cx = t * 2.45;
        const cy = t * 2.45;
        const angle = Math.atan2(2.45, 2.45) + Math.PI / 2;
        const offset = (Math.random() - 0.5) * 0.25;
        tx = cx + Math.cos(angle) * offset;
        ty = cy + Math.sin(angle) * offset;
        particleColor = colorTeal;
      }
      else if (pIndex < 0.97) {
        // 9. Teal Branch 1 Stem
        const t = Math.random();
        const x1 = 2.45, y1 = -2.45, x2 = 3.65, y2 = -2.45;
        const cx = x1 + t * (x2 - x1);
        const cy = y1 + t * (y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
        const offset = (Math.random() - 0.5) * 0.2;
        tx = cx + Math.cos(angle) * offset;
        ty = cy + Math.sin(angle) * offset;
        particleColor = colorTeal;
      }
      else {
        // 10. Teal Branch 2 Stem
        const t = Math.random();
        const x1 = 2.45, y1 = -2.45, x2 = 1.6, y2 = -3.45;
        const cx = x1 + t * (x2 - x1);
        const cy = y1 + t * (y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
        const offset = (Math.random() - 0.5) * 0.2;
        tx = cx + Math.cos(angle) * offset;
        ty = cy + Math.sin(angle) * offset;
        particleColor = colorTeal;
      }

      // Add base offset (USER PRESERVED)
      tx += qOffsetX;
      ty += qOffsetY;
      // Flat logo geometry to perfectly match 2D reference (Z depth only 0.2 variance for subtle 3D feel)
      tz = qOffsetZ + (Math.random() - 0.5) * 0.2; 
      
      this.targetPositions[i * 3] = tx;
      this.targetPositions[i * 3 + 1] = ty;
      this.targetPositions[i * 3 + 2] = tz;

      this.colors[i * 3] = particleColor.r;
      this.colors[i * 3 + 1] = particleColor.g;
      this.colors[i * 3 + 2] = particleColor.b;

      // Ensure Stellar Stream only takes from Teal particles (the nodes) to preserve the Navy ring's perfection
      if (Math.random() < 0.2 && pIndex > 0.60) {
        this.isStreamParticle[i] = 1.0;
        this.streamPhase[i] = Math.random();
        this.streamSpeed[i] = 0.15 + Math.random() * 0.3;
      } else {
        this.isStreamParticle[i] = 0.0;
      }
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    
    const material = new THREE.PointsMaterial({
      size: 0.13, 
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    this.mesh = new THREE.Points(geometry, material);

    this.mouseX = 0;
    this.mouseY = 0;
  }

  onMouseMove(x, y, progress) {
    this.mouseX = x;
    this.mouseY = y;
  }

  update(progress) {
    const morphFactor = Math.max(0, Math.min((progress - 0.75) * 4.0, 1.0));
    const positions = this.mesh.geometry.attributes.position.array;
    const time = Date.now() * 0.0015;

    // Twinkle Starfield
    if (this.starMesh) {
      this.starMesh.rotation.z = time * 0.02;
    }
    
    // STRICT CONSTRAINT: USER BLACK HOLE CENTER (DO NOT ALTER!)
    const blackHoleCenter = { x: 4.0, y: -0.6, z: -52 };
    const shieldRadius = 2.1; 

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      
      let px = 0, py = 0;
      if (morphFactor > 0) {
        px = this.mouseX * 2.6 * morphFactor;
        py = this.mouseY * 2.6 * morphFactor;
      }
      
      const floatX = Math.sin(time + i) * 0.05 * (1 - morphFactor);
      const floatY = Math.cos(time + i) * 0.05 * (1 - morphFactor);

      let curX = THREE.MathUtils.lerp(this.basePositions[idx] + floatX, this.targetPositions[idx] + px, morphFactor);
      let curY = THREE.MathUtils.lerp(this.basePositions[idx+1] + floatY, this.targetPositions[idx+1] + py, morphFactor);
      let curZ = THREE.MathUtils.lerp(this.basePositions[idx+2], this.targetPositions[idx+2], morphFactor);

      if (morphFactor > 0.5) {
        // STELLAR STREAM PHYSICS
        if (this.isStreamParticle[i] === 1.0) {
          this.streamPhase[i] += 0.005 * this.streamSpeed[i];
          if (this.streamPhase[i] > 1.0) {
            this.streamPhase[i] -= 1.0;
          }

          const t = Math.pow(this.streamPhase[i], 1.5); 
          
          const pathX = THREE.MathUtils.lerp(curX, blackHoleCenter.x, t);
          const pathY = THREE.MathUtils.lerp(curY, blackHoleCenter.y, t);
          const pathZ = THREE.MathUtils.lerp(curZ, blackHoleCenter.z, t);

          const swirlRadius = (1.0 - t) * 1.5;
          const swirlAngle = time * 2.0 + i;
          
          curX = pathX + Math.sin(swirlAngle) * swirlRadius * t;
          curY = pathY + Math.cos(swirlAngle) * swirlRadius * t;
          curZ = pathZ + Math.sin(swirlAngle * 0.5) * swirlRadius * t;
        }

        // Standard Gravity vs Quantum Shield
        const dx = curX - blackHoleCenter.x;
        const dy = curY - blackHoleCenter.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < shieldRadius && dist > 0.01) {
          const pushForce = (shieldRadius - dist) * 0.18 * morphFactor;
          curX += (dx / dist) * pushForce;
          curY += (dy / dist) * pushForce;
        }

        // Gentle orbit swirl around black hole
        const swirlAngle = 0.012 * morphFactor;
        const cosA = Math.cos(swirlAngle);
        const sinA = Math.sin(swirlAngle);
        const relX = curX - blackHoleCenter.x;
        const relY = curY - blackHoleCenter.y;
        
        curX = blackHoleCenter.x + (relX * cosA - relY * sinA);
        curY = blackHoleCenter.y + (relX * sinA + relY * cosA);
      }
      
      positions[idx] = curX;
      positions[idx+1] = curY;
      positions[idx+2] = curZ;
    }
    
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}
