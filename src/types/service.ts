export interface Service {

    _id: string;
    serviceName: string;
    category: string;
    description: string;
    price: number;
    duration: number;
    image: string;
    rating?: number;
    status: "active" | "inactive";
    createdAt: string;

}


export interface ServiceCardProps {

    service: Service;

}


export interface ExploreServicesProps {

    services: Service[];

}