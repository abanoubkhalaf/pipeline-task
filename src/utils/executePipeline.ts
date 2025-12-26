import type { PipelineNode, PipelineEdge } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getExecutionOrder = (nodes: PipelineNode[], edges: PipelineEdge[]): PipelineNode[] => {
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const inDegree = new Map<string, number>();
  const adjList = new Map<string, string[]>();

  nodes.forEach(node => {
    inDegree.set(node.id, 0);
    adjList.set(node.id, []);
  });

  edges.forEach(edge => {
    const targets = adjList.get(edge.source) || [];
    targets.push(edge.target);
    adjList.set(edge.source, targets);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  });

  const queue: string[] = [];
  const result: PipelineNode[] = [];

  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) queue.push(nodeId);
  });

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    const node = nodeMap.get(nodeId);
    if (node) result.push(node);

    const neighbors = adjList.get(nodeId) || [];
    neighbors.forEach(neighbor => {
      const newDegree = (inDegree.get(neighbor) || 0) - 1;
      inDegree.set(neighbor, newDegree);
      if (newDegree === 0) queue.push(neighbor);
    });
  }

  return result;
};

const simulateProcess = (node: PipelineNode, inputData: string): string => {
  const label = node.data.label.toLowerCase();
  
  if (label.includes('input') || label.includes('api')) {
    return node.data.value || 'Sample Data';
  }
  
  if (label.includes('clean')) {
    return `Cleaned: ${inputData}`;
  }
  
  if (label.includes('transform')) {
    return `Transformed: ${inputData}`;
  }
  
  if (label.includes('model') || label.includes('ai')) {
    return `AI Processed: ${inputData}`;
  }
  
  if (label.includes('save') || label.includes('display')) {
    return `Output: ${inputData}`;
  }
  
  return `Processed: ${inputData}`;
};

export const executePipeline = async (
  nodes: PipelineNode[],
  edges: PipelineEdge[],
  onNodeUpdate: (nodeId: string, updates: Partial<PipelineNode['data']>) => void
): Promise<boolean> => {
  const executionOrder = getExecutionOrder(nodes, edges);
  const results = new Map<string, string>();

  for (const node of nodes) {
    onNodeUpdate(node.id, { result: undefined, isExecuting: false });
  }

  try {
    for (const node of executionOrder) {
      onNodeUpdate(node.id, { isExecuting: true });
      await delay(800);

      const incomingEdges = edges.filter(e => e.target === node.id);
      const inputData = incomingEdges
        .map(e => results.get(e.source) || '')
        .filter(Boolean)
        .join(' + ') || 'No input';

      const result = simulateProcess(node, inputData);
      results.set(node.id, result);

      onNodeUpdate(node.id, { result, isExecuting: false });
    }

    return true;
  } catch (error) {
    console.error('Pipeline execution failed:', error);
    return false;
  }
};
