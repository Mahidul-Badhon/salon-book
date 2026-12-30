"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    ArrowLeft,
    LogOut,
    LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { adminNavigation } from "@/constants/admin-dashboard";

import logo from "@/assets/logo.png";

import type { AdminSidebarProps } from "@/types/dashboard";


const AdminSidebar = ({
    onNavigate,
    onLogout,
    loggingOut,
}: AdminSidebarProps) => {

    const pathname = usePathname();


    return (

        <div className="flex h-full min-h-0 flex-col bg-brand-navy text-white">

            {/* Dashboard Logo */}
            <Link
                href="/dashboard/admin"
                onClick={onNavigate}
                className="flex items-center gap-3 border-b border-white/10 px-6 py-6"
            >

                <div className="relative h-11 w-11 shrink-0">

                    <Image
                        src={logo}
                        alt="SalonBook"
                        fill
                        sizes="44px"
                        className="rounded-lg object-contain"
                    />

                </div>

                <div>

                    <h2 className="text-xl font-extrabold">

                        Salon<span className="text-brand-gold">Book</span>

                    </h2>

                    <p className="text-xs text-slate-400">

                        Admin Portal

                    </p>

                </div>

            </Link>


            {/* Navigation Section */}
            <div className="flex-1 overflow-y-auto px-4 py-6">

                <p className="mb-4 px-3 text-xs font-semibold tracking-wider text-slate-400">

                    MANAGEMENT

                </p>


                <nav className="space-y-2">

                    {adminNavigation.map((item) => {

                        const Icon = item.icon;

                        const isActive =
                            item.href === "/dashboard/admin"
                                ? pathname === item.href
                                : pathname === item.href ||
                                  pathname.startsWith(`${item.href}/`);


                        return (

                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onNavigate}
                                aria-current={
                                    isActive ? "page" : undefined
                                }
                                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                                    isActive
                                        ? "bg-brand-gold text-brand-navy"
                                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                                }`}
                            >

                                <Icon className="h-5 w-5 shrink-0" />

                                <span>{item.name}</span>

                            </Link>

                        );

                    })}

                </nav>

            </div>


            {/* Bottom Navigation */}
            <div className="space-y-2 border-t border-white/10 p-4">

                <Link
                    href="/"
                    onClick={onNavigate}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >

                    <ArrowLeft className="h-5 w-5" />

                    Back to Website

                </Link>


                <Button
                    variant="ghost"
                    onClick={onLogout}
                    disabled={loggingOut}
                    className="h-12 w-full justify-start gap-3 px-3 text-slate-300 hover:bg-red-500/10 hover:text-red-400"
                >

                    {loggingOut ? (

                        <LoaderCircle className="h-5 w-5 animate-spin" />

                    ) : (

                        <LogOut className="h-5 w-5" />

                    )}

                    {loggingOut ? "Logging out..." : "Logout"}

                </Button>

            </div>

        </div>

    );

};

export default AdminSidebar;