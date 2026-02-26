/**
 * FlowCanvas.tsx — React Flow canvas wrapper.
 *
 * Renders the interactive node-graph editor with:
 * - Drag-and-drop node creation from the sidebar.
 * - Custom node types (registered at module level in `nodes/index.ts`).
 * - Smooth-step edges with a slate colour.
 * - Built-in `<Background>`, `<Controls>`, and `<MiniMap>` widgets.
 * - `deleteKeyCode="Delete"` for keyboard node/edge deletion.
 *
 * All mutable state lives in the `useFlowState` hook — this component
 * is a thin visual shell that wires props to `<ReactFlow />`.
 */

import ReactFlow, {
    Background,
    BackgroundVariant,
    Controls,
    MiniMap,
    type OnConnect,
    type OnNodesChange,
    type OnEdgesChange,
    type Node,
    type Edge,
    type ReactFlowInstance,
} from 'reactflow';

import { nodeTypes } from './nodes';

/* ────────────────────────────────────────────────────────── */

interface FlowCanvasProps {
    nodes: Node[];
    edges: Edge[];
    onInit: (instance: ReactFlowInstance) => void;
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onConnect: OnConnect;
    onDrop: (event: React.DragEvent<HTMLDivElement>) => void;
    onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
    onNodeClick: (event: React.MouseEvent, node: Node) => void;
    onEdgeClick: (event: React.MouseEvent, edge: Edge) => void;
    onPaneClick: () => void;
}

/* ────────────────────────────────────────────────────────── */

/** Default visual options applied to every newly-created edge. */
const defaultEdgeOptions = {
    type: 'smoothstep',
    style: { stroke: '#94a3b8', strokeWidth: 2 },
};

/**
 * The main canvas area where users build their chatbot flow.
 *
 * The `nodeTypes` object is imported from `nodes/index.ts` and
 * defined at module level so React Flow receives a stable reference
 * on every render (avoids unnecessary internal remounts).
 */
const FlowCanvas = ({
    nodes,
    edges,
    onInit,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDrop,
    onDragOver,
    onNodeClick,
    onEdgeClick,
    onPaneClick,
}: FlowCanvasProps) => (
    <div className="flow-canvas">
        <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            onInit={onInit}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            isValidConnection={(connection) => connection.source !== connection.target}
            deleteKeyCode="Delete"
            fitView
        >
            {/* Dotted grid pattern on the canvas background */}
            <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#cbd5e1" />

            {/* Zoom / fit-view controls — bottom-left */}
            <Controls />

            {/* Overview mini-map — bottom-right */}
            <MiniMap
                nodeStrokeColor="#94a3b8"
                nodeColor="#e2e8f0"
                nodeBorderRadius={8}
                maskColor="rgba(240, 242, 245, 0.7)"
            />
        </ReactFlow>
    </div>
);

export default FlowCanvas;
