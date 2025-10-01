import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import Navbar2 from '../Components/Navbar2'
import Footer from '../Components/Footer'
import { ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
            img: "/assets/Screenshot from 2025-09-29 12-47-16.png",
            percentage: "100%",
        },
        {
            id: 2,
            title: "Avast Security & VPN",
            company: "Avast",
            age: "7+",
            img: "/assets/Screenshot from 2025-09-29 12-47-16.png",
            percentage: "95%",
        },
        {
            id: 3,
            title: "Kaspersky Mobile Security",
            company: "Kaspersky",
            age: "3+",
            img: "/assets/Screenshot from 2025-09-29 12-47-16.png",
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
            <Navbar2 />



            <section className="max-w-[1400px] mx-auto mt-10">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={30}
                    slidesPerView={1}
                >
                    {appsdata.map((app) => (
                        <SwiperSlide key={app.id}>
                            <div className="bg-white shadow rounded-2xl flex items-center overflow-hidden">
                                <div className="flex-1 p-6">
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                        Update available
                                    </span>
                                    <h2 className="text-2xl font-semibold mt-4 mb-6">
                                        Choose your protection level
                                    </h2>

                                    <div className="flex items-center gap-3">
                                        <img
                                            src={app.img}
                                            alt={app.title}
                                            className="w-12 h-12 rounded-xl"
                                        />
                                        <div>
                                            <p className="font-medium">{app.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {app.company} • {app.age}
                                            </p>
                                        </div>
                                        <button className="ml-auto bg-gray-200 hover:bg-gray-300 text-sm px-4 py-2 rounded-lg">
                                            Install
                                        </button>
                                    </div>
                                </div>

                                <div className="relative w-1/2 bg-gradient-to-b from-blue-50 to-white p-6 flex justify-center items-center">
                                    <div className="text-center">
                                        <div className="relative">
                                            <div className="w-40 h-72 mx-auto bg-white rounded-3xl border-2 border-gray-200 flex items-center justify-center shadow-md">
                                                <div>
                                                    <div className="text-green-600 text-4xl font-bold">
                                                        {app.percentage}
                                                    </div>
                                                    <div className="mt-4">
                                                        <div className="relative w-32 h-6 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 rounded-full overflow-hidden mx-auto">
                                                            <div className="absolute right-0 top-0 bottom-0 w-6 bg-white border-2 border-green-500 rounded-full transform translate-x-1/2"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full hover:bg-gray-100">
                                        <ArrowRight size={20} />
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
                                    <div className='ml-[150px]'>
                                        <p className='bg-blue-100 rounded-2xl h-[30px] flex items-center justify-center cursor-pointer px-4'>
                                            Install
                                        </p>
                                    </div>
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
