import { useEffect, useRef } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  WebGLRenderer
} from "three";
import { prefersReducedMotion, startVisibleLoop } from "./visibleLoop.js";

const NODE_COUNT = 78;

function createNetworkPoints(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    const ripple = 1 + Math.sin(index * 1.7) * 0.08;

    points.push(
      new Vector3(
        Math.cos(theta) * radius * 3.2 * ripple,
        y * 3.2,
        Math.sin(theta) * radius * 3.2 * ripple
      )
    );
  }

  return points;
}

export default function NetworkScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = prefersReducedMotion();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    let renderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        // High-DPI screens are already sharp; antialiasing there mostly costs GPU time.
        antialias: pixelRatio < 1.5,
        powerPreference: "low-power"
      });
    } catch {
      // No WebGL: the binary rain behind it is enough on its own.
      return undefined;
    }

    renderer.setPixelRatio(pixelRatio);

    const scene = new Scene();
    const camera = new PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const group = new Group();
    scene.add(group);

    // All nodes in one draw call.
    const points = createNetworkPoints(NODE_COUNT);
    const nodeGeometry = new SphereGeometry(0.055, 10, 8);
    // Flat colours: calm on a light page, and no lighting cost.
    const nodeMaterial = new MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.75 });
    const nodes = new InstancedMesh(nodeGeometry, nodeMaterial, NODE_COUNT);
    const matrix = new Matrix4();
    const scale = new Vector3();
    points.forEach((point, index) => {
      scale.setScalar(index % 7 === 0 ? 1.85 : 1);
      matrix.makeScale(scale.x, scale.y, scale.z).setPosition(point);
      nodes.setMatrixAt(index, matrix);
    });
    group.add(nodes);

    const linePositions = [];
    points.forEach((point, index) => {
      for (let next = index + 1; next < points.length; next += 1) {
        const target = points[next];
        if (point.distanceTo(target) < 1.95) {
          linePositions.push(point.x, point.y, point.z, target.x, target.y, target.z);
        }
      }
    });

    const lineGeometry = new BufferGeometry();
    lineGeometry.setAttribute("position", new Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.18 });
    group.add(new LineSegments(lineGeometry, lineMaterial));

    const ringGeometry = new TorusGeometry(3.7, 0.012, 6, 120);
    const ringMaterial = new MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.35 });
    const rings = [0, 1, 2].map((index) => {
      const ring = new Mesh(ringGeometry, ringMaterial);
      ring.rotation.set(index * 0.76, index * 0.58, index * 0.42);
      group.add(ring);
      return ring;
    });

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.5;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };

    // The scene is only mounted on wide screens; keep it to the right of the text.
    const placeGroup = () => {
      // Sit the globe in the right third of the hero, clear of the text column.
      const halfWidth = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
      group.position.set(halfWidth * 0.6, 0, 0);
      group.scale.setScalar(Math.min(0.85, halfWidth * 0.1));
    };

    const startedAt = performance.now();
    const render = () => {
      const elapsed = reducedMotion ? 0 : (performance.now() - startedAt) / 1000;

      group.rotation.y = elapsed * 0.11 + pointer.x;
      group.rotation.x = -0.16 + Math.sin(elapsed * 0.22) * 0.06 + pointer.y;

      if (!reducedMotion) {
        rings.forEach((ring, index) => {
          ring.rotation.z += 0.0018 + index * 0.0008;
          ring.rotation.x += 0.0011 + index * 0.0005;
        });
      }

      renderer.render(scene, camera);
    };

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      placeGroup();
      if (reducedMotion) render();
    };

    window.addEventListener("resize", resize);
    resize();

    let stopLoop = () => {};
    if (reducedMotion) {
      render();
    } else {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      stopLoop = startVisibleLoop(canvas, render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      stopLoop();
      nodes.dispose();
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
