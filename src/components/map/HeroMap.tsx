"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Cypher } from "../Cypher";
import { LogoPetals } from "../LogoPetals";
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  coasts,
  edgeLabelAt,
  edgePath,
  edges,
  nodes,
  routeEdges,
  routePath,
  routes,
  type NodeId,
  type Route,
} from "./atlas";

const INK = "rgb(var(--ink))";
const HALO = "rgb(var(--halo))";
const SEA = "rgb(var(--sea))";
const ROUTE = "rgb(var(--route))";
const ROUTE_TEXT = "rgb(var(--route-text))";

/** Whether a box fits in the part of the map that phones show for a route. */
function fits(route: Route, x1: number, y1: number, x2: number, y2: number) {
  const [x, y, width] = route.view;
  return x1 >= x && x2 <= x + width && y1 >= y && y2 <= y + width * 0.85;
}

function Scenery({ route }: { route: Route }) {
  // Phones crop the map, so they skip any drawing that the crop would cut in half.
  const onPhones = (...box: [number, number, number, number]) => (fits(route, ...box) ? undefined : "max-sm:hidden");
  return (
    <>
      <g fill="none" strokeLinejoin="round">
        {/* Rings of water around each coast: wide strokes stacked under narrower ones. */}
        {[
          [64, "rgb(var(--ring-1))"],
          [61, SEA],
          [40, "rgb(var(--ring-2))"],
          [37, SEA],
          [20, "rgb(var(--ring-3))"],
          [16, "rgb(var(--shallows))"],
        ].map(([width, color]) => (
          <g key={width} stroke={color as string} strokeWidth={width}>
            {coasts.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        ))}
      </g>
      <g fill="rgb(var(--land))" stroke={INK} strokeWidth={2.75} strokeLinejoin="round">
        {coasts.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      <g className="font-display" fill={INK} opacity={0.13} fontWeight={800}>
        <text x={484} y={268} fontSize={60} letterSpacing={10} transform="rotate(-4 484 268)" className={onPhones(484, 212, 640, 270)}>
          AWS
        </text>
      </g>
      <g className="font-sea" fill="rgb(var(--sea-text))" fontStyle="italic" fontSize={21}>
        <text x={120} y={206} textAnchor="middle" className={onPhones(98, 190, 142, 212)}>Okta</text>
        <text x={776} y={328} textAnchor="middle" className={onPhones(744, 310, 808, 334)}>GitHub</text>
        <text x={20} y={272} fontSize={26} className={onPhones(20, 250, 124, 306)}>
          <tspan x={20}>The open</tspan>
          <tspan x={44} dy={28}>internet</tspan>
        </text>
        <text x={548} y={608} textAnchor="end" className={onPhones(436, 590, 676, 614)}>Here be CVEs</text>
      </g>

      {/* Hills */}
      <g fill="rgb(var(--land-deep))" stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" opacity={0.75}>
        <path d="M352 104l15-24 15 24M371 104l11-17 12 17" className={onPhones(350, 78, 396, 106)} />
        <path d="M628 206l14-23 15 23" className={onPhones(626, 181, 659, 208)} />
        <path d="M314 344l14-22 14 22M330 344l11-17 12 17" className={onPhones(312, 320, 355, 346)} />
        <path d="M424 524l12-20 13 20M442 524l10-15 11 15" className={onPhones(422, 502, 465, 526)} />
      </g>

      {/* Ship */}
      <g transform="translate(126 372)">
        <g className="map-bob" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round">
          <path d="M0-38V2" fill="none" />
          <path d="M3-36c15 5 21 17 20 31H3z" fill="#fff" />
          <path d="M-3-30c-10 7-14 15-14 25h14z" fill="#F2743A" />
          <path d="M-24 2h50c-3 11-8 16-15 16h-22C-18 18-22 12-24 2z" fill="#DF3B26" />
          <path d="M0-38l11-5-11-4z" fill="#207495" />
        </g>
        <path d="M-34 23q7-6 14 0t14 0 14 0 14 0 14 0" fill="none" stroke="#5FA3B7" strokeWidth={2.5} strokeLinecap="round" />
      </g>

      {/* Sea serpent */}
      <g transform="translate(626 592)" className={onPhones(436, 548, 676, 614)}>
        <g stroke={INK} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" fill="#207495">
          <path d="M-22 10c0-26 24-26 24 0h-8c0-13-8-13-8 0z" />
          <path d="M-52 10c-2-10 2-17 9-20-1 8 5 12 4 20z" />
          <path d="M14 10c-2-26-2-40 14-42 13-2 21 6 22 13 0 5-5 6-10 5l-10-1c-6 0-6 9-5 25z" />
          <path d="M20-32l-3-9 9 5M29-34l1-9 6 8" fill="#F2743A" />
          <circle cx={36} cy={-23} r={2} fill="#fff" strokeWidth={1.5} />
        </g>
        <path d="M-62 14q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#5FA3B7" strokeWidth={2.5} strokeLinecap="round" />
      </g>

      {/* Compass rose, made from the logo */}
      <g transform="translate(784 84)" className={onPhones(735, 18, 833, 133)}>
        {/* Drawn first so that the ring covers its base and it doesn't poke into the dial. */}
        <path d="M-10-42L0-66l10 24z" fill="#DF3B26" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <circle r={47} fill="rgb(var(--compass))" stroke={INK} strokeWidth={2.5} />
        <path
          d="M0-41v7M0 41v-7M41 0h-7M-41 0h7M29-29l-4 4M-29 29l4-4M29 29l-4-4M-29-29l4 4"
          stroke={INK}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <g transform="scale(.7) translate(-47 -50)">
          {/* The outline shows only in the dark theme, where the navy petal would disappear. */}
          <g stroke="rgb(var(--petal-edge))" strokeWidth={5} strokeLinejoin="round">
            <LogoPetals />
          </g>
          <LogoPetals />
        </g>
      </g>
    </>
  );
}

function Halo({ x, y, children, ...rest }: { x: number; y: number; children: ReactNode; className?: string; fill?: string; fontWeight?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      stroke={HALO}
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
      {...rest}
    >
      {children}
    </text>
  );
}

function Place({ id, state, className }: { id: NodeId; state: "off" | "on" | "goal"; className?: string }) {
  const { at: [x, y], name, icon: Icon } = nodes[id];
  const on = state !== "off";
  return (
    <g className={className}>
      <circle cx={x} cy={y + 2.5} r={21} fill="rgb(var(--node-shadow))" stroke="rgb(var(--node-shadow))" strokeWidth={2.5} />
      <circle cx={x} cy={y} r={21} fill={on ? (state === "goal" ? "#DF3B26" : "#207495") : "rgb(var(--surface))"} stroke={INK} strokeWidth={2.5} style={{ transition: "fill 200ms" }} />
      <Icon x={x - 12} y={y - 12} size={24} weight={on ? "fill" : "bold"} color={on ? "#fff" : INK} />
      <Halo x={x} y={y + 42} fill={INK} fontWeight={on ? 700 : 500} className="map-name font-sans">
        {name}
      </Halo>
    </g>
  );
}

function RouteLine({ route }: { route: Route }) {
  const d = routePath(route);
  const [x, y] = nodes[route.stops[route.stops.length - 1]].at;
  const maskId = `route-${route.id}`;
  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={MAP_WIDTH} height={MAP_HEIGHT}>
        <path d={d} pathLength={1} className="route-reveal" fill="none" stroke="#fff" strokeWidth={18} />
      </mask>
      <g mask={`url(#${maskId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={HALO} strokeWidth={9} />
        <path d={d} stroke={ROUTE} strokeWidth={4.5} strokeDasharray="11 9" />
      </g>
      <g className="route-late" fill="none" strokeLinecap="round">
        <path d={`M${x + 19} ${y - 33}l16 16m0-16l-16 16`} stroke={HALO} strokeWidth={11} />
        <path d={`M${x + 19} ${y - 33}l16 16m0-16l-16 16`} stroke={ROUTE} strokeWidth={5.5} />
      </g>
    </>
  );
}

function InfraMap({ route }: { route: Route }) {
  const [viewX, viewY, viewW] = route.view;
  const stops = route.stops;
  return (
    <div
      className="map-frame"
      style={{ "--view-x": viewX, "--view-y": viewY, "--view-w": viewW } as CSSProperties}
    >
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="map-svg"
        role="img"
        aria-label={`Map of cloud infrastructure drawn as islands. The highlighted route goes from ${stops.map((id) => nodes[id].name).join(" to ")}.`}
      >
        <Scenery route={route} />
        <g fill="none" stroke={INK} strokeOpacity={0.38} strokeWidth={2} strokeLinecap="round" strokeDasharray="1 7">
          {edges.map((edge) => (
            <path key={edge.from + edge.to} d={edgePath(edge)} />
          ))}
        </g>
        <RouteLine key={route.id} route={route} />
        {(Object.keys(nodes) as NodeId[]).map((id) => (
          <Place
            key={id}
            id={id}
            className={fits(route, nodes[id].at[0] - 40, nodes[id].at[1] - 24, nodes[id].at[0] + 40, nodes[id].at[1] + 48) || stops.includes(id) ? undefined : "max-sm:hidden"}
            state={id === stops[stops.length - 1] ? "goal" : stops.includes(id) ? "on" : "off"}
          />
        ))}
        {routeEdges(route).map((edge) => {
          const [x, y] = edgeLabelAt(edge);
          return (
            <Halo key={edge.from + edge.to} x={x} y={y} fill={ROUTE_TEXT} fontWeight={500} className="map-relationship font-mono">
              {edge.label}
            </Halo>
          );
        })}
      </svg>
    </div>
  );
}

/** The home page hero: intro copy, the map, and the questions that draw routes on it. */
export function HeroMap({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState(routes[0]);

  return (
    <>
      <div className="page grid grid-cols-1 items-center gap-x-10 gap-y-10 pt-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:pt-6 xl:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
        {children}
        <div className="-mx-5 sm:-mx-8 lg:mx-0 xl:-mr-10">
          <InfraMap route={route} />
        </div>
      </div>

      <div className="page relative mt-2 lg:mt-4">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border-[2.5px] border-outline bg-panel shadow-[0_6px_0_rgb(var(--outline))] lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <div className="bg-paper p-3 sm:p-4">
            <h2 className="px-3 pb-2 pt-1 text-2xl">Ask the map</h2>
            <ul>
              {routes.map((candidate) => {
                const selected = candidate.id === route.id;
                return (
                  <li key={candidate.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setRoute(candidate)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-medium leading-snug transition-colors ${selected ? "bg-land text-ink" : "text-ink-soft hover:bg-sea-pale hover:text-ink"}`}
                    >
                      <svg viewBox="0 0 20 20" width={16} height={16} aria-hidden className="shrink-0">
                        {selected ? (
                          <circle cx={10} cy={10} r={6.25} fill={ROUTE} />
                        ) : (
                          <circle cx={10} cy={10} r={5} fill="none" stroke="currentColor" strokeWidth={2.5} />
                        )}
                      </svg>
                      {candidate.question}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative flex min-h-[14rem] flex-col justify-center px-5 py-6 sm:px-8">
            <Cypher code={route.cypher} className="xl:!text-[0.95rem]" />
          </div>
        </div>
      </div>
    </>
  );
}
