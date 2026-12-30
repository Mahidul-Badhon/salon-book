"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    House,
    Compass,
    LogOut,
    LoaderCircle,
} from "lucide-react";

import logo from "@/assets/logo.png";

import { customerNavigation } from "@/constants/customer-dashboard";
import type { CustomerSidebarProps } from "@/types/dashboard";

const CustomerSidebar = ({
    onNavigate,
    onLogout,
    loggingOut,
}: CustomerSidebarProps) => {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/dashboard/customer") {
            return pathname === href;
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );
    };

    const websiteLinks = [
        {
            name: "Home",
            href: "/",
            icon: House,
        },
        {
            name: "Explore Services",
            href: "/services",
            icon: Compass,
        },
    ];

    return (
        <div className="flex h-full min-h-0 flex-col bg-brand-navy text-white">

            {/* Brand Section */}
            <div className="flex shrink-0 items-center gap-3 border-b border-white/10 px-5 py-5">

                <Image
                    src={logo}
                    alt="SalonBook"
                    width={40}
                    height={40}
                    className="size-10 rounded-lg object-contain"
                />

                <div>
                    <h2 className="text-xl font-extrabold">
                        Salon
                        <span className="text-brand-gold">
                            Book
                        </span>
                    </h2>

                    <p className="text-xs text-slate-400">
                        Customer Portal
                    </p>
                </div>
            </div>

            {/* Scrollable Navigation */}
            <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                {/* Account Navigation */}
                <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
                    ACCOUNT
                </p>

                <div className="space-y-1">
                    {customerNavigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onNavigate}
                                aria-current={
                                    isActive(item.href)
                                        ? "page"
                                        : undefined
                                }
                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                    isActive(item.href)
                                        ? "bg-brand-gold text-brand-navy"
                                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                <Icon className="size-5 shrink-0" />

                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className="my-5 border-t border-white/10" />

                {/* Website Navigation */}
                <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
                    WEBSITE
                </p>

                <div className="space-y-1">
                    {websiteLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onNavigate}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                <Icon className="size-5 shrink-0" />

                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Logout Section */}
            <div className="shrink-0 border-t border-white/10 p-3">
                <button
                    type="button"
                    onClick={onLogout}
                    disabled={loggingOut}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loggingOut ? (
                        <LoaderCircle className="size-5 animate-spin" />
                    ) : (
                        <LogOut className="size-5" />
                    )}

                    <span>
                        {loggingOut ? "Logging out..." : "Logout"}
                    </span>
                </button>
            </div>

        </div>
    );
};

export default CustomerSidebar;