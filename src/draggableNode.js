// draggableNode.js
import styled from 'styled-components';

const Pill = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  background: #1c2128;
  border: 1px solid #30363d;
  border-left: 3px solid ${({ color }) => color || '#7c3aed'};
  border-radius: 20px;
  cursor: grab;
  user-select: none;
  transition: all 0.15s ease;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    background: #21262d;
    border-color: #444c56;
    border-left-color: ${({ color }) => color || '#7c3aed'};
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.4);
  }
  &:active { cursor: grabbing; transform: translateY(0); }
`;

const Icon = styled.span`font-size: 13px; line-height: 1;`;
const Label = styled.span`font-size: 12px; font-weight: 500; color: #8b949e;`;

const NODE_COLORS = {
  customInput: '#10b981', customOutput: '#f59e0b', llm: '#8b5cf6',
  text: '#ec4899', note: '#f97316', apiCall: '#0ea5e9',
  conditional: '#a855f7', transform: '#14b8a6', memory: '#e11d48',
};

export const DraggableNode = ({ type, label, icon }) => {
  const color = NODE_COLORS[type] || '#7c3aed';

  const onDragStart = (event) => {
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Pill color={color} draggable
      onDragStart={onDragStart}
      onDragEnd={(e) => (e.target.style.cursor = 'grab')}
    >
      <Icon>{icon}</Icon>
      <Label>{label}</Label>
    </Pill>
  );
};
