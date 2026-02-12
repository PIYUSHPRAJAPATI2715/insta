export interface SMMOrderResponse {
    order?: number;
    error?: string;
}

export class SMMClient {
    private apiKey: string;
    private panelUrl: string;

    constructor(apiKey: string, panelUrl: string) {
        this.apiKey = apiKey;
        this.panelUrl = panelUrl;
    }

    async addOrder(serviceId: number, link: string, quantity: number): Promise<SMMOrderResponse> {
        const params = new URLSearchParams({
            key: this.apiKey,
            action: 'add',
            service: serviceId.toString(),
            link: link,
            quantity: quantity.toString(),
        });

        try {
            const response = await fetch(`${this.panelUrl}?${params.toString()}`, {
                method: 'POST',
            });

            if (!response.ok) {
                throw new Error(`SMM API Error: ${response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("SMM API Exception:", error);
            return { error: (error as Error).message };
        }
    }

    async getServices() {
        const params = new URLSearchParams({
            key: this.apiKey,
            action: 'services',
        });

        try {
            const response = await fetch(`${this.panelUrl}?${params.toString()}`, {
                method: 'POST',
            });
            if (!response.ok) {
                throw new Error(`SMM API Error: ${response.statusText}`);
            }
            return await response.json();
        } catch (error) {
            console.error("SMM Services Exception:", error);
            return { error: (error as Error).message };
        }
    }

    async getStatus(orderId: number) {
        const params = new URLSearchParams({
            key: this.apiKey,
            action: 'status',
            order: orderId.toString(),
        });

        try {
            const response = await fetch(`${this.panelUrl}?${params.toString()}`, {
                method: 'POST',
            });
            return await response.json();
        } catch (error) {
            console.error("SMM Status Exception:", error);
            return { error: (error as Error).message };
        }
    }
}
