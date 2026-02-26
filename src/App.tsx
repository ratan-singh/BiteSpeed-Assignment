/**
 * App.tsx — Root application component for the BiteSpeed Flow Builder.
 *
 * Composes the three top-level regions:
 *
 * 1. **TopBar**      — header with save button and status banners.
 * 2. **FlowCanvas**  — the React Flow interactive canvas.
 * 3. **Sidebar**     — toggles between the Nodes Panel and Settings Panel.
 *
 * All mutable state is owned by the `useFlowState` hook; this
 * component is a pure layout shell that passes data + callbacks down.
 */

import { ReactFlowProvider } from 'reactflow';

import TopBar from './components/TopBar';
import FlowCanvas from './components/FlowCanvas';
import Sidebar from './components/Sidebar';
import { useFlowState } from './hooks/useFlowState';

/* ────────────────────────────────────────────────────────── */

/**
 * Top-level application shell.
 *
 * Wrapped in `<ReactFlowProvider>` so that the `useReactFlow` hook
 * (used internally by React Flow) has access to the store context.
 */
const App = () => {
  const {
    nodes,
    edges,
    selectedNode,
    onInit,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDragOver,
    onDrop,
    onNodeClick,
    onEdgeClick,
    onPaneClick,
    onMessageChange,
  } = useFlowState();

  return (
    <div className="app-container">
      {/* ── Top Bar ──────────────────────────────────── */}
      <TopBar nodes={nodes} edges={edges} />

      {/* ── Main body: canvas + sidebar ──────────────── */}
      <div className="app-body">
        <FlowCanvas
          nodes={nodes}
          edges={edges}
          onInit={onInit}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onEdgeClick={onEdgeClick}
          onPaneClick={onPaneClick}
        />

        <Sidebar
          selectedNode={selectedNode}
          onMessageChange={onMessageChange}
          onDeselect={onPaneClick}
        />
      </div>
    </div>
  );
};

/* ────────────────────────────────────────────────────────── */

/**
 * Wraps `<App />` in the React Flow provider so all child
 * components can access the React Flow internal store.
 */
const AppWithProvider = () => (
  <ReactFlowProvider>
    <App />
  </ReactFlowProvider>
);

export default AppWithProvider;
