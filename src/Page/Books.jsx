import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Footer from '../Components/Footer';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

function Books() {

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
        fetch("http://localhost:5000/apps/page/book")
            .then(res => res.json())
            .then(data => setTopApps(data))
            .catch(err => console.error(err));
    }, []);

    const [booksData, setbooksData] = useState([])

    useEffect(() => {
        fetch("http://localhost:5000/books")
            .then(res => res.json())
            .then(data => setbooksData(data))
            .catch(err => console.error(err));
    }, [])


    const slides = chunkArray(topApps, 9);

    const { t } = useTranslation();

    // const apps = appsData[active] || [];
    // const filteredApps = appsData[active] || [];

    return (
        <>
            <Navbar />
            <div className=' max-w-[1400px] m-auto mt-[30px]'>
                <strong className='text-[25px]'>New release ebooks</strong>
            </div>
            <section className="max-w-[1400px] m-auto flex flex-wrap gap-4 mt-[20px]">
                {booksData.map((book, index) => (
                    <div
                        key={index}
                        className="w-[219.5px] transition-transform duration-300 ease-in-out hover:scale-105"
                    >
                        <Link to={`/books/install/${book.id}`}>
                            <div className="overflow-hidden">
                                <img
                                    src={book.img}
                                    alt={book.title}
                                    className="w-[220px] rounded-xl"
                                />
                            </div>
                        </Link>
                        <div className="mt-[15px]">
                            <span className="block text-lg font-semibold">
                                {book.title}
                            </span>
                            <div className="flex justify-between">
                                <p>{book.rating} ★</p>
                                <h1>
                                    <span className="line-through">
                                        ${book.oldPrice}
                                    </span>{" "}
                                    ${book.newPrice}
                                </h1>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <strong className="text-[25px]">Top charts</strong>

                <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-5">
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
                    className="pb-10"
                >
                    {slides.map((group, pageIndex) => (
                        <SwiperSlide key={pageIndex}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                                {group.map((app, index) => (
                                    <div
                                        key={app.id}
                                        className="flex items-center gap-3 p-4 rounded-xl shadow hover:shadow-lg transition-all duration-300"
                                    >
                                        <span className="text-lg font-bold w-6 text-gray-700">
                                            {pageIndex * 9 + index + 1}
                                        </span>

                                        <img
                                            src={app.img}
                                            alt={app.name}
                                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover"
                                        />

                                        <div className="flex flex-col flex-grow">
                                            <h3 className="font-semibold text-gray-800">{app.name}</h3>
                                            <p className="text-xs sm:text-sm text-gray-500">{app.category}</p>
                                            <span className="text-sm text-yellow-500">⭐ {app.rating}</span>
                                        </div>

                                        <div className="ml-auto">
                                            <Link
                                                to={`/instal/${app.id}`}
                                                className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 
                                               text-white rounded-2xl h-[36px] sm:h-[40px] px-4 sm:px-6 flex items-center 
                                               justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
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


            <Footer />
        </>
    )
}

export default Books