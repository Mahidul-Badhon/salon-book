import {
    LayoutDashboard,
    CalendarDays,
    UserRound,
} from "lucide-react";

import type { CustomerAppointment } from "@/types/dashboard";

export const customerNavigation = [
    {
        name: "Overview",
        href: "/dashboard/customer",
        icon: LayoutDashboard,
    },
    {
        name: "My Appointments",
        href: "/dashboard/customer/my-appointments",
        icon: CalendarDays,
    },
    {
        name: "My Profile",
        href: "/dashboard/customer/profile",
        icon: UserRound,
    },
];

export const customerAppointments: CustomerAppointment[] = [
    {
        _id: "1",
        serviceName: "Hydrating Glow Facial",
        category: "Facial & Skincare",
        appointmentDate: "January 5, 2027",
        timeSlot: "10:00 AM",
        price: 2200,
        status: "confirmed",
        paymentStatus: "paid",
        createdAt: "December 30, 2026",
    },
    {
        _id: "2",
        serviceName: "Premium Full Hair Coloring",
        category: "Hair Coloring",
        appointmentDate: "January 8, 2027",
        timeSlot: "11:00 AM",
        price: 3500,
        status: "pending",
        paymentStatus: "unpaid",
        createdAt: "December 29, 2026",
    },
    {
        _id: "3",
        serviceName: "Luxury Manicure",
        category: "Manicure & Pedicure",
        appointmentDate: "January 10, 2027",
        timeSlot: "02:00 PM",
        price: 950,
        status: "confirmed",
        paymentStatus: "unpaid",
        createdAt: "December 28, 2026",
    },
    {
        _id: "4",
        serviceName: "Relaxing Hot Stone Massage",
        category: "Spa & Massage",
        appointmentDate: "January 12, 2027",
        timeSlot: "03:00 PM",
        price: 3000,
        status: "pending",
        paymentStatus: "unpaid",
        createdAt: "December 27, 2026",
    },
    {
        _id: "5",
        serviceName: "Deep Conditioning Hair Spa",
        category: "Hair Treatment",
        appointmentDate: "January 3, 2027",
        timeSlot: "12:00 PM",
        price: 1800,
        status: "confirmed",
        paymentStatus: "paid",
        createdAt: "December 26, 2026",
    },
    {
        _id: "6",
        serviceName: "Professional Party Makeup",
        category: "Makeup",
        appointmentDate: "December 29, 2026",
        timeSlot: "04:00 PM",
        price: 2800,
        status: "cancelled",
        paymentStatus: "unpaid",
        createdAt: "December 25, 2026",
    },
];