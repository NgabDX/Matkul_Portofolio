import * as THREE from 'three';

export class Planets {
  constructor() {
    this.group = new THREE.Group();
    
    // ── SECTION 01: HERO & BIO PLANETS ──
    // Planet 1: Tech Data Core
    this.planet1 = this.createTechPlanet(0x00f2fe, 0x4facfe);
    this.planet1.position.set(3.8, 1.2, -10);
    this.group.add(this.planet1);

    // Planet 4: Bio Satellite Moon (Left Upper Hero)
    this.planetHeroMoon = this.createHeroMoon(0x64ffda, 0x00b4d8);
    this.planetHeroMoon.position.set(-5.2, 2.8, -4);
    this.group.add(this.planetHeroMoon);

    // ── SECTION 02: SKILLS PLANETS ──
    // Planet 2: Command Pulse Ringed Planet
    this.planet2 = this.createPulsePlanet(0x4facfe, 0x00f2fe);
    this.planet2.position.set(-3.8, -1.2, -25);
    this.group.add(this.planet2);

    // Planet 5: Skill Crystal Core (Right Lower Skills)
    this.planetSkills = this.createSkillCrystalPlanet(0x64ffda, 0x4facfe);
    this.planetSkills.position.set(4.8, -2.5, -16);
    this.group.add(this.planetSkills);

    // ── SECTION 03: PROJECTS PLANETS ──
    // Planet 6: Project Geodesic Cyber Planet (Left Upper Projects)
    this.planetProjects = this.createProjectGeodesicPlanet(0x00f2fe, 0x64ffda);
    this.planetProjects.position.set(-5.5, 3.2, -32);
    this.group.add(this.planetProjects);

    // Planet 7: Project Companion Satellite (Right Projects)
    this.planetProjectsMoon = this.createHeroMoon(0x00b4d8, 0x64ffda);
    this.planetProjectsMoon.position.set(5.2, 1.5, -34);
    this.group.add(this.planetProjectsMoon);

    // ── SECTION 04: TIMELINE PLANETS ──
    // Planet 3: Luminous Cyber Mesh Planet (Right Upper Timeline)
    this.planet3 = this.createCyberPlanet(0xf8fafc, 0x00f2fe);
    this.planet3.position.set(11.2, 5.0, -40);
    this.group.add(this.planet3);

    // Planet 8: Timeline Prism Core (Left Lower Timeline)
    this.planetTimeline = this.createTimelinePrismPlanet(0x64ffda, 0x00f2fe);
    this.planetTimeline.position.set(-6.2, -2.8, -42);
    this.group.add(this.planetTimeline);

    // ── FINALE: BLACK HOLE GROUP ──
    this.blackHoleGroup = new THREE.Group();
    this.blackHoleGroup.position.set(4.0, -0.6, -42.3);
    
    this.createBlackHole();
    this.group.add(this.blackHoleGroup);
  }

  // ── PLANET CREATORS ──

