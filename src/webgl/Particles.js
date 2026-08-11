import * as THREE from 'three';
import { PORTRAIT_POSITIONS, PORTRAIT_COLORS, PORTRAIT_COUNT } from './portraitData';

// =========================================================================
// PENGATURAN MANUAL FOTO PROFIL 3D (Bisa diubah sendiri dengan mudah)
// =========================================================================
// 1. SKALA / UKURAN FOTO PROFIL 3D (Default: 0.55 = 45% lebih kecil)
//    - Ubah ke 0.40 jika ingin LEBIH KECIL LAGI
//    - Ubah ke 0.70 jika ingin LEBIH BESAR
export const PORTRAIT_SCALE = 0.55; 

// 2. GESER POSISI KIRI / KANAN (Sumbu X)
//    - Angka minus (misal -4.5) = geser ke kiri
//    - Angka plus (misal 1.0) = geser ke kanan
export const PORTRAIT_OFFSET_X = -4.5; 

// 3. GESER POSISI ATAS / BAWAH (Sumbu Y)
//    - Angka plus (misal 0.5) = geser ke atas
//    - Angka minus (misal -1.0) = geser ke bawah
export const PORTRAIT_OFFSET_Y = 0.5;

// Pusat Asli Datasampel
const PORTRAIT_CENTER_X = -6.5;
const PORTRAIT_CENTER_Y = 0.8;

export class Particles {
  constructor() {
    this.count = PORTRAIT_COUNT;
    this.starCount = 1500;

    // --- 1. STARFIELD PARTICLES ---
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(this.starCount * 3);
    const starColors = new Float32Array(this.starCount * 3);

    const colorWhite = new THREE.Color(0xf8fafc);
    const colorCyan = new THREE.Color(0x00f2fe);
    const colorBlue = new THREE.Color(0x4facfe);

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

    // --- 2. ULTRA-HD 3D PORTRAIT PARTICLES ---
    const geometry = new THREE.BufferGeometry();
    
    this.basePositions = new Float32Array(this.count * 3);
    this.targetPositions = PORTRAIT_POSITIONS;
    this.positions = new Float32Array(this.count * 3);
    this.colors = PORTRAIT_COLORS;
    
    this.isStreamParticle = new Float32Array(this.count);
    this.streamPhase = new Float32Array(this.count);
    this.streamSpeed = new Float32Array(this.count);

    for (let i = 0; i < this.count; i++) {
      // Base Scattering
      const x = (Math.random() - 0.5) * 26;
      const y = (Math.random() - 0.5) * 26;
      const z = 12 - Math.random() * 65;
      
      this.basePositions[i * 3] = x;
      this.basePositions[i * 3 + 1] = y;
      this.basePositions[i * 3 + 2] = z;
      
      this.positions[i * 3] = x;
      this.positions[i * 3 + 1] = y;
      this.positions[i * 3 + 2] = z;

      // Only 5% outer edge particles stream toward black hole to keep face crisp
      if (Math.random() < 0.05) {
        this.isStreamParticle[i] = 1.0;
        this.streamPhase[i] = Math.random();
        this.streamSpeed[i] = 0.1 + Math.random() * 0.25;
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
      blending: THREE.NormalBlending,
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
    const morphFactor = Math.max(0, Math.min((progress - 0.65) * 3.5, 1.0));
    const positions = this.mesh.geometry.attributes.position.array;
    const time = Date.now() * 0.0015;

    if (this.starMesh) {
      this.starMesh.rotation.z = time * 0.02;
    }
    
    const blackHoleCenter = { x: 4.0, y: -0.6, z: -52 };
    const shieldRadius = 2.1; 

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      
      let px = 0, py = 0;
      if (morphFactor > 0) {
        px = this.mouseX * 1.5 * morphFactor;
        py = this.mouseY * 1.5 * morphFactor;
      }
      
      const floatX = Math.sin(time + i * 0.1) * 0.02 * (1 - morphFactor);
      const floatY = Math.cos(time + i * 0.1) * 0.02 * (1 - morphFactor);

      // Apply MANUAL SCALE and MANUAL OFFSET
      const rawTx = this.targetPositions[idx];
      const rawTy = this.targetPositions[idx+1];
      const rawTz = this.targetPositions[idx+2];

      const scaledTx = PORTRAIT_OFFSET_X + (rawTx - PORTRAIT_CENTER_X) * PORTRAIT_SCALE + px;
      const scaledTy = PORTRAIT_OFFSET_Y + (rawTy - PORTRAIT_CENTER_Y) * PORTRAIT_SCALE + py;

      let curX = THREE.MathUtils.lerp(this.basePositions[idx] + floatX, scaledTx, morphFactor);
      let curY = THREE.MathUtils.lerp(this.basePositions[idx+1] + floatY, scaledTy, morphFactor);
      let curZ = THREE.MathUtils.lerp(this.basePositions[idx+2], rawTz, morphFactor);

      if (morphFactor > 0.5) {
        if (this.isStreamParticle[i] === 1.0) {
          this.streamPhase[i] += 0.004 * this.streamSpeed[i];
          if (this.streamPhase[i] > 1.0) {
            this.streamPhase[i] -= 1.0;
          }

          const t = Math.pow(this.streamPhase[i], 1.5); 
          
          const pathX = THREE.MathUtils.lerp(curX, blackHoleCenter.x, t);
          const pathY = THREE.MathUtils.lerp(curY, blackHoleCenter.y, t);
          const pathZ = THREE.MathUtils.lerp(curZ, blackHoleCenter.z, t);

          const swirlRadius = (1.0 - t) * 1.2;
          const swirlAngle = time * 2.0 + i;
          
          curX = pathX + Math.sin(swirlAngle) * swirlRadius * t;
          curY = pathY + Math.cos(swirlAngle) * swirlRadius * t;
          curZ = pathZ + Math.sin(swirlAngle * 0.5) * swirlRadius * t;
        }

        const dx = curX - blackHoleCenter.x;
        const dy = curY - blackHoleCenter.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < shieldRadius && dist > 0.01) {
          const pushForce = (shieldRadius - dist) * 0.15 * morphFactor;
          curX += (dx / dist) * pushForce;
          curY += (dy / dist) * pushForce;
        }
      }
      
      positions[idx] = curX;
      positions[idx+1] = curY;
      positions[idx+2] = curZ;
    }
    
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}
