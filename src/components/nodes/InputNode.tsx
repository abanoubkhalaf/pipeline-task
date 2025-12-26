import type { ChangeEvent } from 'react';

import { Handle, Position, type NodeProps } from 'reactflow';
import type { NodeData } from '../../types';
import React from 'react';

const InputNode = ({ data, id }: NodeProps<NodeData>) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const event = new CustomEvent('nodeValueChange', {
      detail: { nodeId: id, value: e.target.value }
    });
    window.dispatchEvent(event);
  };

  return (
    <div className={`custom-node input-node ${data.isExecuting ? 'executing' : ''}`}>
      <div className="node-header">
        <span className="node-icon">📥</span>
        <span className="node-label">{data.label}</span>
      </div>
      <div className="node-body">
        <input
          type="text"
          placeholder="Enter data..."
          defaultValue={data.value || ''}
          onChange={handleChange}
          className="node-input"
        />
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

export default React.memo(InputNode);
