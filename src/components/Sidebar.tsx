/**
 * Sidebar.tsx — Smart orchestrator that toggles between the
 * **NodesPanel** (default) and the **SettingsPanel** (when a node
 * is selected).
 *
 * The transition between panels uses CSS `opacity` and `transform`
 * — never `display: none` — so the swap is smoothly animated.
 *
 * Both panels are always rendered in the DOM; visibility is
 * controlled purely via CSS classes (`--enter` / `--exit`).
 */

import type { ChangeEvent } from 'react';
import type { Node } from 'reactflow';

import NodesPanel from './panels/NodesPanel';
import SettingsPanel from './panels/SettingsPanel';
import type { NodeData } from '../types';

/* ────────────────────────────────────────────────────────── */

interface SidebarProps {
    /** Currently-selected node, or `null` if nothing is selected. */
    selectedNode: Node<NodeData> | null;
    /** Callback to update the selected node's message text. */
    onMessageChange: (e: ChangeEvent<HTMLTextAreaElement>, nodeId: string) => void;
    /** Callback to clear the selection (back arrow or canvas click). */
    onDeselect: () => void;
}

/* ────────────────────────────────────────────────────────── */

/**
 * Right-hand sidebar that renders one of two panels:
 *
 * 1. **NodesPanel** — when no node is selected (drag-and-drop palette).
 * 2. **SettingsPanel** — when a node is selected (edit message).
 */
const Sidebar = ({ selectedNode, onMessageChange, onDeselect }: SidebarProps) => {
    const isEditing = selectedNode !== null;

    return (
        <aside className="sidebar">
            {/*Nodes Panel (default)*/}
            <div
                className={`sidebar__panel ${isEditing ? 'sidebar__panel--exit' : 'sidebar__panel--enter'
                    }`}
            >
                <NodesPanel />
            </div>

            {/*Settings Panel (editing)*/}
            <div
                className={`sidebar__panel ${isEditing ? 'sidebar__panel--enter' : 'sidebar__panel--exit'
                    }`}
            >
                {selectedNode && (
                    <SettingsPanel
                        node={selectedNode}
                        onMessageChange={onMessageChange}
                        onBack={onDeselect}
                    />
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
