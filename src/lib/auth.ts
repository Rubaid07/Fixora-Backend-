import { betterAuth } from "better-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";

export const auth = betterAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    // Email & Password provider
    // Requires: npm install next-auth
    // Email({
    //   server: process.env.EMAIL_SERVER,
    //   from: process.env.EMAIL_FROM,
    // }),
  ],
  callbacks: {
    async session({
      session,
      token,
    }: {
      session: { user?: Record<string, unknown> };
      token: Record<string, unknown>;
    }) {
      // Add user role to session
      if (token && session.user && typeof session.user === "object") {
        session.user["role"] = token["role"];
      }
      return session;
    },
    async jwt({
      token,
      user,
    }: {
      token: Record<string, unknown>;
      user?: Record<string, unknown>;
    }) {
      // Add user role to JWT
      if (user && typeof user === "object") {
        token["id"] = user["id"];
        token["role"] = user["role"];
      }
      return token;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
    error: "/auth/error", // Error code passed in query string as ?error= reason
    verifyRequest: "/auth/verify-request", // (used for check email page)
    newUser: "/auth/new-user", // New users will be directed here on first sign in (leave this out if you want to redirect less new users to a /new-user page)
  },
});
