"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/components/ui/avatar";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger,
} from "@/components/ui/sheet";

import AdminSidebar from "./AdminSidebar";

import { authClient } from "@/lib/auth-client";

import type { AdminShellProps } from "@/types/dashboard";


const AdminShell = ({ children, user }: AdminShellProps) => {

    const router = useRouter();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);


    // Handle Logout
    const handleLogout = async () => {

        setLoggingOut(true);

        try {

            const { error } = await authClient.signOut();

            if (error) {
                throw new Error(
                    error.message || "Logout failed."
                );
            }

            setSidebarOpen(false);

            toast.add({
                title: "Logout Successful",
                description: "You have been logged out.",
            });

            router.replace("/");
            router.refresh();

        } catch (error) {

            toast.add({
                title: "Logout Failed",
                description:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong.",
            });

        } finally {

            setLoggingOut(false);

        }

    };


    return (

        <div className="flex min-h-dvh bg-brand-surface">

            {/* Desktop Sidebar */}
            <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 self-start lg:block">

                <AdminSidebar
                    onLogout={handleLogout}
                    loggingOut={loggingOut}
                />

            </aside>


            {/* Main Dashboard Area */}
            <div className="flex min-w-0 flex-1 flex-col">


                {/* Dashboard Header */}
                <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-brand-border bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">


                    {/* Header Left */}
                    <div className="flex items-center gap-3">

                        {/* Mobile Sidebar */}
                        <div className="lg:hidden">

                            <Sheet
                                open={sidebarOpen}
                                onOpenChange={setSidebarOpen}
                            >

                                <SheetTrigger
                                    render={
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            aria-label="Open dashboard menu"
                                        />
                                    }
                                >

                                    <Menu className="h-5 w-5" />

                                </SheetTrigger>


                                <SheetContent
                                    side="left"
                                    className="w-[280px] max-w-[85vw] border-none bg-brand-navy p-0 text-white sm:max-w-[280px]"
                                >

                                    <SheetHeader className="sr-only">

                                        <SheetTitle>
                                            Admin Navigation
                                        </SheetTitle>

                                        <SheetDescription>
                                            SalonBook administrator menu
                                        </SheetDescription>

                                    </SheetHeader>


                                    <AdminSidebar
                                        onNavigate={() =>
                                            setSidebarOpen(false)
                                        }
                                        onLogout={handleLogout}
                                        loggingOut={loggingOut}
                                    />

                                </SheetContent>

                            </Sheet>

                        </div>


                        <h2 className="text-base font-bold text-brand-navy sm:text-xl">

                            Admin Dashboard

                        </h2>

                    </div>


                    {/* Header Right - User Profile */}
                    <div className="flex shrink-0 items-center gap-3">

                        <div className="hidden text-right sm:block">

                            <p className="max-w-40 truncate text-sm font-bold text-brand-navy">

                                {user.name}

                            </p>

                            <p className="text-xs text-brand-muted">

                                Administrator

                            </p>

                        </div>


                        <Avatar className="h-10 w-10 border border-brand-border">

                            <AvatarImage
                                src={user.image ?? undefined}
                                alt={user.name}
                            />

                            <AvatarFallback className="bg-brand-gold/20 font-bold text-brand-gold-dark">

                                {user.name.charAt(0).toUpperCase()}

                            </AvatarFallback>

                        </Avatar>

                    </div>

                </header>


                {/* Dashboard Page Content */}
                <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">

                    {children}

                </main>

            </div>

        </div>

    );

};

export default AdminShell;