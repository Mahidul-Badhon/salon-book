"use client";

import { useState } from "react";

import {
    Search,
    SlidersHorizontal,
    SearchX,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import ServiceCard from "./ServiceCard";

import type { ExploreServicesProps } from "@/types/service";


const ExploreServices = ({ services }: ExploreServicesProps) => {

    // Search state
    const [search, setSearch] = useState("");

    // Category state
    const [category, setCategory] = useState("all");

    // Sorting state
    const [sortBy, setSortBy] = useState("default");


    // Get unique categories from services
    const categories = Array.from(
        new Set(
            services.map((service) => service.category)
        )
    );


    // Search and Filter Services
    const filteredServices = services.filter((service) => {

        const matchesSearch = service.serviceName
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "all" ||
            service.category === category;

        return matchesSearch && matchesCategory;

    });


    // Sort services by price
    if (sortBy === "price-low") {

        filteredServices.sort(
            (a, b) => a.price - b.price
        );

    }

    else if (sortBy === "price-high") {

        filteredServices.sort(
            (a, b) => b.price - a.price
        );

    }


    // Reset search, category and sorting
    const handleReset = () => {

        setSearch("");
        setCategory("all");
        setSortBy("default");

    };


    return (

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

            {/* Search, Filter and Sorting Container */}
            <div className="rounded-2xl border border-brand-border bg-white p-4 shadow-sm sm:p-6">

                <div className="mb-5 flex items-center gap-2">

                    <SlidersHorizontal className="h-5 w-5 text-brand-gold-dark" />

                    <h2 className="text-lg font-bold text-brand-navy">

                        Find Your Service

                    </h2>

                </div>


                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                    {/* Search Input */}
                    <div className="space-y-2 lg:col-span-2">

                        <label
                            htmlFor="search"
                            className="text-sm font-semibold text-brand-navy"
                        >
                            Search Services
                        </label>

                        <div className="relative">

                            <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-brand-muted" />

                            <Input
                                id="search"
                                type="search"
                                placeholder="Search by service name..."
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                className="h-11 pl-10"
                            />

                        </div>

                    </div>


                    {/* Category Filter */}
                    <div className="space-y-2">

                        <label
                            htmlFor="category"
                            className="text-sm font-semibold text-brand-navy"
                        >
                            Category
                        </label>

                        <select
                            id="category"
                            value={category}
                            onChange={(event) =>
                                setCategory(event.target.value)
                            }
                            className="h-11 w-full cursor-pointer rounded-lg border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:border-brand-gold"
                        >

                            <option value="all">
                                All Categories
                            </option>

                            {categories.map((item) => (

                                <option
                                    key={item}
                                    value={item}
                                >

                                    {item}

                                </option>

                            ))}

                        </select>

                    </div>


                    {/* Price Sorting */}
                    <div className="space-y-2">

                        <label
                            htmlFor="sort"
                            className="text-sm font-semibold text-brand-navy"
                        >
                            Sort by Price
                        </label>

                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(event) =>
                                setSortBy(event.target.value)
                            }
                            className="h-11 w-full cursor-pointer rounded-lg border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:border-brand-gold"
                        >

                            <option value="default">
                                Default
                            </option>

                            <option value="price-low">
                                Price: Low to High
                            </option>

                            <option value="price-high">
                                Price: High to Low
                            </option>

                        </select>

                    </div>

                </div>

            </div>


            {/* Result Information */}
            <div className="my-6 flex flex-wrap items-center justify-between gap-3">

                <p
                    aria-live="polite"
                    className="text-sm text-brand-muted"
                >

                    Showing{" "}

                    <span className="font-bold text-brand-navy">
                        {filteredServices.length}
                    </span>

                    {" "}of {services.length} services

                </p>


                {/* Reset Filters Button */}
                {(search || category !== "all" || sortBy !== "default") && (

                    <Button
                        variant="ghost"
                        onClick={handleReset}
                        className="font-semibold text-brand-gold-dark"
                    >

                        Clear Filters

                    </Button>

                )}

            </div>


            {/* Services Grid */}
            {filteredServices.length > 0 ? (

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {filteredServices.map((service) => (

                        <ServiceCard
                            key={service._id}
                            service={service}
                        />

                    ))}

                </div>

            ) : (

                /* Empty Search Result */
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-brand-border bg-white px-4 py-12 text-center">

                    <SearchX className="mb-4 h-12 w-12 text-brand-gold-dark" />

                    <h2 className="text-xl font-bold text-brand-navy">

                        No Services Found

                    </h2>

                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-brand-muted">

                        Try a different search term or change your selected filters.

                    </p>

                    <Button
                        onClick={handleReset}
                        className="mt-6 bg-brand-navy text-white hover:bg-brand-navy-light"
                    >

                        Reset Filters

                    </Button>

                </div>

            )}

        </section>

    );

};

export default ExploreServices;