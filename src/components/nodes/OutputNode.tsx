import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

const OutputNode = ({ data }: NodeProps<NodeData>) => {
  return (
    <div className={`custom-node output-node ${data.isExecuting ? 'executing' : ''}`}>
      <Handle type="target" position={Position.Left} className="handle-target" />
      <div className="node-header">
        <span className="node-icon">📤</span>
        <span className="node-label">{data.label}</span>
      </div>
      <div className="node-body">
        {data.result ? (
          <div className="output-result">
            <strong>Result:</strong>
            <p>{data.result}</p>
          </div>
        ) : (
          <span className="node-description">Awaiting data...</span>
        )}
      </div>
    </div>
  );
};

export default memo(OutputNode);
