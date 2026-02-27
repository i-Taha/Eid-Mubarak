import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { colors } from '../config/colors';
import './GiftBox.css';

interface GiftBoxProps {
}

const GiftBox: React.FC<GiftBoxProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const giftBoxRef = useRef<THREE.Group | null>(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ isDragging: false, startX: 0, startY: 0, currentX: 0, currentY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(colors.background);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 3;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    renderer.setClearColor(new THREE.Color(colors.background), 1);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create gift box group
    const giftGroup = new THREE.Group();
    giftBoxRef.current = giftGroup;
    scene.add(giftGroup);

    // Create main box body with uniform height
    const bodyGeometry = new THREE.BoxGeometry(1.4, 1.3, 1.4);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF1493, // Deep pink
      metalness: 0.15,
      roughness: 0.7,
      side: THREE.FrontSide,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.05;
    giftGroup.add(body);

    // Create lid (top part) - now sits flush on top
    const lidGeometry = new THREE.BoxGeometry(1.45, 0.12, 1.45);
    const lidMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF1493,
      metalness: 0.15,
      roughness: 0.7,
    });
    const lid = new THREE.Mesh(lidGeometry, lidMaterial);
    lid.position.y = 0.71;
    giftGroup.add(lid);

    // Create elegant gold/metallic band around the middle
    const bandGeometry = new THREE.BoxGeometry(1.5, 0.18, 1.5);
    const bandMaterial = new THREE.MeshStandardMaterial({
      color: 0xFFD700, // Gold
      metalness: 0.8,
      roughness: 0.2,
    });
    const band = new THREE.Mesh(bandGeometry, bandMaterial);
    band.position.y = 0.2;
    giftGroup.add(band);

    // Create elegant bow - center sphere
    const bowCenterGeometry = new THREE.SphereGeometry(0.18, 32, 32);
    const bowMaterial = new THREE.MeshStandardMaterial({
      color: 0xFFD700,
      metalness: 0.75,
      roughness: 0.25,
    });
    const bowCenter = new THREE.Mesh(bowCenterGeometry, bowMaterial);
    bowCenter.position.set(0, 0.85, 0);
    bowCenter.scale.set(1.1, 0.9, 1);
    giftGroup.add(bowCenter);

    // Create large elegant bow loops
    const loopGeometry = new THREE.TorusGeometry(0.28, 0.08, 20, 100);
    
    // Left bow loop
    const leftBow = new THREE.Mesh(loopGeometry, bowMaterial);
    leftBow.position.set(-0.4, 0.9, 0);
    leftBow.rotation.y = Math.PI / 2.5;
    leftBow.rotation.x = Math.PI / 8;
    giftGroup.add(leftBow);

    // Right bow loop
    const rightBow = new THREE.Mesh(loopGeometry, bowMaterial);
    rightBow.position.set(0.4, 0.9, 0);
    rightBow.rotation.y = -Math.PI / 2.5;
    rightBow.rotation.x = -Math.PI / 8;
    giftGroup.add(rightBow);

    // Create decorative corners (small gold cubes)
    const cornerGeometry = new THREE.BoxGeometry(0.08, 1.12, 0.08);
    const cornerMaterial = new THREE.MeshStandardMaterial({
      color: 0xFFD700,
      metalness: 0.8,
      roughness: 0.2,
    });

    const corners = [
      { pos: [0.7, 0, 0.7] },
      { pos: [-0.7, 0, 0.7] },
      { pos: [0.7, 0, -0.7] },
      { pos: [-0.7, 0, -0.7] },
    ];

    corners.forEach(({ pos }) => {
      const corner = new THREE.Mesh(cornerGeometry, cornerMaterial);
      corner.position.set(pos[0], pos[1], pos[2]);
      giftGroup.add(corner);
    });

    // Add glossy finish highlights
    const glossGeometry = new THREE.SphereGeometry(0.06, 16, 16);
    const glossMaterial = new THREE.MeshBasicMaterial({
      color: 0xFFFFFF,
      transparent: true,
      opacity: 0.4,
    });

    const glossPositions = [
      [0.6, 0.3, 0.6],
      [-0.5, -0.2, 0.7],
      [0.4, 0.8, -0.5],
    ];

    glossPositions.forEach(([x, y, z]) => {
      const gloss = new THREE.Mesh(glossGeometry, glossMaterial);
      gloss.position.set(x, y, z);
      giftGroup.add(gloss);
    });

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 8, 5);
    scene.add(directionalLight);

    const pinkLight = new THREE.PointLight(0xFF1493, 0.4);
    pinkLight.position.set(-4, 2, 4);
    scene.add(pinkLight);

    const goldLight = new THREE.PointLight(0xFFD700, 0.5);
    goldLight.position.set(3, 3, -3);
    scene.add(goldLight);

    // Mouse drag listeners
    const handleMouseDown = (event: MouseEvent) => {
      dragRef.current.isDragging = true;
      dragRef.current.startX = event.clientX;
      dragRef.current.startY = event.clientY;
      dragRef.current.currentX = event.clientX;
      dragRef.current.currentY = event.clientY;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (dragRef.current.isDragging) {
        dragRef.current.currentX = event.clientX;
        dragRef.current.currentY = event.clientY;
      }
    };

    const handleMouseUp = () => {
      dragRef.current.isDragging = false;
    };

    // Touch drag listeners
    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        dragRef.current.isDragging = true;
        dragRef.current.startX = event.touches[0].clientX;
        dragRef.current.startY = event.touches[0].clientY;
        dragRef.current.currentX = event.touches[0].clientX;
        dragRef.current.currentY = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (dragRef.current.isDragging && event.touches.length > 0) {
        dragRef.current.currentX = event.touches[0].clientX;
        dragRef.current.currentY = event.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      dragRef.current.isDragging = false;
    };

    renderer.domElement.addEventListener('mousedown', handleMouseDown);
    renderer.domElement.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('mouseup', handleMouseUp);
    renderer.domElement.addEventListener('mouseleave', handleMouseUp);
    renderer.domElement.addEventListener('touchstart', handleTouchStart);
    renderer.domElement.addEventListener('touchmove', handleTouchMove);
    renderer.domElement.addEventListener('touchend', handleTouchEnd);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Only rotate when dragging
      if (dragRef.current.isDragging) {
        const deltaX = dragRef.current.currentX - dragRef.current.startX;
        const deltaY = dragRef.current.currentY - dragRef.current.startY;

        // Update rotation based on drag distance (lower sensitivity)
        rotationRef.current.y += deltaX * 0.003;
        rotationRef.current.x += deltaY * 0.003;

        // Update start position for smooth continuous rotation
        dragRef.current.startX = dragRef.current.currentX;
        dragRef.current.startY = dragRef.current.currentY;
      }

      if (giftGroup) {
        giftGroup.rotation.x = rotationRef.current.x;
        giftGroup.rotation.y = rotationRef.current.y;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      renderer.domElement.removeEventListener('mousedown', handleMouseDown);
      renderer.domElement.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener('mouseup', handleMouseUp);
      renderer.domElement.removeEventListener('mouseleave', handleMouseUp);
      renderer.domElement.removeEventListener('touchstart', handleTouchStart);
      renderer.domElement.removeEventListener('touchmove', handleTouchMove);
      renderer.domElement.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="gift-box-container" />;
};

export default GiftBox;
