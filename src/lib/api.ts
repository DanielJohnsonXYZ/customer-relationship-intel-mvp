/**
 * API Service Layer
 * 
 * This file handles all communication with the n8n backend.
 * Currently using mock data for the MVP.
 * 
 * To connect to real n8n webhooks:
 * 1. Replace the mock return values with fetch() calls
 * 2. Add your n8n webhook URLs as constants
 */

const N8N_WEBHOOK_BASE = "https://danieljohnsonxyz.app.n8n.cloud/webhook";

export interface Client {
    id: string;
    name: string;
    status: 'Healthy' | 'At Risk' | 'Opportunity';
    sentiment: string;
    lastContact: string;
}

export const api = {
    /**
     * Fetch all clients with their current status
     */
    getClients: async (): Promise<Client[]> => {
        try {
            const res = await fetch(`${N8N_WEBHOOK_BASE}/clients`);
            return await res.json();
        } catch (error) {
            console.error("Failed to fetch clients:", error);
            return [];
        }
    },

    /**
     * Analyze a specific conversation text using n8n + LLM
     */
    analyzeText: async (text: string) => {
        try {
            const response = await fetch(`${N8N_WEBHOOK_BASE}/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            return await response.json();
        } catch (error) {
            console.error("Failed to analyze text:", error);
            return { sentiment: "Error", summary: "Could not connect to AI", actionItems: [] };
        }
    }
};
