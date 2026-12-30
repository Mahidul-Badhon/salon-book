"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import CustomerSidebar from "./CustomerSiderbar";

import type { CustomerShellProps } from "@/types/dashboard";

const CustomerShell = ({
    children,
    user,
}: CustomerShellProps) => {
    const router = useRouter();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    // Handle customer logout
    const handleLogout = async () => {
        try {
            setLoggingOut(true);

            const { error } = await authClient.signOut();

            if (error) {
                toast.add({
                    title: "Logout Failed",
                    description: error.message || "Unable to logout.",
                });

                return;
            }

            setSidebarOpen(false);

            toast.add({
                title: "Logout Successful",
                description: "You have been logged out successfully.",
            });

            router.replace("/");
            router.refresh();

        } catch {
            toast.add({
                title: "Something Went Wrong",
                description: "Please try again.",
            });
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <div className="flex min-h-dvh bg-brand-surface">

            {/* Desktop Sidebar */}
            <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 self-start lg:block">

                <CustomerSidebar
                    onLogout={handleLogout}
                    loggingOut={loggingOut}
                />

            </aside>

            {/* Dashboard Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Dashboard Header */}
                <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-brand-border bg-white px-4 sm:px-6 lg:px-8">

                    <div className="flex min-w-0 items-center gap-3">

                        {/* Mobile Sidebar */}
                        <div className="lg:hidden">

                            <Sheet
                                open={sidebarOpen}
                                onOpenChange={setSidebarOpen}
                            >
                                <SheetTrigger
                                    render={
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Open dashboard menu"
                                        />
                                    }
                                >
                                    <Menu className="size-6 text-brand-navy" />
                                </SheetTrigger>

                                <SheetContent
                                    side="left"
                                    className="flex w-64 max-w-full flex-col gap-0 border-0 bg-brand-navy p-0 text-white [&>button]:text-white"
                                >
                                    <SheetHeader className="sr-only">
                                        <SheetTitle>
                                            Customer Dashboard
                                        </SheetTitle>

                                        <SheetDescription>
                                            Customer navigation menu
                                        </SheetDescription>
                                    </SheetHeader>

                                    <div className="min-h-0 flex-1">
                                        <CustomerSidebar
                                            onNavigate={() => setSidebarOpen(false)}
                                            onLogout={handleLogout}
                                            loggingOut={loggingOut}
                                        />
                                    </div>

                                </SheetContent>
                            </Sheet>

                        </div>

                        <h1 className="truncate text-base font-bold text-brand-navy sm:text-xl">
                            Customer Dashboard
                        </h1>
                    </div>

                    {/* Customer Information */}
                    <div className="flex shrink-0 items-center gap-3">

                        <div className="hidden text-right sm:block">
                            <p className="max-w-40 truncate text-sm font-bold text-brand-navy">
                                {user.name}
                            </p>

                            <p className="text-xs text-brand-muted">
                                Customer
                            </p>
                        </div>

                        <Avatar className="size-10 border border-brand-border">
                            <AvatarImage
                                src={user.image ?? undefined}
                                alt={user.name}
                            />

                            <AvatarFallback className="bg-brand-navy font-semibold text-brand-gold">
                                {user.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>

                    </div>

                </header>

                {/* Page Content */}
                <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

            </div>
        </div>
    );
};

export default CustomerShell;