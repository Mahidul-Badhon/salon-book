import CustomerShell from "@/components/dashboard/customer/CustomerShell";

import { requireCustomer } from "@/lib/require-customer";

import type { CustomerLayoutProps } from "@/types/dashboard";

const CustomerLayout = async ({
    children,
}: CustomerLayoutProps) => {

    const user = await requireCustomer();

    return (
        <CustomerShell
            user={{
                name: user.name,
                email: user.email,
                image: user.image,
            }}
        >
            {children}
        </CustomerShell>
    );
};

export default CustomerLayout;