import { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

// A small map made from OpenStreetMap tiles. It needs no access key.
// Drag to move, use the buttons to zoom, click a price to pick a retreat.

export interface MapPoint { id: string; lat: number; lon: number; label: string }

const TILE = 256;
const worldX = (lon: number, zoom: number) => ((lon + 180) / 360) * TILE * 2 ** zoom;
const worldY = (lat: number, zoom: number) => {
  const clamped = Math.max(-85, Math.min(85, lat));
  const rad = (clamped * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * TILE * 2 ** zoom;
};
const lonAt = (x: number, zoom: number) => (x / (TILE * 2 ** zoom)) * 360 - 180;
const latAt = (y: number, zoom: number) => {
  const n = Math.PI - (2 * Math.PI * y) / (TILE * 2 ** zoom);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
};

interface Props {
  points: MapPoint[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  user?: { lat: number; lon: number } | null;
  /** Change this to make the map zoom to fit the points again. */
  fitKey?: string;
  className?: string;
}

export const TileMap = ({ points, selectedId, onSelect, user, fitKey, className }: Props) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [view, setView] = useState({ lat: 20, lon: 10, zoom: 2 });
  const drag = useRef<{ x: number; y: number; cx: number; cy: number; moved: boolean } | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setSize({ w: box.clientWidth, h: box.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Zoom to fit all the points (and the visitor, when known).
  useEffect(() => {
    if (!size.w || !size.h) return;
    const all = [...points, ...(user ? [{ id: "me", lat: user.lat, lon: user.lon, label: "" }] : [])];
    if (all.length === 0) return;
    const lats = all.map((p) => p.lat);
    const lons = all.map((p) => p.lon);
    const mid = { lat: (Math.max(...lats) + Math.min(...lats)) / 2, lon: (Math.max(...lons) + Math.min(...lons)) / 2 };
    let zoom = all.length === 1 ? 9 : 12;
    if (all.length > 1) {
      for (; zoom > 1; zoom--) {
        const w = worldX(Math.max(...lons), zoom) - worldX(Math.min(...lons), zoom);
        const h = worldY(Math.min(...lats), zoom) - worldY(Math.max(...lats), zoom);
        if (w <= size.w - 140 && h <= size.h - 140) break;
      }
    }
    // Centre on the middle of the points in map space, so tall areas look right.
    const cy = (worldY(Math.max(...lats), zoom) + worldY(Math.min(...lats), zoom)) / 2;
    setView({ lat: latAt(cy, zoom), lon: mid.lon, zoom });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, size.w > 0 && size.h > 0, user?.lat, user?.lon]);

  const cx = worldX(view.lon, view.zoom);
  const cy = worldY(view.lat, view.zoom);
  const left = cx - size.w / 2;
  // When the whole world is shorter than the box, keep it in the middle.
  const worldH = TILE * 2 ** view.zoom;
  const top = worldH < size.h ? (worldH - size.h) / 2 : cy - size.h / 2;

  const tiles = useMemo(() => {
    if (!size.w || !size.h) return [];
    const count = 2 ** view.zoom;
    const list: { key: string; src: string; x: number; y: number }[] = [];
    for (let tx = Math.floor(left / TILE); tx <= Math.floor((left + size.w) / TILE); tx++) {
      for (let ty = Math.floor(top / TILE); ty <= Math.floor((top + size.h) / TILE); ty++) {
        if (ty < 0 || ty >= count) continue;
        const wrapped = ((tx % count) + count) % count;
        list.push({ key: `${view.zoom}/${tx}/${ty}`, src: `https://tile.openstreetmap.org/${view.zoom}/${wrapped}/${ty}.png`, x: tx * TILE - left, y: ty * TILE - top });
      }
    }
    return list;
  }, [left, top, size.w, size.h, view.zoom]);

  const zoomBy = (by: number) => setView((v) => ({ ...v, zoom: Math.max(1, Math.min(16, v.zoom + by)) }));

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, cx, cy, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const nx = d.cx - (e.clientX - d.x);
    const ny = d.cy - (e.clientY - d.y);
    setView((v) => ({ ...v, lon: lonAt(nx, v.zoom), lat: latAt(ny, v.zoom) }));
  };
  const onPointerUp = () => { drag.current = null; };

  return (
    <div
      ref={boxRef}
      className={cn("relative touch-none select-none overflow-hidden bg-[linear-gradient(#aad3df_50%,#f2efe9_50%)]", drag.current ? "cursor-grabbing" : "cursor-grab", className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="application"
      aria-label="Map of retreats"
    >
      {tiles.map((t) => (
        <img key={t.key} src={t.src} alt="" draggable={false} width={TILE} height={TILE} className="pointer-events-none absolute max-w-none" style={{ left: Math.round(t.x), top: Math.round(t.y) }} />
      ))}

      {user && (
        <span
          className="absolute z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2563EB]/25 text-[0px]"
          style={{ left: worldX(user.lon, view.zoom) - left, top: worldY(user.lat, view.zoom) - top }}
          title="You are here"
        >
          <span className="h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2563EB] text-[0px]" />
        </span>
      )}

      {points.map((p) => {
        const picked = p.id === selectedId;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect?.(p.id)}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] font-semibold shadow-[0_6px_16px_-6px_rgba(16,24,40,0.5)] transition-transform",
              picked ? "z-30 scale-110 border-[#174D3A] bg-[#174D3A] text-white" : "z-20 border-white bg-white text-[#0F2F25] hover:scale-105",
            )}
            style={{ left: worldX(p.lon, view.zoom) - left, top: worldY(p.lat, view.zoom) - top - 4 }}
          >
            {p.label}
          </button>
        );
      })}

      <div className="absolute right-3 top-3 z-40 flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-md">
        <button type="button" aria-label="Zoom in" onClick={() => zoomBy(1)} className="flex h-10 w-10 items-center justify-center text-[#0F2F25] hover:bg-neutral-100"><Plus className="h-4 w-4" /></button>
        <span className="h-px bg-neutral-200 text-[0px]" />
        <button type="button" aria-label="Zoom out" onClick={() => zoomBy(-1)} className="flex h-10 w-10 items-center justify-center text-[#0F2F25] hover:bg-neutral-100"><Minus className="h-4 w-4" /></button>
      </div>

      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-1 right-1 z-40 rounded bg-white/85 px-1.5 py-0.5 text-[11px] text-neutral-700"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  );
};
