"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
    ArrowRight,
    Clock3,
    Star,
    ImageOff,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import type { ServiceCardProps } from "@/types/service";


const ServiceCard = ({ service }: ServiceCardProps) => {

    const [imageError, setImageError] = useState(false);

    return (

        <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-brand-border bg-white py-0 shadow-sm transition-shadow duration-300 hover:shadow-lg">

            {/* Service Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">

                {imageError || !service.image ? (

                    <div className="flex h-full items-center justify-center text-brand-muted">

                        <ImageOff className="h-10 w-10" />

                    </div>

                ) : (

                    <Image
                        src={service.image}
                        alt={service.serviceName}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() => setImageError(true)}
                    />

                )}

            </div>


            {/* Card Content */}
            <CardContent className="flex flex-1 flex-col gap-4 p-5">

                {/* Category and Rating */}
                <div className="flex flex-wrap items-center justify-between gap-2">

                    <span className="rounded-full bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-gold-dark">

                        {service.category}

                    </span>

                    {service.rating !== undefined && service.rating > 0 && (

                        <div className="flex items-center gap-1">

                            <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />

                            <span className="text-sm font-semibold text-brand-navy">

                                {service.rating.toFixed(1)}

                            </span>

                        </div>

                    )}

                </div>


                {/* Service Name */}
                <h2 className="text-xl leading-snug font-bold text-brand-navy">

                    {service.serviceName}

                </h2>


                {/* Service Description */}
                <p className="line-clamp-3 text-sm leading-relaxed text-brand-muted">

                    {service.description}

                </p>


                {/* Push Remaining Content to Bottom */}
                <div className="mt-auto space-y-4">

                    <div className="border-t border-brand-border pt-4">

                        <div className="flex items-center justify-between gap-2">

                            {/* Service Price */}
                            <p className="text-2xl font-extrabold text-brand-navy">

                                ৳{service.price.toLocaleString("en-BD")}

                            </p>


                            {/* Service Duration */}
                            <div className="flex items-center gap-1.5 text-sm text-brand-muted">

                                <Clock3 className="h-4 w-4" />

                                <span>{service.duration} min</span>

                            </div>

                        </div>

                    </div>


                    {/* View Details Button */}
                    <Link
                        href={`/services/${service._id}`}
                        className={cn(
                            buttonVariants(),
                            "h-11 w-full gap-2 rounded-lg bg-brand-navy font-semibold text-white hover:bg-brand-navy-light"
                        )}
                    >

                        View Details

                        <ArrowRight className="h-4 w-4" />

                    </Link>

                </div>

            </CardContent>

        </Card>

    );

};

export default ServiceCard;