import {
    LayoutDashboard,
    Scissors,
    CirclePlus,
    CalendarDays,
    UsersRound,
    CreditCard,
    UserRound,
} from "lucide-react";


export const adminNavigation = [

    {
        name: "Overview",
        href: "/dashboard/admin",
        icon: LayoutDashboard,
    },
    {
        name: "Manage Services",
        href: "/dashboard/admin/manage-services",
        icon: Scissors,
    },
    {
        name: "Add Service",
        href: "/dashboard/admin/add-service",
        icon: CirclePlus,
    },
    {
        name: "Manage Appointments",
        href: "/dashboard/admin/manage-appointments",
        icon: CalendarDays,
    },
    {
        name: "Manage Users",
        href: "/dashboard/admin/manage-users",
        icon: UsersRound,
    },
    {
        name: "Transactions",
        href: "/dashboard/admin/transactions",
        icon: CreditCard,
    },
    {
        name: "My Profile",
        href: "/dashboard/admin/profile",
        icon: UserRound,
    },

];