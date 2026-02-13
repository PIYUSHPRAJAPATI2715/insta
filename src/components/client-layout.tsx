"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AuthProvider } from "@/components/auth-provider";

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboard = pathname?.startsWith("/dashboard");

    return (
        <AuthProvider>
            {!isDashboard && <Navbar />}
            <main className={!isDashboard ? "min-h-screen pt-20" : "min-h-screen"}>
                {children}
            </main>
            {!isDashboard && <Footer />}
        </AuthProvider>
    );
}
