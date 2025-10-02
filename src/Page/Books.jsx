import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Footer from '../Components/Footer';
import { useTranslation } from 'react-i18next';

function Books() {
    const booksData = [
        {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        },
        {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        },
        {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
        }, {
            img: "assets/image copy 4.png",
            title: "Icon image Ratan Tata: A Titan of Industry, Humanity ...",
            rating: 4.5,
            oldPrice: 0.25,
            newPrice: 0.17,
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
                img: "assets/image copy 4.png",
                category: "Action · Runner · Arcade · Offline",
                rating: "4.5 ★",
            },
            {
                id: 2,
                name: "Dream League Soccer 2025",
                img: "assets/image copy 4.png",
                category: "Sports · Soccer · Casual · Offline",
                rating: "4.0 ★",
            },
            {
                id: 3,
                name: "Special Forces Group 2",
                img: "assets/image copy 4.png",
                category: "Action · Tactical shooter · Offline · Military",
                rating: "4.4 ★",
            },
            {
                id: 4,
                name: "EA SPORTS FC™ Mobile Soccer",
                img: "assets/image copy 4.png",
                category: "Sports · Soccer · Sports",
                rating: "4.6 ★",
            },
        ],

        "Top grossing": [
            {
                id: 5,
                name: "Roblox",
                img: "assets/image copy 4.png",
                category: "Adventure · Simulation · Sandbox · Casual",
                rating: "4.5 ★",
            },
            {
                id: 6,
                name: "Stickman Party 234 MiniGames",
                img: "assets/image copy 4.png",
                category: "Arcade · Board · Party · Casual",
                rating: "4.4 ★",
            },
            {
                id: 7,
                name: "PUBG MOBILE",
                img: "assets/image copy 4.png",
                category: "Action · Tactical shooter · Multiplayer",
                rating: "4.7 ★",
            },
            {
                id: 8,
                name: "Prison Escape Journey",
                img: "assets/image copy 4.png",
                category: "Simulation",
                rating: "4.5 ★",
            },
        ],

        "Top paid": [
            {
                id: 9,
                name: "Minecraft",
                img: "assets/image copy 4.png",
                category: "Simulation · Sandbox · Offline · Single play",
                rating: "4.3 ★",
            },
            {
                id: 10,
                name: "Special Forces Group 2",
                img: "assets/image copy 4.png",
                category: "Action · Shooter",
                rating: "4.4 ★",
            },
        ],
    };

    const [active, setActive] = useState("Top free");
    const { t } = useTranslation();

    const apps = appsData[active] || [];
    const filteredApps = appsData[active] || [];
    const slides = chunkArray(filteredApps, 9);

    return (
        <>
            <Navbar />
            <div className=' max-w-[1400px] m-auto'>
                <strong className='text-[25px]'>New release ebooks</strong>
            </div>
            <section className='max-w-[1400px] m-auto flex flex-wrap gap-4 mt-[20px]'>
                {booksData.map((book, index) => (
                    <div key={index} className='w-[219.5px] transition-transform duration-300 ease-in-out hover:scale-105'>
                        <div className='overflow-hidden'>
                            <img
                                src={book.img}
                                alt="book img"
                                className='w-[220px]'
                            />
                        </div>
                        <div className='mt-[15px]'>
                            <span>
                                {book.title}
                            </span>
                            <div className='flex justify-between'>
                                <p>{book.rating} ★</p>
                                <h1>${book.oldPrice} ${book.newPrice}</h1>
                            </div>
                        </div>
                    </div>
                ))}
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
                                            className="w-15 h-20 rounded-lg object-cover"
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


            <Footer />
        </>
    )
}

export default Books