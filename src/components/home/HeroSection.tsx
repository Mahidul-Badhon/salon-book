import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import bannerImage from "@/assets/Banner Image.jpeg";

const HeroSection = () => {
    return (
        <section className="overflow-hidden bg-linear-to-br from-brand-navy to-brand-navy-light">

            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">

                {/* Hero Text Content */}
                <div className="space-y-6">

                    <h1 className="text-4xl leading-tight font-extrabold text-white sm:text-5xl lg:text-6xl">
                        Your Beauty.
                        <span className="block">
                            Your Time.
                        </span>

                        <span className="block bg-linear-to-r from-brand-gold to-brand-gold-light bg-clip-text text-transparent">
                            Your Salon.
                        </span>
                    </h1>

                    <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                        Discover professional salon services and book
                        your next appointment with confidence and ease.
                        Enjoy a convenient booking experience designed
                        around your beauty and wellness needs.
                    </p>

                    {/* Explore Services Button */}
                    <div>
                        <Link
                            href="/services"
                            className={cn(
                                buttonVariants(),
                                "h-12 gap-3 rounded-lg bg-brand-gold px-6 font-bold text-brand-navy transition-colors hover:bg-brand-gold-light"
                            )}
                        >
                            Explore Salon Services

                            <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>

                </div>

                {/* Hero Image Content */}
                <div className="relative">

                    <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-white/10 sm:h-[380px] lg:h-[460px]">

                        <Image
                            src={bannerImage}
                            alt="Professional salon and beauty services"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover object-center"
                            priority
                        />

                        {/* Subtle Navy Image Gradient */}
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-navy/30 to-transparent" />

                    </div>

                </div>

            </div>

        </section>
    );
};

export default HeroSection;