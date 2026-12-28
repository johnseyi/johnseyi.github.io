export type Link = { label: string; href: string };

/** Projects whose code or data cannot be public say so instead of linking to a dead end. */
export type Access = { links: Link[]; note?: string };

export type Shot = {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  frame: "browser" | "phone";
  caption: string;
};

export type DiagramId = "sync" | "shared-api" | "queue" | "tenancy" | "on-device";

export type CaseStudy = {
  problem: string;
  constraints: string;
  responsibility: string;
  decision: string;
  implementation: string[];
  tradeOffs: string;
  evidence: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  role: string;
  engagement: string;
  period: string;
  status: string;
  summary: string;
  challenge: string;
  contribution: string[];
  evidence: { value: string; label: string }[];
  stack: string[];
  shot?: Shot;
  diagram?: DiagramId;
  caseStudy: CaseStudy;
  access: Access;
};
