import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import { adminNavigation } from "@/constants/admin-dashboard";
import { buttonVariants } from "@/components/ui/button";

import { requireAdmin } from "@/lib/require-admin";
import { cn } from "@/lib/utils";

import type { AdminSectionPageProps } from "@/types/dashboard";


const AdminSectionPage = async ({
    params,
}: AdminSectionPageProps) => {

    await requireAdmin();

    const { section } = await params;


    const currentSection = adminNavigation.find(
        (item) =>
            item.href === `/dashboard/admin/${section}`
    );


    if (!currentSection) {
        notFound();
    }


    const Icon = currentSection.icon;


    return (

        <div className="space-y-6">

            <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">

                {currentSection.name}

            </h1>


            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-brand-border bg-white p-6 text-center">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gold/10">

                    <Icon className="h-8 w-8 text-brand-gold-dark" />

                </div>


                <h2 className="text-xl font-bold text-brand-navy">

                    {currentSection.name}

                </h2>


                <p className="mt-2 max-w-sm text-sm leading-relaxed text-brand-muted">

                    This section will be implemented in the next
                    development stages.

                </p>


                <Link
                    href="/dashboard/admin"
                    className={cn(
                        buttonVariants({
                            variant: "outline",
                        }),
                        "mt-6 gap-2 border-brand-border text-brand-navy"
                    )}
                >

                    <ArrowLeft className="h-4 w-4" />

                    Back to Overview

                </Link>

            </div>

        </div>

    );

};

export default AdminSectionPage;