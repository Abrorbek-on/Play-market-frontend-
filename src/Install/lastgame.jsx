"use client";
import { Share2, Bookmark, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function LastGameDetail() {
    const { id } = useParams();
    const [game, setGame] = useState(null);

    useEffect(() => {
        if (!id) return;

        fetch(`http://localhost:5000/lastgames/${id}`)
            .then((res) => res.json())
            .then((data) => setGame(data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!game) {
        return <div className="text-center text-red-500 mt-10">Game not found</div>;
    }

    const getImageSrc = (img) => {
        if (!img) return "/images/default.png";
        return img.startsWith("data:image") ? img : `/images/${img}`;
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="relative h-[400px] w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                <img
                    src={getImageSrc(game.image)}
                    alt={game.title}
                    className="absolute inset-0 w-full h-full opacity-40"
                />
                <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-6">
                    <h1 className="text-5xl font-bold">{game.title}</h1>
                    <p className="text-green-400 text-lg">{game.category}</p>
                    <p className="text-sm text-gray-300">Contains ads</p>

                    <div className="flex items-center gap-8 mt-4">
                        <div className="flex items-center gap-2">
                            <img
                                src={getImageSrc(game.icon || game.image)}
                                alt={game.title}
                                className="w-14 h-14 rounded-xl object-cover"
                            />
                            <div>
                                <p className="font-medium">{game.rating || "4.5"}</p>
                                <p className="text-gray-400 text-sm">{game.reviews || "10k reviews"}</p>
                            </div>
                        </div>
                        <div>              
                            <p className="font-medium">{game.downloads || "1M+"}</p>
                            <p className="text-gray-400 text-sm">Downloads</p>
                        </div>
                        <div>
                            <p className="font-medium">{game.age || "Everyone"}</p>
                            <p className="text-gray-400 text-sm">Rated for {game.age || "E"}</p>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                        <a
                            href={getImageSrc(game.image)}
                            download={`${game.title}.png`}
                            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold flex items-center justify-center"
                        >
                            Install
                        </a>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Share2 size={18} /> Share
                        </button>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Bookmark size={18} /> Add to wishlist
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto mt-10 px-6">
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg">
                    <Play size={18} /> Trailer
                </button>
            </div>
        </div>
    );
}
