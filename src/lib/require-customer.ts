import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export const requireCustomer = cache(async () => {

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    // Redirect unauthenticated users
    if (!session?.user) {
        redirect("/sign-in");
    }

    // Redirect blocked users
    if (session.user.isBlocked) {
        redirect("/");
    }

    // Redirect admins to their own dashboard
    if (session.user.role === "admin") {
        redirect("/dashboard/admin");
    }

    // Allow customers only
    if (session.user.role !== "customer") {
        redirect("/");
    }

    return session.user;
});