import { useEffect, useRef } from "react";

export function HolographicEarth() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const r = Math.min(W, H) * 0.44;

    let angle = 0;

    const gridPoints: { lat: number; lng: number }[] = [];
    for (let lat = -80; lat <= 80; lat += 15) {
      for (let lng = -180; lng < 180; lng += 15) {
        gridPoints.push({ lat, lng });
      }
    }

    const continentArcs = [
      { x: 0.12, y: 0.25, rx: 0.12, ry: 0.14 },
      { x: -0.05, y: -0.1, rx: 0.09, ry: 0.16 },
      { x: 0.38, y: 0.1, rx: 0.18, ry: 0.22 },
      { x: 0.35, y: -0.18, rx: 0.14, ry: 0.12 },
      { x: -0.25, y: -0.2, rx: 0.16, ry: 0.12 },
      { x: -0.42, y: 0.05, rx: 0.08, ry: 0.08 },
    ];

    const project = (lat: number, lng: number, rot: number) => {
      const phi = (lat * Math.PI) / 180;
      const theta = ((lng + rot) * Math.PI) / 180;
      const x = Math.cos(phi) * Math.sin(theta);
      const y = Math.sin(phi);
      const z = Math.cos(phi) * Math.cos(theta);
      return { x, y, z };
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const gradient = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r);
      gradient.addColorStop(0, "rgba(0, 80, 120, 0.15)");
      gradient.addColorStop(0.6, "rgba(0, 40, 80, 0.25)");
      gradient.addColorStop(1, "rgba(0, 20, 50, 0.4)");

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      const edgeGlow = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 1.05);
      edgeGlow.addColorStop(0, "rgba(0, 212, 255, 0)");
      edgeGlow.addColorStop(0.8, "rgba(0, 212, 255, 0.08)");
      edgeGlow.addColorStop(1, "rgba(0, 212, 255, 0.25)");
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
      ctx.fillStyle = edgeGlow;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      for (let lat = -80; lat <= 80; lat += 20) {
        const phi = (lat * Math.PI) / 180;
        const yr = cy + Math.sin(phi) * r;
        const xr = Math.cos(phi) * r;
        if (xr < 1) continue;
        ctx.beginPath();
        ctx.ellipse(cx, yr, xr, xr * 0.1, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 212, 255, 0.15)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      for (let lng = 0; lng < 360; lng += 20) {
        const theta = ((lng + angle) * Math.PI) / 180;
        const cosT = Math.cos(theta);
        const rx = Math.abs(Math.sin(theta)) * r;
        if (rx < 2) continue;
        ctx.beginPath();
        ctx.ellipse(cx + cosT * r * 0.01, cy, rx, r, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 212, 255, ${0.08 + Math.abs(cosT) * 0.12})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      for (const { x: bx, y: by, rx, ry } of continentArcs) {
        const rotRad = (angle * Math.PI) / 180;
        const screenX = cx + (bx * Math.cos(rotRad) - 0 * Math.sin(rotRad)) * r;
        const screenY = cy + by * r;
        const screenRx = rx * r * (0.4 + 0.6 * Math.abs(Math.cos(rotRad)));
        if (screenRx < 3) continue;
        ctx.beginPath();
        ctx.ellipse(screenX, screenY, screenRx, ry * r, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 180, 220, 0.08)";
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 212, 255, 0.3)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      const dotCount = 12;
      for (let i = 0; i < dotCount; i++) {
        const lat = Math.sin((i * 137.5 * Math.PI) / 180) * 60;
        const lng = (i * 137.5 + angle * 2) % 360 - 180;
        const p = project(lat, lng, 0);
        if (p.z < 0.1) continue;
        const sx = cx + p.x * r;
        const sy = cy - p.y * r;
        const alpha = p.z * 0.9;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 200, ${alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(0, 255, 200, 0.8)";
        ctx.fill();
        ctx.shadowBlur = 0;

        if (i > 0) {
          const prevLat = Math.sin(((i - 1) * 137.5 * Math.PI) / 180) * 60;
          const prevLng = ((i - 1) * 137.5 + angle * 2) % 360 - 180;
          const p2 = project(prevLat, prevLng, 0);
          if (p2.z > 0.1) {
            const sx2 = cx + p2.x * r;
            const sy2 = cy - p2.y * r;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx2, sy2);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha * 0.3})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();

      angle += 0.08;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 1 }}>
      <canvas
        ref={canvasRef}
        width={700}
        height={700}
        style={{ opacity: 0.85 }}
        className="max-w-full max-h-full"
      />
    </div>
  );
}
