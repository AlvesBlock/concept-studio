export interface StudioNode {
  id: string;
  type: string;
  label: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  style?: { fill: string; stroke: string; fontSize: number; textColor?: string; bold?: boolean };
}
export interface StudioEdge {
  id: string;
  source: string;
  target: string;
  vertices?: {x:number;y:number}[];
  sourceSide?: 'top'|'bottom'|'left'|'right'|'center';
  targetSide?: 'top'|'bottom'|'left'|'right'|'center';
  orthogonal?: boolean;
  direct?: boolean;
  strokeColor?: string;
  strokeWidth?: number;
  dashed?: boolean;
  arrow?: boolean;
}
export interface StudioDocument<T = Record<string, unknown>> {
  schemaVersion: 1;
  id: string;
  type: string;
  title: string;
  nodes: StudioNode[];
  edges: StudioEdge[];
  metadata: T;
}
