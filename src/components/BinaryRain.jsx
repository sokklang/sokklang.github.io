import { useEffect, useRef } from "react";
import { prefersReducedMotion, startVisibleLoop } from "./visibleLoop.js";

const GLYPHS = ["0", "1"];
const TRAIL_COLOR = "rgb(57, 255, 136)";
const HEAD_COLOR = "rgb(242, 255, 247)";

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

    const reducedMotion = prefersReducedMotion();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let fontSize = 18;
    let columns = [];

    const draw = (advance) => {
      context.clearRect(0, 0, width, height);

      // Trails: one fill colour, alpha via globalAlpha, no blur (blur is the costly part).
      context.shadowBlur = 0;
      context.fillStyle = TRAIL_COLOR;

      const heads = [];

      columns.forEach((column, columnIndex) => {
        if (advance) {
          column.y += column.speed;
          column.phase += 0.018;
        }

        if (column.y - column.length * fontSize > height) {
          column.y = -Math.random() * height * 0.45;
          column.speed = 0.65 + Math.random() * 1.55;
          column.length = 8 + Math.floor(Math.random() * 18);
        }

        const x = column.x + fontSize / 2;
        const phaseStep = Math.floor(column.phase * 3);

        for (let row = 0; row < column.length; row += 1) {
          const y = column.y - row * fontSize;
          if (y < -fontSize || y > height + fontSize) continue;

          const flicker = 0.72 + Math.sin(column.phase + row * 0.8) * 0.28;
          const alpha = Math.max(0, (1 - row / column.length) * flicker * 0.48);
          const digit = GLYPHS[(columnIndex + row + phaseStep) % 2];

          if (row === 0) {
            heads.push(digit, x, y, alpha);
          } else {
            context.globalAlpha = alpha;
            context.fillText(digit, x, y);
          }
        }
      });

      // Only the leading digit of each column glows.
      context.fillStyle = HEAD_COLOR;
      context.shadowColor = "rgba(57, 255, 136, 0.72)";
      context.shadowBlur = 12;
      for (let index = 0; index < heads.length; index += 4) {
        context.globalAlpha = heads[index + 3];
        context.fillText(heads[index], heads[index + 1], heads[index + 2]);
      }
      context.globalAlpha = 1;
    };

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      fontSize = width < 620 ? 14 : 18;
      context.font = `${fontSize}px "IBM Plex Mono", "Cascadia Code", monospace`;
      context.textAlign = "center";
      context.textBaseline = "top";
      columns = createColumns(width, height, fontSize);

      if (reducedMotion) draw(false);
    };

    window.addEventListener("resize", resize);
    resize();

    // Reduced motion: a single static frame, no animation loop.
    const stopLoop = reducedMotion ? () => {} : startVisibleLoop(canvas, () => draw(true));

    return () => {
      window.removeEventListener("resize", resize);
      stopLoop();
    };
  }, []);

  return <canvas ref={canvasRef} className="binary-rain" aria-hidden="true" />;
}
