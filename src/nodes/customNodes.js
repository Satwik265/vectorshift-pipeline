// customNodes.js — 5 new nodes using BaseNode abstraction
import { useState } from 'react';
import { BaseNode, Field, InputField, SelectField, NodeTextarea } from './BaseNode';

// 1. Note Node
export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Write a note...');
  return (
    <BaseNode id={id} label="Note" icon="🗒️" color="#f97316">
      <NodeTextarea value={note} onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note..." style={{ background: '#fef3c720', color: '#fcd34d', minHeight: 60 }} />
    </BaseNode>
  );
};

// 2. API Call Node
export const APICallNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');
  const [method, setMethod] = useState(data?.method || 'GET');
  return (
    <BaseNode id={id} label="API Call" icon="🌐" color="#0ea5e9"
      inputs={[{ id: 'body', label: 'body' }, { id: 'headers', label: 'headers' }]}
      outputs={[{ id: 'response', label: 'response' }, { id: 'status', label: 'status' }]}
    >
      <Field label="URL">
        <InputField value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
      </Field>
      <Field label="Method">
        <SelectField value={method} onChange={(e) => setMethod(e.target.value)}
          options={['GET', 'POST', 'PUT', 'PATCH', 'DELETE']} />
      </Field>
    </BaseNode>
  );
};

// 3. If / Else Node
export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'value > 0');
  return (
    <BaseNode id={id} label="If / Else" icon="🔀" color="#a855f7"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'true', label: 'true ✓' }, { id: 'false', label: 'false ✗' }]}
    >
      <Field label="Condition">
        <InputField value={condition} onChange={(e) => setCondition(e.target.value)} placeholder="e.g. value > 0" />
      </Field>
    </BaseNode>
  );
};

// 4. Transform Node
export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'JSON Parse');
  return (
    <BaseNode id={id} label="Transform" icon="⚗️" color="#14b8a6"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
    >
      <Field label="Operation">
        <SelectField value={operation} onChange={(e) => setOperation(e.target.value)}
          options={['JSON Parse', 'JSON Stringify', 'To Uppercase', 'To Lowercase', 'Trim Whitespace', 'Base64 Encode', 'Base64 Decode']} />
      </Field>
    </BaseNode>
  );
};

// 5. Memory Node
export const MemoryNode = ({ id, data }) => {
  const [storeName, setStoreName] = useState(data?.storeName || 'my_store');
  const [operation, setOperation] = useState(data?.operation || 'retrieve');
  return (
    <BaseNode id={id} label="Memory" icon="🧠" color="#e11d48"
      inputs={[{ id: 'query', label: 'query' }, { id: 'document', label: 'document' }]}
      outputs={[{ id: 'results', label: 'results' }]}
    >
      <Field label="Store Name">
        <InputField value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder="Store name" />
      </Field>
      <Field label="Operation">
        <SelectField value={operation} onChange={(e) => setOperation(e.target.value)}
          options={[{ value: 'retrieve', label: 'Retrieve' }, { value: 'store', label: 'Store' }, { value: 'delete', label: 'Delete' }]} />
      </Field>
    </BaseNode>
  );
};
