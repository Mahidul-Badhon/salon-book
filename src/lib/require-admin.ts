import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";


export const requireAdmin = cache(async () => {

    const session = await auth.api.getSession({
        headers: await headers(),
    });


    // Unauthenticated user
    if (!session?.user) {
        redirect("/sign-in");
    }


    // Blocked user or non-admin
    if (
        session.user.isBlocked ||
        session.user.role !== "admin"
    ) {
        redirect("/");
    }


    return session.user;

});