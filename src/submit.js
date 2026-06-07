// submit.js — Part 4
import styled from 'styled-components';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const Wrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #161b22;
  border-top: 1px solid #30363d;
  flex-shrink: 0;
`;

const Btn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 28px;
  background: #7c3aed;
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 600;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(124,58,237,0.35);
  transition: all 0.2s ease;
  letter-spacing: 0.2px;

  &:hover {
    background: #6d28d9;
    transform: translateY(-1px);
    box-shadow: 0 4px 24px rgba(124,58,237,0.55);
  }
  &:active { transform: translateY(0); }
`;

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({ nodes: state.nodes, edges: state.edges }), shallow
  );

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();
      alert(
        `✅ Pipeline Analysis\n\n` +
        `📦 Nodes: ${data.num_nodes}\n` +
        `🔗 Edges: ${data.num_edges}\n` +
        `${data.is_dag ? '✅ Valid DAG — no cycles detected' : '⚠️ Not a DAG — pipeline contains cycles'}`
      );
    } catch (err) {
      alert(`❌ Error: ${err.message}\n\nMake sure backend is running:\npython -m uvicorn main:app --reload`);
    }
  };

  return (
    <Wrap>
      <Btn onClick={handleSubmit}>▶ Run Pipeline</Btn>
    </Wrap>
  );
};
