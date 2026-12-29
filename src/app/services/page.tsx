import type { Metadata } from "next";

import ExploreServices from "@/components/services/ExploreServices";

import { getServices } from "@/services/service-api";


export const metadata: Metadata = {

    title: "Explore Services | SalonBook",

    description:
        "Explore professional salon services and discover your next beauty and wellness experience.",

};


const ServicesPage = async () => {

    // Fetch all active services from backend
    const services = await getServices();


    return (

        <div className="min-h-screen bg-brand-surface">

            {/* Page Banner */}
            <section className="bg-linear-to-br from-brand-navy to-brand-navy-light">

                <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">

                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">

                        Explore Our{" "}

                        <span className="bg-linear-to-r from-brand-gold to-brand-gold-light bg-clip-text text-transparent">

                            Services

                        </span>

                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">

                        Discover professional salon services tailored to your
                        beauty and wellness needs. Find the perfect service
                        and book your next appointment with ease.

                    </p>

                </div>

            </section>


            {/* Explore Services */}
            <ExploreServices services={services} />

        </div>

    );

};

export default ServicesPage;