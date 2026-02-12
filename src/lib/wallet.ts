import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const WALLET_FILE = path.join(DATA_DIR, "wallets.json");

interface WalletData {
    [email: string]: {
        balance: number;
        totalDeposited: number;
        totalSpent: number;
    };
}

function ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(WALLET_FILE)) {
        fs.writeFileSync(WALLET_FILE, JSON.stringify({}), "utf8");
    }
}

export async function getWallet(email: string) {
    ensureDataDir();
    const data: WalletData = JSON.parse(fs.readFileSync(WALLET_FILE, "utf8"));

    if (!data[email]) {
        data[email] = { balance: 500, totalDeposited: 0, totalSpent: 0 };
        fs.writeFileSync(WALLET_FILE, JSON.stringify(data, null, 2), "utf8");
    }

    return data[email];
}

export async function updateWallet(email: string, amount: number, type: "deposit" | "spend") {
    ensureDataDir();
    const data: WalletData = JSON.parse(fs.readFileSync(WALLET_FILE, "utf8"));

    if (!data[email]) {
        data[email] = { balance: 0, totalDeposited: 0, totalSpent: 0 };
    }

    if (type === "deposit") {
        data[email].balance += amount;
        data[email].totalDeposited += amount;
    } else {
        if (data[email].balance < amount) {
            throw new Error("Insufficient balance");
        }
        data[email].balance -= amount;
        data[email].totalSpent += amount;
    }

    fs.writeFileSync(WALLET_FILE, JSON.stringify(data, null, 2), "utf8");
    return data[email];
}
