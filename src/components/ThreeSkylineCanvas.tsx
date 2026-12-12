import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ThreeSkylineCanvasProps {
  weekly16: number[];
  theme: "light" | "dark";
  activeDiscipline: "ai" | "xr" | "game" | null;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function ThreeSkylineCanvas({
  weekly16,
  theme,
  activeDiscipline,
  pointerRef,
  scrollProgressRef,
  reducedMotion,
}: ThreeSkylineCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const themeRef = useRef(theme);
  const discRef = useRef(activeDiscipline);

  themeRef.current = theme;
  discRef.current = activeDiscipline;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(1.6, 3.4, 11.4);
    camera.lookAt(0.3, 0.7, 0);

    // Crisp studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd93829, 0.45);
    rimLight.position.set(-7, 4, -5);
    scene.add(rimLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Architectural drafting floor grid
    const gridHelper = new THREE.GridHelper(18, 18, 0xbdb6a7, 0xd8d2c5);
    gridHelper.position.set(0, -0.8, 0);
    worldGroup.add(gridHelper);

    // Build real 16-week contribution skyline as 3D isometric towers
    const skylineGroup = new THREE.Group();
    skylineGroup.position.set(0.1, -0.8, -0.6);
    worldGroup.add(skylineGroup);

    const peak = Math.max(...weekly16, 1);
    const peakIdx = weekly16.indexOf(Math.max(...weekly16));
    const sqrtPeak = Math.sqrt(peak);

    const towerMeshes: THREE.Mesh[] = [];
    const edgeLines: THREE.LineSegments[] = [];
    let peakTowerMat: THREE.MeshStandardMaterial | null = null;
    const baseTowerMat = new THREE.MeshStandardMaterial({
      color: 0xe2dcd0,
      roughness: 0.78,
      metalness: 0.05,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xb8b0a1,
      transparent: true,
      opacity: 0.75,
    });

    const spacing = 0.72;
    const startX = -((weekly16.length - 1) * spacing) / 2;

    weekly16.forEach((val, idx) => {
      const h = val <= 0 ? 0.22 : 0.35 + (Math.sqrt(val) / sqrtPeak) * 2.55;
      const geo = new THREE.BoxGeometry(0.5, h, 0.5);
      const isPeak = idx === peakIdx && val > 0;
      const mat = isPeak
        ? new THREE.MeshStandardMaterial({
            color: 0xd93829,
            roughness: 0.45,
            metalness: 0.08,
          })
        : baseTowerMat;

      if (isPeak) peakTowerMat = mat;

      const mesh = new THREE.Mesh(geo, mat);
      const x = startX + idx * spacing;
      const z = (idx % 2 === 0 ? 0.12 : -0.18);
      mesh.position.set(x, h / 2, z);
      skylineGroup.add(mesh);
      towerMeshes.push(mesh);

      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, edgeMat);
      line.position.copy(mesh.position);
      skylineGroup.add(line);
      edgeLines.push(line);

      if (isPeak) {
        const spireGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.65, 8);
        const spire = new THREE.Mesh(spireGeo, mat);
        spire.position.set(x, h + 0.32, z);
        skylineGroup.add(spire);
        towerMeshes.push(spire);
      }
    });

    // Celestial Swiss Vermilion Disc + Orbiting Ring (top-right anchor)
    const sunGroup = new THREE.Group();
    sunGroup.position.set(2.9, 2.05, -2.2);
    worldGroup.add(sunGroup);

    const sunMat = new THREE.MeshStandardMaterial({
      color: 0xd93829,
      roughness: 0.38,
      metalness: 0.05,
    });
    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 32), sunMat);
    sunGroup.add(sunMesh);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x141413,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.015, 8, 48), outerRingMat);
    outerRing.rotation.x = Math.PI * 0.35;
    sunGroup.add(outerRing);

    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xfaf8f4,
      transparent: true,
      opacity: 0.72,
    });
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.012, 8, 40), innerRingMat);
    innerRing.rotation.y = Math.PI * 0.25;
    sunGroup.add(innerRing);

    // 3 Discipline Floating Geometric Polyhedra (mid-foreground parallax layer)
    const polyGroup = new THREE.Group();
    worldGroup.add(polyGroup);

    const aiPoly = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: 0x2352c4, roughness: 0.4, metalness: 0.1 })
    );
    aiPoly.position.set(-2.9, 1.35, 1.4);
    polyGroup.add(aiPoly);

    const xrPoly = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.46, 0.46),
      new THREE.MeshStandardMaterial({
        color: 0xe29e1b,
        wireframe: true,
        roughness: 0.5,
      })
    );
    xrPoly.position.set(0.65, 2.25, 1.1);
    polyGroup.add(xrPoly);

    const gamePoly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45, metalness: 0.1 })
    );
    gamePoly.position.set(3.55, 0.45, 1.6);
    polyGroup.add(gamePoly);

    const applyPalette = (mode: "light" | "dark") => {
      if (mode === "light") {
        baseTowerMat.color.setHex(0xe2dcd0);
        edgeMat.color.setHex(0xb5ae9e);
        if (peakTowerMat) peakTowerMat.color.setHex(0xd93829);
        sunMat.color.setHex(0xd93829);
        outerRingMat.color.setHex(0x141413);
        outerRingMat.opacity = 0.32;
        gridHelper.material = Array.isArray(gridHelper.material)
          ? gridHelper.material
          : new THREE.LineBasicMaterial({ color: 0xd0c9ba, transparent: true, opacity: 0.65 });
      } else {
        baseTowerMat.color.setHex(0x212531);
        edgeMat.color.setHex(0x3f455a);
        if (peakTowerMat) peakTowerMat.color.setHex(0xe84535);
        sunMat.color.setHex(0xe84535);
        outerRingMat.color.setHex(0xf2efe9);
        outerRingMat.opacity = 0.28;
        gridHelper.material = Array.isArray(gridHelper.material)
          ? gridHelper.material
          : new THREE.LineBasicMaterial({ color: 0x2a2d3a, transparent: true, opacity: 0.7 });
      }
    };

    applyPalette(themeRef.current);

    let lastTheme = themeRef.current;
    let frameId = 0;
    let smoothX = 0;
    let smoothY = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        applyPalette(lastTheme);
      }

      const t = clock.getElapsedTime();
      const targetX = reducedMotion ? 0 : pointerRef.current.x;
      const targetY = reducedMotion ? 0 : pointerRef.current.y;
      const scrollP = reducedMotion ? 0 : scrollProgressRef.current;

      smoothX += (targetX - smoothX) * 0.06;
      smoothY += (targetY - smoothY) * 0.06;

      // Multi-depth camera & layer parallax driven by both cursor AND scroll
      camera.position.x = 1.4 + smoothX * 1.45;
      camera.position.y = 3.25 - smoothY * 0.85 - scrollP * 1.35;
      camera.position.z = 11.2 - scrollP * 1.1;
      camera.lookAt(0.25 + smoothX * 0.35, 0.7 - scrollP * 0.4, 0);

      // Gentle independent parallax drift across depth layers
      skylineGroup.rotation.y = -0.18 + smoothX * 0.14;
      polyGroup.position.x = smoothX * 0.55;
      polyGroup.position.y = -smoothY * 0.35 + scrollP * 0.8;

      if (!reducedMotion) {
        outerRing.rotation.z = t * 0.22;
        innerRing.rotation.x = t * 0.34;
        aiPoly.rotation.y = t * 0.45;
        aiPoly.rotation.x = t * 0.25;
        xrPoly.rotation.y = -t * 0.38;
        xrPoly.rotation.z = t * 0.22;
        gamePoly.rotation.x = t * 0.4;
        gamePoly.rotation.y = t * 0.32;
      }

      // Discipline hover emphasis
      const d = discRef.current;
      aiPoly.scale.setScalar(d === "ai" ? 1.45 : 1);
      xrPoly.scale.setScalar(d === "xr" ? 1.45 : 1);
      gamePoly.scale.setScalar(d === "game" ? 1.45 : 1);

      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      ro.disconnect();
      towerMeshes.forEach((m) => m.geometry.dispose());
      edgeLines.forEach((l) => l.geometry.dispose());
      baseTowerMat.dispose();
      edgeMat.dispose();
      if (peakTowerMat) peakTowerMat.dispose();
      sunMesh.geometry.dispose();
      sunMat.dispose();
      outerRing.geometry.dispose();
      outerRingMat.dispose();
      innerRing.geometry.dispose();
      innerRingMat.dispose();
      aiPoly.geometry.dispose();
      (aiPoly.material as THREE.Material).dispose();
      xrPoly.geometry.dispose();
      (xrPoly.material as THREE.Material).dispose();
      gamePoly.geometry.dispose();
      (gamePoly.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, [weekly16, pointerRef, scrollProgressRef, reducedMotion]);

  if (webglFailed) {
    return null;
  }

  return <div ref={hostRef} className="hero-canvas-layer" aria-hidden="true" />;
}
