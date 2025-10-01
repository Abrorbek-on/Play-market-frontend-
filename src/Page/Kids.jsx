import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Footer from '../Components/Footer';

function Kids() {
    const [active, setActive] = useState("all");

    const filters = [
        { id: "all", label: "All ages up to 12" },
        { id: "up5", label: "Ages up to 5" },
        { id: "6-8", label: "Ages 6-8" },
        { id: "9-12", label: "Ages 9-12" },
    ];

    const appsData = {
        all: [
            { img: "/assets/image copy.png", title: "Toca Boca Jr", rating: 4.1 },
            { img: "/assets/image copy.png", title: "My Town World - Mega Doll City", rating: 3.8 },
            { img: "/assets/image copy.png", title: "ABC Tracing alphabets for kids", rating: 4.0 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
            { img: "/assets/image copy.png", title: "Timpy Town World: Kids Games", rating: 4.2 },
        ],
        up5: [
            { img: "/assets/image copy.png", title: "Unicorn Games for 2+ Year Olds", rating: 3.6 },
            { img: "/assets/image copy.png", title: "LEGO® DUPLO® World", rating: 3.8 },
            { img: "/assets/image copy.png", title: "Baby Games 123", rating: 4.2 },
        ],
        "6-8": [
            { img: "/assets/image copy.png", title: "Math Adventure 6+", rating: 4.3 },
            { img: "/assets/image copy.png", title: "Reading Quest", rating: 4.0 },
            { img: "/assets/image copy.png", title: "Puzzle Master Kids", rating: 4.5 },
        ],
        "9-12": [
            { img: "/assets/image copy.png", title: "Subway Surfers", rating: 4.5 },
            { img: "/assets/image copy.png", title: "Dream League Soccer 2025", rating: 4.0 },
            { img: "/assets/image copy.png", title: "Minecraft", rating: 4.3 },
        ],
    };

    return (
        <>
            <Navbar />

            <div>
                <video
                    className="w-full"
                    src="assets/Screencast from 2025-10-01 16-02-06.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                ></video>
            </div>

            <section className='max-w-[1400px] m-auto'>
                <div className='text-center text-[30px] mt-6'>
                    <strong>Teacher Approved apps & games</strong>
                </div>
                <div className="flex gap-3 justify-center mt-[20px]">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActive(filter.id)}
                            className={`px-4 py-2 rounded-full border transition ${active === filter.id
                                ? "bg-green-100 text-green-700 font-medium border-green-200"
                                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                <div className="bg-[#11485a] text-white h-[300px] rounded-xl max-w-[1400px] mx-auto mt-12 p-10 flex justify-between items-center">
                    <div>
                        <h2 className="text-[40px] font-bold">Stand Up to Bullying</h2>
                        <p className="mt-2 text-[30px] opacity-90">Celebrate empathy &amp; courage</p>
                    </div>
                    <div className="text-right font-bold text-7xl leading-tight">
                        ACT <span className="bg-white text-[#11485a] px-2 py-0.5 rounded ml-2">TO</span>
                        <br />CHANGE
                    </div>
                </div>

                <h2 className="text-[28px] font-bold mb-6">New & updated</h2>

                <div className='grid grid-cols-8'>
                    {appsData[active]?.map((app, index) => (
                        <div className="min-w-[150px] text-center mt-[20px] w-[50px]">
                            <img src={app.img} alt={app.title} className="w-[130px] h-[120px] rounded-xl mx-auto" />
                            <p className="mt-2 text-[16px] font-medium">{app.title}</p>
                            <p className="text-sm text-gray-600">{app.rating} ★</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </>
    )
}

export default Kids
