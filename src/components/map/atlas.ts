import {
  Bug,
  Cube,
  Database,
  GitBranch,
  Globe,
  HardDrives,
  IdentificationBadge,
  Key,
  Package,
  Robot,
  ShieldCheck,
  Stack,
  User,
  type Icon,
} from "@phosphor-icons/react";
import { coastline, type Point } from "./coast";

export const MAP_WIDTH = 860;
export const MAP_HEIGHT = 640;

export const coasts = [
  // AWS mainland
  coastline(
    [
      [245, 72], [355, 58], [470, 92], [560, 46], [668, 62], [690, 150], [648, 222], [700, 300],
      [688, 392], [618, 428], [590, 520], [498, 548], [396, 520], [300, 506], [208, 446], [216, 352],
      [292, 292], [262, 214], [226, 142],
    ],
    7,
  ),
  // Okta
  coastline([[62, 92], [104, 52], [160, 62], [184, 116], [156, 172], [96, 176], [58, 142]], 21),
  // GitHub
  coastline([[716, 226], [752, 180], [812, 188], [838, 240], [806, 296], [744, 292]], 44),
  // Package reef
  coastline([[652, 478], [700, 436], [766, 462], [826, 520], [820, 590], [752, 606], [690, 560]], 12),
];

export type NodeId =
  | "person" | "sso" | "role" | "bucket" | "internet" | "group" | "instance"
  | "container" | "image" | "agent" | "repo" | "package" | "cve";

export const nodes: Record<NodeId, { at: Point; name: string; icon: Icon }> = {
  person: { at: [120, 104], name: "Okta user", icon: User },
  sso: { at: [306, 126], name: "SSO user", icon: IdentificationBadge },
  role: { at: [440, 186], name: "IAM role", icon: Key },
  bucket: { at: [604, 112], name: "S3 bucket", icon: Database },
  internet: { at: [96, 452], name: "Internet", icon: Globe },
  group: { at: [276, 388], name: "Security group", icon: ShieldCheck },
  instance: { at: [388, 446], name: "EC2 instance", icon: HardDrives },
  container: { at: [456, 316], name: "Container", icon: Cube },
  image: { at: [606, 326], name: "Image", icon: Stack },
  agent: { at: [516, 460], name: "AI agent", icon: Robot },
  repo: { at: [776, 232], name: "Repository", icon: GitBranch },
  package: { at: [706, 486], name: "Package", icon: Package },
  cve: { at: [772, 546], name: "CVE", icon: Bug },
};

export interface Edge {
  from: NodeId;
  to: NodeId;
  label: string;
  /** Sideways bow of the line, in map units. */
  bend: number;
  /** Nudges the label off the line. */
  nudge?: Point;
}

export const edges: Edge[] = [
  { from: "person", to: "sso", label: "CAN_ASSUME_IDENTITY", bend: -26, nudge: [4, -25] },
  { from: "sso", to: "role", label: "ALLOWED_BY", bend: 18, nudge: [-34, 26] },
  { from: "role", to: "bucket", label: "CAN_READ", bend: -20, nudge: [-26, -18] },
  { from: "internet", to: "group", label: "0.0.0.0/0", bend: 30, nudge: [-14, 26] },
  { from: "group", to: "instance", label: "MEMBER_OF", bend: -16, nudge: [30, -14] },
  { from: "cve", to: "package", label: "AFFECTS", bend: 14, nudge: [38, -20] },
  { from: "package", to: "image", label: "DEPLOYED", bend: -16, nudge: [40, 6] },
  { from: "image", to: "container", label: "RESOLVED_IMAGE", bend: 18, nudge: [2, -24] },
  { from: "image", to: "repo", label: "PACKAGED_FROM", bend: -20, nudge: [-20, -20] },
  { from: "agent", to: "image", label: "DETECTED_IN", bend: 16, nudge: [46, 14] },
  { from: "container", to: "role", label: "runs with", bend: -14, nudge: [-44, 12] },
];

function control(edge: Edge): Point {
  const [x1, y1] = nodes[edge.from].at;
  const [x2, y2] = nodes[edge.to].at;
  const length = Math.hypot(x2 - x1, y2 - y1);
  return [
    (x1 + x2) / 2 - ((y2 - y1) / length) * edge.bend,
    (y1 + y2) / 2 + ((x2 - x1) / length) * edge.bend,
  ];
}

const f = (n: number) => n.toFixed(1);

