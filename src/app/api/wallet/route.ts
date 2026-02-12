import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { getWallet, updateWallet } from "@/lib/wallet";

export async function GET() {
    const session = await getServerSession();

    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const wallet = await getWallet(session.user.email);
        return NextResponse.json(wallet);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch wallet" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const session = await getServerSession();

    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { amount, type } = await req.json();
        const wallet = await updateWallet(session.user.email, amount, type);
        return NextResponse.json(wallet);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || "Failed to update wallet" }, { status: 500 });
    }
}
