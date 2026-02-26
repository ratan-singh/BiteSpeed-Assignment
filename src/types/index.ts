/**
 * TypeScript type definitions for the BiteSpeed Chatbot Flow Builder.
 *
 * Centralised types ensure consistency across all components, hooks,
 * and configuration files in the project.
 */

/** Data payload carried by every chat-message node on the canvas. */
export interface NodeData {
    /** The user-visible message text displayed inside the node body. */
    message: string;
}

/**
 * Configuration descriptor for a single node type.
 *
 * The `NODE_TYPE_CONFIG` array in `config/nodeConfig.ts` contains one
 * entry per supported node kind.  The Nodes Panel iterates this array
 * to render draggable cards, making it the *only* file you edit to
 * add a brand-new node type in the future.
 */
export interface NodeTypeConfig {
    /** Unique key — must match the key used in React Flow's `nodeTypes` map. */
    type: string;
    /** Human-readable label shown on the panel card and settings header. */
    label: string;
    /** Emoji or icon string rendered alongside the label. */
    icon: string;
    /** Short helper text describing the node's purpose. */
    description: string;
    /** Default `data` payload applied when a new node of this type is created. */
    defaultData: Record<string, unknown>;
}

/** Result object returned by the `validateFlow` function. */
export interface FlowValidationResult {
    /** `true` when the flow passes all validation checks. */
    valid: boolean;
    /** Human-readable error message — only present when `valid` is `false`. */
    error?: string;
}

/**
 * Discriminated union representing the notification banner state
 * displayed in the TopBar after a save attempt.
 */
export type BannerState =
    | { visible: false }
    | { visible: true; type: 'success' | 'error'; message: string };
