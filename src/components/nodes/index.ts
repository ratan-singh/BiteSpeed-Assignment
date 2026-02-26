/**
 * nodes/index.ts — Node type registry for React Flow.
 *
 * This object is defined at **module level** (outside any component)
 * so React Flow receives a stable reference and avoids unnecessary
 * internal remounts.  The keys must match the `type` field in
 * `NODE_TYPE_CONFIG` (see `config/nodeConfig.ts`).
 *
 * To register a new custom node, add its component here and a
 * corresponding entry in `NODE_TYPE_CONFIG`.
 */

import type { NodeTypes } from 'reactflow';
import TextNode from './TextNode';

/**
 * Mapping from node-type string → React component.
 * Passed directly as the `nodeTypes` prop to `<ReactFlow />`.
 */
export const nodeTypes: NodeTypes = {
    textNode: TextNode,
};
