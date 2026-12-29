import { Skeleton } from "@/components/ui/skeleton";


const Loading = () => {

    return (

        <div className="min-h-screen bg-brand-surface">

            {/* Banner Loading */}
            <div className="bg-brand-navy px-4 py-16">

                <div className="mx-auto flex max-w-xl flex-col items-center gap-4">

                    <Skeleton className="h-12 w-3/4 bg-white/10" />

                    <Skeleton className="h-5 w-full bg-white/10" />

                    <Skeleton className="h-5 w-2/3 bg-white/10" />

                </div>

            </div>


            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Filter Loading */}
                <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-brand-border bg-white p-6 md:grid-cols-3">

                    <Skeleton className="h-11 w-full" />

                    <Skeleton className="h-11 w-full" />

                    <Skeleton className="h-11 w-full" />

                </div>


                {/* Card Loading */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {Array.from({ length: 6 }).map((_, index) => (

                        <div
                            key={index}
                            className="overflow-hidden rounded-2xl border border-brand-border bg-white"
                        >

                            <Skeleton className="aspect-[4/3] w-full rounded-none" />

                            <div className="space-y-4 p-5">

                                <Skeleton className="h-5 w-1/3" />

                                <Skeleton className="h-7 w-3/4" />

                                <Skeleton className="h-4 w-full" />

                                <Skeleton className="h-4 w-2/3" />

                                <Skeleton className="h-11 w-full" />

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

};

export default Loading;