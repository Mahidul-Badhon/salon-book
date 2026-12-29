"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";


const ServicesError = () => {

    return (

        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-surface px-4 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

                <AlertCircle className="h-8 w-8 text-red-600" />

            </div>

            <h1 className="mt-5 text-2xl font-bold text-brand-navy">

                Unable to Load Services

            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-muted">

                We couldn't load the salon services at the moment.
                Please check your connection and try again.

            </p>

            <Button
                onClick={() => window.location.reload()}
                className="mt-6 gap-2 bg-brand-navy text-white hover:bg-brand-navy-light"
            >

                <RefreshCw className="h-4 w-4" />

                Try Again

            </Button>

        </div>

    );

};

export default ServicesError;