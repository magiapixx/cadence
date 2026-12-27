import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { getShadowlessBallDataUrl } from '../utils/ballTexture';
import { isMotionDisabled } from '../utils/motion';

interface PhysicsItemConfig {
  id: string;
  src: string;
  xRatio: number;
  startY: number;
  imgOffsetX: number;
  imgOffsetY: number;
  initialAngleDeg: number;
  initialSpin: number;
  restitution: number;
  friction: number;
  density: number;
  dropDelayMs: number;
}

// 52 regulation unbranded optic-yellow padel balls (uniform real-world 6.5 cm diameter)
const PADEL_BALL_COUNT = 52;

const PHYSICS_ITEMS: PhysicsItemConfig[] = Array.from(
  { length: PADEL_BALL_COUNT },
  (_, i) => {
    const row = Math.floor(i / 10);
    const col = i % 10;
    const xBase = 0.05 + (col / 9) * 0.9;
    const jitter = (((i * 37) % 11) - 5) * 0.008;
    return {
      id: `padel-ball-${i}`,
      src: MEDIA_ASSETS.padelBallTexture,
      xRatio: Math.max(0.04, Math.min(0.96, xBase + jitter)),
      startY: -90 - (i % 5) * 44,
      imgOffsetX: 0,
      imgOffsetY: 0,
      initialAngleDeg: ((i * 53) % 360) - 180,
      initialSpin: (i % 2 === 0 ? 1 : -1) * (0.01 + (i % 4) * 0.004),
      restitution: 0.56,
      friction: 0.22,
      density: 0.0018,
      dropDelayMs: row * 170 + col * 28,
    };
  }
);

interface ActiveBodyRecord {
  config: PhysicsItemConfig;
  body: Matter.Body;
  size: number;
}

interface FallingBallsLayerProps {
  containerRef: React.RefObject<HTMLElement | null>;
  darkSurface?: boolean;
}