  // 1. Tech Planet
  createTechPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), new THREE.MeshBasicMaterial({ color: 0x071126 })));
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 2), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.45 }));
    group.add(shell);
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.4, 32), new THREE.MeshBasicMaterial({ color: secondaryColor, side: THREE.DoubleSide, transparent: true, opacity: 0.35, wireframe: true }));
    ring.rotation.x = Math.PI / 3;
    group.add(ring);
    group.userData = { shell, ring };
    return group;
  }

  // 2. Hero Satellite Moon
  createHeroMoon(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 24), new THREE.MeshBasicMaterial({ color: 0x0a1628 })));
    const grid = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 1), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.5 }));
    group.add(grid);
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.02, 16, 64), new THREE.MeshBasicMaterial({ color: secondaryColor, transparent: true, opacity: 0.6 }));
    orbit.rotation.x = Math.PI / 3;
    group.add(orbit);
    group.userData = { grid, orbit };
    return group;
  }

  // 3. Pulse Planet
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

  // 4. Skill Crystal Core Planet
  createSkillCrystalPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.2, 0), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.6 }));
    group.add(core);
    const outerShell = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 1), new THREE.MeshBasicMaterial({ color: secondaryColor, wireframe: true, transparent: true, opacity: 0.3 }));
    group.add(outerShell);
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 32), new THREE.MeshBasicMaterial({ color: primaryColor, side: THREE.DoubleSide, transparent: true, opacity: 0.35, wireframe: true }));
    ring.rotation.x = Math.PI / 2.2;
    group.add(ring);
    group.userData = { core, outerShell, ring };
    return group;
  }

  // 5. Project Geodesic Planet
  createProjectGeodesicPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), new THREE.MeshBasicMaterial({ color: 0x071329 })));
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 2), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.5 }));
    group.add(mesh);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.035, 16, 80), new THREE.MeshBasicMaterial({ color: secondaryColor, transparent: true, opacity: 0.55 }));
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.025, 16, 80), new THREE.MeshBasicMaterial({ color: primaryColor, transparent: true, opacity: 0.35 }));
    ring2.rotation.z = Math.PI / 4;
    group.add(ring2);
    group.userData = { mesh, ring1, ring2 };
    return group;
  }

  // 6. Cyber Mesh Planet
  createCyberPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.5 }));
    group.add(mesh);
    const shield = new THREE.Mesh(new THREE.SphereGeometry(1.75, 16, 16), new THREE.MeshBasicMaterial({ color: secondaryColor, wireframe: true, transparent: true, opacity: 0.25 }));
    group.add(shield);
    group.userData = { mesh, shield };
    return group;
  }

  // 7. Timeline Prism Planet
  createTimelinePrismPlanet(primaryColor, secondaryColor) {
    const group = new THREE.Group();
    const core = new THREE.Mesh(new THREE.TetrahedronGeometry(1.3, 1), new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true, transparent: true, opacity: 0.6 }));
    group.add(core);
    const outer = new THREE.Mesh(new THREE.SphereGeometry(1.65, 16, 16), new THREE.MeshBasicMaterial({ color: secondaryColor, wireframe: true, transparent: true, opacity: 0.3 }));
    group.add(outer);
    group.userData = { core, outer };
    return group;
  }

  // ────────────────────────────────────────────
  // BLACK HOLE (OLED Event Horizon + Accretion Disk)
  // ────────────────────────────────────────────
  createBlackHole() {
    const DISK_PARTICLES = 12000;

    this.eventHorizon = new THREE.Mesh(
      new THREE.SphereGeometry(1.8, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    this.eventHorizon.renderOrder = 20;
    this.blackHoleGroup.add(this.eventHorizon);

    const glowLayers = [
      { radius: 1.82, color: 0xffffff, opacity: 0.18 },
      { radius: 1.92, color: 0x64ffda, opacity: 0.10 },
      { radius: 2.10, color: 0x00b4d8, opacity: 0.05 },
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
          side: THREE.BackSide
        })
      );
      gMesh.renderOrder = 5;
      this.blackHoleGroup.add(gMesh);
    });
    this.innerGlowMat = this.blackHoleGroup.children[this.blackHoleGroup.children.length - 3].material;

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
      const verticalSpread = (1.0 - rawR * 0.7) * 0.3;

      diskPositions[i * 3]     = Math.cos(angle) * radius;
      diskPositions[i * 3 + 1] = (Math.random() - 0.5) * verticalSpread;
      diskPositions[i * 3 + 2] = Math.sin(angle) * radius;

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

    this.diskGroup = new THREE.Group();
    this.diskGroup.rotation.x = Math.PI * 0.12;
    this.accretionDisk = new THREE.Points(diskGeo, diskMat);
    this.diskGroup.add(this.accretionDisk);
    this.blackHoleGroup.add(this.diskGroup);

    const lensGeo = new THREE.TorusGeometry(2.1, 0.025, 16, 128);
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x64ffda, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending });
    this.lensingRing = new THREE.Mesh(lensGeo, lensMat);
    this.lensingRing.rotation.z = Math.PI * 0.15;
    this.blackHoleGroup.add(this.lensingRing);

    const lens2Geo = new THREE.TorusGeometry(2.5, 0.02, 16, 128);
    const lens2Mat = new THREE.MeshBasicMaterial({ color: 0x00b4d8, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending });
    this.lensingRing2 = new THREE.Mesh(lens2Geo, lens2Mat);
    this.lensingRing2.rotation.z = Math.PI * 0.12;
    this.blackHoleGroup.add(this.lensingRing2);

    this.bloomGlow = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x64ffda, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending })
    );
    this.blackHoleGroup.add(this.bloomGlow);
  }

  update(progress) {
    const time = Date.now() * 0.0015;

    // Rotate All Zone Planets
    if (this.planet1) {
      this.planet1.rotation.y = time * 0.2;
      this.planet1.userData.shell.rotation.x = time * 0.3;
      this.planet1.userData.ring.rotation.z = time * 0.15;
    }
    if (this.planetHeroMoon) {
      this.planetHeroMoon.rotation.y = -time * 0.25;
      this.planetHeroMoon.userData.grid.rotation.x = time * 0.2;
      this.planetHeroMoon.userData.orbit.rotation.z = time * 0.3;
    }
    if (this.planet2) {
      this.planet2.rotation.y = -time * 0.25;
      this.planet2.userData.ring1.rotation.z = time * 0.4;
      this.planet2.userData.ring2.rotation.x = time * 0.3;
    }
    if (this.planetSkills) {
      this.planetSkills.rotation.y = time * 0.3;
      this.planetSkills.userData.core.rotation.x = time * 0.4;
      this.planetSkills.userData.outerShell.rotation.z = -time * 0.25;
    }
    if (this.planetProjects) {
      this.planetProjects.rotation.y = -time * 0.2;
      this.planetProjects.userData.mesh.rotation.x = time * 0.35;
      this.planetProjects.userData.ring1.rotation.z = time * 0.25;
    }
    if (this.planetProjectsMoon) {
      this.planetProjectsMoon.rotation.y = time * 0.35;
      this.planetProjectsMoon.userData.grid.rotation.z = time * 0.25;
    }
    if (this.planet3) {
      this.planet3.userData.mesh.rotation.x = time * 0.35;
      this.planet3.userData.mesh.rotation.y = time * 0.45;
      this.planet3.userData.shield.rotation.z = -time * 0.2;
    }
    if (this.planetTimeline) {
      this.planetTimeline.rotation.y = time * 0.25;
      this.planetTimeline.userData.core.rotation.x = time * 0.4;
      this.planetTimeline.userData.outer.rotation.z = -time * 0.3;
    }

    // Black Hole Animation
    if (this.diskGroup) {
      this.diskGroup.rotation.y = time * 0.4;
    }
    if (this.lensingRing) {
      this.lensingRing.rotation.y = time * 0.2;
    }
    if (this.lensingRing2) {
      this.lensingRing2.rotation.y = -time * 0.15;
    }
    if (this.innerGlowMat) {
      this.innerGlowMat.opacity = 0.15 + Math.sin(time * 1.8) * 0.06;
    }

    const bhFactor = Math.max(0, Math.min((progress - 0.65) * 3, 1.0));
    this.blackHoleGroup.scale.setScalar(bhFactor);
  }
}
