import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { getUserOrders } from "@/lib/orders";

export async function GET() {
    const session = await getServerSession();

    if (!session?.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const orders = await getUserOrders(session.user.email);
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
    }
}
