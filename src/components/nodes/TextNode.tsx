/**
 * TextNode.tsx — Custom React Flow node representing a chat message.
 *
 * Visual structure:
 * ┌─────────────────────────────────┐
 * │  💬 Send Message           🤖   │  ← teal header
 * ├─────────────────────────────────┤
 * │  <message text>                 │  ← white body
 * └─────────────────────────────────┘
 *       ▼ source handle (bottom)
 *       ▲ target handle (top)
 *
 * - **Target handle** (top): accepts unlimited incoming edges.
 * - **Source handle** (bottom): limited to 1 outgoing edge
 *   (enforced in `useFlowState.onConnect`).
 * - The node gets a blue highlight border when selected.
 */

import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { BsChatDots } from 'react-icons/bs';

import type { NodeData } from '../../types';

/**
 * Maximum characters to display in the node body before truncating.
 * Keeps the canvas tidy when messages are very long.
 */
const MAX_DISPLAY_CHARS = 120;

/**
 * Truncate `text` to `max` characters, appending "…" when trimmed.
 */
const truncate = (text: string, max: number): string =>
    text.length > max ? `${text.slice(0, max)}…` : text;

/* ────────────────────────────────────────────────────────── */

const TextNode = ({ data, selected }: NodeProps<NodeData>) => {
    const displayMessage = truncate(data.message || '', MAX_DISPLAY_CHARS);

    return (
        <>
            {/* Incoming-edge handle — unlimited connections allowed */}
            <Handle
                type="target"
                position={Position.Top}
                id="target"
            />

            <div
                className={`text-node ${selected ? 'text-node--selected' : ''}`}
            >
                {/*Header*/}
                <div className="text-node__header">
                    <span className="text-node__header-left">
                        <BsChatDots className="text-node__header-icon" />
                        Send Message
                    </span>
                    <span className="text-node__header-badge">🤖</span>
                </div>

                {/*Body*/}
                <div className="text-node__body">
                    {displayMessage}
                </div>
            </div>

            {/* Outgoing-edge handle — max 1 connection (enforced in hook) */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="source"
            />
        </>
    );
};

/**
 * Memoised export prevents unnecessary re-renders when other nodes
 * on the canvas change.
 */
export default memo(TextNode);
