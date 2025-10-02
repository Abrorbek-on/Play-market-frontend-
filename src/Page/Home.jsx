'use client'
import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Github, Instagram, Send, Youtube } from 'lucide-react';

const games = [
    {
        id: 1,
        title: "Explore the new world of adventure and",
        name: "Adventure Quest",
        company: "Adventure Corp.",
        imgMain: "/assets/image copy 2.png",
        imgIcon: "/assets/image copy.png",
        endsOn: "11/05"
    },
    {
        id: 2,
        title: "Challenge your friends in exciting matches.",
        name: "Football League",
        company: "Sports Games Ltd.",
        imgMain: "/assets/image copy 2.png",
        imgIcon: "/assets/image copy.png",
        endsOn: "12/05"
    },
    {
        id: 3,
        title: "Challenge your friends in exciting matches.",
        name: "Football League",
        company: "Sports Games Ltd.",
        imgMain: "/assets/image copy 2.png",
        imgIcon: "/assets/image copy.png",
        endsOn: "12/05"
    },
    {
        id: 4,
        title: "Challenge your friends in exciting matches.",
        name: "Football League",
        company: "Sports Games Ltd.",
        imgMain: "/assets/image copy 2.png",
        imgIcon: "/assets/image copy.png",
        endsOn: "12/05"
    },
];

function chunkArray(array, size) {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}
const devices = [
    { id: 1, name: "Top free", },
    { id: 2, name: "Top grossing", },
    { id: 3, name: "Top paid", },
];
const appsData = {
    "Top free": [
        {
            id: 1,
            name: "Subway Surfers",
            img: "/assets/image copy.png",
            category: "Action · Runner · Arcade · Offline",
            rating: "4.5 ★",
        },
        {
            id: 2,
            name: "Dream League Soccer 2025",
            img: "/assets/image copy.png",
            category: "Sports · Soccer · Casual · Offline",
            rating: "4.0 ★",
        },
        {
            id: 3,
            name: "Special Forces Group 2",
            img: "/assets/image copy.png",
            category: "Action · Tactical shooter · Offline · Military",
            rating: "4.4 ★",
        },
        {
            id: 4,
            name: "EA SPORTS FC™ Mobile Soccer",
            img: "/assets/image copy.png",
            category: "Sports · Soccer · Sports",
            rating: "4.6 ★",
        },
    ],

    "Top grossing": [
        {
            id: 5,
            name: "Roblox",
            img: "/assets/image copy.png",
            category: "Adventure · Simulation · Sandbox · Casual",
            rating: "4.5 ★",
        },
        {
            id: 6,
            name: "Stickman Party 234 MiniGames",
            img: "/assets/image copy.png",
            category: "Arcade · Board · Party · Casual",
            rating: "4.4 ★",
        },
        {
            id: 7,
            name: "PUBG MOBILE",
            img: "/assets/image copy.png",
            category: "Action · Tactical shooter · Multiplayer",
            rating: "4.7 ★",
        },
        {
            id: 8,
            name: "Prison Escape Journey",
            img: "/assets/image copy.png",
            category: "Simulation",
            rating: "4.5 ★",
        },
    ],

    "Top paid": [
        {
            id: 9,
            name: "Minecraft",
            img: "/assets/image copy.png",
            category: "Simulation · Sandbox · Offline · Single play",
            rating: "4.3 ★",
        },
        {
            id: 10,
            name: "Special Forces Group 2",
            img: "/assets/image copy.png",
            category: "Action · Shooter",
            rating: "4.4 ★",
        },
    ],
};



const game = [
    {
        id: 1,
        title: "Dr. Driving 2",
        category: "Racing · Simulation",
        rating: 4.1,
        image: "/assets/image copy.png",
        icon: "/assets/image copy.png",
    },
    {
        id: 2,
        title: "Subway Surfers",
        category: "Action · Runner",
        rating: 4.5,
        image: "/assets/image copy.png",
        icon: "/assets/image copy.png",
    },
    {
        id: 3,
        title: "Extreme Car Driving Simulator",
        category: "Racing · Simulation",
        rating: 4.3,
        image: "/assets/image copy.png",
        icon: "/assets/image copy.png",
    },
    {
        id: 4,
        title: "Extreme Car Driving Simulator",
        category: "Racing · Simulation",
        rating: 4.3,
        image: "/assets/image copy.png",
        icon: "/assets/image copy.png",
    }
];

