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

// const N8N_WEBHOOK_BASE = "https://your-n8n-instance.com/webhook";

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
        // Mock delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return [
            { id: '1', name: "Acme Corp", status: "At Risk", sentiment: "Frustrated", lastContact: "2h ago" },
            { id: '2', name: "TechStart Inc", status: "Opportunity", sentiment: "Excited", lastContact: "5h ago" },
            { id: '3', name: "Global Partners", status: "Healthy", sentiment: "Neutral", lastContact: "1d ago" },
        ];
    },

    /**
     * Analyze a specific conversation text using n8n + LLM
     */
    analyzeText: async (text: string) => {
        console.log("Sending to n8n for analysis:", text);

        // In production:
        // const response = await fetch(`${N8N_WEBHOOK_BASE}/analyze`, {
        //   method: 'POST',
        //   body: JSON.stringify({ text })
        // });
        // return response.json();

        return {
            sentiment: "Neutral",
            summary: "Mock analysis result",
            actionItems: ["Follow up in 2 days"]
        };
    }
};
