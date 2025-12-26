import type { Node, Edge } from 'reactflow';

export type NodeCategory = 'input' | 'process' | 'output';

export type NodeData = {
  label: string;
  category: NodeCategory;
  value?: string;
  result?: string;
  isExecuting?: boolean;
};

export type PipelineNode = Node<NodeData>;

export type PipelineEdge = Edge;

export type ExecutionResult = {
  nodeId: string;
  result: string;
  success: boolean; 
};

export type NodeTemplate = {
  type: string;
  label: string;
  category: NodeCategory;
};

export const NODE_TEMPLATES: NodeTemplate[] = [
  { type: 'input', label: 'Input Data', category: 'input' },
  { type: 'input', label: 'API Source', category: 'input' },
  { type: 'process', label: 'Clean Data', category: 'process' },
  { type: 'process', label: 'Transform', category: 'process' },
  { type: 'process', label: 'AI Model', category: 'process' },
  { type: 'output', label: 'Save Result', category: 'output' },
  { type: 'output', label: 'Display', category: 'output' },
];
