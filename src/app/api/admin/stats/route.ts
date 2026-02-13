import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { getAllOrders } from "@/lib/orders";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "13piyushprajapati15@gmail.com";

export async function GET() {
    const session = await getServerSession();

    if (!session?.user?.email || session.user.email !== ADMIN_EMAIL) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const orders = await getAllOrders();
        const totalProfit = orders.reduce((acc, o) => acc + (o.profit || 0), 0);
        const totalAmount = orders.reduce((acc, o) => acc + (o.amount || 0), 0);

        return NextResponse.json({
            totalProfit,
            totalAmount,
            orderCount: orders.length
        });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch admin stats" }, { status: 500 });
    }
}
