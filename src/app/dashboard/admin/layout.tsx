import AdminShell from "@/components/dashboard/admin/AdminShell";

import { requireAdmin } from "@/lib/require-admin";

import type { AdminLayoutProps } from "@/types/dashboard";


const AdminLayout = async ({ children }: AdminLayoutProps) => {

    const user = await requireAdmin();


    return (

        <AdminShell
            user={{
                name: user.name,
                email: user.email,
                image: user.image,
            }}
        >

            {children}

        </AdminShell>

    );

};

export default AdminLayout;