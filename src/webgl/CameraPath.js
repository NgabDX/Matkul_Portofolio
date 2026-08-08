import * as THREE from 'three';

export class CameraPath {
  constructor() {
    this.curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 10),
      new THREE.Vector3(5, 2, 0),
      new THREE.Vector3(-5, -2, -10),
      new THREE.Vector3(0, 0, -20),
      new THREE.Vector3(3, -3, -30),
      new THREE.Vector3(-2, 2, -38),
      new THREE.Vector3(0, 0, -28), // Core 'Q' / Black Hole camera distance (zoomed out to ~24 units from Z=-52)
    ]);

    this.logoTarget = new THREE.Vector3(0, -0.6, -52);
  }

  updateCamera(camera, progress, orbitOffset = { x: 0, y: 0 }) {
    const p = Math.max(0, Math.min(progress, 0.999));
    
    // Base position along CatmullRom curve
    const position = this.curve.getPointAt(p);
    camera.position.copy(position);

    if (p > 0.75) {
      // Transition lookAt target to the Black Hole / Logo center
      const t = (p - 0.75) * 4;
      const aheadPoint = this.curve.getPointAt(Math.min(p + 0.05, 0.999));
      const target = aheadPoint.lerp(this.logoTarget, t);
      
      // Interactive 360° Orbit offset around Black Hole center when dragging
      if (Math.abs(orbitOffset.x) > 0.001 || Math.abs(orbitOffset.y) > 0.001) {
        const radius = 24; // Radius from black hole center (zoomed out for full view)
        const angleX = orbitOffset.x * 2.5;
        const angleY = orbitOffset.y * 1.5;

        camera.position.x = this.logoTarget.x + Math.sin(angleX) * Math.cos(angleY) * radius;
        camera.position.y = this.logoTarget.y + Math.sin(angleY) * radius;
        camera.position.z = this.logoTarget.z + Math.cos(angleX) * Math.cos(angleY) * radius;
      }

      camera.lookAt(target);
    } else {
      const lookAtPoint = this.curve.getPointAt(Math.min(p + 0.05, 1.0));
      camera.lookAt(lookAtPoint);
    }
  }
}
