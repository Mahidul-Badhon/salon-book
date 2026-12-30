import Link from "next/link";

import {
    CalendarDays,
    CalendarCheck,
    CalendarX,
    Clock,
    ArrowRight,
    Sparkles,
    Scissors,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { buttonVariants } from "@/components/ui/button";

import { requireCustomer } from "@/lib/require-customer";

import { customerAppointments } from "@/constants/customer-dashboard";

import CustomerAppointmentsTable from "@/components/dashboard/customer/CustomerAppointmentsTable";

const CustomerDashboard = async () => {

    const user = await requireCustomer();

    const firstName = user.name.trim().split(" ")[0];

    // Appointment Statistics
    const totalAppointments = customerAppointments.length;

    const pendingAppointments = customerAppointments.filter(
        (appointment) => appointment.status === "pending"
    ).length;

    const confirmedAppointments = customerAppointments.filter(
        (appointment) => appointment.status === "confirmed"
    ).length;

    const cancelledAppointments = customerAppointments.filter(
        (appointment) => appointment.status === "cancelled"
    ).length;

    const stats = [
        {
            title: "Total Appointments",
            value: totalAppointments,
            icon: CalendarDays,
            color: "bg-brand-gold/10 text-brand-gold-dark",
        },
        {
            title: "Pending Appointments",
            value: pendingAppointments,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
        },
        {
            title: "Confirmed Appointments",
            value: confirmedAppointments,
            icon: CalendarCheck,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Cancelled Appointments",
            value: cancelledAppointments,
            icon: CalendarX,
            color: "bg-red-50 text-red-600",
        },
    ];

    const recentAppointments = customerAppointments.slice(0, 3);

    return (
        <div className="space-y-8">

            {/* Welcome Section */}
            <section className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                        Welcome back, {firstName}!
                    </h1>

                    <p className="mt-2 text-sm text-brand-muted sm:text-base">
                        Manage your appointments and keep track of your salon visits.
                    </p>
                </div>

                <Link
                    href="/services"
                    className={buttonVariants({
                        className: "bg-brand-navy px-5 text-white hover:bg-brand-navy-light",
                    })}
                >
                    <CalendarDays className="size-4" />
                    Book Appointment
                </Link>

            </section>

            {/* Temporary Data Notice */}
            <p className="text-sm text-brand-muted">
                Preview data — not connected to the database yet.
            </p>

            {/* Statistics Section */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card
                            key={stat.title}
                            className="rounded-xl border-brand-border bg-white py-0 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <CardContent className="p-5">

                                <div className="flex items-start justify-between gap-3">

                                    <div>
                                        <p className="text-sm font-medium leading-relaxed text-brand-muted">
                                            {stat.title}
                                        </p>

                                        <h2 className="mt-3 text-3xl font-extrabold text-brand-navy">
                                            {stat.value}
                                        </h2>
                                    </div>

                                    <div className={`shrink-0 rounded-xl p-3 ${stat.color}`}>
                                        <Icon className="size-5" />
                                    </div>

                                </div>

                            </CardContent>
                        </Card>
                    );
                })}

            </section>

            {/* Explore Services Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-brand-navy to-brand-navy-light p-6 text-white sm:p-8">

                <div className="relative z-10 max-w-xl">

                    <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1.5 text-xs font-semibold text-brand-gold-light">
                        <Sparkles className="size-4" />
                        Your Next Salon Visit
                    </div>

                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                        Ready for your next look?
                    </h2>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                        Discover professional beauty and grooming services
                        and book your next appointment with ease.
                    </p>

                    <Link
                        href="/services"
                        className={buttonVariants({
                            className: "mt-6 bg-brand-gold px-5 font-bold text-brand-navy hover:bg-brand-gold-light",
                        })}
                    >
                        Explore Services
                        <ArrowRight className="size-4" />
                    </Link>

                </div>

                {/* Decorative Icon */}
                <Scissors
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -bottom-12 size-64 -rotate-12 text-white/5 sm:right-6 lg:size-72"
                    strokeWidth={0.8}
                />

            </section>

            {/* Recent Appointments */}
            <Card className="gap-0 overflow-hidden rounded-xl border-brand-border bg-white py-0 shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border p-5 sm:p-6">

                    <div>
                        <h2 className="text-lg font-bold text-brand-navy">
                            Recent Appointments
                        </h2>

                        <p className="mt-1 text-sm text-brand-muted">
                            Keep track of your latest appointment requests.
                        </p>
                    </div>

                    <Link
                        href="/dashboard/customer/my-appointments"
                        className="flex items-center gap-2 text-sm font-semibold text-brand-gold-dark transition-colors hover:text-brand-navy"
                    >
                        View All
                        <ArrowRight className="size-4" />
                    </Link>

                </div>

                <CustomerAppointmentsTable
                    appointments={recentAppointments}
                />

            </Card>

        </div>
    );
};

export default CustomerDashboard;