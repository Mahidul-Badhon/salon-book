import Image from "next/image";

import {
    CreditCard,
    XCircle,
    CalendarDays,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import type {
    CustomerAppointmentsTableProps,
} from "@/types/dashboard";

import bannerImage from "@/assets/Banner Image.jpeg";

const CustomerAppointmentsTable = ({
    appointments,
    showActions = false,
}: CustomerAppointmentsTableProps) => {

    // Appointment status colors
    const statusColors = {
        pending: "bg-amber-100 text-amber-700",
        confirmed: "bg-emerald-100 text-emerald-700",
        cancelled: "bg-red-100 text-red-700",
    };

    // Payment status colors
    const paymentColors = {
        paid: "bg-emerald-100 text-emerald-700",
        unpaid: "bg-slate-100 text-slate-600",
    };

    // Empty state
    if (appointments.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">

                <div className="mb-4 rounded-full bg-slate-100 p-4">
                    <CalendarDays className="size-8 text-brand-muted" />
                </div>

                <h3 className="text-lg font-bold text-brand-navy">
                    No appointments found
                </h3>

                <p className="mt-2 text-sm text-brand-muted">
                    Your booked salon appointments will appear here.
                </p>

            </div>
        );
    }

    return (
        <div className="w-full overflow-x-auto">

            <Table>

                <TableHeader className="bg-slate-50">
                    <TableRow>

                        <TableHead className="min-w-[230px] px-5 py-4">
                            Service
                        </TableHead>

                        <TableHead>Appointment</TableHead>

                        <TableHead>Price</TableHead>

                        <TableHead>Status</TableHead>

                        <TableHead>Payment</TableHead>

                        {showActions && (
                            <>
                                <TableHead>Requested On</TableHead>
                                <TableHead>Actions</TableHead>
                            </>
                        )}

                    </TableRow>
                </TableHeader>

                <TableBody>
                    {appointments.map((appointment) => (

                        <TableRow key={appointment._id}>

                            {/* Service Information */}
                            <TableCell className="px-5 py-4">

                                <div className="flex items-center gap-3">

                                    <Image
                                        src={appointment.image || bannerImage}
                                        alt={
                                            appointment.image
                                                ? appointment.serviceName
                                                : "Service image placeholder"
                                        }
                                        width={52}
                                        height={52}
                                        className="size-13 shrink-0 rounded-lg object-cover"
                                    />

                                    <div>
                                        <p className="whitespace-normal font-semibold text-brand-navy">
                                            {appointment.serviceName}
                                        </p>

                                        <p className="mt-1 text-xs text-brand-muted">
                                            {appointment.category}
                                        </p>
                                    </div>

                                </div>

                            </TableCell>

                            {/* Appointment Date and Time */}
                            <TableCell>
                                <p className="whitespace-nowrap font-medium text-brand-navy">
                                    {appointment.appointmentDate}
                                </p>

                                <p className="mt-1 text-xs text-brand-muted">
                                    {appointment.timeSlot}
                                </p>
                            </TableCell>

                            {/* Service Price */}
                            <TableCell className="font-bold text-brand-navy">
                                ৳{appointment.price.toLocaleString()}
                            </TableCell>

                            {/* Appointment Status */}
                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className={`rounded-full border-0 px-3 py-1 capitalize ${
                                        statusColors[appointment.status]
                                    }`}
                                >
                                    {appointment.status}
                                </Badge>
                            </TableCell>

                            {/* Payment Status */}
                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className={`rounded-full border-0 px-3 py-1 capitalize ${
                                        paymentColors[appointment.paymentStatus]
                                    }`}
                                >
                                    {appointment.paymentStatus}
                                </Badge>
                            </TableCell>

                            {showActions && (
                                <>
                                    {/* Requested Date */}
                                    <TableCell className="whitespace-nowrap text-sm text-brand-muted">
                                        {appointment.createdAt}
                                    </TableCell>

                                    {/* Appointment Actions */}
                                    <TableCell>

                                        {appointment.status === "pending" ? (

                                            <Button
                                                size="sm"
                                                variant="outline"
                                                disabled
                                                className="border-red-200 text-red-600"
                                            >
                                                <XCircle className="size-4" />
                                                Cancel
                                            </Button>

                                        ) : appointment.status === "confirmed" &&
                                            appointment.paymentStatus === "unpaid" ? (

                                            <Button
                                                size="sm"
                                                disabled
                                                className="bg-brand-navy text-white"
                                            >
                                                <CreditCard className="size-4" />
                                                Pay Now
                                            </Button>

                                        ) : (

                                            <span className="text-xs text-brand-muted">
                                                No actions
                                            </span>

                                        )}

                                    </TableCell>
                                </>
                            )}

                        </TableRow>
                    ))}
                </TableBody>

            </Table>

        </div>
    );
};

export default CustomerAppointmentsTable;