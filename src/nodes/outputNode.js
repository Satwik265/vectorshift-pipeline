// outputNode.js
import { useState } from 'react';
import { BaseNode, Field, InputField, SelectField } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode id={id} label="Output" icon="📤" color="#f59e0b"
      inputs={[{ id: 'value', label: 'value' }]}
    >
      <Field label="Name">
        <InputField value={currName} onChange={(e) => setCurrName(e.target.value)} placeholder="Output name" />
      </Field>
      <Field label="Type">
        <SelectField value={outputType} onChange={(e) => setOutputType(e.target.value)} options={['Text', 'Image']} />
      </Field>
    </BaseNode>
  );
};