export function FallingBallsLayer({
  containerRef,
  darkSurface = false,
}: FallingBallsLayerProps) {
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const spinRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [shadowlessBallUrl, setShadowlessBallUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    let active = true;
    getShadowlessBallDataUrl(MEDIA_ASSETS.padelBallTexture).then((url) => {
      if (active) setShadowlessBallUrl(url);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const prefersReducedMotion = isMotionDisabled();

    const width = containerEl.clientWidth || window.innerWidth;
    const height = containerEl.clientHeight || window.innerHeight;
    const computeBallSize = (w: number, h: number) =>
      w < 640
        ? Math.max(54, Math.min(68, Math.round(w * 0.155)))
        : Math.max(76, Math.min(104, Math.round(Math.min(w * 0.072, h * 0.12))));
    let ballSize = computeBallSize(width, height);

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.12, scale: 0.001 },
      positionIterations: 10,
      velocityIterations: 8,
    });

    const wallThick = 160;
    const floorWall = Matter.Bodies.rectangle(
      width / 2,
      height + wallThick / 2,
      width + wallThick * 4,
      wallThick,
      { isStatic: true, friction: 0.45, restitution: 0.25 }
    );
    const leftWall = Matter.Bodies.rectangle(
      -wallThick / 2,
      height / 2,
      wallThick,
      height * 6,
      { isStatic: true, friction: 0.28, restitution: 0.38 }
    );
    const rightWall = Matter.Bodies.rectangle(
      width + wallThick / 2,
      height / 2,
      wallThick,
      height * 6,
      { isStatic: true, friction: 0.28, restitution: 0.38 }
    );

    Matter.Composite.add(engine.world, [floorWall, leftWall, rightWall]);

    const records: ActiveBodyRecord[] = [];
    const timeouts: number[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let accumulator = 0;
    const FIXED_STEP = 1000 / 60;
    let started = false;

    const syncDom = (record: ActiveBodyRecord) => {
      const el = itemRefs.current[record.config.id];
      const spinEl = spinRefs.current[record.config.id];
      if (!el) return;
      const { x, y } = record.body.position;
      const angle = record.body.angle;
      el.style.width = `${record.size}px`;
      el.style.height = `${record.size}px`;
      el.style.transform = `translate3d(${(x - record.size / 2).toFixed(2)}px, ${(
        y -
        record.size / 2
      ).toFixed(2)}px, 0)`;
      el.style.opacity = '1';
      if (spinEl) {
        spinEl.style.transform = `rotate(${angle.toFixed(4)}rad)`;
      }
    };

    const createRecord = (
      config: PhysicsItemConfig,
      idx: number,
      staticAtBottom = false
    ) => {
      const rect = containerEl.getBoundingClientRect();
      const cw = rect.width || width;
      const ch = rect.height || height;
      const size = ballSize;
      const x = Math.max(
        size / 2 + 4,
        Math.min(cw - size / 2 - 4, cw * config.xRatio)
      );
      const row = Math.floor(idx / 10);
      const y = staticAtBottom
        ? Math.max(size / 2, ch - size / 2 - row * size * 0.85)
        : config.startY;

      const body = Matter.Bodies.circle(x, y, size / 2, {
        restitution: config.restitution,
        friction: config.friction,
        frictionAir: 0.015,
        density: config.density,
        angle: (config.initialAngleDeg * Math.PI) / 180,
      });

      if (!staticAtBottom) {
        Matter.Body.setAngularVelocity(body, config.initialSpin);
        Matter.Body.setVelocity(body, {
          x: (((idx * 23) % 11) - 5) * 0.25,
          y: 2.2 + (idx % 3) * 0.55,
        });
      }

      const record: ActiveBodyRecord = { config, body, size };
      records.push(record);
      Matter.Composite.add(engine.world, body);
      syncDom(record);
    };

    const startPhysicsDrop = () => {
      if (started) return;
      started = true;

      if (prefersReducedMotion) {
        PHYSICS_ITEMS.forEach((cfg, idx) => createRecord(cfg, idx, true));
        return;
      }

      PHYSICS_ITEMS.forEach((cfg, idx) => {
        const tid = window.setTimeout(() => {
          createRecord(cfg, idx, false);
        }, cfg.dropDelayMs);
        timeouts.push(tid);
      });

      lastTime = performance.now();
      const step = (now: number) => {
        const elapsed = Math.min(64, Math.max(0, now - lastTime));
        lastTime = now;
        accumulator += elapsed;

        while (accumulator >= FIXED_STEP) {
          Matter.Engine.update(engine, FIXED_STEP);
          accumulator -= FIXED_STEP;
        }

        const cw = containerEl.clientWidth || window.innerWidth;
        const ch = containerEl.clientHeight || window.innerHeight;

        for (const rec of records) {
          const half = rec.size / 2;
          if (rec.body.position.x < half) {
            Matter.Body.setPosition(rec.body, {
              x: half,
              y: rec.body.position.y,
            });
            Matter.Body.setVelocity(rec.body, {
              x: Math.abs(rec.body.velocity.x) * 0.45,
              y: rec.body.velocity.y,
            });
          } else if (rec.body.position.x > cw - half) {
            Matter.Body.setPosition(rec.body, {
              x: cw - half,
              y: rec.body.position.y,
            });
            Matter.Body.setVelocity(rec.body, {
              x: -Math.abs(rec.body.velocity.x) * 0.45,
              y: rec.body.velocity.y,
            });
          }
          if (rec.body.position.y > ch - half + 24) {
            Matter.Body.setPosition(rec.body, {
              x: rec.body.position.x,
              y: ch - half,
            });
          }
          syncDom(rec);
        }

        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startPhysicsDrop();
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(containerEl);

    const handleResize = () => {
      const cw = containerEl.clientWidth || window.innerWidth;
      const ch = containerEl.clientHeight || window.innerHeight;
      Matter.Body.setPosition(floorWall, {
        x: cw / 2,
        y: ch + wallThick / 2,
      });
      Matter.Body.setPosition(leftWall, {
        x: -wallThick / 2,
        y: ch / 2,
      });
      Matter.Body.setPosition(rightWall, {
        x: cw + wallThick / 2,
        y: ch / 2,
      });

      const nextSize = computeBallSize(cw, ch);
      if (Math.abs(nextSize - ballSize) / ballSize > 0.08) {
        const scale = nextSize / ballSize;
        ballSize = nextSize;
        for (const rec of records) {
          Matter.Body.scale(rec.body, scale, scale);
          rec.size = ballSize;
          const half = rec.size / 2;
          const clampedX = Math.max(
            half + 2,
            Math.min(cw - half - 2, rec.body.position.x)
          );
          const clampedY = Math.min(ch - half, rec.body.position.y);
          Matter.Body.setPosition(rec.body, { x: clampedX, y: clampedY });
          syncDom(rec);
        }
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      timeouts.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      Matter.Engine.clear(engine);
    };
  }, [containerRef]);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {PHYSICS_ITEMS.map((item) => (
        <div
          key={item.id}
          data-physics-id={item.id}
          data-ball-kind="padel-ball"
          ref={(el) => {
            itemRefs.current[item.id] = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 rounded-full overflow-hidden pointer-events-none select-none"
        >
          <div
            ref={(el) => {
              spinRefs.current[item.id] = el;
            }}
            className="w-full h-full"
          >
            <img
              src={shadowlessBallUrl ?? item.src}
              alt=""
              draggable={false}
              aria-hidden="true"
              style={{
                transform: shadowlessBallUrl
                  ? 'scale(1.03)'
                  : `translate(${item.imgOffsetX}%, ${item.imgOffsetY}%) scale(2.14)`,
              }}
              className={
                shadowlessBallUrl
                  ? `w-full h-full object-cover pointer-events-none ${
                      darkSurface ? 'padel-ball-dark-mode' : ''
                    }`
                  : `w-full h-full object-contain brightness-[1.15] contrast-[0.94] pointer-events-none ${
                      darkSurface ? 'padel-ball-dark-mode' : ''
                    }`
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}
