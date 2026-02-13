import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

export interface OrderRecord {
    id: string | number;
    email: string;
    serviceName: string;
    link: string;
    quantity: number;
    amount: number;
    status: string;
    charge?: number;
    startCount?: number;
    remains?: number;
    profit?: number;
    createdAt: string;
}

interface OrdersData {
    [email: string]: OrderRecord[];
}

function ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(ORDERS_FILE)) {
        fs.writeFileSync(ORDERS_FILE, JSON.stringify({}), "utf8");
    }
}

export async function addOrderToHistory(order: OrderRecord) {
    ensureDataDir();
    const data: OrdersData = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));

    const email = order.email;
    if (!data[email]) {
        data[email] = [];
    }

    // Add to the beginning of the list (newest first)
    data[email].unshift(order);

    fs.writeFileSync(ORDERS_FILE, JSON.stringify(data, null, 2), "utf8");
    return order;
}

export async function getUserOrders(email: string) {
    ensureDataDir();
    const data: OrdersData = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
    return data[email] || [];
}

export async function getAllOrders() {
    ensureDataDir();
    const data: OrdersData = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
    return Object.values(data).flat();
}

export async function updateOrderStatus(email: string, orderId: string | number, status: string) {
    return updateOrderStatusExtended(email, orderId, status);
}

export async function updateOrderStatusExtended(
    email: string,
    orderId: string | number,
    status: string,
    details?: { charge?: number; startCount?: number; remains?: number }
) {
    ensureDataDir();
    const data: OrdersData = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));

    if (data[email]) {
        const orderIndex = data[email].findIndex(o => o.id === orderId || o.id.toString() === orderId.toString());
        if (orderIndex !== -1) {
            data[email][orderIndex].status = status;
            if (details) {
                if (details.charge !== undefined) data[email][orderIndex].charge = details.charge;
                if (details.startCount !== undefined) data[email][orderIndex].startCount = details.startCount;
                if (details.remains !== undefined) data[email][orderIndex].remains = details.remains;
            }
            fs.writeFileSync(ORDERS_FILE, JSON.stringify(data, null, 2), "utf8");
        }
    }
}
