export interface ImageUploadResponse {
    imageUrl?: string;
    message?: string;
}

export interface ImgBBResponse {
    success: boolean;
    data?: {
        url: string;
    };
}