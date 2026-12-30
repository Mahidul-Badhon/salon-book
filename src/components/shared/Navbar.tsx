"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
    Menu,
    LayoutDashboard,
    LogOut,
    ChevronDown,
} from "lucide-react";

import { useSession, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

import {
    Button,
    buttonVariants,
} from "@/components/ui/button";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import { toast } from "@/components/ui/toast";

import logo from "@/assets/logo.png";
import titleIcon from "@/assets/title-icon.png";

const Navbar = () => {
    const pathname = usePathname();
    const router = useRouter();

    const [mobileOpen, setMobileOpen] = useState(false);

    const { data: session, isPending } = useSession();

    const user = session?.user;

    // Dashboard route based on user role
    const dashboardPath =
        user?.role === "admin"
            ? "/dashboard/admin"
            : "/dashboard/customer";

    // Navigation links
    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Browse Services", href: "/services" },
        ...(user
            ? [{ name: "Dashboard", href: dashboardPath }]
            : []),
    ];

    // Check whether the navigation link is active
    const isActive = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );
    };

    // Handle user logout
    const handleLogout = async () => {
        try {
            const { error } = await signOut();

            if (error) {
                toast.add({
                    title: "Logout Failed",
                    description:
                        error.message || "Failed to logout",
                });

                return;
            }

            setMobileOpen(false);

            toast.add({
                title: "Logout",
                description: "Logged out successfully",
            });

            router.replace("/");
            router.refresh();

        } catch {
            toast.add({
                title: "Error",
                description: "Something went wrong!",
            });
        }
    };

    if (
        pathname === "/dashboard" ||
        pathname.startsWith("/dashboard/")
    ) {
        return null;
    }

    return (
        <header className="sticky top-0 z-50 border-b border-brand-border bg-white">
            <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

                {/* Logo and Brand */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2"
                    aria-label="SalonBook home"
                >
                    {/* Brand Symbol */}
                    <div className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-12">
                        <Image
                            src={logo}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 48px, 40px"
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Brand Text */}
                    <div className="relative h-10 w-[120px] shrink-0 sm:w-[150px]">
                        <Image
                            src={titleIcon}
                            alt="SalonBook"
                            fill
                            sizes="(min-width: 640px) 150px, 120px"
                            className="object-contain object-left"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation Links */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={
                                isActive(link.href)
                                    ? "page"
                                    : undefined
                            }
                            className={`whitespace-nowrap text-sm font-semibold transition-colors ${isActive(link.href)
                                    ? "text-brand-gold-dark"
                                    : "text-zinc-600 hover:text-brand-gold-dark"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop Authentication Section */}
                <div className="hidden shrink-0 items-center gap-3 lg:flex">

                    {isPending ? (
                        <span className="text-sm text-zinc-500">
                            Loading...
                        </span>

                    ) : user ? (

                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        variant="ghost"
                                        className="flex h-auto items-center gap-3 px-2 py-1.5"
                                    />
                                }
                            >
                                <Avatar className="h-9 w-9">
                                    <AvatarImage
                                        src={user.image ?? undefined}
                                        alt={user.name}
                                    />

                                    <AvatarFallback className="bg-violet-100 font-semibold text-brand-gold-dark">
                                        {user.name.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>

                                <span className="max-w-28 truncate text-sm font-semibold text-zinc-800">
                                    {user.name}
                                </span>

                                <ChevronDown className="h-4 w-4 text-zinc-500" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="end"
                                className="w-56"
                            >
                                {/* User Information */}
                                <div className="px-2 py-2">
                                    <p className="truncate text-sm font-semibold">
                                        {user.name}
                                    </p>

                                    <p className="truncate text-xs text-zinc-500">
                                        {user.email}
                                    </p>

                                    <p className="truncate text-xs text-zinc-500">
                                        {user?.role}
                                    </p>
                                </div>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={() =>
                                        router.push(dashboardPath)
                                    }
                                    className="cursor-pointer"
                                >
                                    <LayoutDashboard className="mr-2 h-4 w-4" />
                                    Dashboard
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    className="cursor-pointer text-red-600"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    ) : (

                        <>
                            <Link
                                href="/sign-in"
                                className={buttonVariants({
                                    variant: "outline",
                                })}
                            >
                                Sign In
                            </Link>

                            <Link
                                href="/sign-up"
                                className={cn(
                                    buttonVariants(),
                                    "bg-brand-navy text-white hover:bg-brand-navy-light"
                                )}
                            >
                                Sign Up
                            </Link>
                        </>
                    )}

                </div>

                {/* Mobile Navigation */}
                <div className="lg:hidden">

                    <Sheet
                        open={mobileOpen}
                        onOpenChange={setMobileOpen}
                    >
                        <SheetTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Open navigation menu"
                                />
                            }
                        >
                            <Menu className="h-6 w-6" />
                        </SheetTrigger>

                        <SheetContent
                            side="right"
                            className="w-[300px] max-w-full bg-white sm:w-[350px]"
                        >
                            <SheetHeader>
                                <SheetTitle className="text-xl font-bold">
                                    SalonBook
                                </SheetTitle>

                                <SheetDescription className="sr-only">
                                    SalonBook navigation menu
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex flex-col gap-2 px-4">

                                {/* Mobile Navigation Links */}
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() =>
                                            setMobileOpen(false)
                                        }
                                        aria-current={
                                            isActive(link.href)
                                                ? "page"
                                                : undefined
                                        }
                                        className={`rounded-md px-4 py-3 text-sm font-semibold transition-colors ${isActive(link.href)
                                                ? "bg-brand-gold/10 text-brand-gold-dark"
                                                : "text-zinc-600 hover:bg-brand-navy-light"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}

                                <div className="my-4 border-t border-brand-border" />

                                {/* Mobile Authentication Section */}
                                {isPending ? (

                                    <p className="px-4 text-sm text-zinc-500">
                                        Loading...
                                    </p>

                                ) : user ? (

                                    <div className="flex flex-col gap-4">

                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage
                                                    src={user.image ?? undefined}
                                                    alt={user.name}
                                                />

                                                <AvatarFallback className="bg-brand-gold/20 font-semibold text-brand-gold-dark">
                                                    {user.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold">
                                                    {user.name}
                                                </p>

                                                <p className="truncate text-xs text-zinc-500">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>

                                        <Button
                                            variant="outline"
                                            onClick={handleLogout}
                                            className="w-full text-red-600"
                                        >
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Logout
                                        </Button>

                                    </div>

                                ) : (

                                    <div className="flex flex-col gap-3">

                                        <Link
                                            href="/sign-in"
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }
                                            className={cn(
                                                buttonVariants({
                                                    variant: "outline",
                                                }),
                                                "w-full"
                                            )}
                                        >
                                            Sign In
                                        </Link>

                                        <Link
                                            href="/sign-up"
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }
                                            className={cn(
                                                buttonVariants(),
                                                "w-full bg-brand-navy-light text-white hover:bg-brand-navy"
                                            )}
                                        >
                                            Sign Up
                                        </Link>

                                    </div>
                                )}

                            </div>
                        </SheetContent>
                    </Sheet>

                </div>

            </nav>
        </header>
    );
};

export default Navbar;