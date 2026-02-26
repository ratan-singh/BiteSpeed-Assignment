/**
 * nodeConfig.ts — Master registry of every node type available in the
 * Flow Builder.
 *
 * **Extensibility key**: To add a new node type (e.g. Image, Button,
 * API Call) you only need to append an entry to `NODE_TYPE_CONFIG`.
 * The Nodes Panel, drag-and-drop handler, and settings panel all
 * derive their behaviour from this array automatically.
 */

import type { NodeTypeConfig } from '../types';

/**
 * Single source of truth for all supported node types.
 *
 * Each entry describes:
 * - `type`        – must match the key in React Flow's `nodeTypes` map
 * - `label`       – human-readable name shown in the panel + settings
 * - `icon`        – emoji (or icon component reference) for the card
 * - `description` – tooltip / helper text
 * - `defaultData` – initial payload applied when a new node is created
 */
export const NODE_TYPE_CONFIG: NodeTypeConfig[] = [
    {
        type: 'textNode',
        label: 'Message',
        icon: '💬',
        description: 'Send a text message to the user',
        defaultData: {
            message: 'Type your message here...',
        },
    },
    // ────────────────────────────────────────────────────────
    // Future node types go here, e.g.:
    //
    // {
    //   type: 'imageNode',
    //   label: 'Image',
    //   icon: '🖼️',
    //   description: 'Send an image to the user',
    //   defaultData: { url: '', caption: '' },
    // },
    // ────────────────────────────────────────────────────────
];
