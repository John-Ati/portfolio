import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { TECH_ICONS, monogram } from '../../core/icons/tech-icons';
import { MotionService } from '../../core/services/motion.service';

export interface SphereItem {
  readonly name: string;
  readonly icon?: string;
}

interface SphereNode {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly path: Path2D | null;
  readonly label: string;
  readonly neighbors: readonly number[];
}

interface Projected {
  readonly index: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly scale: number;
}

/** Characters used for the wireframe, from far (dim) to near (dense). */
const ASCII_RAMP = '.:-=+*#%';

interface Palette {
  /** 'r, g, b' channels for rgba(). */
  readonly accent: string;
  readonly text: string;
  readonly bg: string;
}
const AUTO_SPEED = 0.0032;

/**
 * Interactive 3D sphere of technology icons drawn on a 2D canvas (no 3D library).
 * Decorative: the same technologies are listed accessibly in the Skills section.
 */
@Component({
  selector: 'app-tech-sphere',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas aria-hidden="true"></canvas>
    <p class="hint mono" aria-hidden="true">// arrastra para girar</p>`,
  styles: `
    :host {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 1;
    }
    canvas {
      width: 100%;
      height: 100%;
      cursor: grab;
      touch-action: pan-y;
    }
    canvas:active {
      cursor: grabbing;
    }
    .hint {
      position: absolute;
      right: 0;
      bottom: 0;
      color: var(--text-dim);
      font-size: 0.7rem;
    }
  `,
})
export class TechSphere {
  readonly items = input.required<readonly SphereItem[]>();

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.start());
  }

  private start(): void {
    const canvas = this.canvasRef().nativeElement;
    const context = canvas.getContext('2d');
    if (!context) return;
    const ctx: CanvasRenderingContext2D = context;

    const nodes = buildNodes(this.items());
    let width = 0;
    let height = 0;
    let rotationX = -0.35;
    let rotationY = 0;
    let velocityX = 0;
    let velocityY = this.motion.prefersReducedMotion() ? 0 : AUTO_SPEED;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let frame = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const rotate = (x: number, y: number, z: number): [number, number, number] => {
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);
      return [x1, y * cosX - z1 * sinX, y * sinX + z1 * cosX];
    };

    let palette = readPalette(canvas);

    const draw = () => {
      if (!width || !height) return;
      const radius = Math.min(width, height) * (width < 480 ? 0.38 : 0.36);
      const cx = width / 2;
      const cy = height / 2;
      const depth = 2.6;
      ctx.clearRect(0, 0, width, height);

      // Glowing core.
      const pulse = 0.55 + 0.15 * Math.sin(time / 40);
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.75);
      core.addColorStop(0, `rgba(${palette.accent}, ${0.22 * pulse})`);
      core.addColorStop(1, `rgba(${palette.accent}, 0)`);
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, width, height);

      // Wireframe drawn with ASCII characters, denser and brighter when closer to the viewer.
      ctx.lineWidth = 1;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `${Math.max(9, Math.round(radius * 0.05))}px 'JetBrains Mono Variable', monospace`;
      const ring = (point: (t: number) => [number, number, number]) => {
        for (let step = 0; step < 72; step++) {
          const [x, y, z] = rotate(...point((step / 72) * Math.PI * 2));
          const s = depth / (depth - z);
          const front = (z + 1) / 2;
          const char =
            ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.floor(front * ASCII_RAMP.length))];
          ctx.fillStyle = `rgba(${palette.accent}, ${(0.12 + 0.4 * front).toFixed(3)})`;
          ctx.fillText(char, cx + x * radius * s, cy + y * radius * s);
        }
      };
      for (const lat of [-0.55, 0, 0.55]) {
        const r = Math.cos(lat);
        const y = Math.sin(lat);
        ring((t) => [Math.cos(t) * r, y, Math.sin(t) * r]);
      }
      for (const lon of [0, Math.PI / 2]) {
        ring((t) => [Math.cos(t) * Math.cos(lon), Math.sin(t), Math.cos(t) * Math.sin(lon)]);
      }

      // Project and sort back to front.
      const projected: Projected[] = nodes.map((node, index) => {
        const [x, y, z] = rotate(node.x, node.y, node.z);
        const scale = depth / (depth - z);
        return { index, x: cx + x * radius * scale, y: cy + y * radius * scale, z, scale };
      });
      const byIndex = projected.slice();
      projected.sort((a, b) => a.z - b.z);

      // Connections between neighbors (dashed, like a terminal diagram).
      ctx.setLineDash([2, 5]);
      for (const point of byIndex) {
        for (const neighbor of nodes[point.index].neighbors) {
          if (neighbor < point.index) continue;
          const other = byIndex[neighbor];
          const alpha = 0.05 + 0.2 * ((point.z + other.z) / 4 + 0.5);
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(${palette.accent}, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      ctx.setLineDash([]);

      // Icons.
      const baseSize = Math.max(18, radius * 0.17);
      for (const point of projected) {
        const node = nodes[point.index];
        const front = (point.z + 1) / 2;
        const size = baseSize * point.scale;
        const alpha = 0.25 + 0.75 * front;

        ctx.beginPath();
        ctx.arc(point.x, point.y, size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.bg}, ${0.6 + 0.35 * front})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${palette.accent}, ${0.15 + 0.45 * front})`;
        ctx.stroke();

        ctx.fillStyle =
          front > 0.72 ? `rgba(${palette.text}, ${alpha})` : `rgba(${palette.accent}, ${alpha})`;
        if (node.path) {
          ctx.save();
          ctx.translate(point.x - size / 2, point.y - size / 2);
          ctx.scale(size / 24, size / 24);
          ctx.fill(node.path);
          ctx.restore();
        } else {
          ctx.font = `700 ${Math.round(size * 0.5)}px 'JetBrains Mono Variable', monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.label, point.x, point.y);
        }
      }
    };

    const tick = () => {
      frame = 0;
      if (!visible || document.hidden) return;
      time++;
      if (!dragging) {
        const auto = this.motion.prefersReducedMotion() ? 0 : AUTO_SPEED;
        velocityY += (auto - velocityY) * 0.02;
        velocityX *= 0.95;
      }
      rotationY += velocityY;
      rotationX = clamp(rotationX + velocityX, -1.2, 1.2);
      draw();
      if (this.motion.prefersReducedMotion() && !dragging && Math.abs(velocityY) < 0.0002) return;
      frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
      schedule();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      velocityY = (event.clientX - lastX) * 0.005;
      velocityX = (event.clientY - lastY) * 0.003;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    visibilityObserver.observe(canvas);
    const onVisibility = () => !document.hidden && schedule();
    document.addEventListener('visibilitychange', onVisibility);

    // Re-read colors when the theme changes.
    const themeObserver = new MutationObserver(() => {
      palette = readPalette(canvas);
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    resize();
    schedule();

    this.destroyRef.onDestroy(() => {
      themeObserver.disconnect();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    });
  }
}

/** Evenly distributes items on a unit sphere (Fibonacci lattice) and links each to its 2 nearest. */
function buildNodes(items: readonly SphereItem[]): SphereNode[] {
  const count = items.length;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points = items.map((_, i) => {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
  });
  return items.map((item, i) => {
    const neighbors = points
      .map((p, j) => ({
        j,
        d: (p.x - points[i].x) ** 2 + (p.y - points[i].y) ** 2 + (p.z - points[i].z) ** 2,
      }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .map(({ j }) => j);
    const icon = item.icon ? TECH_ICONS[item.icon] : undefined;
    return {
      ...points[i],
      path: icon ? new Path2D(icon.path) : null,
      label: monogram(item.name),
      neighbors,
    };
  });
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function readPalette(element: HTMLElement): Palette {
  const style = getComputedStyle(element);
  const channels = (name: string, fallback: string) =>
    (style.getPropertyValue(name).trim() || fallback).split(/[\s,]+/).join(', ');
  return {
    accent: channels('--accent-rgb', '56 199 255'),
    bg: channels('--bg-rgb', '10 13 19'),
    text: toChannels(style.getPropertyValue('--text').trim()) ?? '232, 236, 243',
  };
}

/** Converts '#rrggbb' to 'r, g, b'. */
function toChannels(hex: string): string | null {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) return null;
  const value = Number.parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255].join(', ');
}
