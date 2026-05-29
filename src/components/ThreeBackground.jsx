import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance
    container.appendChild(renderer.domElement);

    // Digital Architecture Network Configuration
    const particleCount = 250;
    const range = 60;
    const maxConnectionDistance = 12;
    
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * range;
        positions[i * 3 + 1] = (Math.random() - 0.5) * range;
        positions[i * 3 + 2] = (Math.random() - 0.5) * range;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.05,
            y: (Math.random() - 0.5) * 0.05,
            z: (Math.random() - 0.5) * 0.05
        });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Nodes material
    const material = new THREE.PointsMaterial({
        color: 0xe2e2e2, // primary text color equivalent
        size: 0.3,
        transparent: true,
        opacity: 0.8,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Lines material and geometry
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x6366f1, // indigo tint for tech feel
        transparent: true,
        opacity: 0.15
    });
    
    const lineGeometry = new THREE.BufferGeometry();
    // Pre-allocate large buffer for lines to avoid reallocation every frame
    const maxLines = particleCount * particleCount / 2;
    const linePositions = new Float32Array(maxLines * 6); 
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setDrawRange(0, 0);

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(linesMesh);

    // Interaction state
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const windowHalfX = container.clientWidth / 2;
        const windowHalfY = container.clientHeight / 2;
        mouseX = (x - windowHalfX) * 0.05;
        mouseY = (y - windowHalfY) * 0.05;
    };

    const onMouseLeave = () => {
        mouseX = 0;
        mouseY = 0;
    };

    const onResize = () => {
        if (container.clientWidth > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    let animationFrameId;

    const animate = function () {
        animationFrameId = requestAnimationFrame(animate);

        // Smooth camera movement based on mouse
        targetX = mouseX * 0.5;
        targetY = mouseY * 0.5;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (-targetY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        // Update particles
        const posAttribute = geometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
            posAttribute.array[i * 3] += velocities[i].x;
            posAttribute.array[i * 3 + 1] += velocities[i].y;
            posAttribute.array[i * 3 + 2] += velocities[i].z;

            // Boundary collision
            if (Math.abs(posAttribute.array[i * 3]) > range/2) velocities[i].x *= -1;
            if (Math.abs(posAttribute.array[i * 3 + 1]) > range/2) velocities[i].y *= -1;
            if (Math.abs(posAttribute.array[i * 3 + 2]) > range/2) velocities[i].z *= -1;
        }
        posAttribute.needsUpdate = true;

        // Update connections
        let vertexIndex = 0;
        let connectionsCount = 0;

        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = posAttribute.array[i * 3] - posAttribute.array[j * 3];
                const dy = posAttribute.array[i * 3 + 1] - posAttribute.array[j * 3 + 1];
                const dz = posAttribute.array[i * 3 + 2] - posAttribute.array[j * 3 + 2];
                const distSq = dx*dx + dy*dy + dz*dz;
                
                if (distSq < maxConnectionDistance * maxConnectionDistance) {
                    linePositions[vertexIndex++] = posAttribute.array[i * 3];
                    linePositions[vertexIndex++] = posAttribute.array[i * 3 + 1];
                    linePositions[vertexIndex++] = posAttribute.array[i * 3 + 2];
                    
                    linePositions[vertexIndex++] = posAttribute.array[j * 3];
                    linePositions[vertexIndex++] = posAttribute.array[j * 3 + 1];
                    linePositions[vertexIndex++] = posAttribute.array[j * 3 + 2];
                    
                    connectionsCount++;
                }
            }
        }
        
        lineGeometry.setDrawRange(0, connectionsCount * 2);
        lineGeometry.attributes.position.needsUpdate = true;

        // Subtle continuous rotation
        scene.rotation.y += 0.001;
        scene.rotation.x += 0.0005;

        renderer.render(scene, camera);
    };

    animate();

    return () => {
        cancelAnimationFrame(animationFrameId);
        container.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('resize', onResize);
        container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }} />;
};

export default ThreeBackground;
