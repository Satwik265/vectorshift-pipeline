// App.js
import { GlobalStyle } from './nodes/BaseNode';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import styled from 'styled-components';

const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
`;

function App() {
  return (
    <AppWrapper>
      <GlobalStyle />
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </AppWrapper>
  );
}

export default App;
