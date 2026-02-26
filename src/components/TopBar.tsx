/**
 * TopBar.tsx — Fixed header bar at the top of the viewport.
 *
 * Layout:  [ Brand / Logo ]  [ Banner (center) ]  [ Node badge + Save ]
 *
 * - **Brand**: icon + "Flow Builder" text.
 * - **Banner**: success (green) or error (red) notification that
 *   appears with a smooth opacity + translateY transition and
 *   auto-dismisses after 3 seconds.
 * - **Node count badge**: shows the current number of nodes.
 * - **Save Changes** button: triggers the `onSave` callback.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Node, Edge } from 'reactflow';
import { BsLightningChargeFill } from 'react-icons/bs';

import { validateFlow } from '../hooks/useFlowValidation';
import type { BannerState } from '../types';

/* ── Auto-dismiss delay for the status banner (ms) ──────── */
const BANNER_DISMISS_MS = 3000;

/* ────────────────────────────────────────────────────────── */

interface TopBarProps {
    /** Current nodes on the canvas — used for validation + badge count. */
    nodes: Node[];
    /** Current edges on the canvas — used for validation. */
    edges: Edge[];
}

/* ────────────────────────────────────────────────────────── */

/**
 * Top-level header with save functionality and status banners.
 */
const TopBar = ({ nodes, edges }: TopBarProps) => {
    const [banner, setBanner] = useState<BannerState>({ visible: false });
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    /* Clear any pending dismiss timer on unmount. */
    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    /**
     * Show a banner and schedule its auto-dismiss.
     */
    const showBanner = useCallback(
        (type: 'success' | 'error', message: string) => {
            /* Clear previous timer if a banner is already showing. */
            if (timerRef.current) clearTimeout(timerRef.current);

            setBanner({ visible: true, type, message });

            timerRef.current = setTimeout(() => {
                setBanner({ visible: false });
                timerRef.current = null;
            }, BANNER_DISMISS_MS);
        },
        [],
    );

    /**
     * Handle "Save Changes" click — run validation and display result.
     */
    const handleSave = useCallback(() => {
        const result = validateFlow(nodes, edges);
        if (result.valid) {
            showBanner('success', 'Flow saved successfully!');
        } else {
            showBanner('error', result.error ?? 'Validation failed.');
        }
    }, [nodes, edges, showBanner]);

    /* ── Render ─────────────────────────────────────────── */
    return (
        <header className="topbar">
            {/* Left — branding */}
            <div className="topbar__brand">
                <BsLightningChargeFill className="topbar__brand-icon" />
                Flow Builder
            </div>

            {/* Centre — status banner */}
            <div
                className={`banner ${banner.visible ? 'banner--visible' : ''} ${banner.visible && banner.type === 'error'
                        ? 'banner--error'
                        : banner.visible && banner.type === 'success'
                            ? 'banner--success'
                            : ''
                    }`}
                role="status"
                aria-live="polite"
            >
                {banner.visible ? banner.message : ''}
            </div>

            {/* Right — node count badge + save button */}
            <div className="topbar__actions">
                <span className="topbar__node-badge">
                    🔗 {nodes.length} {nodes.length === 1 ? 'node' : 'nodes'}
                </span>
                <button
                    id="save-button"
                    className="btn-save"
                    onClick={handleSave}
                >
                    Save Changes
                </button>
            </div>
        </header>
    );
};

export default TopBar;
