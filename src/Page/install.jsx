"use client";
import { Share2, Bookmark, Play } from "lucide-react";
import { useParams } from "react-router-dom";

const allGames = [
    {
        id: 1,
        title: "Explore the new world of adventure and fun.",
        name: "Adventure Quest",
        company: "Adventure Corp.",
        banner: "/assets/subway-bg.jpg",
        icon: "/assets/image copy.png",
        rating: "4.5 ★",
        reviews: "42.1M reviews",
        downloads: "500M+",
        age: "7+",
        endsOn: "11/05",
    },
    {
        id: 2,
        title: "Challenge your friends in exciting matches.",
        name: "Football League",
        company: "Sports Games Ltd.",
        banner: "/assets/subway-bg.jpg",
        icon: "/assets/image copy.png",
        rating: "4.3 ★",
        reviews: "20M reviews",
        downloads: "100M+",
        age: "12+",
        endsOn: "12/05",
    },
    {
        id: 3,
        title: "Puzzle your brain with fun challenges.",
        name: "Brain Teaser",
        company: "Smart Games",
        banner: "/assets/subway-bg.jpg",
        icon: "/assets/image copy.png",
        rating: "4.8 ★",
        reviews: "5M reviews",
        downloads: "50M+",
        age: "3+",
        endsOn: "15/05",
    },
    {
        id: 4,
        title: "Race to the finish line in thrilling tracks.",
        name: "Speed Racer",
        company: "Fast Wheels",
        banner: "/assets/subway-bg.jpg",
        icon: "/assets/image copy.png",
        rating: "4.6 ★",
        reviews: "10M reviews",
        downloads: "200M+",
        age: "7+",
        endsOn: "18/05",
    },
];

export default function AppDetail() {
    const { id } = useParams();
    const game = allGames.find((g) => g.id === Number(id));

    if (!game) {
        return <div className="text-center text-red-500 mt-10">Game not found</div>;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="relative h-[400px] w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                <img
                    src={game.banner}
                    alt={game.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-6">
                    <h1 className="text-5xl font-bold">{game.name}</h1>
                    <p className="text-green-400 text-lg">{game.company}</p>
                    <p className="text-sm text-gray-300">Contains ads</p>

                    <div className="flex items-center gap-8 mt-4">
                        <div className="flex items-center gap-2">
                            <img
                                src={game.icon}
                                alt={game.name}
                                className="w-14 h-14 rounded-xl"
                            />
                            <div>
                                <p className="font-medium">{game.rating}</p>
                                <p className="text-gray-400 text-sm">{game.reviews}</p>
                            </div>
                        </div>
                        <div>
                            <p className="font-medium">{game.downloads}</p>
                            <p className="text-gray-400 text-sm">Downloads</p>
                        </div>
                        <div>
                            <p className="font-medium">{game.age}</p>
                            <p className="text-gray-400 text-sm">Rated for {game.age}</p>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                        <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold">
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

            <div className="max-w-[1200px] mx-auto mt-10 px-6">
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg">
                    <Play size={18} /> Trailer
                </button>
            </div>
        </div>
    );
}
