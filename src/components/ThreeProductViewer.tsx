import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface ThreeProductViewerProps {
  primaryColor: string;
  accentColor: string;
  productName: string;
  category: string;
  labelImageUrl?: string;
}

export default function ThreeProductViewer({
  primaryColor,
  accentColor,
  productName,
  category,
  labelImageUrl
}: ThreeProductViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [zoomFactor, setZoomFactor] = useState(1);
  const rotationRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const objectRef = useRef<THREE.Group | null>(null);

  // Reset rotation helper
  const handleReset = () => {
    if (objectRef.current) {
      objectRef.current.rotation.set(0, 0, 0);
      rotationRef.current = { x: 0, y: 0 };
    }
    setZoomFactor(1);
  };

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth || 300;
    const height = mountRef.current.clientHeight || 300;

    // Create scene, camera, renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FDFBF7'); // luxury warm cream

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    mountRef.current.appendChild(renderer.domElement);

    // Load the admin-configured custom 3D label image (if any) as a texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.crossOrigin = 'anonymous';
    let labelTexture: THREE.Texture | null = null;
    if (labelImageUrl) {
      labelTexture = textureLoader.load(labelImageUrl);
      labelTexture.colorSpace = THREE.SRGBColorSpace;
    }

    // Dynamic light rigs
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.0);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const backLight = new THREE.DirectionalLight(new THREE.Color(accentColor), 0.8);
    backLight.position.set(-5, -3, -2);
    scene.add(backLight);

    // Group to hold the custom product model
    const productGroup = new THREE.Group();

    // Declare all conditional variables in the outer useEffect scope for reliable garbage collection/cleanup
    let bottleGeom: THREE.CylinderGeometry | null = null;
    let bottleMat: THREE.MeshPhysicalMaterial | null = null;
    let capGeom: THREE.CylinderGeometry | null = null;
    let capMat: THREE.MeshStandardMaterial | null = null;
    let bulbGeom: THREE.SphereGeometry | null = null;
    let bulbMat: THREE.MeshStandardMaterial | null = null;
    let labelGeom: THREE.CylinderGeometry | null = null;
    let labelMat: THREE.MeshStandardMaterial | null = null;
    let jarGeom: THREE.CylinderGeometry | null = null;
    let jarMat: THREE.MeshPhysicalMaterial | null = null;
    let lidGeom: THREE.CylinderGeometry | null = null;
    let lidMat: THREE.MeshStandardMaterial | null = null;
    let bodyGeom: THREE.CylinderGeometry | null = null;
    let bodyMat: THREE.MeshPhysicalMaterial | null = null;
    let neckGeom: THREE.CylinderGeometry | null = null;

    // Design a beautiful custom 3D mesh model based on category
    if (category === 'skin-care' || category === 'hair-care') {
      // Sleek dropper bottle
      bottleGeom = new THREE.CylinderGeometry(0.5, 0.5, 1.6, 32);
      bottleMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(primaryColor),
        roughness: 0.1,
        metalness: 0.1,
        transmission: 0.5,
        ior: 1.5,
        thickness: 0.5,
        transparent: true,
        opacity: 0.9,
        clearcoat: 1.0
      });
      const bottleMesh = new THREE.Mesh(bottleGeom, bottleMat);
      bottleMesh.position.y = -0.1;
      productGroup.add(bottleMesh);

      // Dropper gold cap
      capGeom = new THREE.CylinderGeometry(0.28, 0.28, 0.35, 32);
      capMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentColor),
        metalness: 0.9,
        roughness: 0.2
      });
      const capMesh = new THREE.Mesh(capGeom, capMat);
      capMesh.position.y = 0.85;
      productGroup.add(capMesh);

      // Squeeze bulb (rubber top)
      bulbGeom = new THREE.SphereGeometry(0.2, 32, 16);
      bulbGeom.scale(1, 1.3, 1);
      bulbMat = new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: 0.8,
        metalness: 0.1
      });
      const bulbMesh = new THREE.Mesh(bulbGeom, bulbMat);
      bulbMesh.position.y = 1.15;
      productGroup.add(bulbMesh);

      // Label
      labelGeom = new THREE.CylinderGeometry(0.51, 0.51, 0.8, 32, 1, true, -Math.PI / 2, Math.PI);
      labelMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: labelTexture,
        roughness: 0.9,
        side: THREE.DoubleSide
      });
      const labelMesh = new THREE.Mesh(labelGeom, labelMat);
      labelMesh.position.y = -0.1;
      productGroup.add(labelMesh);
    } else if (category === 'healthy-foods' || category === 'weight-gain' || category === 'supplements') {
      // Luxury Wide Jar
      jarGeom = new THREE.CylinderGeometry(0.7, 0.7, 1.2, 32);
      jarMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(primaryColor),
        roughness: 0.15,
        metalness: 0.0,
        transmission: 0.4,
        ior: 1.45,
        transparent: true,
        opacity: 0.85,
        clearcoat: 0.8
      });
      const jarMesh = new THREE.Mesh(jarGeom, jarMat);
      jarMesh.position.y = -0.1;
      productGroup.add(jarMesh);

      // Gold Metallic Lid
      lidGeom = new THREE.CylinderGeometry(0.74, 0.74, 0.2, 32);
      lidMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentColor),
        metalness: 0.95,
        roughness: 0.1
      });
      const lidMesh = new THREE.Mesh(lidGeom, lidMat);
      lidMesh.position.y = 0.6;
      productGroup.add(lidMesh);

      // Labels around the jar
      labelGeom = new THREE.CylinderGeometry(0.71, 0.71, 0.7, 32, 1, true, -Math.PI / 2, Math.PI);
      labelMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: labelTexture,
        roughness: 0.8,
        side: THREE.DoubleSide
      });
      const labelMesh = new THREE.Mesh(labelGeom, labelMat);
      labelMesh.position.y = -0.1;
      productGroup.add(labelMesh);
    } else {
      // Classic apothecary tablet vial/bottle
      bodyGeom = new THREE.CylinderGeometry(0.6, 0.6, 1.4, 32);
      bodyMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(primaryColor),
        transmission: 0.7,
        roughness: 0.2,
        clearcoat: 0.9
      });
      const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
      bodyMesh.position.y = -0.1;
      productGroup.add(bodyMesh);

      neckGeom = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
      const neckMesh = new THREE.Mesh(neckGeom, bodyMat);
      neckMesh.position.y = 0.75;
      productGroup.add(neckMesh);

      capGeom = new THREE.CylinderGeometry(0.45, 0.45, 0.15, 32);
      capMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentColor),
        metalness: 0.9,
        roughness: 0.1
      });
      const capMesh = new THREE.Mesh(capGeom, capMat);
      capMesh.position.y = 0.92;
      productGroup.add(capMesh);

      labelGeom = new THREE.CylinderGeometry(0.61, 0.61, 0.8, 32, 1, true, -Math.PI / 2, Math.PI * 1.2);
      labelMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: labelTexture,
        roughness: 0.9,
        side: THREE.DoubleSide
      });
      const labelMesh = new THREE.Mesh(labelGeom, labelMat);
      labelMesh.position.y = -0.1;
      productGroup.add(labelMesh);
    }

    scene.add(productGroup);
    objectRef.current = productGroup;

    // Small rotating base platform
    const platformGeom = new THREE.CylinderGeometry(1.1, 1.15, 0.15, 32);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.1
    });
    const platformMesh = new THREE.Mesh(platformGeom, platformMat);
    platformMesh.position.y = -1.0;
    scene.add(platformMesh);

    // 3D background subtle dust ring
    const ringGeom = new THREE.RingGeometry(1.4, 1.42, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor), side: THREE.DoubleSide, transparent: true, opacity: 0.3 });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -0.99;
    scene.add(ringMesh);

    // Drag-to-rotate events
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !productGroup) return;

      const deltaMove = {
        x: e.clientX - previousMousePositionRef.current.x,
        y: e.clientY - previousMousePositionRef.current.y
      };

      productGroup.rotation.y += deltaMove.x * 0.007;
      productGroup.rotation.x += deltaMove.y * 0.007;

      // Limit pitch (up/down) so model doesn't flip completely
      productGroup.rotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, productGroup.rotation.x));

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Touch events for mobile support
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !productGroup || e.touches.length !== 1) return;

      const deltaMove = {
        x: e.touches[0].clientX - previousMousePositionRef.current.x,
        y: e.touches[0].clientY - previousMousePositionRef.current.y
      };

      productGroup.rotation.y += deltaMove.x * 0.008;
      productGroup.rotation.x += deltaMove.y * 0.008;

      productGroup.rotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, productGroup.rotation.x));

      previousMousePositionRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
    };

    const mountNode = mountRef.current;
    mountNode.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    mountNode.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleMouseUp);

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Slower automatic spin only when NOT user dragging
      if (!isDraggingRef.current && productGroup) {
        productGroup.rotation.y += 0.004;
        productGroup.position.y = Math.sin(clock.getElapsedTime() * 1.5) * 0.05;
      }

      // Smooth camera zoom
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 / zoomFactor, 0.1);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      mountNode.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      mountNode.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);

      window.removeEventListener('resize', handleResize);

      if (mountNode && renderer.domElement) {
        mountNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      bottleGeom?.dispose();
      bottleMat?.dispose();
      capGeom?.dispose();
      capMat?.dispose();
      bulbGeom?.dispose();
      bulbMat?.dispose();
      labelGeom?.dispose();
      labelMat?.dispose();
      jarGeom?.dispose();
      jarMat?.dispose();
      lidGeom?.dispose();
      lidMat?.dispose();
      platformGeom.dispose();
      platformMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
    };
  }, [primaryColor, accentColor, category, zoomFactor, labelImageUrl]);

  return (
    <div className="relative w-full h-[320px] bg-amber-50/10 rounded-2xl overflow-hidden border border-stone-200 shadow-inner flex flex-col justify-end">
      {/* 3D Container viewport */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating 360 label */}
      <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest text-stone-600 border border-stone-200 pointer-events-none select-none">
        360° Studio Active
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-3 right-3 flex items-center space-x-2 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-stone-200 shadow-sm">
        <button
          onClick={() => setZoomFactor((z) => Math.min(z + 0.25, 1.75))}
          title="Zoom In"
          className="p-1 hover:bg-stone-100 rounded-full text-stone-600 transition"
        >
          <ZoomIn size={15} />
        </button>
        <button
          onClick={() => setZoomFactor((z) => Math.max(z - 0.25, 0.75))}
          title="Zoom Out"
          className="p-1 hover:bg-stone-100 rounded-full text-stone-600 transition"
        >
          <ZoomOut size={15} />
        </button>
        <div className="h-4 w-px bg-stone-200" />
        <button
          onClick={handleReset}
          title="Reset View"
          className="p-1 hover:bg-stone-100 rounded-full text-stone-600 transition"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      <div className="absolute bottom-3 left-3 pointer-events-none text-[11px] font-sans text-stone-400 font-medium bg-white/50 px-2 py-0.5 rounded-full backdrop-blur-xs">
        Drag to spin & explore
      </div>
    </div>
  );
}
