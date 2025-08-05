"use client";

import { useState } from "react";

export default function Home() {
    const [images, setImages] = useState<FileList | null>(null);
    const [compressedImages, setCompressedImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [imageCount, setImageCount] = useState(0);

    const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!images || images.length === 0) return;

        setLoading(true);
        const formData = new FormData();
        Array.from(images).forEach((image) => {
            formData.append("images", image);
        });

        const res = await fetch("/upload", {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        setCompressedImages(data.images || []);
        setLoading(false);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        setImages(files);
        setImageCount(files ? files.length : 0);
    };

    const handleClear = () => {
        setImages(null);
        setCompressedImages([]);
        setImageCount(0);
    };

    const handleDownloadAll = () => {
        compressedImages.forEach((imgUrl) => {
            const link = document.createElement("a");
            link.href = imgUrl;
            link.download = imgUrl.split("/").pop() || "compressed.webp";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 p-4">
            <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl shadow-lg p-8 w-full max-w-2xl transition-all duration-300">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">PNG to Webp Compressor</h1>

                <form onSubmit={handleUpload} className="space-y-4">
                    <label className="block">
                        <input
                            type="file"
                            name="images"
                            accept="image/png"
                            multiple
                            onChange={handleFileChange}
                            required
                            className="block w-full text-sm text-gray-800
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-violet-50 file:text-violet-700
                                hover:file:bg-violet-100
                                cursor-pointer"
                        />
                    </label>

                    {imageCount > 0 && <p className="text-sm text-gray-700">{imageCount} gambar dipilih</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-4 rounded-xl transition-colors duration-200 disabled:opacity-50"
                    >
                        {loading ? "Memproses..." : "Upload & Compress"}
                    </button>
                </form>

                {compressedImages.length > 0 && (
                    <div className="mt-8 space-y-4">
                        <h2 className="text-xl font-semibold text-gray-800 mt-4">Hasil Kompresi:</h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {compressedImages.map((image, i) => (
                                <div key={i} className="overflow-hidden rounded-lg border border-white/30 shadow-md backdrop-blur-sm bg-white/20 p-2">
                                    <img src={image} alt={`Compressed ${i + 1}`} className="w-full h-auto rounded" />
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col justify-between gap-4">
                            <button
                                onClick={handleClear}
                                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-xl transition-all"
                            >
                                Hapus Semua
                            </button>
                            <button
                                onClick={handleDownloadAll}
                                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-xl transition-all"
                            >
                                Download Semua
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
