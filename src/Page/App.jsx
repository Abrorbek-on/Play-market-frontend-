import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from 'react-router-dom';

function Apps() {

    const games = [
        {
            id: 1,
            title: "Explore the new world of adventure and fun.",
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


    const appsdata = [
        {
            id: 1,
            title: "Truecaller: Phone Call Blocker",
            company: "Truecaller",
            age: "12+",
            img: "/assets/image copy.png",
            percentage: "100%",
        },
        {
            id: 2,
            title: "Avast Security & VPN",
            company: "Avast",
            age: "7+",
            img: "/assets/image copy.png",
            percentage: "95%",
        },
        {
            id: 3,
            title: "Kaspersky Mobile Security",
            company: "Kaspersky",
            age: "3+",
            img: "/assets/image copy.png",
            percentage: "90%",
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

    const [active, setActive] = useState("Top free");

    const appsData = {
        "Top free": [
            {
                id: 1,
                name: "Subway Surfers",
                img: "/assets/image copy 3.png",
                category: "Action · Runner · Arcade · Offline",
                rating: "4.5 ★",
            },
            {
                id: 2,
                name: "Dream League Soccer 2025",
                img: "/assets/image copy 3.png",
                category: "Sports · Soccer · Casual · Offline",
                rating: "4.0 ★",
            },
            {
                id: 3,
                name: "Special Forces Group 2",
                img: "/assets/image copy 3.png",
                category: "Action · Tactical shooter · Offline · Military",
                rating: "4.4 ★",
            },
            {
                id: 4,
                name: "EA SPORTS FC™ Mobile Soccer",
                img: "/assets/image copy 3.png",
                category: "Sports · Soccer · Sports",
                rating: "4.6 ★",
            },
        ],

        "Top grossing": [
            {
                id: 5,
                name: "Roblox",
                img: "/assets/image copy 3.png",
                category: "Adventure · Simulation · Sandbox · Casual",
                rating: "4.5 ★",
            },
            {
                id: 6,
                name: "Stickman Party 234 MiniGames",
                img: "/assets/image copy 3.png",
                category: "Arcade · Board · Party · Casual",
                rating: "4.4 ★",
            },
            {
                id: 7,
                name: "PUBG MOBILE",
                img: "/assets/image copy 3.png",
                category: "Action · Tactical shooter · Multiplayer",
                rating: "4.7 ★",
            },
            {
                id: 8,
                name: "Prison Escape Journey",
                img: "/assets/image copy 3.png",
                category: "Simulation",
                rating: "4.5 ★",
            },
        ],

        "Top paid": [
            {
                id: 9,
                name: "Minecraft",
                img: "/assets/image copy 3.png",
                category: "Simulation · Sandbox · Offline · Single play",
                rating: "4.3 ★",
            },
            {
                id: 10,
                name: "Special Forces Group 2",
                img: "/assets/image copy 3.png",
                category: "Action · Shooter",
                rating: "4.4 ★",
            },
        ],
    };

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
                    slidesPerView={1}
                >
                    {appsdata.map((app) => (
                        <SwiperSlide key={app.id}>
                            <div className="bg-gradient-to-r from-white to-blue-50 shadow-xl rounded-3xl flex items-center overflow-hidden border border-gray-100">

                                <div className="flex-1 p-8">
                                    <span className="text-xs font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                                        🔔 Update available
                                    </span>

                                    <h2 className="text-3xl font-bold text-gray-800 mt-6 mb-8">
                                        Choose your protection level
                                    </h2>

                                    <div className="flex items-center gap-4">
                                        <img
                                            src={app.img}
                                            alt={app.title}
                                            className="w-14 h-14 rounded-2xl shadow-md"
                                        />
                                        <div>
                                            <p className="font-semibold text-lg">{app.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {app.company} • {app.age}
                                            </p>
                                        </div>
                                        <button className="ml-auto bg-gradient-to-r from-green-500 to-green-600 text-white text-sm px-5 py-2 rounded-xl shadow hover:from-green-600 hover:to-green-700 transition-all duration-200">
                                            Install
                                        </button>
                                    </div>
                                </div>

                                <div className="relative w-1/2 bg-gradient-to-b from-blue-100 to-white p-8 flex justify-center items-center">
                                    <div className="text-center">
                                        <div className="relative">
                                            <div className="w-44 h-80 mx-auto bg-white rounded-[2rem] border-2 border-gray-200 flex items-center justify-center shadow-lg">
                                                <div>
                                                    <div className="text-green-600 text-5xl font-extrabold">
                                                        {app.percentage}
                                                    </div>

                                                    <div className="mt-6">
                                                        <div className="relative w-36 h-6 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 rounded-full overflow-hidden mx-auto">
                                                            <div className="absolute left-0 top-0 bottom-0 bg-white/40 animate-pulse w-full"></div>
                                                            <div className="absolute right-0 top-0 bottom-0 w-6 bg-white border-2 border-green-500 rounded-full transform translate-x-1/2 shadow"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-md p-3 rounded-full hover:bg-gray-100 transition">
                                        <ArrowRight size={22} className="text-gray-700" />
                                    </button>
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
                            <div className="grid grid-cols-3 gap-6">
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

                                <div className="absolute bottom-24 left-6 text-white drop-shadow-lg">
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

            <Footer />
        </>
    )
}

export default Apps

