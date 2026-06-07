// toolbar.js
import styled from 'styled-components';
import { DraggableNode } from './draggableNode';

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  height: 52px;
  background: #161b22;
  border-bottom: 1px solid #30363d;
  flex-shrink: 0;
  overflow-x: auto;
  &::-webkit-scrollbar { display: none; }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-right: 16px;
  margin-right: 4px;
  border-right: 1px solid #30363d;
  flex-shrink: 0;
`;

const Logo = styled.span`font-size: 18px;`;
const Title = styled.span`font-size: 15px; font-weight: 700; color: #e6edf3; letter-spacing: -0.3px;`;
const Hint = styled.span`font-size: 11px; color: #6e7681; white-space: nowrap; flex-shrink: 0; padding-right: 4px;`;
const List = styled.div`display: flex; gap: 6px; align-items: center;`;

const NODES = [
  { type: 'customInput',  label: 'Input',     icon: '📥' },
  { type: 'customOutput', label: 'Output',    icon: '📤' },
  { type: 'llm',          label: 'LLM',       icon: '🤖' },
  { type: 'text',         label: 'Text',      icon: '📝' },
  { type: 'note',         label: 'Note',      icon: '🗒️' },
  { type: 'apiCall',      label: 'API Call',  icon: '🌐' },
  { type: 'conditional',  label: 'If / Else', icon: '🔀' },
  { type: 'transform',    label: 'Transform', icon: '⚗️' },
  { type: 'memory',       label: 'Memory',    icon: '🧠' },
];

export const PipelineToolbar = () => (
  <Bar>
    <Brand>
      <Logo>⚡</Logo>
      <Title>VectorShift</Title>
    </Brand>
    <Hint>Drag to canvas</Hint>
    <List>
      {NODES.map((n) => <DraggableNode key={n.type} {...n} />)}
    </List>
  </Bar>
);
