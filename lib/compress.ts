// lib/compress.ts
import sharp from "sharp";
import path from "path";
import fs from "fs/promises";

export async function compressImage(filePath: string) {
    const outputPath = path.join("/tmp", `compressed-${Date.now()}.webp`);

    await sharp(filePath)
        .webp({ quality: 20 }) // ubah kualitas sesuai kebutuhan
        .toFile(outputPath);

    return outputPath;
}
