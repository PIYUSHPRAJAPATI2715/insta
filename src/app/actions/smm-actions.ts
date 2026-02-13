"use server";

import { SMMClient } from "@/lib/smm";
import { addOrderToHistory, OrderRecord, updateOrderStatus, updateOrderStatusExtended } from "@/lib/orders";
import { getServerSession } from "next-auth/next";

const PANEL_URL = process.env.SMM_PANEL_URL || "https://example-panel.com/api/v2";
const API_KEY = process.env.SMM_API_KEY || "YOUR_API_KEY";

// Mock mapping of service names to SMM Panel Service IDs
// In a real app, you'd fetch these from the panel or store them in a DB
const SERVICE_ID_MAP: Record<string, number> = {
    "Genuin Followers": 1001,
    "Genuin Likes": 1002,
    "Genuin Views": 1003,
};

export async function getSMMServices() {
    if (!API_KEY || API_KEY === "YOUR_API_KEY") {
        return { success: false, error: "API Key not configured." };
    }

    const client = new SMMClient(API_KEY, PANEL_URL);
    const services = await client.getServices();

    if (Array.isArray(services)) {
        return { success: true, services };
    } else {
        return { success: false, error: services.error || "Failed to fetch services" };
    }
}

// Best guess mapping for legacy/quick checkout
const QUICK_SERVICE_MAP: Record<string, number> = {
    "Followers": 1001,
    "Likes": 1002,
    "Views": 1003,
};

export async function processSMMOrder(service: string | number, link: string, count: number) {
    let serviceId: number;

    if (typeof service === 'string') {
        serviceId = QUICK_SERVICE_MAP[service] || parseInt(service) || 0;
    } else {
        serviceId = service;
    }

    console.log(`Processing Order: ${count} for ${link} (Service ID: ${serviceId})`);

    if (!API_KEY || API_KEY === "YOUR_API_KEY") {
        return { success: false, error: "Network maintenance in progress. Please try again later or contact support." };
    }

    const client = new SMMClient(API_KEY, PANEL_URL);
    const result = await client.addOrder(serviceId, link, count);

    if (result.order) {
        return { success: true, orderId: result.order };
    } else {
        let errorMessage = result.error || "Unknown error from SMM Panel";

        // Clarify provider balance errors
        if (errorMessage.toLowerCase().includes("funds") || errorMessage.toLowerCase().includes("balance")) {
            errorMessage = "PROVIDER ERROR: Master account balance empty. Please contact admin/top up master account.";
        }

        return { success: false, error: errorMessage };
    }
}

export async function saveOrderHistory(orderData: Omit<OrderRecord, "email" | "createdAt" | "status">) {
    const session = await getServerSession();
    if (!session?.user?.email) return { success: false, error: "Unauthorized" };

    try {
        const profit = Number((orderData.amount * 0.4).toFixed(2));
        await addOrderToHistory({
            ...orderData,
            email: session.user.email,
            status: "Processing",
            profit: profit,
            createdAt: new Date().toISOString(),
        });
        return { success: true };
    } catch (err) {
        return { success: false, error: "Failed to save history" };
    }
}

export async function syncOrderStatus(orderId: number) {
    const session = await getServerSession();
    if (!session?.user?.email) return { success: false, error: "Unauthorized" };

    const client = new SMMClient(API_KEY, PANEL_URL);
    try {
        const result = await client.getStatus(orderId);
        if (result.status) {
            // Map SMM status to user-friendly status
            const statusMap: Record<string, string> = {
                "Pending": "In Queue",
                "In progress": "Running",
                "Completed": "Success",
                "Partial": "Partial",
                "Processing": "Processing",
                "Canceled": "Failed"
            };

            const displayStatus = statusMap[result.status] || result.status;

            // Map SMM detailed fields
            const smmDetails = {
                charge: result.charge ? parseFloat(result.charge) : undefined,
                startCount: result.start_count ? parseInt(result.start_count) : undefined,
                remains: result.remains ? parseInt(result.remains) : undefined,
            };

            await updateOrderStatusExtended(session.user.email, orderId, displayStatus, smmDetails);
            return { success: true, status: displayStatus };
        }
        return { success: false, error: result.error || "Status check failed" };
    } catch (err) {
        return { success: false, error: "Status sync failed" };
    }
}
