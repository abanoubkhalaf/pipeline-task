import type { DragEvent } from 'react';
import { NODE_TEMPLATES, type NodeTemplate } from '../types';

type NodePaletteProps = {
  onExecute: () => void;
  isExecuting: boolean;
};


const NodePalette = ({ onExecute, isExecuting }: NodePaletteProps) => {
  const onDragStart = (event: DragEvent<HTMLDivElement>, template: NodeTemplate) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(template));
    event.dataTransfer.effectAllowed = 'move';
  };

  const inputNodes = NODE_TEMPLATES.filter(t => t.category === 'input');
  const processNodes = NODE_TEMPLATES.filter(t => t.category === 'process');
  const outputNodes = NODE_TEMPLATES.filter(t => t.category === 'output');

  return (
    <aside className="node-palette">
      <h2>🧠 AI Pipeline</h2>
      
      <div className="palette-section">
        <h3>📥 Input</h3>
        {inputNodes.map((template, index) => (
          <div
            key={`input-${index}`}
            className="palette-node input"
            draggable
            onDragStart={(e) => onDragStart(e, template)}
          >
            {template.label}
          </div>
        ))}
      </div>

      <div className="palette-section">
        <h3>⚙️ Process</h3>
        {processNodes.map((template, index) => (
          <div
            key={`process-${index}`}
            className="palette-node process"
            draggable
            onDragStart={(e) => onDragStart(e, template)}
          >
            {template.label}
          </div>
        ))}
      </div>

      <div className="palette-section">
        <h3>📤 Output</h3>
        {outputNodes.map((template, index) => (
          <div
            key={`output-${index}`}
            className="palette-node output"
            draggable
            onDragStart={(e) => onDragStart(e, template)}
          >
            {template.label}
          </div>
        ))}
      </div>

      <div className="palette-actions">
        <button 
          className="execute-button"
          onClick={onExecute}
          disabled={isExecuting}
        >
          {isExecuting ? '⏳ Running...' : '▶️ Execute Pipeline'}
        </button>
      </div>
    </aside>
  );
};

export default NodePalette;
