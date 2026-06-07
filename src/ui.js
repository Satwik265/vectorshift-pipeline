// ui.js
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import styled from 'styled-components';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode }     from './nodes/inputNode';
import { LLMNode }       from './nodes/llmNode';
import { OutputNode }    from './nodes/outputNode';
import { TextNode }      from './nodes/textNode';
import { NoteNode, APICallNode, ConditionalNode, TransformNode, MemoryNode } from './nodes/customNodes';
import 'reactflow/dist/style.css';

const Canvas = styled.div`
  flex: 1;
  position: relative;
  background: #0d1117;

  .react-flow__background { background: #0d1117 !important; }
  .react-flow__edge-path { stroke: #7c3aed !important; stroke-width: 2 !important; }
  .react-flow__edge.selected .react-flow__edge-path { stroke: #a78bfa !important; }
  .react-flow__connection-path { stroke: #7c3aed !important; stroke-width: 2 !important; }

  .react-flow__controls {
    background: #161b22 !important;
    border: 1px solid #30363d !important;
    border-radius: 8px !important;
    overflow: hidden;
  }
  .react-flow__controls-button {
    background: #161b22 !important;
    border-color: #30363d !important;
    fill: #8b949e !important;
    &:hover { background: #1c2128 !important; fill: #e6edf3 !important; }
  }
  .react-flow__minimap {
    background: #161b22 !important;
    border: 1px solid #30363d !important;
    border-radius: 8px !important;
  }
`;

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode, llm: LLMNode, customOutput: OutputNode, text: TextNode,
  note: NoteNode, apiCall: APICallNode, conditional: ConditionalNode,
  transform: TransformNode, memory: MemoryNode,
};

const selector = (state) => ({
  nodes: state.nodes, edges: state.edges, getNodeID: state.getNodeID,
  addNode: state.addNode, onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange, onConnect: state.onConnect,
});

const NODE_COLORS = {
  customInput: '#10b981', customOutput: '#f59e0b', llm: '#8b5cf6',
  text: '#ec4899', note: '#f97316', apiCall: '#0ea5e9',
  conditional: '#a855f7', transform: '#14b8a6', memory: '#e11d48',
};

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const { nodes, edges, getNodeID, addNode, onNodesChange, onEdgesChange, onConnect } = useStore(selector, shallow);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    if (event?.dataTransfer?.getData('application/reactflow')) {
      const { nodeType: type } = JSON.parse(event.dataTransfer.getData('application/reactflow'));
      if (!type) return;
      const position = reactFlowInstance.project({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      const nodeID = getNodeID(type);
      addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
    }
  }, [reactFlowInstance]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <Canvas ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes} edges={edges}
        onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
        onConnect={onConnect} onDrop={onDrop} onDragOver={onDragOver}
        onInit={setReactFlowInstance} nodeTypes={nodeTypes}
        proOptions={proOptions} snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep" fitView
      >
        <Background color="#21262d" gap={gridSize} />
        <Controls />
        <MiniMap nodeColor={(n) => NODE_COLORS[n.type] || '#30363d'} />
      </ReactFlow>
    </Canvas>
  );
};
