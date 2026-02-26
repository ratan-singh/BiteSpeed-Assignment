/**
 * useFlowValidation.ts — Save-time validation logic for the flow graph.
 *
 * Exported as a pure function (not a hook) because it has no internal
 * state — it simply analyses the current nodes and edges arrays.
 *
 * **Validation rule (from spec):**
 * If the flow contains more than one node *and* more than one of those
 * nodes has no incoming edge, the flow is invalid — every node except
 * one "root" must be reachable via an incoming connection.
 */

import type { Node, Edge } from 'reactflow';
import type { FlowValidationResult } from '../types';

/**
 * Validate the current flow graph.
 *
 * @param nodes - Current React Flow nodes array.
 * @param edges - Current React Flow edges array.
 * @returns A `FlowValidationResult` indicating pass/fail and an error message.
 */
export const validateFlow = (
    nodes: Node[],
    edges: Edge[],
): FlowValidationResult => {
    /* A single node (or empty canvas) is always valid. */
    if (nodes.length <= 1) {
        return { valid: true };
    }

    /* Build a set of node IDs that are the *target* of at least one edge. */
    const nodesWithIncomingEdge = new Set(edges.map((e) => e.target));

    /* Any node *not* in that set has an empty target handle. */
    const nodesWithoutIncoming = nodes.filter(
        (n) => !nodesWithIncomingEdge.has(n.id),
    );

    if (nodesWithoutIncoming.length > 1) {
        return {
            valid: false,
            error:
                'Cannot save Flow: More than one node has an empty target handle.',
        };
    }

    return { valid: true };
};
