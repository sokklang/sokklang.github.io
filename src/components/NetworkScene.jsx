import { useEffect, useRef } from "react";
import * as THREE from "three";

function createNetworkPoints(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    const ripple = 1 + Math.sin(index * 1.7) * 0.08;

    points.push(
      new THREE.Vector3(
        Math.cos(theta) * radius * 3.2 * ripple,
        y * 3.2,
        Math.sin(theta) * radius * 3.2 * ripple
      )
    );
  }

  return points;
}

function drawCanvasFallback(canvas, prefersReducedMotion) {
  const context = canvas.getContext("2d");
  if (!context) return undefined;

  const nodes = Array.from({ length: 72 }, (_, index) => ({
    angle: index * 0.76,
    radius: 90 + (index % 14) * 12,
    speed: 0.0014 + (index % 8) * 0.0002
  }));

  const resize = () => {
    canvas.width = Math.floor(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
    canvas.height = Math.floor(canvas.clientHeight * Math.min(window.devicePixelRatio, 2));
  };

  let frameId = 0;
  const draw = () => {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width * 0.68;
    const centerY = height * 0.48;

    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;

    nodes.forEach((node, index) => {
      node.angle += prefersReducedMotion ? 0.0002 : node.speed;
      const x = centerX + Math.cos(node.angle) * node.radius * 1.5;
      const y = centerY + Math.sin(node.angle * 1.4) * node.radius;

      context.fillStyle = index % 6 === 0 ? "#e3aa41" : "#6ef5db";
      context.beginPath();
      context.arc(x, y, index % 6 === 0 ? 4 : 2.5, 0, Math.PI * 2);
      context.fill();

      for (let next = index + 1; next < nodes.length; next += 9) {
        const target = nodes[next];
        const tx = centerX + Math.cos(target.angle) * target.radius * 1.5;
        const ty = centerY + Math.sin(target.angle * 1.4) * target.radius;
        context.strokeStyle = "rgba(110, 245, 219, 0.16)";
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(tx, ty);
        context.stroke();
      }
    });

    frameId = requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  resize();
  draw();

  return () => {
    window.removeEventListener("resize", resize);
    cancelAnimationFrame(frameId);
  };
}

export default function NetworkScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      return drawCanvasFallback(canvas, prefersReducedMotion);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const group = new THREE.Group();
    scene.add(group);

    const ambient = new THREE.AmbientLight(0xffffff, 0.54);
    const key = new THREE.PointLight(0x36d4c3, 3.2, 30);
    key.position.set(4, 3, 8);
    const warm = new THREE.PointLight(0xe3aa41, 2.1, 30);
    warm.position.set(-6, -3, 7);
    scene.add(ambient, key, warm);

    const points = createNetworkPoints(78);
    const nodeGeometry = new THREE.SphereGeometry(0.055, 16, 16);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf7fbff,
      emissive: 0x00a884,
      emissiveIntensity: 0.52,
      roughness: 0.32,
      metalness: 0.18
    });

    points.forEach((point, index) => {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.copy(point);
      node.scale.setScalar(index % 7 === 0 ? 1.85 : 1);
      group.add(node);
    });

    const linePositions = [];
    points.forEach((point, index) => {
      for (let next = index + 1; next < points.length; next += 1) {
        const target = points[next];
        if (point.distanceTo(target) < 1.95) {
          linePositions.push(point.x, point.y, point.z, target.x, target.y, target.z);
        }
      }
    });

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x6ef5db,
      transparent: true,
      opacity: 0.2
    });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const ringGeometry = new THREE.TorusGeometry(3.7, 0.012, 12, 140);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xe3aa41,
      transparent: true,
      opacity: 0.42
    });

    const rings = [0, 1, 2].map((_, index) => {
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.set(index * 0.76, index * 0.58, index * 0.42);
      group.add(ring);
      return ring;
    });

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.5;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    let frameId = 0;
    const startedAt = performance.now();

    const animate = () => {
      const elapsed = (performance.now() - startedAt) / 1000;
      const motion = prefersReducedMotion ? 0.15 : 1;

      group.rotation.y = elapsed * 0.11 * motion + pointer.x;
      group.rotation.x = -0.16 + Math.sin(elapsed * 0.22) * 0.06 * motion + pointer.y;
      group.position.x = window.innerWidth > 900 ? 2.25 : 0.85;
      group.position.y = window.innerWidth > 900 ? 0.15 : 0.95;
      group.scale.setScalar(window.innerWidth > 900 ? 1.08 : 0.82);

      rings.forEach((ring, index) => {
        ring.rotation.z += (0.0018 + index * 0.0008) * motion;
        ring.rotation.x += (0.0011 + index * 0.0005) * motion;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frameId);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-scene" aria-hidden="true" />;
}
