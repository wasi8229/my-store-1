import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeCanvasProps {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  enableLeaves: boolean;
  enableRotation: boolean;
  enableLights: boolean;
}

export default function ThreeCanvas({
  primaryColor,
  secondaryColor,
  accentColor,
  enableLeaves = true,
  enableRotation = true,
  enableLights = true
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = null; // transparent background so our Cream theme shines through!

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    containerRef.current.appendChild(renderer.domElement);

    // 2. Setup Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 5, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // Add a golden soft accent light
    const pointLight = new THREE.PointLight(new THREE.Color(accentColor), 2, 20);
    pointLight.position.set(-3, -2, 2);
    scene.add(pointLight);

    // 3. Create the Programmatic 3D Bottle Group
    const bottleGroup = new THREE.Group();

    // Bottle body (Cylinder)
    const bodyGeom = new THREE.CylinderGeometry(0.8, 0.8, 2.2, 32);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(primaryColor),
      transparent: true,
      opacity: 0.85,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.6, // Glass transparency
      ior: 1.5,
      side: THREE.DoubleSide,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    bottleGroup.add(bodyMesh);

    // Bottle neck
    const neckGeom = new THREE.CylinderGeometry(0.4, 0.4, 0.6, 32);
    const neckMesh = new THREE.Mesh(neckGeom, bodyMat);
    neckMesh.position.y = 1.4;
    bottleGroup.add(neckMesh);

    // Cork/Cap (Cylinder)
    const capGeom = new THREE.CylinderGeometry(0.44, 0.42, 0.4, 32);
    const capMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentColor),
      roughness: 0.6,
      metalness: 0.8
    });
    const capMesh = new THREE.Mesh(capGeom, capMat);
    capMesh.position.y = 1.8;
    bottleGroup.add(capMesh);

    // Decorative golden ring
    const ringGeom = new THREE.TorusGeometry(0.44, 0.05, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentColor),
      metalness: 0.9,
      roughness: 0.1
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 1.1;
    bottleGroup.add(ringMesh);

    // Elegant programmatic paper label on bottle
    const labelGeom = new THREE.CylinderGeometry(0.82, 0.82, 1.2, 32, 1, true, -Math.PI / 2, Math.PI);
    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.8,
      side: THREE.DoubleSide
    });
    const labelMesh = new THREE.Mesh(labelGeom, labelMat);
    labelMesh.position.y = -0.1;
    bottleGroup.add(labelMesh);

    // Dynamic translucent healing liquid inside the bottle
    const liquidGeom = new THREE.CylinderGeometry(0.74, 0.74, 1.3, 32);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentColor),
      transparent: true,
      opacity: 0.75,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.6,
      ior: 1.333,
      clearcoat: 0.5,
      side: THREE.DoubleSide
    });
    const liquidMesh = new THREE.Mesh(liquidGeom, liquidMat);
    liquidMesh.position.y = -0.3;
    bottleGroup.add(liquidMesh);

    // Soft glowing backdrop halo that breathes slowly
    const glowGeom = new THREE.RingGeometry(0.1, 2.5, 64);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentColor),
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const glowMesh = new THREE.Mesh(glowGeom, glowMat);
    glowMesh.position.set(0, 0, -0.6);
    bottleGroup.add(glowMesh);

    scene.add(bottleGroup);

    // Initial positioning is handled dynamically in the animation loop
    bottleGroup.position.set(0, 0, 0);

    // 4. Create floating 3D organic herbal elements (Leaves, Chamomile Blossoms, and Glossy Seeds)
    const leaves: THREE.Object3D[] = [];
    const leafGroup = new THREE.Group();
    const dynamicDisposables: { dispose: () => void }[] = [];

    if (enableLeaves) {
      const leafCount = 18; // Lush, high-quality botanical visual density
      for (let i = 0; i < leafCount; i++) {
        const type = i % 3; // 0: Premium Leaf, 1: Chamomile Blossom, 2: Glossy Seed Capsule
        let element: THREE.Object3D;

        // Random initial coordinates
        const initX = (Math.random() - 0.5) * 5.0;
        const initY = (Math.random() - 0.5) * 4.0;
        const initZ = (Math.random() - 0.5) * 2.0;

        // Custom depth-based parallax factor: foreground elements (high Z) move more!
        const parallaxFactor = (initZ + 1.0) * 0.45 + 0.15; // Range: 0.15 to 1.05

        if (type === 1) {
          // --- Chamomile Flower Blossom ---
          const flowerGroup = new THREE.Group();

          // Golden center receptacle
          const coreGeom = new THREE.SphereGeometry(0.06, 8, 8);
          coreGeom.scale(1.0, 0.7, 1.0);
          const coreMat = new THREE.MeshBasicMaterial({ color: 0xfcb813 });
          const coreMesh = new THREE.Mesh(coreGeom, coreMat);
          flowerGroup.add(coreMesh);
          dynamicDisposables.push(coreGeom, coreMat);

          // White petals arranged radially
          const petalGeom = new THREE.ConeGeometry(0.03, 0.14, 4);
          petalGeom.scale(1.0, 1.0, 0.15); // flatten petal
          const petalMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.85,
            roughness: 0.4,
            side: THREE.DoubleSide
          });
          dynamicDisposables.push(petalGeom, petalMat);

          const petalCount = 7;
          for (let p = 0; p < petalCount; p++) {
            const petalMesh = new THREE.Mesh(petalGeom, petalMat);
            const angle = (p / petalCount) * Math.PI * 2;
            petalMesh.position.set(Math.sin(angle) * 0.08, 0, Math.cos(angle) * 0.08);
            petalMesh.rotation.set(0.12, angle, 0.25);
            flowerGroup.add(petalMesh);
          }

          element = flowerGroup;
        } else if (type === 2) {
          // --- Glossy Herbal Seed Capsule / Rosehip Berry ---
          const berryGeom = new THREE.SphereGeometry(0.07, 10, 10);
          berryGeom.scale(0.8, 1.3, 0.8); // Capsule ellipsoid
          const berryMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(i % 2 === 0 ? accentColor : primaryColor),
            roughness: 0.12,
            metalness: 0.4,
            clearcoat: 1.0,
            transparent: true,
            opacity: 0.9
          });
          element = new THREE.Mesh(berryGeom, berryMat);
          dynamicDisposables.push(berryGeom, berryMat);
        } else {
          // --- Premium Translucent Leaf ---
          const leafGeom = new THREE.ConeGeometry(0.12, 0.35, 4);
          leafGeom.scale(1.0, 1.0, 0.15); // flatten on Z-axis
          const leafMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(i % 2 === 0 ? primaryColor : secondaryColor),
            transparent: true,
            opacity: 0.8,
            roughness: 0.25,
            metalness: 0.1,
            side: THREE.DoubleSide,
            transmission: 0.3,
            clearcoat: 0.8
          });
          element = new THREE.Mesh(leafGeom, leafMat);
          dynamicDisposables.push(leafGeom, leafMat);
        }

        // Apply placement & rotation
        element.position.set(initX, initY, initZ);
        element.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );

        // Orbit first 4 elements around the bottle for a majestic gravitational energy flow
        const isOrbiting = i < 4;

        element.userData = {
          isOrbiting,
          orbitSpeed: (0.25 + Math.random() * 0.35) * (Math.random() > 0.5 ? 1 : -1),
          orbitRadius: 0.75 + Math.random() * 0.65,
          orbitYOffset: (Math.random() - 0.5) * 1.5,
          speedX: (Math.random() - 0.5) * 0.003,
          speedY: (0.0018 + Math.random() * 0.0035), // gentle float up
          rotSpeedX: (Math.random() - 0.5) * 0.012,
          rotSpeedY: (Math.random() - 0.5) * 0.012,
          amplitudeY: 0.15 + Math.random() * 0.3,
          freqY: 0.5 + Math.random() * 1.2,
          time: Math.random() * 100,
          baseX: initX,
          baseY: initY,
          baseZ: initZ,
          parallaxFactor: parallaxFactor
        };

        leafGroup.add(element);
        leaves.push(element);
      }
      scene.add(leafGroup);
    }

    // 5. Create Soft Gold Particles (Healing/Natural energy effect concentrated inside local column)
    const particleCount = 45;
    const particlesGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 5.5;     // X
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;   // Y
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;   // Z
    }

    particlesGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Create custom soft circular dot for particles using Canvas helper
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentColor),
      size: 0.12,
      transparent: true,
      opacity: 0.65,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particleSystem);

    // 6. Precise Localized Drag and Parallax Interaction Event Listeners
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    const dragRotation = { x: 0, y: 0 };
    const dragVelocity = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clickX = e.clientX;
      const clickY = e.clientY;

      // Restrict drag trigger to inside the 3D container boundaries
      if (
        clickX >= rect.left &&
        clickX <= rect.right &&
        clickY >= rect.top &&
        clickY <= rect.bottom
      ) {
        isDragging = true;
        previousMousePosition = { x: clickX, y: clickY };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerCenterX = rect.left + rect.width / 2;
      const containerCenterY = rect.top + rect.height / 2;

      // Calculate localized relative cursor offsets for gorgeous smooth tilt/parallax
      mouseRef.current.targetX = (e.clientX - containerCenterX) / (rect.width / 2 || 1);
      mouseRef.current.targetY = -(e.clientY - containerCenterY) / (rect.height / 2 || 1);

      if (isDragging && enableRotation) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        dragRotation.y += deltaX * 0.012;
        dragRotation.x += deltaY * 0.012;

        // Cap drag pitch (X-axis rotation) to avoid upside down bottle
        dragRotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, dragRotation.x));

        dragVelocity.y = deltaX * 0.012;
        dragVelocity.x = deltaY * 0.012;

        previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Touch support for swipe rotation restricted to container
    const handleTouchStart = (e: TouchEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (e.touches.length === 1) {
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;

        if (
          touchX >= rect.left &&
          touchX <= rect.right &&
          touchY >= rect.top &&
          touchY <= rect.bottom
        ) {
          isDragging = true;
          previousMousePosition = { x: touchX, y: touchY };
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && enableRotation && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousMousePosition.x;
        const deltaY = e.touches[0].clientY - previousMousePosition.y;

        dragRotation.y += deltaX * 0.012;
        dragRotation.x += deltaY * 0.012;
        dragRotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, dragRotation.x));

        dragVelocity.y = deltaX * 0.012;
        dragVelocity.x = deltaY * 0.012;

        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // 7. Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Dynamic responsive positioning and scaling rules (perfectly centered relative to its column container!)
    const getResponsiveConfig = () => {
      const w = window.innerWidth;
      if (w < 768) {
        // Mobile layout: centered perfectly inside the localized card with elegant scale
        return {
          x: 0,
          y: 0,
          scale: 0.60,
          cameraZ: 7.2
        };
      } else if (w < 1024) {
        // Tablet layout
        return {
          x: 0,
          y: 0,
          scale: 0.68,
          cameraZ: 7.5
        };
      } else {
        // Desktop layout
        return {
          x: 0,
          y: 0,
          scale: 0.78,
          cameraZ: 7.8
        };
      }
    };

    // 8. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse easing (lerp)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Mouse Parallax movement
      camera.position.x = mouseRef.current.x * 0.7;
      camera.position.y = mouseRef.current.y * 0.7;
      camera.lookAt(new THREE.Vector3(0, 0, 0));

      // Fetch responsive layout variables
      const config = getResponsiveConfig();

      // Smoothly interpolate the 3D camera depth based on device size
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, config.cameraZ, 0.05);

      // Interpolate bottle group scale dynamically for perfect visual sizing
      const targetScale = config.scale;
      bottleGroup.scale.set(
        THREE.MathUtils.lerp(bottleGroup.scale.x, targetScale, 0.08),
        THREE.MathUtils.lerp(bottleGroup.scale.y, targetScale, 0.08),
        THREE.MathUtils.lerp(bottleGroup.scale.z, targetScale, 0.08)
      );

      // Bottle smooth floating & idle rotation
      if (enableRotation) {
        if (isDragging) {
          // If dragging, bottle rotation is directly driven by dragRotation
          bottleGroup.rotation.y = dragRotation.y;
          bottleGroup.rotation.x = THREE.MathUtils.lerp(bottleGroup.rotation.x, dragRotation.x, 0.1);
          bottleGroup.rotation.z = THREE.MathUtils.lerp(bottleGroup.rotation.z, 0, 0.1);

          // Remain in position while dragging with responsive center
          const targetX = config.x + mouseRef.current.x * 0.4;
          const targetY = config.y + mouseRef.current.y * 0.2;
          bottleGroup.position.x = THREE.MathUtils.lerp(bottleGroup.position.x, targetX, 0.08);
          bottleGroup.position.y = THREE.MathUtils.lerp(bottleGroup.position.y, targetY, 0.08);
        } else {
          // Decay drag velocity for smooth inertia
          dragVelocity.y *= 0.95;
          dragVelocity.x *= 0.95;
          dragRotation.y += dragVelocity.y;
          dragRotation.x += dragVelocity.x;

          // Gradually return dragRotation.x to 0 so it aligns with automatic float
          dragRotation.x = THREE.MathUtils.lerp(dragRotation.x, 0, 0.05);

          // Blend automatic idle rotation with current drag rotation offset and mouse follow tilts
          bottleGroup.rotation.y = elapsedTime * 0.45 + dragRotation.y + mouseRef.current.x * 0.8;
          bottleGroup.rotation.x = THREE.MathUtils.lerp(bottleGroup.rotation.x, mouseRef.current.y * 0.5 + dragRotation.x, 0.1);
          
          // Gorgeous organic bobbing float animations (all 3 axes) with responsive center
          const targetX = config.x + Math.cos(elapsedTime * 0.7) * 0.12 + mouseRef.current.x * 0.4;
          const targetY = config.y + Math.sin(elapsedTime * 1.6) * 0.15 + mouseRef.current.y * 0.2;
          const targetZ = Math.sin(elapsedTime * 1.1) * 0.1;

          bottleGroup.position.x = THREE.MathUtils.lerp(bottleGroup.position.x, targetX, 0.08);
          bottleGroup.position.y = THREE.MathUtils.lerp(bottleGroup.position.y, targetY, 0.08);
          bottleGroup.position.z = THREE.MathUtils.lerp(bottleGroup.position.z, targetZ, 0.08);

          bottleGroup.rotation.z = Math.cos(elapsedTime * 0.9) * 0.04 - mouseRef.current.x * 0.15;
        }
      }

      // Gently rotate translucent liquid and pulse its volume height for realistic wavy flow
      if (liquidMesh) {
        liquidMesh.rotation.y = elapsedTime * 0.3;
        liquidMesh.scale.y = 1.0 + Math.sin(elapsedTime * 2.2) * 0.015;
      }

      // Breathe slow glow size pulse
      if (glowMesh) {
        glowMesh.scale.setScalar(1.0 + Math.sin(elapsedTime * 1.8) * 0.06);
      }

      // Rotate point light around bottle for glowing, living energy
      if (enableLights) {
        pointLight.position.x = Math.sin(elapsedTime * 2.0) * 3 + bottleGroup.position.x;
        pointLight.position.z = Math.cos(elapsedTime * 2.0) * 3;
      }

      // Animate Leaves & Organic Herbal Elements (Orbiting gravities & Fluttering / tumbling with parallax depth shifting)
      if (enableLeaves) {
        leaves.forEach((leaf) => {
          const ud = leaf.userData;
          ud.time += 0.015;

          if (ud.isOrbiting) {
            // Orbit around the bottleGroup's dynamic 3D coordinates!
            const angle = ud.time * ud.orbitSpeed;
            const targetX = bottleGroup.position.x + Math.sin(angle) * ud.orbitRadius;
            const targetZ = bottleGroup.position.z + Math.cos(angle) * ud.orbitRadius;
            const targetY = bottleGroup.position.y + ud.orbitYOffset + Math.sin(ud.time * ud.freqY) * 0.15;

            // Smooth interpolation to orbit position
            leaf.position.x = THREE.MathUtils.lerp(leaf.position.x, targetX, 0.05);
            leaf.position.y = THREE.MathUtils.lerp(leaf.position.y, targetY, 0.05);
            leaf.position.z = THREE.MathUtils.lerp(leaf.position.z, targetZ, 0.05);

            // Orbiting elements rotate beautifully
            leaf.rotation.x += ud.rotSpeedX * 1.5;
            leaf.rotation.y += ud.rotSpeedY * 1.5;
            leaf.rotation.z += Math.sin(ud.time) * 0.005;
          } else {
            // Gently float upwards by updating the underlying base coordinate
            ud.baseY += ud.speedY * 1.25;
            ud.baseX += ud.speedX + Math.sin(ud.time * ud.freqY) * 0.004;
            ud.baseZ += Math.cos(ud.time * ud.freqY) * 0.002;

            // Rotations (Tumbling)
            leaf.rotation.x += ud.rotSpeedX * 1.3;
            leaf.rotation.y += ud.rotSpeedY * 1.3;
            leaf.rotation.z += Math.sin(ud.time) * 0.005;

            // Wrap top/bottom inside the tighter localized container
            if (ud.baseY > 2.8) {
              ud.baseY = -2.8;
              ud.baseX = (Math.random() - 0.5) * 4.0;
              ud.baseZ = (Math.random() - 0.5) * 2.0;
            }
            // Wrap left/right
            if (ud.baseX > 3.0) ud.baseX = -3.0;
            if (ud.baseX < -3.0) ud.baseX = 3.0;

            // Apply interactive mouse-reactive parallax based on its unique Z depth factor!
            const targetX = ud.baseX + mouseRef.current.x * ud.parallaxFactor * 0.75;
            const targetY = ud.baseY + mouseRef.current.y * ud.parallaxFactor * 0.75;
            const targetZ = ud.baseZ;

            leaf.position.x = THREE.MathUtils.lerp(leaf.position.x, targetX, 0.08);
            leaf.position.y = THREE.MathUtils.lerp(leaf.position.y, targetY, 0.08);
            leaf.position.z = THREE.MathUtils.lerp(leaf.position.z, targetZ, 0.08);
          }
        });
      }

      // Slow drift for golden soft particles (increased speed and dynamic variance)
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Drift downwards
        positions[i * 3 + 1] -= 0.0035;
        // Float side to side with trigonometric variance
        positions[i * 3] += Math.sin(elapsedTime * 0.8 + i) * 0.0025;
        positions[i * 3 + 2] += Math.cos(elapsedTime * 0.8 + i) * 0.0015;

        if (positions[i * 3 + 1] < -2.8) {
          positions[i * 3 + 1] = 2.8;
          positions[i * 3] = (Math.random() - 0.5) * 5.0;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
        }
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      bodyGeom.dispose();
      bodyMat.dispose();
      neckGeom.dispose();
      capGeom.dispose();
      capMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      labelGeom.dispose();
      labelMat.dispose();
      liquidGeom.dispose();
      liquidMat.dispose();
      glowGeom.dispose();
      glowMat.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      particleTexture.dispose();
      // Clean up dynamic organic herbal element geometries & materials
      dynamicDisposables.forEach((d) => d.dispose());
    };
  }, [primaryColor, secondaryColor, accentColor, enableLeaves, enableRotation, enableLights]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
      id="3d-hero-bg"
    />
  );
}
