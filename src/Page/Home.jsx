'use client'
import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import Navbar2 from '../Components/Navbar2'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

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
            <Navbar2 />



            <section className='max-w-[1400px] m-auto mt-6'>
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    slidesPerView={2.5}
                >
                    {games.map((game) => (
                        <SwiperSlide key={game.id}>
                            <div className='relative'>
                                <div className='absolute z-1'>
                                    <img
                                        src={game.imgMain}
                                        alt={game.name}
                                        className='w-[500px] h-[400px] rounded-2xl object-cover'
                                    />
                                </div>

                                <div className='relative z-10 rounded-tl-2xl rounded-br-2xl bg-white border w-[140px]'>
                                    <p className='text-black p-2 text-center'>Ends on {game.endsOn}</p>
                                </div>

                                <div className='relative z-10 mt-[180px] p-6'>
                                    <p className='text-[22px] font-bold'>{game.title}</p>
                                </div>

                                <div className='relative z-10 flex items-center gap-4 mt-4 ml-6'>
                                    <img
                                        src={game.imgIcon}
                                        alt={`${game.name} icon`}
                                        className='w-12 h-12 rounded-full object-cover'
                                    />
                                    <div>
                                        <p className='text-[18px]'>{game.name} <br />{game.company}</p>
                                    </div>
                                    <div className="ml-[150px]">
                                        <Link
                                            to={`/install/${game.id}`} 
                                            className="bg-blue-100 hover:bg-blue-200 rounded-2xl h-[36px] flex items-center justify-center cursor-pointer px-6 font-medium transition"
                                        >
                                            Install
                                        </Link>
                                    </div>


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

            <section className='max-w-[1400px] m-auto'>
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
                            1024: { slidesPerView: 3 }
                        }}
                    >
                        {game.map((game) => (
                            <SwiperSlide key={game.id}>
                                <div className="rounded-xl shadow-lg overflow-hidden bg-white">
                                    <div className="relative w-full h-50">
                                        <img
                                            src={game.image}
                                            alt={game.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-12 h-12 bg-black bg-opacity-60 rounded-full flex items-center justify-center">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-6 h-6 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start p-3 space-x-3">
                                        <img
                                            src={game.icon}
                                            alt={game.title}
                                            className="w-12 h-12 rounded-lg object-cover"
                                        />
                                        <div>
                                            <h3 className="font-bold text-base">{game.title}</h3>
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


            <footer className="border-t px-4 py-10 text-sm text-gray-700">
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

                    <div className="text-gray-600">
                        {t("footer.region")}
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Home;