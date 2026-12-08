import { rgba, type RGB } from "./math";

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  color: RGB;
}

export class Sparks {
  private pool: SparkParticle[] = [];

  get active(): boolean {
    return this.pool.length > 0;
  }

  add(
    x: number,
    y: number,
    count: number,
    palette: readonly RGB[],
    opts: {
      angle: number;
      spread: number;
      speed: readonly [number, number];
      life: readonly [number, number];
    },
  ): void {
    const colors = palette.length ? palette : ([[201, 163, 74]] as const);
    for (let i = 0; i < count; i++) {
      const a = opts.angle + (Math.random() - 0.5) * opts.spread;
      const spd =
        opts.speed[0] + Math.random() * (opts.speed[1] - opts.speed[0]);
      const life =
        opts.life[0] + Math.random() * (opts.life[1] - opts.life[0]);
      this.pool.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        age: 0,
        life,
        size: 1.2 + Math.random() * 1.4,
        color: colors[i % colors.length],
      });
    }
  }

  step(context: CanvasRenderingContext2D, delta: number): void {
    if (!this.pool.length) return;
    const drag = Math.exp(-delta * 3.2);
    let write = 0;

    for (let i = 0; i < this.pool.length; i++) {
      const p = this.pool[i];
      p.age += delta;
      if (p.age >= p.life) continue;
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * delta;
      p.y += p.vy * delta;

      const t = p.age / p.life;
      const alpha = (1 - t) * (1 - t);
      const sz = p.size * (1 - t * 0.45);
      context.fillStyle = rgba(p.color, alpha);
      context.fillRect(p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
      this.pool[write++] = p;
    }

    this.pool.length = write;
  }
}
