import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

import type { ImgBBResponse } from "@/types/image";

export async function POST(request: Request) {

    try {

        // Check authenticated user
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session || session.user.isBlocked) {
            return NextResponse.json(
                { message: "Unauthorized access." },
                { status: 403 }
            );
        }

        // Receive image from frontend
        const formData = await request.formData();

        const image = formData.get("image");

        if (!(image instanceof File) || image.size === 0) {
            return NextResponse.json(
                { message: "Please select an image." },
                { status: 400 }
            );
        }

        // Validate image
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (
            !allowedTypes.includes(image.type) ||
            image.size > 2 * 1024 * 1024
        ) {
            return NextResponse.json(
                { message: "Select a JPG, PNG or WebP image under 2 MB." },
                { status: 400 }
            );
        }

        const apiKey = process.env.IMAGEBB_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { message: "Image upload is not configured." },
                { status: 500 }
            );
        }

        // Upload image to ImgBB
        const imageData = new FormData();

        imageData.append("image", image);

        const response = await fetch(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
                method: "POST",
                body: imageData,
            }
        );

        const result: ImgBBResponse = await response.json();

        if (!response.ok || !result.success || !result.data?.url) {
            return NextResponse.json(
                { message: "Failed to upload image." },
                { status: 502 }
            );
        }

        // Return uploaded image URL
        return NextResponse.json({
            imageUrl: result.data.url,
        });

    } catch {

        return NextResponse.json(
            { message: "Something went wrong during image upload." },
            { status: 500 }
        );

    }

}