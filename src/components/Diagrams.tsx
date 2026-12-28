import { useId } from "react";
import type { DiagramId } from "../data/types";

/**
 * Each diagram is drawn twice from the same content: a wide layout, and a stacked one for narrow
 * spaces, where the wide text would be too small to read.
 */
type Node = { id: string; title: string; sub?: string[]; accent?: boolean };
type Box = { x: number; y: number; w: number; h: number };
type Edge = { from: string; to: string; label?: string; dashed?: boolean };
type Layout = { width: number; height: number; boxes: Record<string, Box>; edges?: Edge[] };
type Spec = { label: string; note: string; nodes: Node[]; edges: Edge[]; wide: Layout; tall: Layout };

/** Joins the facing sides of two boxes with a straight or right-angled line. */
function route(a: Box, b: Box) {
  const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const gap = 5;
  if (a.x + a.w <= b.x) {
    const x1 = a.x + a.w + gap;
    const x2 = b.x - gap;
    const mid = (x1 + x2) / 2;
    return { d: ac.y === bc.y ? `M${x1} ${ac.y}H${x2}` : `M${x1} ${ac.y}H${mid}V${bc.y}H${x2}`, x: mid, y: ac.y };
  }
  const y1 = a.y + a.h + gap;
  const y2 = b.y - gap;
  // Drop straight down through the middle of whichever box is narrower.
  const x = a.w < b.w ? ac.x : bc.x;
  return { d: `M${x} ${y1}V${y2}`, x, y: (y1 + y2) / 2 };
}

