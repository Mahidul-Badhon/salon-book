import Image from "next/image";
import Link from "next/link";

import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Clock,
    Star,
    CircleCheck,
    Info,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { auth } from "@/lib/auth";
import { getServiceById } from "@/services/service-api";

import type { ServiceDetailsPageProps } from "@/types/service";

const ServiceDetailsPage = async ({
    params,
}: ServiceDetailsPageProps) => {

    // Check if the user is authenticated
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/sign-in");
    }

    // Prevent blocked users from accessing the page
    if (session.user.isBlocked) {
        redirect("/");
    }

    const user = session.user;

    // Get service ID from URL
    const { id } = await params;

    // Fetch individual service
    const service = await getServiceById(id);

    // Handle invalid or unavailable service
    if (!service) {
        notFound();
    }

    // Determine whether the user can book this service
    const canBook =
        user.role === "customer" &&
        service.status === "active";

    return (
        <section className="min-h-screen bg-white">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

                {/* Back Navigation */}
                <Link
                    href="/services"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-muted transition-colors hover:text-brand-navy"
                >
                    <ArrowLeft className="size-4" />
                    Back to Explore Services
                </Link>

                {/* Main Service Details Section */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* Left Section */}
                    <div className="space-y-8">

                        {/* Service Image */}
                        <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-brand-border bg-slate-100">

                            <Image
                                src={service.image}
                                alt={service.serviceName}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                                priority
                            />

                        </div>

                        {/* Service Description */}
                        <div className="space-y-3">

                            <h2 className="text-xl font-bold text-brand-navy sm:text-2xl">
                                About This Service
                            </h2>

                            <div className="h-1 w-12 rounded-full bg-brand-gold" />

                            <p className="whitespace-pre-line text-sm leading-8 text-brand-muted sm:text-base">
                                {service.description}
                            </p>

                        </div>

                    </div>

                    {/* Right Section */}
                    <div className="space-y-6">

                        {/* Service Category and Availability */}
                        <div className="flex flex-wrap items-center gap-3">

                            <Badge
                                variant="outline"
                                className="rounded-full border-brand-gold/30 bg-brand-gold/10 px-4 py-1.5 text-xs font-semibold text-brand-gold-dark"
                            >
                                {service.category}
                            </Badge>

                            {service.status === "active" && (
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">

                                    <span className="size-2 rounded-full bg-emerald-500" />

                                    Available

                                </span>
                            )}

                        </div>

                        {/* Service Name */}
                        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                            {service.serviceName}
                        </h1>

                        {/* Rating */}
                        {typeof service.rating === "number" && (
                            <div className="flex items-center gap-2">

                                <Star className="size-5 fill-brand-gold text-brand-gold" />

                                <span className="text-base font-bold text-brand-navy">
                                    {service.rating.toFixed(1)}
                                </span>

                                <span className="text-sm text-brand-muted">
                                    / 5
                                </span>

                            </div>
                        )}

                        <div className="border-t border-brand-border" />

                        {/* Service Information Card */}
                        <Card className="gap-0 rounded-2xl border-brand-border bg-brand-surface py-0 shadow-sm">

                            <CardContent className="space-y-6 p-5 sm:p-7">

                                {/* Service Price */}
                                <div>

                                    <p className="text-sm font-medium text-brand-muted">
                                        Service Price
                                    </p>

                                    <div className="mt-2 flex items-baseline gap-2">

                                        <h2 className="text-4xl font-extrabold tracking-tight text-brand-navy">
                                            ৳{service.price.toLocaleString()}
                                        </h2>

                                        <span className="text-sm text-brand-muted">
                                            BDT
                                        </span>

                                    </div>

                                </div>

                                <div className="border-t border-brand-border" />

                                {/* Service Duration */}
                                <div className="flex items-center gap-4">

                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white">

                                        <Clock className="size-6 text-brand-gold-dark" />

                                    </div>

                                    <div>

                                        <p className="text-sm text-brand-muted">
                                            Service Duration
                                        </p>

                                        <p className="mt-1 text-base font-bold text-brand-navy">
                                            {service.duration} minutes
                                        </p>

                                    </div>

                                </div>

                                {/* Availability Information */}
                                <div className="flex items-center gap-4">

                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white">

                                        <CalendarDays className="size-6 text-brand-gold-dark" />

                                    </div>

                                    <div>

                                        <p className="text-sm text-brand-muted">
                                            Booking Availability
                                        </p>

                                        <p className="mt-1 text-base font-bold text-brand-navy">
                                            Available for appointments
                                        </p>

                                    </div>

                                </div>

                                {/* Booking Section */}
                                {canBook ? (

                                    <div className="space-y-3">

                                        <Button
                                            size="lg"
                                            disabled
                                            className="h-13 w-full rounded-xl bg-brand-navy text-base font-semibold text-white transition-colors hover:bg-brand-navy-light"
                                        >
                                            <CalendarDays className="size-5" />

                                            Book Now

                                            <ArrowRight className="ml-auto size-5 text-brand-gold" />

                                        </Button>

                                        <p className="text-center text-xs text-brand-muted">
                                            Appointment booking will be available after integration.
                                        </p>

                                    </div>

                                ) : (

                                    <div className="flex items-start gap-3 rounded-xl border border-brand-border bg-white p-4">

                                        <Info className="mt-0.5 size-5 shrink-0 text-brand-gold-dark" />

                                        <div>

                                            <p className="text-sm font-semibold text-brand-navy">
                                                Booking unavailable
                                            </p>

                                            <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                                                {user.role === "admin"
                                                    ? "Only customer accounts can book salon services."
                                                    : "You cannot book this service at the moment."}
                                            </p>

                                        </div>

                                    </div>

                                )}

                            </CardContent>

                        </Card>

                        {/* Payment Information */}
                        <div className="flex items-start gap-2.5">

                            <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" />

                            <p className="text-sm leading-relaxed text-brand-muted">
                                Payment is required only after your appointment is confirmed by the administrator.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default ServiceDetailsPage;