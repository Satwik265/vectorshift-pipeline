// BaseNode.js — Core node abstraction using styled-components

import React from 'react';
import { Handle, Position } from 'reactflow';
import styled, { createGlobalStyle } from 'styled-components';

// ── Global Theme ─────────────────────────────────────────────
export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', -apple-system, sans-serif;
    background: #0d1117;
    color: #e6edf3;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* ReactFlow overrides */
  .react-flow__edge-path { stroke: #7c3aed !important; stroke-width: 2 !important; }
  .react-flow__edge.selected .react-flow__edge-path { stroke: #a78bfa !important; }
  .react-flow__connection-path { stroke: #7c3aed !important; stroke-width: 2 !important; }
  .react-flow__node.selected .base-node-wrapper {
    box-shadow: 0 0 0 2px #7c3aed, 0 8px 32px rgba(0,0,0,0.7) !important;
  }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 2px; }
`;

// ── Styled Components ────────────────────────────────────────

export const NodeWrapper = styled.div`
  background: #1c2128;
  border-radius: 12px;
  border: 1px solid #30363d;
  border-top: 3px solid ${({ color }) => color || '#7c3aed'};
  min-width: 220px;
  position: relative;
  box-shadow: 0 0 0 1px #30363d, 0 4px 20px rgba(0,0,0,0.6);
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 0 0 1px #444c56, 0 8px 32px rgba(0,0,0,0.7);
  }
`;
NodeWrapper.defaultProps = { className: 'base-node-wrapper' };

export const NodeHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px 8px;
  border-bottom: 1px solid #30363d;
  background: ${({ color }) => color ? `${color}18` : 'transparent'};
  border-radius: 9px 9px 0 0;
`;

export const NodeIcon = styled.span`
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
`;

export const NodeTitle = styled.span`
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #e6edf3;
`;

export const NodeBody = styled.div`
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const NodeField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const NodeFieldLabel = styled.label`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: #6e7681;
`;

const inputStyles = `
  width: 100%;
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #e6edf3;
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  padding: 6px 9px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
  line-height: 1.4;

  &:focus {
    border-color: #7c3aed;
    box-shadow: 0 0 0 3px rgba(124,58,237,0.25);
  }

  &::placeholder {
    color: #6e7681;
    font-style: italic;
  }
`;

export const NodeInput = styled.input`
  ${inputStyles}
`;

export const NodeSelect = styled.select`
  ${inputStyles}
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236e7681' d='M6 8.5L1.5 4h9z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  padding-right: 26px;
  cursor: pointer;

  option { background: #1c2128; color: #e6edf3; }
`;

export const NodeTextarea = styled.textarea`
  ${inputStyles}
  resize: none;
  min-height: 64px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  line-height: 1.6;
`;

export const VarChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
`;

export const VarChip = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  padding: 2px 7px;
  background: rgba(124,58,237,0.15);
  border: 1px solid rgba(124,58,237,0.4);
  border-radius: 20px;
  color: #a78bfa;
`;

const StyledHandle = styled(Handle)`
  width: 12px !important;
  height: 12px !important;
  border: 2px solid #1c2128 !important;
  background: ${({ handletype }) => handletype === 'target' ? '#58a6ff' : '#3fb950'} !important;
  transition: transform 0.15s, box-shadow 0.15s;
  z-index: 10;

  &:hover {
    transform: scale(1.5);
    box-shadow: 0 0 8px ${({ handletype }) => handletype === 'target' ? '#58a6ff' : '#3fb950'};
  }
`;

const HandleLabel = styled.span`
  position: absolute;
  font-size: 9px;
  font-weight: 500;
  color: #6e7681;
  pointer-events: none;
  white-space: nowrap;
  transform: translateY(-50%);
  top: ${({ top }) => top};
  ${({ side }) => side === 'left' ? 'left: 18px;' : 'right: 18px;'}
`;

// ── Field helper components ──────────────────────────────────

export const Field = ({ label, children }) => (
  <NodeField>
    {label && <NodeFieldLabel>{label}</NodeFieldLabel>}
    {children}
  </NodeField>
);

export const InputField = ({ value, onChange, placeholder, type = 'text' }) => (
  <NodeInput type={type} value={value} onChange={onChange} placeholder={placeholder} />
);

export const SelectField = ({ value, onChange, options }) => (
  <NodeSelect value={value} onChange={onChange}>
    {options.map((opt) => (
      <option key={opt.value ?? opt} value={opt.value ?? opt}>
        {opt.label ?? opt}
      </option>
    ))}
  </NodeSelect>
);

// ── BaseNode Component ───────────────────────────────────────

const getHandleTop = (index, total) => {
  if (total === 1) return '50%';
  const step = 50 / (total - 1);
  return `${25 + index * step}%`;
};

export const BaseNode = ({
  id,
  label,
  icon = '⚙️',
  color = '#7c3aed',
  inputs = [],
  outputs = [],
  children,
  width = 220,
  style = {},
}) => (
  <NodeWrapper color={color} style={{ width, ...style }}>

    {/* Input Handles */}
    {inputs.map((input, i) => {
      const top = getHandleTop(i, inputs.length);
      return (
        <React.Fragment key={input.id}>
          <StyledHandle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            handletype="target"
            style={{ top }}
          />
          {input.label && (
            <HandleLabel top={top} side="left">{input.label}</HandleLabel>
          )}
        </React.Fragment>
      );
    })}

    {/* Header */}
    <NodeHeader color={color}>
      <NodeIcon>{icon}</NodeIcon>
      <NodeTitle>{label}</NodeTitle>
    </NodeHeader>

    {/* Body */}
    <NodeBody>{children}</NodeBody>

    {/* Output Handles */}
    {outputs.map((output, i) => {
      const top = getHandleTop(i, outputs.length);
      return (
        <React.Fragment key={output.id}>
          <StyledHandle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            handletype="source"
            style={{ top }}
          />
          {output.label && (
            <HandleLabel top={top} side="right">{output.label}</HandleLabel>
          )}
        </React.Fragment>
      );
    })}
  </NodeWrapper>
);
