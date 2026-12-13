/**
 * Generates and persists a stable anonymous per-browser node identifier
 * so active visitors across tabs on the same browser count as 1 node,
 * while separate devices on the same Wi-Fi/NAT IP count as distinct nodes.
 */
const STORAGE_KEY = 'callisto_node_id';
let memoryFallbackId = null;

export function getClientNodeId() {
    if (typeof window === 'undefined') return 'server';

    try {
        const existing = window.localStorage.getItem(STORAGE_KEY);
        if (existing) return existing;

        const generated =
            typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
                ? crypto.randomUUID()
                : `node-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

        window.localStorage.setItem(STORAGE_KEY, generated);
        return generated;
    } catch {
        if (!memoryFallbackId) {
            memoryFallbackId = `node-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        }
        return memoryFallbackId;
    }
}
