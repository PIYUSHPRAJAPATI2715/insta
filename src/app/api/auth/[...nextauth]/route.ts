import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
    ],
    pages: {
        signIn: '/auth/login',
    },
    callbacks: {
        async session({ session, token }) {
            const adminEmail = process.env.ADMIN_EMAIL || "13piyushprajapati15@gmail.com";
            if (session.user) {
                (session.user as any).isAdmin = session.user.email === adminEmail;
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