export function edgePath(edge: Edge): string {
  const [cx, cy] = control(edge);
  return `M${nodes[edge.from].at}Q${f(cx)} ${f(cy)} ${nodes[edge.to].at}`;
}

export function edgeLabelAt(edge: Edge): Point {
  const [x1, y1] = nodes[edge.from].at;
  const [x2, y2] = nodes[edge.to].at;
  const [cx, cy] = control(edge);
  const [dx, dy] = edge.nudge ?? [0, 0];
  return [
    Math.round((x1 + 2 * cx + x2) / 4 + dx),
    Math.round((y1 + 2 * cy + y2) / 4 + dy),
  ];
}

export interface Route {
  id: string;
  question: string;
  stops: NodeId[];
  cypher: string;
  /** Window that small screens zoom in on: x, y, width. Its height is 0.85 of the width. */
  view: [number, number, number];
}

export const routes: Route[] = [
  {
    id: "identity",
    question: "Which Okta users can read S3 buckets?",
    stops: ["person", "sso", "role", "bucket"],
    cypher: `MATCH path =
  (:OktaUser)-[:CAN_ASSUME_IDENTITY]->(:AWSSSOUser)
  <-[:ALLOWED_BY]-(:AWSRole)
  -[:CAN_READ]->(:AWSS3Bucket)
RETURN path LIMIT 50`,
    view: [44, 16, 610],
  },
  {
    id: "exposure",
    question: "Which EC2 instances face the internet?",
    stops: ["internet", "group", "instance"],
    cypher: `MATCH path =
  (:AWSIpRange {id: "0.0.0.0/0"})
  -[:MEMBER_OF_IP_RULE]->(:AWSIpPermissionInbound)
  -[:MEMBER_OF_EC2_SECURITY_GROUP]->(:AWSEC2SecurityGroup)
  <-[:MEMBER_OF_EC2_SECURITY_GROUP]-(i:AWSEC2Instance)
WHERE i.exposed_internet = true
RETURN path`,
    view: [6, 210, 444],
  },
  {
    id: "vulnerabilities",
    question: "Which containers have an exploited CVE?",
    stops: ["cve", "package", "image", "container"],
    cypher: `MATCH (m:CVEMetadata {is_kev: true})-[:ENRICHES]->(cve:CVE)
MATCH (cve)-[:AFFECTS]->(:PackageVersion)
  -[:DEPLOYED]->(:Image)<-[:RESOLVED_IMAGE]-(c:Container)
RETURN DISTINCT m.id, c.id`,
    view: [396, 246, 440],
  },
  {
    id: "source",
    question: "Which repository built this container?",
    stops: ["container", "image", "repo"],
    cypher: `MATCH (c:Container)-[:RESOLVED_IMAGE]->(img:Image)
  -[:PACKAGED_FROM]->(repo:GitHubRepository)
RETURN c.id, repo.name`,
    view: [410, 90, 440],
  },
  {
    id: "agents",
    question: "Which buckets can AI agents read?",
    stops: ["agent", "image", "container", "role", "bucket"],
    cypher: `MATCH (a:AIAgent)-[:DETECTED_IN]->(:Image)
  <-[:RESOLVED_IMAGE]-(c:AWSECSContainer)
MATCH (c)-[:WORKLOAD_PARENT]->(:AWSECSTask)
  -[:HAS_TASK_DEFINITION]->(:AWSECSTaskDefinition)
  -[:HAS_TASK_ROLE]->(role:AWSRole)
MATCH (role)-[:CAN_READ]->(bucket:AWSS3Bucket)
RETURN a.name, role.arn, bucket.name`,
    view: [264, 62, 530],
  },
];

/** Edges along a route, in travel order. */
export function routeEdges(route: Route): Edge[] {
  return route.stops.slice(1).map((to, i) => {
    const from = route.stops[i];
    const edge = edges.find((e) => (e.from === from && e.to === to) || (e.from === to && e.to === from));
    if (!edge) throw new Error(`No edge between ${from} and ${to}`);
    return edge;
  });
}

/** One continuous line through every stop of a route. */
export function routePath(route: Route): string {
  const start = nodes[route.stops[0]].at;
  const legs = routeEdges(route).map((edge, i) => {
    const [cx, cy] = control(edge);
    return `Q${f(cx)} ${f(cy)} ${nodes[route.stops[i + 1]].at}`;
  });
  return `M${start}${legs.join("")}`;
}
