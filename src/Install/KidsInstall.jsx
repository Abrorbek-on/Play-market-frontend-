"use client";

import { Share2, Bookmark, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function KidsInstall() {
    const { id } = useParams();
    const [games, setGames] = useState([]);
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/kids-games")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch data");
                return res.json();
            })
            .then((data) => {
                setGames(data);
                const foundGame = data.find((g) => g.id === Number(id));
                setGame(foundGame || null);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <p className="text-center text-gray-400 mt-10">Loading...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500 mt-10">{error}</p>;
    }

    if (!game) {
        return (
            <div className="text-center text-red-500 mt-10 text-lg">
                Game not found
            </div>
        );
    }

    return (
        <>

            <div className="min-h-screen bg-[#0d1b2a] text-white">
                <div className="relative h-[400px] w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                    <img
                        src={game.img}
                        alt={game.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <img
                        src={game.img}
                        alt={game.title}
                        className="w-[70px] h-[70px] rounded-xl ml-[300px] absolute bottom-20"
                    />

                    <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-6">
                        <h1 className="text-5xl font-bold">{game.title}</h1>
                        <p className="text-green-400 text-lg">{game.category}</p>
                        <p className="text-sm text-gray-300">Fun & Safe for Kids</p>

                        <div className="flex items-center gap-8 mt-4">
                            <div>
                                <p className="font-medium text-2xl">⭐ {game.rating}</p>
                                <p className="text-gray-400 text-sm">Teacher Approved</p>
                            </div>
                            <div>
                                <p className="font-medium">500K+</p>
                                <p className="text-gray-400 text-sm">Downloads</p>
                            </div>
                            <div>
                                <p className="font-medium">Ages {game.ageGroup}</p>
                                <p className="text-gray-400 text-sm">Safe for all</p>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={() => {
                                    const link = document.createElement("a");
                                    link.href = game.img;
                                    link.download = `${game.title}.jpg`;
                                    link.click();
                                }}
                                className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold flex items-center justify-center"
                            >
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

                <div className="max-w-[1200px] mx-auto mt-10 px-6 pb-10">
                    <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg">
                        <Play size={18} /> Watch Trailer
                    </button>
                </div>
            </div>

        </>
    );
}
