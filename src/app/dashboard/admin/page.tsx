import Link from "next/link";

import {
    UsersRound,
    Scissors,
    CalendarDays,
    Clock3,
    CalendarCheck,
    CreditCard,
    Plus,
    ArrowRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from "@/components/ui/table";

import { cn } from "@/lib/utils";
import { requireAdmin } from "@/lib/require-admin";


// Temporary statistics
const statistics = [

    {
        title: "Total Registered Customers",
        value: 128,
        icon: UsersRound,
    },
    {
        title: "Total Active Services",
        value: 9,
        icon: Scissors,
    },
    {
        title: "Total Appointment Requests",
        value: 84,
        icon: CalendarDays,
    },
    {
        title: "Pending Appointments",
        value: 18,
        icon: Clock3,
    },
    {
        title: "Confirmed Appointments",
        value: 52,
        icon: CalendarCheck,
    },
    {
        title: "Total Successful Payments",
        value: 39,
        icon: CreditCard,
    },

];


// Temporary appointments
const recentAppointments = [

    {
        id: 1,
        customer: "Sarah Ahmed",
        service: "Hydrating Glow Facial",
        date: "30 Dec 2026",
        time: "10:00 AM",
        price: 2200,
        status: "confirmed",
        paymentStatus: "paid",
    },
    {
        id: 2,
        customer: "Arif Hasan",
        service: "Classic Men's Haircut",
        date: "30 Dec 2026",
        time: "11:30 AM",
        price: 650,
        status: "confirmed",
        paymentStatus: "unpaid",
    },
    {
        id: 3,
        customer: "Nusrat Jahan",
        service: "Premium Full Hair Coloring",
        date: "31 Dec 2026",
        time: "02:00 PM",
        price: 3500,
        status: "pending",
        paymentStatus: "unpaid",
    },
    {
        id: 4,
        customer: "Sadia Islam",
        service: "Luxury Manicure",
        date: "31 Dec 2026",
        time: "03:00 PM",
        price: 950,
        status: "cancelled",
        paymentStatus: "unpaid",
    },

];


const AdminDashboardPage = async () => {

    await requireAdmin();


    return (

        <div className="space-y-8">


            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">

                        Overview

                    </h1>

                    <p className="mt-2 text-sm text-brand-muted">

                        Monitor your salon services, appointments and payments.

                    </p>

                </div>


                <Link
                    href="/dashboard/admin/add-service"
                    className={cn(
                        buttonVariants(),
                        "h-11 gap-2 bg-brand-navy px-5 font-semibold text-white hover:bg-brand-navy-light"
                    )}
                >

                    <Plus className="h-5 w-5" />

                    Add Service

                </Link>

            </div>


            {/* Preview Information */}
            <p className="text-xs text-brand-muted">

                Preview data — not connected to the database yet.

            </p>


            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {statistics.map((stat) => {

                    const Icon = stat.icon;


                    return (

                        <Card
                            key={stat.title}
                            className="gap-0 rounded-xl border-brand-border bg-white py-0 shadow-sm transition-shadow hover:shadow-md"
                        >

                            <CardContent className="flex items-start justify-between gap-3 p-5">

                                <div>

                                    <p className="text-sm leading-relaxed font-medium text-brand-muted">

                                        {stat.title}

                                    </p>


                                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-navy">

                                        {stat.value.toLocaleString()}

                                    </h2>

                                </div>


                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10">

                                    <Icon className="h-6 w-6 text-brand-gold-dark" />

                                </div>

                            </CardContent>

                        </Card>

                    );

                })}

            </div>


            {/* Recent Appointments Section */}
            <Card className="gap-0 overflow-hidden rounded-xl border-brand-border bg-white py-0 shadow-sm">


                {/* Table Heading */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border p-5 sm:p-6">

                    <div>

                        <h2 className="text-lg font-bold text-brand-navy">

                            Recent Appointments

                        </h2>

                        <p className="mt-1 text-sm text-brand-muted">

                            Review the latest appointment requests.

                        </p>

                    </div>


                    <Link
                        href="/dashboard/admin/manage-appointments"
                        className="flex items-center gap-2 text-sm font-semibold text-brand-gold-dark hover:underline"
                    >

                        View All

                        <ArrowRight className="h-4 w-4" />

                    </Link>

                </div>


                {/* Appointments Table */}
                <div className="overflow-x-auto">

                    <Table className="min-w-[760px]">

                        <TableHeader className="bg-brand-surface">

                            <TableRow>

                                <TableHead className="px-6">
                                    Customer
                                </TableHead>

                                <TableHead>
                                    Service
                                </TableHead>

                                <TableHead>
                                    Date & Time
                                </TableHead>

                                <TableHead>
                                    Price
                                </TableHead>

                                <TableHead>
                                    Status
                                </TableHead>

                                <TableHead>
                                    Payment
                                </TableHead>

                            </TableRow>

                        </TableHeader>


                        <TableBody>

                            {recentAppointments.map((appointment) => (

                                <TableRow key={appointment.id}>

                                    {/* Customer */}
                                    <TableCell className="px-6 py-4 font-semibold text-brand-navy">

                                        {appointment.customer}

                                    </TableCell>


                                    {/* Service */}
                                    <TableCell className="text-sm text-brand-muted">

                                        {appointment.service}

                                    </TableCell>


                                    {/* Date and Time */}
                                    <TableCell>

                                        <p className="text-sm font-medium text-brand-navy">

                                            {appointment.date}

                                        </p>

                                        <p className="mt-1 text-xs text-brand-muted">

                                            {appointment.time}

                                        </p>

                                    </TableCell>


                                    {/* Price */}
                                    <TableCell className="font-semibold text-brand-navy">

                                        ৳{appointment.price.toLocaleString("en-BD")}

                                    </TableCell>


                                    {/* Appointment Status */}
                                    <TableCell>

                                        <Badge
                                            variant="outline"
                                            className={`border-none capitalize ${
                                                appointment.status === "confirmed"
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : appointment.status === "pending"
                                                    ? "bg-amber-100 text-amber-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >

                                            {appointment.status}

                                        </Badge>

                                    </TableCell>


                                    {/* Payment Status */}
                                    <TableCell>

                                        <Badge
                                            variant="outline"
                                            className={`border-none capitalize ${
                                                appointment.paymentStatus === "paid"
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-slate-100 text-slate-600"
                                            }`}
                                        >

                                            {appointment.paymentStatus}

                                        </Badge>

                                    </TableCell>

                                </TableRow>

                            ))}

                        </TableBody>

                    </Table>

                </div>

            </Card>

        </div>

    );

};

export default AdminDashboardPage;