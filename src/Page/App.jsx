import React, { useEffect, useState } from 'react'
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

    const [appsdata, setappsdata] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/banners")
            .then((res) => res.json())
            .then((data) => setappsdata(data))
            .catch((err) => console.error(err));
    }, []);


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
    const [topApps, setTopApps] = useState([]);

    useEffect(() => {
        console.log('Fetching topApps for', active);
        fetch(`http://localhost:5000/apps/category/${encodeURIComponent(active)}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setTopApps(data);
            })
            .catch(err => console.error(err));
    }, [active]);
    useEffect(() => {
        fetch("http://localhost:5000/apps/page/app")
            .then(res => res.json())
            .then(data => setTopApps(data))
            .catch(err => console.error(err));
    }, []);

    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/games")
            .then((res) => res.json())
            .then((data) => setGames(data))
            .catch((err) => console.error(err));
    }, []);


    const slides = chunkArray(topApps, 9);

    return (
        <>
            <Navbar />



            <section className="max-w-[1400px] mx-auto mt-12 px-4">
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={40}
                    slidesPerView={1}
                    className="rounded-3xl"
                >
                    {appsdata.map((app) => (
                        <SwiperSlide key={app.id}>
                            <div className="flex flex-col md:flex-row items-center bg-white border border-gray-200 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-lg">

                                <div className="flex-1 p-10">
                                    <span className="text-xs font-semibold text-blue-500 bg-blue-100 px-3 py-1 rounded-full">
                                        Update available
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-5 mb-8">
                                        Choose your protection level
                                    </h2>

                                    <div className="flex items-center gap-5">
                                        <img
                                            src={app.img}
                                            alt={app.title}
                                            className="w-16 h-16 rounded-2xl border border-gray-100"
                                        />

                                        <div>
                                            <p className="font-semibold text-lg text-gray-800">{app.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {app.company} • {app.age || "Everyone"}
                                            </p>
                                        </div>

                                        <button className="ml-auto bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2 rounded-xl transition-all duration-200">
                                            Install
                                        </button>
                                    </div>
                                </div>

                                <div className="relative w-full md:w-1/2 bg-gray-50 p-10 flex justify-center items-center">
                                    <div className="text-center">
                                        <div className="relative">
                                            <div className="w-40 h-72 mx-auto bg-white rounded-[2rem] border border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                                <div className="text-green-600 text-5xl font-bold">
                                                    {app.percentage || "85%"}
                                                </div>
                                                <div className="mt-6">
                                                    <div className="relative w-36 h-5 bg-gray-200 rounded-full overflow-hidden mx-auto">
                                                        <div
                                                            className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500"
                                                            style={{ width: app.percentage || "85%" }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="absolute right-6 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition">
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
                                        <div className='ml-[130px]'>
                                            <Link
                                                to={`/instal/${app.id}`}
                                                className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 text-white rounded-2xl h-[40px] px-6 flex items-center justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                            >
                                                Install
                                            </Link>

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

            <Footer />
        </>
    )
}

export default Apps

