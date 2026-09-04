import { useEffect, useRef } from "react";

const GLYPHS = ["0", "1"];

function createColumns(width, height, fontSize) {
  const columnCount = Math.ceil(width / fontSize);

  return Array.from({ length: columnCount }, (_, index) => ({
    x: index * fontSize,
    y: Math.random() * height,
    speed: 0.65 + Math.random() * 1.55,
    length: 8 + Math.floor(Math.random() * 18),
    phase: Math.random() * Math.PI * 2
  }));
}

export default function BinaryRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let fontSize = 18;
    let columns = [];
    let frameId = 0;

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      fontSize = width < 620 ? 14 : 18;
      context.font = `${fontSize}px "IBM Plex Mono", "Cascadia Code", monospace`;
      columns = createColumns(width, height, fontSize);
    };

    const drawDigit = (digit, x, y, alpha, isHead) => {
      context.fillStyle = isHead
        ? `rgba(242, 255, 247, ${alpha})`
        : `rgba(57, 255, 136, ${alpha})`;
      context.shadowColor = "rgba(57, 255, 136, 0.72)";
      context.shadowBlur = isHead ? 14 : 7;
      context.fillText(digit, x, y);
    };

    const draw = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;

      context.clearRect(0, 0, width, height);
      context.textAlign = "center";
      context.textBaseline = "top";

      columns.forEach((column, columnIndex) => {
        if (!prefersReducedMotion) {
          column.y += column.speed;
          column.phase += 0.018;
        }

        if (column.y - column.length * fontSize > height) {
          column.y = -Math.random() * height * 0.45;
          column.speed = 0.65 + Math.random() * 1.55;
          column.length = 8 + Math.floor(Math.random() * 18);
        }

        for (let row = 0; row < column.length; row += 1) {
          const y = column.y - row * fontSize;
          if (y < -fontSize || y > height + fontSize) continue;

          const flicker = 0.72 + Math.sin(column.phase + row * 0.8) * 0.28;
          const fade = 1 - row / column.length;
          const alpha = Math.max(0, fade * flicker * 0.48);
          const digit = GLYPHS[(columnIndex + row + Math.floor(column.phase * 3)) % 2];

          drawDigit(digit, column.x + fontSize / 2, y, alpha, row === 0);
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
  }, []);

  return <canvas ref={canvasRef} className="binary-rain" aria-hidden="true" />;
}
