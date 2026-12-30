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