function Home() {
    const [active, setActive] = useState("Top free");
    const { t } = useTranslation();

    const apps = appsData[active] || [];
    const filteredApps = appsData[active] || [];
    const slides = chunkArray(filteredApps, 9);
    return (
        <>
            <Navbar />


            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={30}
                    slidesPerView={2.5}
                    className="pb-10"
                >
                    {games.map((game) => (
                        <SwiperSlide key={game.id}>
                            <div className="relative group">
                                <div className="overflow-hidden rounded-2xl shadow-lg">
                                    <img
                                        src={game.imgMain}
                                        alt={game.name}
                                        className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-semibold rounded-tl-2xl rounded-br-2xl px-4 py-1 shadow-md">
                                    Ends on {game.endsOn}
                                </div>

                                <div className="absolute bottom-30 left-6 text-white drop-shadow-lg">
                                    <p className="text-2xl font-bold">{game.title}</p>
                                </div>

                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={game.imgIcon}
                                            alt={`${game.name} icon`}
                                            className="w-12 h-12 rounded-full object-cover border border-gray-200"
                                        />
                                        <div>
                                            <p className="text-lg font-semibold text-gray-800">{game.name}</p>
                                            <p className="text-sm text-gray-500">{game.company}</p>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/install/${game.id}`}
                                        className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 text-white rounded-2xl h-[40px] px-6 flex items-center justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        Install
                                    </Link>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>


            <section className="max-w-[1400px] mx-auto mt-10">
                <strong className="text-[25px]">Top charts</strong>

                <div className="max-w-[1400px] m-auto flex gap-3 mt-5 px-3">
                    {devices.map((device) => (
                        <button
                            key={device.id}
                            onClick={() => setActive(device.name)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm sm:text-base transition 
                                ${active === device.name
                                    ? "bg-green-100 text-green-700 border-green-500"
                                    : "text-gray-600 border-gray-300"}
                                        `}
                        >
                            {device.name}
                        </button>
                    ))}
                </div>

                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    slidesPerView={1}
                >
                    {slides.map((group, pageIndex) => (
                        <SwiperSlide key={pageIndex}>
                            <div className="grid grid-cols-3 gap-6 mt-5">
                                {group.map((app, index) => (
                                    <div
                                        key={app.id}
                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition"
                                    >
                                        <span className="text-lg font-bold w-6">
                                            {pageIndex * 9 + index + 1}
                                        </span>
                                        <img
                                            src={app.img}
                                            alt={app.name}
                                            className="w-12 h-12 rounded-lg object-cover"
                                        />
                                        <div className="flex flex-col">
                                            <h3 className="font-semibold">{app.name}</h3>
                                            <p className="text-xs text-gray-500">{app.category}</p>
                                            <span className="text-sm">{app.rating}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>   
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            <section className="max-w-[1400px] m-auto mt-[20px]">
                <strong className="text-[25px]">Last games</strong>
                <div className="p-6">
                    <Swiper
                        spaceBetween={20}
                        slidesPerView={3}
                        loop={true}
                        navigation
                        pagination={{ clickable: true }}
                        modules={[Navigation, Pagination]}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                    >
                        {game.map((game) => (
                            <SwiperSlide key={game.id}>
                                <div className="rounded-xl shadow-md overflow-hidden bg-white hover:shadow-2xl transform hover:scale-105 transition-all duration-300">

                                    <div className="relative w-full h-48 group">
                                        <img
                                            src={game.image}
                                            alt={game.title}
                                            className="w-full h-full object-cover"
                                        />

                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-300">
                                            <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition duration-300 shadow-lg">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-7 h-7 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start p-4 gap-3">
                                        <img
                                            src={game.icon}
                                            alt={game.title}
                                            className="w-12 h-12 rounded-lg object-cover shadow"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-gray-800">{game.title}</h3>
                                            <p className="text-gray-500 text-sm">{game.category}</p>
                                            <p className="text-yellow-500 text-sm">⭐ {game.rating}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>


            <footer className="border-t px-4 py-10 text-sm text-gray-700 mt-[50px]">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:justify-between gap-10 mb-8">
                    <div>
                        <h4 className="font-semibold mb-2">{t("footer.googlePlay")}</h4>
                        <ul className="space-y-1">
                            <li><a href="#" className="hover:underline">{t("footer.playPass")}</a></li>
                            <li><a href="#" className="hover:underline">{t("footer.playPoints")}</a></li>
                            <li><a href="#" className="hover:underline">{t("footer.giftCards")}</a></li>
                            <li><a href="#" className="hover:underline">{t("footer.redeem")}</a></li>
                            <li><a href="#" className="hover:underline">{t("footer.refundPolicy")}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-2">{t("footer.kidsFamily")}</h4>
                        <ul className="space-y-1">
                            <li><a href="#" className="hover:underline">{t("footer.parentGuide")}</a></li>
                            <li><a href="#" className="hover:underline">{t("footer.familySharing")}</a></li>
                        </ul>
                    </div>
                </div>

                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-gray-200 pt-6">
                    <div className="flex flex-wrap gap-4 text-gray-600">
                        <a href="#" className="hover:underline">{t("footer.terms")}</a>
                        <a href="#" className="hover:underline">{t("footer.privacy")}</a>
                        <a href="#" className="hover:underline">{t("footer.about")}</a>
                        <a href="#" className="hover:underline">{t("footer.developers")}</a>
                        <a href="#" className="hover:underline">{t("footer.store")}</a>
                        <span>{t("footer.vat")}</span>
                    </div>

                    <div className="flex gap-4 text-gray-600">
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
                            <Youtube size={22} />
                        </a>
                        <a href="https://t.me/username" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
                            <Send size={22} />
                        </a>
                        <a href="https://github.com/username" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
                            <Github size={22} />
                        </a>
                        <a href="https://instagram.com/username" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600">
                            <Instagram size={22} />
                        </a>
                    </div>

                    <div className="text-gray-600">
                        {t("footer.region")}
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Home;