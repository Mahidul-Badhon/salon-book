import type { ReactNode } from "react";


export interface AdminLayoutProps {
    children: ReactNode;
}


export interface AdminShellProps {
    children: ReactNode;

    user: {
        name: string;
        email: string;
        image?: string | null;
    };
}


export interface AdminSidebarProps {
    onNavigate?: () => void;
    onLogout: () => void;
    loggingOut: boolean;
}


export interface AdminSectionPageProps {
    params: Promise<{
        section: string;
    }>;
}

export interface CustomerLayoutProps {
    children: ReactNode;
}

export interface CustomerShellProps {
    children: ReactNode;
    user: {
        name: string;
        email: string;
        image?: string | null;
    };
}

export interface CustomerSidebarProps {
    onNavigate?: () => void;
    onLogout: () => void;
    loggingOut: boolean;
}

export interface CustomerAppointment {
    _id: string;
    serviceName: string;
    category: string;
    image?: string;
    appointmentDate: string;
    timeSlot: string;
    price: number;
    status: "pending" | "confirmed" | "cancelled";
    paymentStatus: "paid" | "unpaid";
    createdAt: string;
}

export interface CustomerAppointmentsTableProps {
    appointments: CustomerAppointment[];
    showActions?: boolean;
}