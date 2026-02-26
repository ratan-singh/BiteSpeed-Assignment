/**
 * NodesPanel.tsx — Draggable node palette rendered inside the Sidebar.
 *
 * Iterates over `NODE_TYPE_CONFIG` to produce one card per node type.
 * When the user starts dragging a card, the node type string is stored
 * in `dataTransfer` so the canvas can read it on drop.
 *
 * This component is intentionally a "dumb" presentational component —
 * no internal state, no side-effects.
 */

import type { DragEvent } from 'react';
import { NODE_TYPE_CONFIG } from '../../config/nodeConfig';

/* ────────────────────────────────────────────────────────── */

/**
 * Handle `dragStart` — store the node type so the canvas `onDrop`
 * handler knows what kind of node to create.
 */
const handleDragStart = (
    event: DragEvent<HTMLDivElement>,
    nodeType: string,
) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
};

/* ────────────────────────────────────────────────────────── */

/** Sidebar panel displaying all available node types as draggable cards. */
const NodesPanel = () => (
    <div className="nodes-panel">
        <div className="nodes-panel__header">Node Types</div>

        <div className="nodes-panel__grid">
            {NODE_TYPE_CONFIG.map((config) => (
                <div
                    key={config.type}
                    className="node-card"
                    draggable
                    title={config.description}
                    onDragStart={(e) => handleDragStart(e, config.type)}
                >
                    <span className="node-card__icon">{config.icon}</span>
                    <span className="node-card__label">{config.label}</span>
                </div>
            ))}
        </div>
    </div>
);

export default NodesPanel;
