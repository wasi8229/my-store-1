import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GlobalBackground3DProps {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  darkMode: boolean;
}

/**
 * Site-wide animated 3D backdrop.
 * Renders behind EVERY section of the page (fixed, full-viewport) so the
 * whole site feels three-dimensional, not just the hero.
 * - Softly glowing floating glass orbs that drift and rotate slowly
 * - A gentle field of glowing dust particles
 * - Subtle scroll-based parallax so depth is felt while browsing
 * - Very light on performance: low poly counts, no shadows
 */
export default function GlobalBackground3D({
  primaryColor,
  secondaryColor,
  accentColor,
  darkMode
}: GlobalBackground3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef({ y: 0, targetY: 0 });
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    containerRef.current.appendChild(renderer.domElement);

    // Ambient + a soft key light so the glass orbs pick up highlights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(4, 6, 6);
    scene.add(key);

    const accent = new THREE.PointLight(new THREE.Color(accentColor), 3, 30);
    accent.position.set(-4, 2, 4);
    scene.add(accent);

    // ---- Floating glass orbs, spread across the whole scroll depth ----
    const orbGroup = new THREE.Group();
    const orbColors = [primaryColor, secondaryColor, accentColor];
    const orbCount = 9;
    const orbs: { mesh: THREE.Mesh; speed: number; radius: number; angle: number; baseY: number }[] = [];
    const disposables: { dispose: () => void }[] = [];

    for (let i = 0; i < orbCount; i++) {
      const size = 0.4 + Math.random() * 0.9;
      const geom = new THREE.IcosahedronGeometry(size, 2);
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(orbColors[i % orbColors.length]),
        transparent: true,
        opacity: 0.22,
        roughness: 0.15,
        metalness: 0.05,
        transmission: 0.85,
        ior: 1.4,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(geom, mat);
      const spreadX = (Math.random() - 0.5) * 16;
      const spreadY = -Math.random() * 60; // spread down the whole scrollable page
      const spreadZ = -Math.random() * 6 - 1;
      mesh.position.set(spreadX, spreadY, spreadZ);
      orbGroup.add(mesh);
      disposables.push(geom, mat);
      orbs.push({
        mesh,
        speed: 0.1 + Math.random() * 0.25,
        radius: 0.6 + Math.random() * 1.2,
        angle: Math.random() * Math.PI * 2,
        baseY: spreadY
      });
    }
    scene.add(orbGroup);

    // ---- Ambient drifting particle dust field ----
    const particleCount = 220;
    const particlesGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = -Math.random() * 70;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentColor),
      size: 0.045,
      transparent: true,
      opacity: darkMode ? 0.5 : 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particleSystem = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particleSystem);
    disposables.push(particlesGeom, particlesMat);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const handleScroll = () => {
      scrollRef.current.targetY = window.scrollY;
    };
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth scroll-driven camera dolly through the 3D scene
      scrollRef.current.y += (scrollRef.current.targetY - scrollRef.current.y) * 0.06;
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      camera.position.y = -scrollRef.current.y * 0.012 + mouseRef.current.y * 0.3;
      camera.position.x = mouseRef.current.x * 0.5;
      camera.lookAt(camera.position.x * 0.2, camera.position.y - 2, 0);

      orbs.forEach((o, i) => {
        o.angle += 0.002 * o.speed;
        o.mesh.position.x += Math.sin(elapsed * 0.2 + i) * 0.0015;
        o.mesh.rotation.x = elapsed * 0.05 * o.speed;
        o.mesh.rotation.y = elapsed * 0.08 * o.speed;
        o.mesh.position.y = o.baseY + Math.sin(elapsed * o.speed + i) * o.radius * 0.3;
      });

      particleSystem.rotation.y = elapsed * 0.01;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      disposables.forEach((d) => d.dispose());
    };
  }, [primaryColor, secondaryColor, accentColor, darkMode]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden"
      aria-hidden="true"
      id="global-3d-background"
    />
  );
}
