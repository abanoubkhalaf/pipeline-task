import { useState, useCallback, useEffect, type DragEvent } from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type ReactFlowInstance,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';

import InputNode from './nodes/InputNode';
import ProcessNode from './nodes/ProcessNode';
import OutputNode from './nodes/OutputNode';
import NodePalette from './NodePalette';
import type { PipelineNode, PipelineEdge, NodeTemplate } from '../types';
import { executePipeline } from '../utils/executePipeline';

const nodeTypes = {
  input: InputNode,
  process: ProcessNode,
  output: OutputNode,
};

const initialNodes: PipelineNode[] = [
  {
    id: '1',
    type: 'input',
    position: { x: 100, y: 100 },
    data: { label: 'Input Data', category: 'input', value: 'Hello World' },
  },
  {
    id: '2',
    type: 'process',
    position: { x: 350, y: 100 },
    data: { label: 'Clean Data', category: 'process' },
  },
  {
    id: '3',
    type: 'output',
    position: { x: 600, y: 100 },
    data: { label: 'Display', category: 'output' },
  },
];

const initialEdges: PipelineEdge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', animated: true },
];

let nodeId = 4;
const getId = () => `${nodeId++}`;

const PipelineEditor = () => {
  const [nodes, setNodes] = useState<PipelineNode[]>(initialNodes);
  const [edges, setEdges] = useState<PipelineEdge[]>(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds) as PipelineNode[]),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: true }, eds)),
    []
  );

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const data = event.dataTransfer.getData('application/reactflow');
      if (!data || !reactFlowInstance) return;

      const template: NodeTemplate = JSON.parse(data);
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: PipelineNode = {
        id: getId(),
        type: template.type,
        position,
        data: { label: template.label, category: template.category },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [reactFlowInstance]
  );

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const updateNodeData = useCallback((nodeId: string, updates: Partial<PipelineNode['data']>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...updates } }
          : node
      )
    );
  }, []);

  useEffect(() => {
    const handleValueChange = (event: CustomEvent<{ nodeId: string; value: string }>) => {
      updateNodeData(event.detail.nodeId, { value: event.detail.value });
    };

    window.addEventListener('nodeValueChange', handleValueChange as EventListener);
    return () => {
      window.removeEventListener('nodeValueChange', handleValueChange as EventListener);
    };
  }, [updateNodeData]);

  const handleExecute = async () => {
    setIsExecuting(true);
    await executePipeline(nodes, edges, updateNodeData);
    setIsExecuting(false);
  };

  return (
    <div className="pipeline-editor">
      <NodePalette onExecute={handleExecute} isExecuting={isExecuting} />
      <div className="editor-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          snapToGrid
          snapGrid={[15, 15]}
        >
          <Controls />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
};

export default PipelineEditor;