function Drawing({ spec, layout, tall = false, className }: { spec: Spec; layout: Layout; tall?: boolean; className: string }) {
  const arrow = useId();
  return (
    <svg viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true" className={`diagram h-auto w-full ${className}`}>
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1 1 9 5 1 9" fill="none" stroke="var(--muted)" strokeWidth="1.6" />
        </marker>
      </defs>
      {(layout.edges ?? spec.edges).map((e) => {
        const line = route(layout.boxes[e.from], layout.boxes[e.to]);
        return (
          <g key={`${e.from}-${e.to}`}>
            <path d={line.d} fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray={e.dashed ? "5 5" : undefined} markerEnd={`url(#${arrow})`} />
            {e.label && (
              <text className="sub" fontSize="13.5" x={tall ? line.x + 12 : line.x} y={tall ? line.y + 4 : line.y - 11} textAnchor={tall ? "start" : "middle"}>
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {spec.nodes.map((n) => {
        const b = layout.boxes[n.id];
        const lines = n.sub ?? [];
        const top = b.y + b.h / 2 - lines.length * 9 + 5;
        return (
          <g key={n.id}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="8"
              fill={n.accent ? "var(--accent-soft)" : "var(--surface)"}
              stroke={n.accent ? "var(--accent)" : "var(--line-strong)"}
              strokeWidth={n.accent ? 1.5 : 1}
            />
            <text x={b.x + 14} y={top} fontSize="15.5" fontWeight="600">
              {n.title}
            </text>
            {lines.map((l, i) => (
              <text key={l} className="sub" x={b.x + 14} y={top + 19 + i * 17} fontSize="13.5">
                {l}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** Stacks boxes down a phone-width column. `gap` leaves room for an arrow, `tight` does not. */
function column(rows: { id: string; h: number; tight?: boolean }[]): Pick<Layout, "width" | "height" | "boxes"> {
  let y = 1;
  const boxes: Record<string, Box> = {};
  for (const r of rows) {
    boxes[r.id] = { x: 1, y, w: 288, h: r.h };
    y += r.h + (r.tight ? 8 : 36);
  }
  const last = boxes[rows[rows.length - 1].id];
  return { width: 290, height: last.y + last.h + 1, boxes };
}

const specs: Record<DiagramId, Spec> = {
  sync: {
    label:
      "How an offline sale reaches the server. The phone gives the sale an ID and saves it in local storage. The app sends it when there is a connection and tries again if that fails. The API checks the ID, and the database keeps one record.",
    note: "The ID exists before the first attempt, so every retry is recognised.",
    nodes: [
      { id: "phone", title: "Sale recorded", sub: ["ID created on the phone"], accent: true },
      { id: "outbox", title: "Local storage", sub: ["Saved in IndexedDB"] },
      { id: "api", title: "API", sub: ["Has this ID been seen?"], accent: true },
      { id: "db", title: "Database", sub: ["One record per ID"] },
    ],
    edges: [
      { from: "phone", to: "outbox" },
      { from: "outbox", to: "api", label: "send, retry", dashed: true },
      { from: "api", to: "db" },
    ],
    wide: {
      width: 860,
      height: 74,
      boxes: {
        phone: { x: 1, y: 1, w: 184, h: 72 },
        outbox: { x: 225, y: 1, w: 164, h: 72 },
        api: { x: 489, y: 1, w: 178, h: 72 },
        db: { x: 707, y: 1, w: 152, h: 72 },
      },
    },
    tall: column([{ id: "phone", h: 66 }, { id: "outbox", h: 66 }, { id: "api", h: 66 }, { id: "db", h: 66 }]),
  },
  "shared-api": {
    label:
      "Three applications share one API. The storefront for buyers, the partner sales app and the operations app all call the Laravel API, which holds the rules for prices, VAT, trade documents and permissions. The API uses a database, payment providers and container tracking.",
    note: "A rule changes once, in the API, and all three applications follow.",
    nodes: [
      { id: "store", title: "Storefront", sub: ["Buyers · Next.js"] },
      { id: "partner", title: "Partner app", sub: ["Sales partners · Android"] },
      { id: "ops", title: "Operations app", sub: ["Staff · React Native"] },
      { id: "api", title: "Laravel API", sub: ["Prices and VAT", "Trade documents", "Permissions"], accent: true },
      { id: "db", title: "PostgreSQL" },
      { id: "pay", title: "Stripe and Adyen" },
      { id: "track", title: "Container tracking" },
    ],
    edges: [
      { from: "store", to: "api" },
      { from: "partner", to: "api" },
      { from: "ops", to: "api" },
      { from: "api", to: "db" },
      { from: "api", to: "pay" },
      { from: "api", to: "track" },
    ],
    wide: {
      width: 860,
      height: 236,
      boxes: {
        store: { x: 1, y: 1, w: 220, h: 62 },
        partner: { x: 1, y: 87, w: 220, h: 62 },
        ops: { x: 1, y: 173, w: 220, h: 62 },
        api: { x: 321, y: 50, w: 218, h: 136 },
        db: { x: 639, y: 9, w: 220, h: 46 },
        pay: { x: 639, y: 95, w: 220, h: 46 },
        track: { x: 639, y: 181, w: 220, h: 46 },
      },
    },
    tall: {
      ...column([
        { id: "store", h: 56, tight: true },
        { id: "partner", h: 56, tight: true },
        { id: "ops", h: 56 },
        { id: "api", h: 98 },
        { id: "db", h: 42, tight: true },
        { id: "pay", h: 42, tight: true },
        { id: "track", h: 42 },
      ]),
      edges: [{ from: "ops", to: "api" }, { from: "api", to: "db" }],
    },
  },
  queue: {
    label:
      "How a ticket sale avoids waiting for outside services. The sale is saved straight away, so the counter can move on. A Redis queue then sends the tax invoice to EFRIS and handles the Mobile Money confirmation, trying again if either is slow.",
    note: "Solid lines happen during the sale. Dashed lines happen afterwards.",
    nodes: [
      { id: "counter", title: "Ticket counter", sub: ["Customer buys a ticket"] },
      { id: "sale", title: "Sale saved", sub: ["Counter moves on"], accent: true },
      { id: "queue", title: "Redis queue", sub: ["Retries when needed"] },
      { id: "efris", title: "Tax invoice", sub: ["URA EFRIS"] },
      { id: "momo", title: "Mobile Money", sub: ["Payment confirmation"] },
    ],
    edges: [
      { from: "counter", to: "sale" },
      { from: "sale", to: "queue", dashed: true },
      { from: "queue", to: "efris", dashed: true },
      { from: "queue", to: "momo", dashed: true },
    ],
    wide: {
      width: 860,
      height: 164,
      boxes: {
        counter: { x: 1, y: 49, w: 190, h: 66 },
        sale: { x: 235, y: 49, w: 150, h: 66 },
        queue: { x: 429, y: 49, w: 176, h: 66 },
        efris: { x: 669, y: 1, w: 190, h: 66 },
        momo: { x: 669, y: 97, w: 190, h: 66 },
      },
    },
    tall: {
      ...column([{ id: "counter", h: 62 }, { id: "sale", h: 62 }, { id: "queue", h: 62 }, { id: "efris", h: 58, tight: true }, { id: "momo", h: 58 }]),
      edges: [
        { from: "counter", to: "sale" },
        { from: "sale", to: "queue", dashed: true },
        { from: "queue", to: "efris", dashed: true },
      ],
    },
  },
  tenancy: {
    label:
      "Several cinemas share one Laravel platform. Two developers build it together, and John contributes to scheduling, pricing, seating, booking and offline ticketing. The platform serves a customer website, sales and scanning tools that work offline, and background jobs for tax and Mobile Money.",
    note: "Highlighted: areas I contribute to.",
    nodes: [
      { id: "tenants", title: "Several cinemas", sub: ["One shared platform"] },
      { id: "mine", title: "Schedules, prices, seats, bookings", sub: ["Shared booking platform"], accent: true },
      { id: "theirs", title: "Other platform modules", sub: ["Two-person team"] },
      { id: "web", title: "Customer website", sub: ["Light on slow networks"] },
      { id: "pos", title: "Sales and scanning", sub: ["Works offline"], accent: true },
      { id: "jobs", title: "Background jobs", sub: ["Tax and Mobile Money"] },
    ],
    edges: [
      { from: "tenants", to: "mine" },
      { from: "tenants", to: "theirs" },
      { from: "mine", to: "web" },
      { from: "mine", to: "pos" },
      { from: "theirs", to: "jobs" },
    ],
    wide: {
      width: 600,
      height: 304,
      boxes: {
        tenants: { x: 1, y: 1, w: 598, h: 62 },
        mine: { x: 1, y: 109, w: 326, h: 78 },
        theirs: { x: 339, y: 109, w: 260, h: 78 },
        web: { x: 1, y: 233, w: 190, h: 70 },
        pos: { x: 205, y: 233, w: 190, h: 70 },
        jobs: { x: 409, y: 233, w: 190, h: 70 },
      },
    },
    tall: {
      ...column([
        { id: "tenants", h: 60 },
        { id: "mine", h: 64, tight: true },
        { id: "theirs", h: 60 },
        { id: "web", h: 54, tight: true },
        { id: "pos", h: 54, tight: true },
        { id: "jobs", h: 54 },
      ]),
      edges: [{ from: "tenants", to: "mine" }, { from: "theirs", to: "web" }],
    },
  },
  "on-device": {
    label:
      "How WellaPath works without a network. Published content is downloaded when there is a connection and saved on the phone. The decision engine uses the saved copy and the user's answers to show a result. The answers stay on the phone.",
    note: "Only published content crosses the network. Answers stay on the phone.",
    nodes: [
      { id: "config", title: "Published content", sub: ["Versioned files"] },
      { id: "saved", title: "Saved on the phone", sub: ["Last working copy"], accent: true },
      { id: "engine", title: "Decision engine", sub: ["Runs on the phone"], accent: true },
      { id: "result", title: "Result", sub: ["Shown to the user"] },
    ],
    edges: [
      { from: "config", to: "saved", label: "when online", dashed: true },
      { from: "saved", to: "engine" },
      { from: "engine", to: "result" },
    ],
    wide: {
      width: 860,
      height: 74,
      boxes: {
        config: { x: 1, y: 1, w: 166, h: 72 },
        saved: { x: 267, y: 1, w: 176, h: 72 },
        engine: { x: 483, y: 1, w: 170, h: 72 },
        result: { x: 693, y: 1, w: 166, h: 72 },
      },
    },
    tall: column([{ id: "config", h: 66 }, { id: "saved", h: 66 }, { id: "engine", h: 66 }, { id: "result", h: 66 }]),
  },
};

export default function Diagram({ id, className = "" }: { id: DiagramId; className?: string }) {
  const spec = specs[id];
  const compact = spec.wide.width <= 600;
  return (
    <figure className={`rounded-xl border border-line bg-surface-2 p-4 sm:p-7 ${className}`}>
      <div role="img" aria-label={spec.label} className="@container">
        <Drawing spec={spec} layout={spec.wide} className={compact ? "hidden @min-[30rem]:block" : "hidden @min-[45rem]:block"} />
        <Drawing spec={spec} layout={spec.tall} tall className={`mx-auto max-w-80 ${compact ? "@min-[30rem]:hidden" : "@min-[45rem]:hidden"}`} />
      </div>
      <figcaption className="mt-4 text-sm text-muted">{spec.note}</figcaption>
    </figure>
  );
}

/** The stacked drawing on its own, sized to the height of its container. */
export function DiagramPreview({ id }: { id: DiagramId }) {
  const spec = specs[id];
  return (
    <div role="img" aria-label={spec.label} className="h-full">
      <Drawing spec={spec} layout={spec.tall} tall className="h-full! w-auto!" />
    </div>
  );
}
