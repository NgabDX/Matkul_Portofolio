import * as THREE from 'three';

export class Planets {
  constructor() {
    this.group = new THREE.Group();
    
    // Zone 1: Tech Data Core Planet (Satria)
    this.planet1 = this.createTechPlanet(0x64ffda, 0x00b4d8);
    this.planet1.position.set(3.8, 1.2, -10);
    this.group.add(this.planet1);

    // Zone 2: Command Pulse Planet (Ryan)
    this.planet2 = this.createPulsePlanet(0x00b4d8, 0x64ffda);
    this.planet2.position.set(-3.8, -1.2, -25);
    this.group.add(this.planet2);

    // Zone 3: Luminous Cyber Mesh Planet (Duika)
    this.planet3 = this.createCyberPlanet(0xf8fafc, 0x64ffda);
    this.planet3.position.set(11.2, 5.0, -40);
    this.group.add(this.planet3);

    

    // FINALE: Fiery/Cyber Black Hole (Shifted Right)
    this.blackHoleGroup = new THREE.Group();
    this.blackHoleGroup.position.set(4.0, -0.6, -42.3);
    
    this.createBlackHole();
    this.group.add(this.blackHoleGroup);
  }

  // ── Zone Planets ──
  createTechPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), new THREE.MeshBasicMaterial({ color: 0x071126 })));
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 2), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.4 }));
    group.add(shell);
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.4, 32), new THREE.MeshBasicMaterial({ color: secondaryColor, side: THREE.DoubleSide, transparent: true, opacity: 0.35, wireframe: true }));
    ring.rotation.x = Math.PI / 3;
    group.add(ring);
    group.userData = { shell, ring };
    return group;
  }

  createPulsePlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 32), new THREE.MeshBasicMaterial({ color: 0x050c1e })));
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.04, 16, 100), new THREE.MeshBasicMaterial({ color: primaryColor, transparent: true, opacity: 0.6 }));
    ring1.rotation.x = Math.PI / 2.5;
    group.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.03, 16, 100), new THREE.MeshBasicMaterial({ color: secondaryColor, transparent: true, opacity: 0.4 }));
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);
    group.userData = { ring1, ring2 };
    return group;
  }

  createCyberPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.5 }));
    group.add(mesh);
    const shield = new THREE.Mesh(new THREE.SphereGeometry(1.75, 16, 16), new THREE.MeshBasicMaterial({ color: secondaryColor, wireframe: true, transparent: true, opacity: 0.25 }));
    group.add(shield);
    group.userData = { mesh, shield };
    return group;
  }

  // ────────────────────────────────────────────
  // BLACK HOLE — Particle-based, reference-matched
  // ────────────────────────────────────────────
  createBlackHole() {
    const DISK_PARTICLES = 12000;

    // 1. OLED Event Horizon — pitch black core, high renderOrder to occlude everything
    this.eventHorizon = new THREE.Mesh(
      new THREE.SphereGeometry(1.8, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    this.eventHorizon.renderOrder = 20;
    this.blackHoleGroup.add(this.eventHorizon);

    // 2. Soft Volumetric Photon Edge Glow — layered transparent spheres
    // Replaces the Torus rings that caused the "sword" artifact when viewed from angles.
    // Layering approach: 3 shells from 1.82 -> 2.1, each with AdditiveBlending.
    // Together they simulate the bright edge-concentrated glow of a photon sphere.
    const glowLayers = [
      { radius: 1.82, color: 0xffffff, opacity: 0.18 }, // innermost — white-hot edge
      { radius: 1.92, color: 0x64ffda, opacity: 0.10 }, // mid — teal halo
      { radius: 2.10, color: 0x00b4d8, opacity: 0.05 }, // outer — diffuse cyan/blue bloom
    ];
    glowLayers.forEach(layer => {
      const gMesh = new THREE.Mesh(
        new THREE.SphereGeometry(layer.radius, 32, 32),
        new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: layer.opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.BackSide // Render inside-out so glow wraps around the event horizon
        })
      );
      gMesh.renderOrder = 5; // Below event horizon (renderOrder: 20)
      this.blackHoleGroup.add(gMesh);
    });
    // Store reference to inner glow for animation shimmer
    this.innerGlowMat = this.blackHoleGroup.children[this.blackHoleGroup.children.length - 3].material;

    // 4. PARTICLE-BASED ACCRETION DISK
    // Particles are placed in a FLAT XZ plane. The disk group is then tilted.
    const diskPositions = new Float32Array(DISK_PARTICLES * 3);
    const diskColors = new Float32Array(DISK_PARTICLES * 3);
    const colorWhite = new THREE.Color(0xffffff);
    const colorTeal = new THREE.Color(0x64ffda);
    const colorCyan = new THREE.Color(0x22d3ee);
    const colorBlue = new THREE.Color(0x00b4d8);

    for (let i = 0; i < DISK_PARTICLES; i++) {
      const rawR = Math.random();
      const radius = 2.0 + rawR * rawR * 7.5;
      const angle = Math.random() * Math.PI * 2;

      // Flat XZ disk with very slight Y scatter
      const verticalSpread = (1.0 - rawR * 0.7) * 0.3;

      diskPositions[i * 3]     = Math.cos(angle) * radius;
      diskPositions[i * 3 + 1] = (Math.random() - 0.5) * verticalSpread;
      diskPositions[i * 3 + 2] = Math.sin(angle) * radius;

      // Teal/Cyan/Blue Color Gradient
      const normDist = rawR;
      let c;
      if (normDist < 0.15) {
        c = colorWhite.clone().lerp(colorTeal, normDist / 0.15);
      } else if (normDist < 0.5) {
        c = colorTeal.clone().lerp(colorCyan, (normDist - 0.15) / 0.35);
      } else {
        c = colorCyan.clone().lerp(colorBlue, (normDist - 0.5) / 0.5);
      }
      diskColors[i * 3] = c.r;
      diskColors[i * 3 + 1] = c.g;
      diskColors[i * 3 + 2] = c.b;
    }

    const diskGeo = new THREE.BufferGeometry();
    diskGeo.setAttribute('position', new THREE.BufferAttribute(diskPositions, 3));
    diskGeo.setAttribute('color', new THREE.BufferAttribute(diskColors, 3));

    const diskMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // Wrap in a group so we can tilt the disk then spin it on its LOCAL Y
    this.diskGroup = new THREE.Group();
    this.diskGroup.rotation.x = Math.PI * 0.12; // Slight tilt to see disk from above
    this.accretionDisk = new THREE.Points(diskGeo, diskMat);
    this.diskGroup.add(this.accretionDisk);
    this.blackHoleGroup.add(this.diskGroup);

    // 5. Gravitational Lensing Ring
    const lensGeo = new THREE.TorusGeometry(2.1, 0.025, 16, 128);
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x64ffda, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending });
    this.lensingRing = new THREE.Mesh(lensGeo, lensMat);
    // Tilted perpendicular to the disk so it arcs over the top
    this.lensingRing.rotation.z = Math.PI * 0.15;
    this.blackHoleGroup.add(this.lensingRing);

    // 6. Second lensing ring (wider, subtler)
    const lens2Geo = new THREE.TorusGeometry(2.5, 0.02, 16, 128);
    const lens2Mat = new THREE.MeshBasicMaterial({ color: 0x00b4d8, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending });
    this.lensingRing2 = new THREE.Mesh(lens2Geo, lens2Mat);
    this.lensingRing2.rotation.z = Math.PI * 0.12;
    this.blackHoleGroup.add(this.lensingRing2);

    // 7. Soft bloom glow
    this.bloomGlow = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x64ffda, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending })
    );
    this.blackHoleGroup.add(this.bloomGlow);
  }

  update(progress) {
    const time = Date.now() * 0.0015;

    // Rotate Zone Planets
    if (this.planet1) {
      this.planet1.rotation.y = time * 0.2;
      this.planet1.userData.shell.rotation.x = time * 0.3;
      this.planet1.userData.ring.rotation.z = time * 0.15;
    }
    if (this.planet2) {
      this.planet2.rotation.y = -time * 0.25;
      this.planet2.userData.ring1.rotation.z = time * 0.4;
      this.planet2.userData.ring2.rotation.x = time * 0.3;
    }
    if (this.planet3) {
      this.planet3.userData.mesh.rotation.x = time * 0.35;
      this.planet3.userData.mesh.rotation.y = time * 0.45;
      this.planet3.userData.shield.rotation.z = -time * 0.2;
    }

    // ── Black Hole Animation ──
    // Spin the disk group on its LOCAL Y axis (correct orbital rotation)
    if (this.diskGroup) {
      this.diskGroup.rotation.y = time * 0.4;
    }

    // Lensing rings gentle wobble
    if (this.lensingRing) {
      this.lensingRing.rotation.y = time * 0.2;
    }
    if (this.lensingRing2) {
      this.lensingRing2.rotation.y = -time * 0.15;
    }

    // Inner glow shimmer — subtle pulsation like a real event horizon
    if (this.innerGlowMat) {
      this.innerGlowMat.opacity = 0.15 + Math.sin(time * 1.8) * 0.06;
    }

    // Scale up Black Hole as progress reaches finale
    const bhFactor = Math.max(0, Math.min((progress - 0.65) * 3, 1.0));
    this.blackHoleGroup.scale.setScalar(bhFactor);
  }
}
