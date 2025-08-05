import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const files = formData.getAll("images") as File[];

    const compressedImages: string[] = [];

    for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const webpBuffer = await sharp(buffer).webp({ quality: 20 }).toBuffer();

        const base64 = webpBuffer.toString("base64");
        const dataUri = `data:image/webp;base64,${base64}`;

        compressedImages.push(dataUri);
    }

    return NextResponse.json({ images: compressedImages });
}
