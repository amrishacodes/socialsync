"use client";
import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointsRef = useRef<Array<{ x: number; y: number; life: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const handleMove = (e: MouseEvent) => {
      pointsRef.current.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (pointsRef.current.length > 120) pointsRef.current.shift();
    };
    window.addEventListener("mousemove", handleMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const point of pointsRef.current) {
        const radius = 26 * point.life;
        const gradient = ctx.createRadialGradient(
          point.x,
          point.y,
          0,
          point.x,
          point.y,
          radius
        );
        // Dark beige/brown glow for better visibility
        gradient.addColorStop(0, "rgba(138, 106, 74, 0.55)");
        gradient.addColorStop(0.5, "rgba(138, 106, 74, 0.25)");
        gradient.addColorStop(1, "rgba(138, 106, 74, 0)");
        ctx.fillStyle = gradient as unknown as string;
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();
        point.life *= 0.93;
      }
      pointsRef.current = pointsRef.current.filter((p) => p.life > 0.02);
      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none mix-screen"
      aria-hidden
    />
  );
}

