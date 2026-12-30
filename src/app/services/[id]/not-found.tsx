import Link from "next/link";

import {
    SearchX,
    ArrowLeft,
    House,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

const ServiceNotFound = () => {
    return (
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">

            <div className="mx-auto max-w-md text-center">

                {/* Not Found Icon */}
                <div className="mx-auto mb-6 flex size-24 items-center justify-center rounded-3xl bg-brand-navy">

                    <SearchX
                        className="size-12 text-brand-gold"
                        strokeWidth={1.5}
                    />

                </div>

                <h1 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">
                    Service Not Found
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                    The service you are looking for may have been removed,
                    is currently unavailable, or does not exist.
                </p>

                {/* Navigation Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

                    <Link
                        href="/services"
                        className={buttonVariants({
                            className: "bg-brand-navy px-5 text-white hover:bg-brand-navy-light",
                        })}
                    >
                        <ArrowLeft className="size-4" />
                        Explore Services
                    </Link>

                    <Link
                        href="/"
                        className={buttonVariants({
                            variant: "outline",
                            className: "border-brand-border text-brand-navy",
                        })}
                    >
                        <House className="size-4" />
                        Home
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default ServiceNotFound;