// textNode.js — Part 3: auto-resize + {{variable}} dynamic handles
import { useState, useEffect, useRef } from 'react';
import { BaseNode, NodeTextarea, VarChips, VarChip } from './BaseNode';

const MIN_WIDTH = 220;
const MIN_HEIGHT = 80;

const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const vars = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) vars.add(match[1]);
  return Array.from(vars);
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeSize, setNodeSize] = useState({ width: MIN_WIDTH, height: MIN_HEIGHT });
  const textareaRef = useRef(null);

  useEffect(() => {
    setVariables(extractVariables(currText));
    const lines = currText.split('\n');
    const longestLine = Math.max(...lines.map((l) => l.length), 0);
    setNodeSize({
      width: Math.max(MIN_WIDTH, longestLine * 8 + 40),
      height: Math.max(MIN_HEIGHT, lines.length * 20 + 60),
    });
  }, [currText]);

  return (
    <BaseNode id={id} label="Text" icon="📝" color="#ec4899"
      inputs={variables.map((v) => ({ id: v, label: v }))}
      outputs={[{ id: 'output', label: 'output' }]}
      width={nodeSize.width}
      style={{ minHeight: nodeSize.height }}
    >
      <NodeTextarea
        ref={textareaRef}
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        placeholder="Type text... use {{variable}} to add inputs"
        style={{ height: Math.max(60, nodeSize.height - 60) }}
      />
      {variables.length > 0 && (
        <VarChips>
          {variables.map((v) => <VarChip key={v}>{'{{' + v + '}}'}</VarChip>)}
        </VarChips>
      )}
    </BaseNode>
  );
};
