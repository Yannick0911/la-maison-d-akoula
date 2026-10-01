"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LagoonWater() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === "undefined") return;

    // Check prefers-reduced-motion or coarse pointer
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouch) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, -1.2, 2.5);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);
    } catch {
      // Fallback silently if WebGL context creation fails
      return;
    }

    // Geometry: dense plane for fluid waves
    const geometry = new THREE.PlaneGeometry(6, 4, 64, 48);

    // Shader for serene, shimmering lagoon water
    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColorDeep: { value: new THREE.Color("#1B3B3F") }, // Deep lagoon azur
        uColorShallow: { value: new THREE.Color("#2C5D63") },
        uColorHighlight: { value: new THREE.Color("#C46849") }, // Sun terracotta reflection
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);

          float wave1 = sin(modelPosition.x * 2.2 + uTime * 0.9) * cos(modelPosition.y * 1.8 + uTime * 0.7) * 0.12;
          float wave2 = sin(modelPosition.x * 4.0 - uTime * 1.2) * 0.05;
          float mouseDist = distance(uv, uMouse);
          float mouseWave = sin(mouseDist * 15.0 - uTime * 2.5) * exp(-mouseDist * 3.5) * 0.08;

          float elevation = wave1 + wave2 + mouseWave;
          modelPosition.z += elevation;
          vElevation = elevation;

          gl_Position = projectionMatrix * viewMatrix * modelPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorDeep;
        uniform vec3 uColorShallow;
        uniform vec3 uColorHighlight;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float mixStrength = (vElevation + 0.15) * 2.5;
          vec3 waterColor = mix(uColorDeep, uColorShallow, clamp(mixStrength, 0.0, 1.0));
          
          // Sun crest highlight
          float crest = smoothstep(0.06, 0.14, vElevation);
          vec3 finalColor = mix(waterColor, uColorHighlight, crest * 0.45);

          // Soft edge alpha
          float edgeAlpha = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x) *
                           smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.9, vUv.y);

          gl_FragColor = vec4(finalColor, 0.72 * edgeAlpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.35;
    scene.add(mesh);

    // Mouse tracking with smooth lerp
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let currentMouseX = 0.5;
    let currentMouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / rect.width;
      targetMouseY = 1.0 - (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Resize observer
    const handleResize = () => {
      if (!container || !renderer) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animationFrameId: number;
    const startTime = performance.now();

    // Pas de rendu GPU quand le hero est hors écran ou l'onglet masqué.
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(container);

    const animate = () => {
      if (!visible || document.hidden) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      const elapsedTime = (performance.now() - startTime) / 1000;
      material.uniforms.uTime.value = elapsedTime;

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;
      material.uniforms.uMouse.value.set(currentMouseX, currentMouseY);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();

      geometry.dispose();
      material.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
}
