import {
    Camera,
    UserRound,
    Mail,
    ShieldCheck,
    Save,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import { requireCustomer } from "@/lib/require-customer";

const CustomerProfilePage = async () => {

    const user = await requireCustomer();

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <section>
                <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-brand-muted sm:text-base">
                    View and manage your personal information.
                </p>
            </section>

            {/* Profile Layout */}
            <section className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[300px_1fr]">

                {/* Profile Summary Card */}
                <Card className="gap-0 overflow-hidden rounded-xl border-brand-border bg-white py-0 shadow-sm">

                    {/* Profile Cover */}
                    <div className="h-28 bg-linear-to-br from-brand-navy to-brand-navy-light" />

                    <CardContent className="px-6 pb-6 text-center">

                        {/* Profile Image */}
                        <div className="relative mx-auto -mt-12 w-fit">

                            <Avatar className="size-24 border-4 border-white shadow-md">

                                <AvatarImage
                                    src={user.image ?? undefined}
                                    alt={user.name}
                                    className="object-cover"
                                />

                                <AvatarFallback className="bg-brand-navy text-3xl font-bold text-brand-gold">
                                    {user.name.charAt(0).toUpperCase()}
                                </AvatarFallback>

                            </Avatar>

                            <Button
                                size="icon"
                                disabled
                                aria-label="Change profile picture"
                                className="absolute right-0 bottom-0 size-8 rounded-full bg-brand-gold text-brand-navy"
                            >
                                <Camera className="size-4" />
                            </Button>

                        </div>

                        {/* User Name and Email */}
                        <h2 className="mt-4 break-words text-xl font-bold text-brand-navy">
                            {user.name}
                        </h2>

                        <p className="mt-1 break-all text-sm text-brand-muted">
                            {user.email}
                        </p>

                        {/* Role Badge */}
                        <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-brand-gold/10 px-4 py-2 text-xs font-semibold text-brand-gold-dark">
                            <ShieldCheck className="size-4" />
                            Customer Account
                        </div>

                        <div className="my-6 border-t border-brand-border" />

                        {/* Account Information */}
                        <div className="flex items-center gap-3 text-left">

                            <div className="rounded-lg bg-slate-100 p-2.5">
                                <UserRound className="size-5 text-brand-muted" />
                            </div>

                            <div>
                                <p className="text-xs text-brand-muted">
                                    Account Type
                                </p>

                                <p className="text-sm font-semibold text-brand-navy">
                                    Customer
                                </p>
                            </div>

                        </div>

                    </CardContent>

                </Card>

                {/* Personal Information Card */}
                <Card className="gap-0 rounded-xl border-brand-border bg-white py-0 shadow-sm">

                    <div className="border-b border-brand-border p-5 sm:p-6">

                        <h2 className="text-lg font-bold text-brand-navy">
                            Personal Information
                        </h2>

                        <p className="mt-1 text-sm text-brand-muted">
                            Your personal details and account information.
                        </p>

                    </div>

                    <CardContent className="space-y-6 p-5 sm:p-6">

                        {/* Full Name */}
                        <div className="space-y-2">

                            <label
                                htmlFor="fullName"
                                className="text-sm font-semibold text-brand-navy"
                            >
                                Full Name
                            </label>

                            <div className="relative">

                                <UserRound className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-brand-muted" />

                                <Input
                                    id="fullName"
                                    name="fullName"
                                    defaultValue={user.name}
                                    readOnly
                                    className="h-11 border-brand-border bg-slate-50 pl-10"
                                />

                            </div>

                        </div>

                        {/* Email */}
                        <div className="space-y-2">

                            <label
                                htmlFor="email"
                                className="text-sm font-semibold text-brand-navy"
                            >
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-brand-muted" />

                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    defaultValue={user.email}
                                    readOnly
                                    className="h-11 border-brand-border bg-slate-50 pl-10"
                                />

                            </div>

                        </div>

                        {/* Profile Image */}
                        <div className="space-y-3">

                            <label
                                htmlFor="profileImage"
                                className="text-sm font-semibold text-brand-navy"
                            >
                                Profile Image
                            </label>

                            <Input
                                id="profileImage"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                disabled
                                className="h-11 border-brand-border"
                            />

                            <p className="text-xs text-brand-muted">
                                Supported formats: JPG, PNG and WebP.
                                Maximum file size: 2 MB.
                            </p>

                        </div>

                        <div className="border-t border-brand-border" />

                        {/* Save Button */}
                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <p className="text-xs text-brand-muted">
                                Profile editing will be enabled later.
                            </p>

                            <Button
                                type="button"
                                disabled
                                className="bg-brand-navy px-5 text-white"
                            >
                                <Save className="size-4" />
                                Save Changes
                            </Button>

                        </div>

                    </CardContent>

                </Card>

            </section>

        </div>
    );
};

export default CustomerProfilePage;