// llmNode.js
import { useState } from 'react';
import { BaseNode, Field, SelectField } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');

  return (
    <BaseNode id={id} label="LLM" icon="🤖" color="#8b5cf6"
      inputs={[{ id: 'system', label: 'system' }, { id: 'prompt', label: 'prompt' }]}
      outputs={[{ id: 'response', label: 'response' }]}
    >
      <Field label="Model">
        <SelectField value={model} onChange={(e) => setModel(e.target.value)}
          options={[
            { value: 'gpt-4o', label: 'GPT-4o' },
            { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
            { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
            { value: 'claude-3-5-sonnet', label: 'Claude 3.5 Sonnet' },
            { value: 'gemini-pro', label: 'Gemini Pro' },
          ]}
        />
      </Field>
    </BaseNode>
  );
};
