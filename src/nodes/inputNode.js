// inputNode.js
import { useState } from 'react';
import { BaseNode, Field, InputField, SelectField } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode id={id} label="Input" icon="📥" color="#10b981"
      outputs={[{ id: 'value', label: 'value' }]}
    >
      <Field label="Name">
        <InputField value={currName} onChange={(e) => setCurrName(e.target.value)} placeholder="Variable name" />
      </Field>
      <Field label="Type">
        <SelectField value={inputType} onChange={(e) => setInputType(e.target.value)} options={['Text', 'File']} />
      </Field>
    </BaseNode>
  );
};
