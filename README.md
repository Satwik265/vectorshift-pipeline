# VectorShift Pipeline Builder

A drag-and-drop pipeline builder built as part of the VectorShift frontend technical assessment. You can visually connect different nodes together to create AI pipelines, and check whether your pipeline forms a valid DAG (Directed Acyclic Graph).

Live demo → https://vectorshift-pipeline-red.vercel.app

---

## What it does

You drag nodes from the toolbar onto the canvas, connect them by drawing edges between the handles, and hit "Run Pipeline" to analyze the structure. The backend checks how many nodes and edges you have, and whether the pipeline has any cycles.

The Text node is a bit special — if you type `{{variableName}}` in the text field, it automatically creates a new input handle on the left side of the node. The node also resizes as you type more text.

---

## Tech Stack

**Frontend**
- React
- ReactFlow (canvas and node connections)
- Zustand (state management)
- styled-components (styling)

**Backend**
- Python
- FastAPI
- Pydantic

---

## Nodes available

The project comes with 9 node types:

- **Input** — defines an input variable for the pipeline
- **Output** — defines what comes out of the pipeline
- **LLM** — language model node with model selection
- **Text** — text with dynamic `{{variable}}` handle generation
- **Note** — sticky note for annotating the canvas
- **API Call** — makes HTTP requests with configurable method and URL
- **If / Else** — branches the pipeline based on a condition
- **Transform** — applies data transformations like JSON parse, base64 encode, etc.
- **Memory** — retrieves or stores data in a vector store

All nodes are built on top of a shared `BaseNode` abstraction in `src/nodes/BaseNode.js`, which makes it easy to add new node types without repeating code.

---

## Running locally

You need Node.js and Python 3.9+ installed.

**Frontend**
```bash
cd frontend
npm install
npm start
```
Opens at http://localhost:3000

**Backend**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
Runs at http://127.0.0.1:8000

Both need to be running at the same time for the submit button to work.

---

## Project structure

```
vs-project/
  frontend/
    src/
      nodes/
        BaseNode.js       # shared node abstraction
        inputNode.js
        outputNode.js
        llmNode.js
        textNode.js
        customNodes.js    # 5 new custom nodes
      App.js
      ui.js
      toolbar.js
      draggableNode.js
      submit.js
      store.js
  backend/
    main.py               # FastAPI + DAG detection
    requirements.txt
```

---

## How the DAG check works

When you click "Run Pipeline", the frontend sends all nodes and edges to the `/pipelines/parse` endpoint. The backend builds an adjacency list from the edges and runs a DFS to check for back edges. If it finds one, the graph has a cycle and `is_dag` comes back as `false`. The response looks like this:

```json
{
  "num_nodes": 4,
  "num_edges": 3,
  "is_dag": true
}
```
