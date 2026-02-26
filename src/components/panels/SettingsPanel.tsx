/**
 * SettingsPanel.tsx — Edit panel for the currently-selected node.
 *
 * Shown in the Sidebar whenever a node is selected.  Displays:
 * - A **back arrow** button to deselect and return to the Nodes Panel.
 * - The node-type label as a header.
 * - A `<textarea>` pre-filled with the node's current message text,
 *   which updates the node data on every keystroke (controlled input).
 *
 * This is a pure presentational component — all mutation logic is
 * owned by `useFlowState` and passed in via props.
 */

import type { ChangeEvent } from 'react';
import type { Node } from 'reactflow';
import { BsArrowLeft } from 'react-icons/bs';

import { NODE_TYPE_CONFIG } from '../../config/nodeConfig';
import type { NodeData } from '../../types';

/* ────────────────────────────────────────────────────────── */

interface SettingsPanelProps {
    /** The node currently being edited. */
    node: Node<NodeData>;
    /** Called with every text change in the textarea. */
    onMessageChange: (e: ChangeEvent<HTMLTextAreaElement>, nodeId: string) => void;
    /** Called when the user clicks the back arrow to deselect. */
    onBack: () => void;
}

/* ────────────────────────────────────────────────────────── */

/** Right-sidebar panel for editing the selected node's properties. */
const SettingsPanel = ({ node, onMessageChange, onBack }: SettingsPanelProps) => {
    /* Look up the human-readable label from the config registry. */
    const config = NODE_TYPE_CONFIG.find((c) => c.type === node.type);
    const label = config?.label ?? 'Node';

    return (
        <div className="settings-panel">
            {/* ── Header with back button ───────────────────── */}
            <div className="settings-panel__header">
                <button
                    className="settings-panel__back-btn"
                    onClick={onBack}
                    aria-label="Back to node types"
                >
                    <BsArrowLeft />
                </button>
                <span className="settings-panel__title">{label}</span>
            </div>

            {/* ── Body — editable textarea ──────────────────── */}
            <div className="settings-panel__body">
                <label className="settings-panel__label" htmlFor="node-message">
                    Text
                </label>
                <textarea
                    id="node-message"
                    className="settings-panel__textarea"
                    value={(node.data as NodeData).message ?? ''}
                    onChange={(e) => onMessageChange(e, node.id)}
                    placeholder="Enter node message…"
                />
            </div>
        </div>
    );
};

export default SettingsPanel;
