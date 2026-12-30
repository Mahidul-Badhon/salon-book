import Link from "next/link";
import { Plus, CalendarDays } from "lucide-react";

import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

import { requireCustomer } from "@/lib/require-customer";
import { customerAppointments } from "@/constants/customer-dashboard";

import CustomerAppointmentsTable from "@/components/dashboard/customer/CustomerAppointmentsTable";

const MyAppointmentsPage = async () => {

    await requireCustomer();

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <section className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                        My Appointments
                    </h1>

                    <p className="mt-2 text-sm text-brand-muted sm:text-base">
                        Track and manage your booked salon services.
                    </p>
                </div>

                <Link
                    href="/services"
                    className={buttonVariants({
                        className: "bg-brand-navy px-5 text-white hover:bg-brand-navy-light",
                    })}
                >
                    <Plus className="size-4" />
                    Book Appointment
                </Link>

            </section>

            {/* Preview Notice */}
            <p className="text-sm text-brand-muted">
                Preview data — appointment cancellation and payment will be available after integration.
            </p>

            {/* Appointments Table */}
            <Card className="gap-0 overflow-hidden rounded-xl border-brand-border bg-white py-0 shadow-sm">

                <div className="flex items-center justify-between gap-4 border-b border-brand-border p-5 sm:p-6">

                    <div className="flex items-center gap-3">

                        <div className="rounded-xl bg-brand-gold/10 p-3">
                            <CalendarDays className="size-5 text-brand-gold-dark" />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-brand-navy">
                                Appointment History
                            </h2>

                            <p className="mt-1 text-sm text-brand-muted">
                                {customerAppointments.length} appointments
                            </p>
                        </div>

                    </div>

                </div>

                <CustomerAppointmentsTable
                    appointments={customerAppointments}
                    showActions={true}
                />

            </Card>

        </div>
    );
};

export default MyAppointmentsPage;