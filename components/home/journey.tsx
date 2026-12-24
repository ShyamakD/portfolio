"use client";

import { useEffect, useRef, useState } from "react";
import { Bus } from "./bus";
import { playHonk } from "./honk";
import styles from "./home.module.css";

const INK = "#17120f";

type Point = { x: number; y: number };
type Road = { d: string; width: number; height: number; small: boolean };

/* Straight runs joined by rounded corners. y never decreases, so any scroll
   position maps to exactly one place on the road. */
function roundedPath(points: Point[], radius: number) {
  const toward = (from: Point, to: Point) => {
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const t = Math.min(radius, length / 2) / length;
    return `${(from.x + (to.x - from.x) * t).toFixed(1)} ${(from.y + (to.y - from.y) * t).toFixed(1)}`;
  };
  return points
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      if (i === points.length - 1) return `L${p.x} ${p.y}`;
      return `L${toward(p, points[i - 1])}Q${p.x} ${p.y} ${toward(p, points[i + 1])}`;
    })
    .join("");
}

export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const bus = useRef<HTMLButtonElement>(null);
  const position = useRef(0);
  const [road, setRoad] = useState<Road | null>(null);
  const [down, setDown] = useState(true);
  const [honks, setHonks] = useState(0);

  /* Lay the road through every [data-lane], crossing the page between them. */
  useEffect(() => {
    const page = root.current?.parentElement;
    if (!page) return;
    const lay = () => {
      const origin = page.getBoundingClientRect();
      const lanes = [...page.querySelectorAll("[data-lane]")].map((el) => {
        const box = el.getBoundingClientRect();
        return {
          x: Math.round(box.left - origin.left + box.width / 2),
          top: box.top - origin.top,
          bottom: box.bottom - origin.top,
        };
      });
      if (!lanes.length) return;
      const small = origin.width <= 760;
      const height = page.offsetHeight;
      const points: Point[] = [{ x: lanes[0].x, y: -60 }];
      lanes.slice(1).forEach((lane, i) => {
        const last = lanes[i];
        const inset = (lane.top - last.bottom) * 0.3;
        points.push(
          { x: last.x, y: Math.round(last.bottom + inset) },
          { x: lane.x, y: Math.round(lane.top - inset) },
        );
      });
      points.push({ x: lanes[lanes.length - 1].x, y: height + 60 });
      const next = { d: roundedPath(points, small ? 60 : 120), width: origin.width, height, small };
      setRoad((old) => (old && old.d === next.d && old.height === next.height ? old : next));
    };
    lay();
    const watcher = new ResizeObserver(lay);
    watcher.observe(page);
    return () => watcher.disconnect();
  }, []);

  /* Drive the bus to wherever the reader is. */
  useEffect(() => {
    const line = path.current;
    const el = bus.current;
    const art = el?.querySelector<SVGSVGElement>("svg");
    if (!road || !line || !el || !art) return;

    const sign = art.querySelector<SVGGElement>("[data-sign]");
    const wheels = art.querySelectorAll<SVGGElement>("[data-wheel]");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = line.getTotalLength();
    const step = 8;
    const heights: number[] = [];
    for (let l = 0; l <= total; l += step) heights.push(line.getPointAtLength(l).y);

    const lengthAt = (y: number) => {
      let low = 0;
      let high = heights.length - 1;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (heights[mid] < y) low = mid + 1;
        else high = mid;
      }
      return low * step;
    };
    /* Averaging nearby heights spreads each crossing over more scrolling. */
    const smoothLengthAt = (y: number) => {
      let sum = 0;
      for (let k = -4; k <= 4; k++) sum += lengthAt(y + k * 32);
      return sum / 9;
    };

    let forward = true;
    let facing = 0;
    let tilt = 0;
    let roll = 0;
    let frame = 0;
    let before = 0;

    const draw = (now: number) => {
      /* Ease by elapsed time, so slow devices keep up with the reader too. */
      const elapsed = before ? Math.min(500, now - before) : 16;
      before = now;
      const ease = still ? 1 : 1 - Math.exp(-elapsed / 130);
      const steer = still ? 1 : 1 - Math.exp(-elapsed / 80);

      const view = window.innerHeight;
      const scrolled = Math.max(0, window.scrollY);
      const target = smoothLengthAt(scrolled + view * (0.42 + 0.08 * Math.min(1, scrolled / view)));
      const gap = target - position.current;
      const move = gap * ease;
      position.current += move;
      if (Math.abs(gap) > 6 && forward !== gap > 0) {
        forward = gap > 0;
        setDown(forward);
      }

      const at = position.current;
      const here = line.getPointAtLength(at);
      const a = line.getPointAtLength(Math.max(0, at - 12));
      const b = line.getPointAtLength(Math.min(total, at + 12));
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const flat = Math.abs(dx) / (Math.hypot(dx, dy) || 1);

      /* On a straight drop, keep the direction of the crossing just finished. */
      let heading = 1;
      for (let l = at; l > 0; l -= 40) {
        const run = line.getPointAtLength(l).x - line.getPointAtLength(Math.max(0, l - 12)).x;
        if (Math.abs(run) > 6) {
          heading = Math.sign(run);
          break;
        }
      }
      const wanted = heading * (forward ? 1 : -1);
      const lean =
        flat > 0.3 ? Math.max(-12, Math.min(12, (Math.atan(dy / dx) * 180) / Math.PI)) * flat : 0;
      if (!facing) facing = wanted;
      facing += (wanted - facing) * steer;
      tilt += (lean - tilt) * steer;
      roll += Math.abs(move) * 1.6;

      el.style.transform = `translate(${here.x.toFixed(1)}px, ${here.y.toFixed(1)}px) translate(-50%, -80%) rotate(${tilt.toFixed(2)}deg)`;
      art.style.transform = `scaleX(${Math.abs(facing) < 0.12 ? 0.12 * wanted : facing.toFixed(3)})`;
      if (sign) sign.style.transform = facing < 0 ? "scaleX(-1)" : "";
      wheels.forEach((wheel) => {
        wheel.style.transform = `rotate(${(roll % 360).toFixed(1)}deg)`;
      });

      const settled =
        still ||
        (Math.abs(gap) < 0.4 && Math.abs(wanted - facing) < 0.01 && Math.abs(lean - tilt) < 0.05);
      frame = settled ? 0 : requestAnimationFrame(draw);
      if (settled) before = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [road]);

  const thick = road?.small ? 40 : 96;

  return (
    <div ref={root} className={styles.journey}>
      <svg width={road?.width ?? 0} height={road?.height ?? 0} aria-hidden="true">
        {road && (
          <g fill="none">
            <path d={road.d} stroke={INK} strokeWidth={thick + (road.small ? 8 : 13)} />
            <path ref={path} d={road.d} stroke="#4a4744" strokeWidth={thick} />
            <path
              d={road.d}
              stroke="#fff8e6"
              strokeWidth={road.small ? 4 : 7}
              strokeDasharray={road.small ? "24 22" : "46 38"}
            />
          </g>
        )}
      </svg>
      <button
        ref={bus}
        type="button"
        className={styles.bus}
        aria-label="Honk the bus horn"
        onClick={() => {
          setHonks((n) => n + 1);
          playHonk();
        }}
      >
        {honks > 0 && (
          <span key={honks} className={styles.honk} aria-hidden="true">
            <span lang="mr">पॉम पॉम!</span>
            <small>Honk honk!</small>
          </span>
        )}
        {/* The painted board is too small to read on phones, so repeat it here. */}
        <span className={styles.roofBoard} aria-hidden="true">
          {down ? "To New York" : "To Pune"}
        </span>
        <Bus down={down} />
      </button>
    </div>
  );
}
