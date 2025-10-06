"use client";
import { Share2, Bookmark, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Charts_install() {
    const { id } = useParams();

    const [apps, setApps] = useState([]);
    const [app, setApp] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/apps")
            .then((res) => res.json())
            .then((data) => {
                setApps(data);
                const foundApp = data.find((a) => a.id === Number(id));
                setApp(foundApp || null);
            })
            .catch((err) => console.error(err));
    }, [id]);

    if (!app) {
        return (
            <div className="text-center text-red-500 mt-10">
                App not found
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Header Section */}
            <div className="relative h-[400px] w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                <img
                    src={app.img}
                    alt={app.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-6">
                    <h1 className="text-5xl font-bold">{app.name}</h1>
                    <p className="text-green-400 text-lg">{app.category}</p>
                    <p className="text-sm text-gray-300">Contains ads</p>

                    {/* Info Row */}
                    <div className="flex items-center gap-8 mt-4">
                        <div>
                            <p className="font-medium text-2xl">
                                ⭐ {app.rating}
                            </p>
                            <p className="text-gray-400 text-sm">
                                {app.type === "TOP_FREE"
                                    ? "Top Free App"
                                    : "Top Paid App"}
                            </p>
                        </div>
                        <div>
                            <p className="font-medium">1M+</p>
                            <p className="text-gray-400 text-sm">Downloads</p>
                        </div>
                        <div>
                            <p className="font-medium">Everyone</p>
                            <p className="text-gray-400 text-sm">Rated for E</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-6">
                        <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold flex items-center justify-center">
                            Install
                        </button>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Share2 size={18} /> Share
                        </button>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Bookmark size={18} /> Add to wishlist
                        </button>
                    </div>
                </div>
            </div>

            {/* Trailer or Info */}
            <div className="max-w-[1200px] mx-auto mt-10 px-6">
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg">
                    <Play size={18} /> Watch Trailer
                </button>

                <div className="mt-8 text-gray-300 leading-relaxed">
                    <p>
                        <strong>{app.name}</strong> — bu zamonaviy{" "}
                        <span className="text-green-400">
                            {app.category.toLowerCase()}
                        </span>{" "}
                        ilovasi bo‘lib, foydalanuvchilarga tezkor, xavfsiz va
                        bepul muloqot imkoniyatini taqdim etadi.{" "}
                        {app.type === "TOP_FREE"
                            ? "Ushbu dastur hozirda eng ommabop bepul ilovalardan biridir."
                            : "Bu premium to‘lovli ilova sifatida yuqori sifatni taklif etadi."}
                    </p>
                </div>
            </div>
        </div>
    );
}
