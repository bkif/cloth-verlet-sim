import { createCloth, stepCloth } from "./physics/verlet";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;">
      <h1 style="margin:0;font-size:18px;">Cloth Verlet Sim</h1>
      <div style="display:flex;gap:12px;font-size:12px;">
        <label>Wind <input id="wind" type="range" min="-0.4" max="0.4" step="0.05" value="0.05"></label>
        <label>Gravity <input id="grav" type="range" min="0.1" max="0.8" step="0.05" value="0.35"></label>
      </div>
      <canvas id="cloth-canvas" width="580" height="400" style="border:1px solid #1e293b;border-radius:10px;"></canvas>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#cloth-canvas")!;
  const ctx = canvas.getContext("2d")!;
  const windIn = root.querySelector<HTMLInputElement>("#wind")!;
  const gravIn = root.querySelector<HTMLInputElement>("#grav")!;
  const { points, links } = createCloth(20, 14, 20);

  const loop = () => {
    stepCloth(points, links, Number(windIn.value), Number(gravIn.value));
    ctx.clearRect(0, 0, 580, 400);
    ctx.strokeStyle = "#38bdf8";
    ctx.beginPath();
    for (const l of links) {
      if (l.torn) continue;
      ctx.moveTo(points[l.a].x, points[l.a].y);
      ctx.lineTo(points[l.b].x, points[l.b].y);
    }
    ctx.stroke();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
