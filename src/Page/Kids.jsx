import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useNavigate } from "react-router-dom";

function Kids() {
    const [active, setActive] = useState("ALL");
    const [appsData, setAppsData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/kids-games")
            .then(res => {
                if (!res.ok) throw new Error("Network response was not ok");
                return res.json();
            })
            .then(data => {
                setAppsData(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filters = [
        { id: "ALL", label: "All ages up to 12" },
        { id: "UP_TO_5", label: "Ages up to 5" },
        { id: "FROM_6_TO_8", label: "Ages 6-8" },
        { id: "FROM_9_TO_12", label: "Ages 9-12" },
    ];

    const filteredApps = active === "ALL"
        ? appsData
        : appsData.filter(app => app.ageGroup === active);

    return (
        <>
            <Navbar />

            <div>
                <video
                    className="w-full max-h-[500px] object-cover"
                    src="assets/Screencast from 2025-10-01 16-02-06.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                ></video>
            </div>

            <section
                onClick={() => navigate("/kids/install")}
                className="max-w-[1400px] m-auto px-4 cursor-pointer"
            >
                <div className="text-center text-[30px] mt-6">
                    <strong>Teacher Approved apps & games</strong>
                </div>

                <div
                    className="flex flex-wrap gap-3 justify-center mt-[20px]"
                    onClick={(e) => e.stopPropagation()}
                >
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

                <div
                    className="bg-[#11485a] text-white rounded-2xl max-w-[1400px] mx-auto mt-12 
               p-6 sm:p-10 flex flex-col md:flex-row justify-between items-center 
               transition-all duration-300 hover:bg-[#0d3a49] cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate("/kids/standup");
                    }}
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-[26px] sm:text-[34px] md:text-[40px] font-bold leading-tight">
                            Stand Up to Bullying
                        </h2>
                        <p className="mt-3 text-[18px] sm:text-[22px] md:text-[28px] opacity-90">
                            Celebrate empathy & courage
                        </p>
                    </div>

                    <div className="text-center md:text-right font-bold text-[40px] sm:text-[60px] md:text-[80px] 
                    leading-tight mt-6 md:mt-0">
                        ACT{" "}
                        <span className="bg-white text-[#11485a] px-2 py-1 rounded ml-2 inline-block">
                            TO
                        </span>
                        <br />
                        <span className="block">CHANGE</span>
                    </div>
                </div>


                <h2 className="text-[28px] font-bold mb-6 mt-10">New & updated</h2>

                {loading ? (
                    <p className="text-center text-gray-500">Loading...</p>
                ) : error ? (
                    <p className="text-center text-red-500">{error}</p>
                ) : filteredApps.length === 0 ? (
                    <p className="text-center text-gray-500">No apps found</p>
                ) : (
                    <div
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {filteredApps.map((app) => (
                            <div
                                key={app.id}
                                className="text-center cursor-pointer hover:scale-105 transition"
                                onClick={() => navigate(`/kids/install/${app.id}`)}
                            >
                                <img
                                    src={app.img}
                                    alt={app.title}
                                    className="w-[130px] h-[120px] rounded-xl mx-auto object-cover"
                                />
                                <p className="mt-2 text-[16px] font-medium">{app.title}</p>
                                <p className="text-sm text-gray-600">{app.rating} ★</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <Footer />
        </>
    );
}

export default Kids;
