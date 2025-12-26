import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

const ProcessNode = ({ data }: NodeProps<NodeData>) => {
  return (
    <div className={`custom-node process-node ${data.isExecuting ? 'executing' : ''}`}>
      <Handle type="target" position={Position.Left} className="handle-target" />
      <div className="node-header">
        <span className="node-icon">⚙️</span>
        <span className="node-label">{data.label}</span>
      </div>
      <div className="node-body">
        <span className="node-description">Processing step</span>
      </div>
      {data.result && (
        <div className="node-result">
          <span>✓ {data.result}</span>
        </div>
      )}
      <Handle type="source" position={Position.Right} className="handle-source" />
    </div>
  );
};

export default memo(ProcessNode);
