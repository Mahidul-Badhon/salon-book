import type { Service } from "@/types/service";


export const getServices = async (): Promise<Service[]> => {

    const response = await fetch(
        `${process.env.API_URL}/services`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch services.");
    }

    const services: Service[] = await response.json();
    // console.log(services, "services")
    return services;

};