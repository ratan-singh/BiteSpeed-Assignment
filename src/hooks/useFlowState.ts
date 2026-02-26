/**
 * useFlowState.ts — Central state management hook for the Flow Builder.
 *
 * Wraps React Flow's `useNodesState` and `useEdgesState` and exposes
 * every callback the canvas and sidebar need:
 *
 * - **onConnect**      – Adds an edge, enforcing max-1-outgoing per source handle.
 * - **onDrop / onDragOver** – Handles drag-and-drop from the Nodes Panel.
 * - **onNodeClick / onPaneClick** – Manages selected-node state.
 * - **onMessageChange** – Updates a node's message in real time.
 * - **deleteSelected**  – Removes the currently-selected node (if any).
 *
 * Also persists the flow to `localStorage` under the key
 * `"bitespeed-flow-v1"` and restores it on mount.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
    addEdge,
    useNodesState,
    useEdgesState,
    MarkerType,
    type Connection,
    type Edge,
    type Node,
    type ReactFlowInstance,
} from 'reactflow';

import { NODE_TYPE_CONFIG } from '../config/nodeConfig';

/** Local-storage key used for flow persistence. */
const STORAGE_KEY = 'bitespeed-flow-v1';

/** Default edge appearance applied to every new edge. */
const DEFAULT_EDGE_OPTIONS: Partial<Edge> = {
    type: 'smoothstep',
    style: { stroke: '#94a3b8', strokeWidth: 2 },
};

/* ────────────────────────────────────────────────────────── */

/**
 * Try to restore a previously-saved flow from `localStorage`.
 * Returns `undefined` if nothing is found or the data is corrupt.
 */
const loadFromStorage = (): { nodes: Node[]; edges: Edge[] } | undefined => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return undefined;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
            return parsed as { nodes: Node[]; edges: Edge[] };
        }
    } catch {
        /* Silently ignore corrupt data. */
    }
    return undefined;
};

/* ────────────────────────────────────────────────────────── */

/**
 * Central hook that owns all mutable flow state.
 *
 * The hook returns plain data + stable callbacks so that consuming
 * components never need to import React Flow primitives directly.
 */
export const useFlowState = () => {
    /* ── Persisted initial state ─────────────────────────── */
    const saved = loadFromStorage();

    const [nodes, setNodes, onNodesChange] = useNodesState(saved?.nodes ?? []);
    const [edges, setEdges, onEdgesChange] = useEdgesState(saved?.edges ?? []);

    /** ID of the currently-selected (clicked) node, or `null`. */
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

    /** ID of the currently-selected (clicked) edge, or `null`. */
    const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);

    /** React Flow instance ref — set via the `onInit` callback. */
    const reactFlowInstance = useRef<ReactFlowInstance | null>(null);

    /* ── Persist to localStorage on every change ────────── */
    useEffect(() => {
        const data = JSON.stringify({ nodes, edges });
        localStorage.setItem(STORAGE_KEY, data);
    }, [nodes, edges]);

    /* ── React Flow instance init ───────────────────────── */
    const onInit = useCallback((instance: ReactFlowInstance) => {
        reactFlowInstance.current = instance;
    }, []);

    /* ── Connection handler (self-loop guard + max 1 outgoing) ── */
    const onConnect = useCallback(
        (params: Connection) => {
            // Guard 1: Block self-loops — source and target must be different nodes
            if (params.source === params.target) return;

            // Guard 2: Block duplicate outgoing edges from the same source handle
            const sourceAlreadyConnected = edges.some(
                (e) =>
                    e.source === params.source &&
                    e.sourceHandle === params.sourceHandle,
            );
            if (sourceAlreadyConnected) return;

            setEdges((eds) =>
                addEdge({ ...params, ...DEFAULT_EDGE_OPTIONS }, eds),
            );
        },
        [edges, setEdges],
    );

    /* ── Drag-and-drop handlers ─────────────────────────── */
    const onDragOver = useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
        },
        [],
    );

    const onDrop = useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            if (!type || !reactFlowInstance.current) return;

            /* Use instance.screenToFlowPosition for accurate placement. */
            const position = reactFlowInstance.current.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            const config = NODE_TYPE_CONFIG.find((n) => n.type === type);
            if (!config) return;

            const newNode: Node = {
                id: `node_${Date.now()}`,
                type,
                position,
                data: { ...config.defaultData },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [setNodes],
    );

    /* ── Selection handlers ─────────────────────────────── */
    const onNodeClick = useCallback(
        (_event: React.MouseEvent, node: Node) => {
            setSelectedNodeId(node.id);
        },
        [],
    );

    /* ── Edge click handler ─────────────────────────────── */
    const onEdgeClick = useCallback(
        (_event: React.MouseEvent, edge: Edge) => {
            setSelectedEdgeId(edge.id);
        },
        [],
    );

    const onPaneClick = useCallback(() => {
        setSelectedNodeId(null);
        setSelectedEdgeId(null);
    }, []);

    /* ── Real-time node text editing ────────────────────── */
    const onMessageChange = useCallback(
        (event: React.ChangeEvent<HTMLTextAreaElement>, nodeId: string) => {
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === nodeId
                        ? { ...node, data: { ...node.data, message: event.target.value } }
                        : node,
                ),
            );
        },
        [setNodes],
    );

    /* ── Delete selected node + its edges ───────────────── */
    const deleteSelected = useCallback(() => {
        if (!selectedNodeId) return;
        setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
        setEdges((eds) =>
            eds.filter(
                (e) => e.source !== selectedNodeId && e.target !== selectedNodeId,
            ),
        );
        setSelectedNodeId(null);
    }, [selectedNodeId, setNodes, setEdges]);

    /* ── Derived data ───────────────────────────────────── */
    const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

    /** Edges with dynamic styling — selected edge turns red with arrowhead. */
    const styledEdges = edges.map((edge) => ({
        ...edge,
        style: {
            stroke: edge.id === selectedEdgeId ? '#ef4444' : '#94a3b8',
            strokeWidth: edge.id === selectedEdgeId ? 2.5 : 1.5,
        },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: edge.id === selectedEdgeId ? '#ef4444' : '#94a3b8',
        },
    }));

    /* ── Public API ─────────────────────────────────────── */
    return {
        nodes,
        edges: styledEdges,
        selectedNode,
        selectedNodeId,
        onInit,
        onNodesChange,
        onEdgesChange,
        onConnect,
        onDragOver,
        onDrop,
        onNodeClick,
        onPaneClick,
        onEdgeClick,
        onMessageChange,
        deleteSelected,
    } as const;
};
