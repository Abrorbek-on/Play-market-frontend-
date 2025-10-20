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
                            <div className="flex flex-col md:flex-row items-center shadow-2xl rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-lg">

                                <div className="flex-1 p-10">
                                    <span className="text-xs font-semibold text-blue-500 px-3 py-1 rounded-full">
                                        Update available
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-bold mt-5 mb-8">
                                        Choose your protection level
                                    </h2>

                                    <div className="flex items-center gap-5">
                                        <img
                                            src={app.img}
                                            alt={app.title}
                                            className="w-16 h-16 rounded-2xl border border-gray-100"
                                        />

                                        <div>
                                            <p className="font-semibold text-lg">{app.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {app.company} • {app.age || "Everyone"}
                                            </p>
                                        </div>

                                        <Link
                                            to={`/app/install/${app.id}`}
                                            className="ml-auto bg-blue-600 hover:bg-blue-700 text-sm px-5 py-2 rounded-xl transition-all duration-200"
                                        >
                                            Install
                                        </Link>
                                    </div>
                                </div>

                                <div className="relative w-full md:w-1/2 p-10 flex justify-center items-center">
                                    <div className="text-center">
                                        <div className="relative">
                                            <div className="w-40 h-72 mx-auto rounded-[2rem] border border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                                <div className="text-green-600 text-5xl font-bold">
                                                    {app.percentage || "85%"}
                                                </div>
                                                <div className="mt-6">
                                                    <div className="relative w-36 h-5 rounded-full overflow-hidden mx-auto">
                                                        <div
                                                            className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500"
                                                            style={{ width: app.percentage || "85%" }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>


            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <strong className="text-[25px] block mb-5">Top charts</strong>

                <div className="flex flex-wrap gap-3 justify-center sm:justify-start mb-6">
                    {devices.map((device) => (
                        <button
                            key={device.id}
                            onClick={() => setActive(device.name)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm sm:text-base transition-all duration-300 
          ${active === device.name
                                    ? "bg-green-100 text-green-700 border-green-500 shadow-sm"
                                    : "text-gray-600 border-gray-300 hover:border-green-400 hover:text-green-600"}
        `}
                        >
                            {device.name}
                        </button>
                    ))}
                </div>

                <div className="block md:hidden">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        spaceBetween={20}
                        slidesPerView={1}
                        className="pb-10"
                    >
                        {slides.map((group, pageIndex) => (
                            <SwiperSlide key={pageIndex}>
                                <div className="grid grid-cols-1 gap-4">
                                    {group.map((app, index) => (
                                        <div
                                            key={app.id}
                                            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all duration-300"
                                        >
                                            <span className="text-lg font-bold text-gray-700 w-6">
                                                {pageIndex * 9 + index + 1}
                                            </span>
                                            <img
                                                src={app.img}
                                                alt={app.name}
                                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                                            />
                                            <div className="flex flex-col">
                                                <h3 className="font-semibold text-gray-800">{app.name}</h3>
                                                <p className="text-xs text-gray-500">{app.category}</p>
                                                <span className="text-sm text-yellow-600 font-medium">
                                                    ⭐ {app.rating}
                                                </span>
                                            </div>
                                            <div className="ml-auto">
                                                <Link
                                                    to={`/instal/${app.id}`}
                                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-sm px-6 py-2 rounded-2xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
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
                </div>

                <div className="hidden md:grid grid-cols-3 gap-6 mt-[30px]">
                    {slides.flat().map((app, index) => (
                        <div
                            key={app.id}
                            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all duration-300"
                        >
                            <span className="text-lg font-bold text-gray-700 w-6">{index + 1}</span>
                            <img
                                src={app.img}
                                alt={app.name}
                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                            />
                            <div className="flex flex-col">
                                <h3 className="font-semibold text-gray-800">{app.name}</h3>
                                <p className="text-xs text-gray-500">{app.category}</p>
                                <span className="text-sm text-yellow-600 font-medium">
                                    ⭐ {app.rating}
                                </span>
                            </div>
                            <div className="ml-auto">
                                <Link
                                    to={`/instal/${app.id}`}
                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-sm px-6 py-2 rounded-2xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                >
                                    Install
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>


            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <strong className="text-[25px] block mb-5">Top Games</strong>

                <Swiper
                    spaceBetween={25}
                    loop={true}
                    navigation
                    pagination={{ clickable: true }}
                    modules={[Navigation, Pagination]}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 1.5 },
                        1024: { slidesPerView: 2.5 },
                    }}
                    className="pb-10"
                >
                    {games.map((game) => (
                        <SwiperSlide key={game.id}>
                            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transform hover:scale-[1.03] transition-all duration-500 relative group bg-white">

                                <div className="relative w-full h-[350px] sm:h-[400px]">
                                    <img
                                        src={game.imgMain}
                                        alt={game.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs sm:text-sm font-semibold rounded-tl-xl rounded-br-xl px-4 py-1 shadow-md">
                                        Ends on {game.endsOn}
                                    </div>

                                    <div className="absolute bottom-24 left-6 text-white drop-shadow-lg">
                                        <p className="text-xl sm:text-2xl font-bold">{game.title}</p>
                                    </div>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between backdrop-blur-md bg-white/70 p-4 sm:p-5 rounded-t-2xl">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <img
                                            src={game.imgIcon}
                                            alt={`${game.name} icon`}
                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-gray-200 shadow-sm"
                                        />
                                        <div>
                                            <p className="text-base sm:text-lg font-semibold text-gray-800">{game.name}</p>
                                            <p className="text-xs sm:text-sm text-gray-500">{game.company}</p>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/install/${game.id}`}
                                        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-2xl h-[38px] sm:h-[42px] px-5 sm:px-6 flex items-center justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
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

