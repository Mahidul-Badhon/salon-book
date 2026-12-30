import { Skeleton } from "@/components/ui/skeleton";

const ServiceDetailsLoading = () => {
    return (
        <section className="min-h-screen bg-white">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

                {/* Back Navigation Skeleton */}
                <Skeleton className="mb-8 h-5 w-44" />

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* Left Section */}
                    <div className="space-y-8">

                        <Skeleton className="aspect-4/3 w-full rounded-2xl" />

                        <div className="space-y-4">

                            <Skeleton className="h-7 w-48" />

                            <Skeleton className="h-4 w-full" />

                            <Skeleton className="h-4 w-full" />

                            <Skeleton className="h-4 w-4/5" />

                        </div>

                    </div>

                    {/* Right Section */}
                    <div className="space-y-6">

                        <Skeleton className="h-7 w-36 rounded-full" />

                        <Skeleton className="h-12 w-full" />

                        <Skeleton className="h-8 w-3/4" />

                        <Skeleton className="h-5 w-24" />

                        <div className="space-y-6 rounded-2xl border border-brand-border p-6">

                            <Skeleton className="h-5 w-24" />

                            <Skeleton className="h-10 w-32" />

                            <Skeleton className="h-px w-full" />

                            <Skeleton className="h-12 w-44" />

                            <Skeleton className="h-12 w-56" />

                            <Skeleton className="h-13 w-full rounded-xl" />

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default ServiceDetailsLoading;