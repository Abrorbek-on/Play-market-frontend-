import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function Kids() {
    const [active, setActive] = useState("ALL");
    const [appsData, setAppsData] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/kids-games")
            .then(res => res.json())
            .then(data => {
                console.log("Fetched data:", data);
                setAppsData(data);
            })
            .catch(err => console.error("Error fetching data:", err));
    }, []);

    const filters = [
        { id: "ALL", label: "All ages up to 12" },
        { id: "UP_TO_5", label: "Ages up to 5" },
        { id: "FROM_6_TO_8", label: "Ages 6-8" },
        { id: "FROM_9_TO_12", label: "Ages 9-12" },
    ];

    const filteredApps =        
        active === "ALL"
            ? appsData
            : appsData.filter(app => app.ageGroup === active);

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

            <section className="max-w-[1400px] m-auto px-4">
                <div className="text-center text-[30px] mt-6">
                    <strong>Teacher Approved apps & games</strong>
                </div>

                <div className="flex flex-wrap gap-3 justify-center mt-[20px]">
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
                        <p className="mt-2 text-[30px] opacity-90">Celebrate empathy & courage</p>
                    </div>
                    <div className="text-right font-bold text-7xl leading-tight">
                        ACT{" "}
                        <span className="bg-white text-[#11485a] px-2 py-0.5 rounded ml-2">TO</span>
                        <br />CHANGE
                    </div>
                </div>

                <h2 className="text-[28px] font-bold mb-6 mt-10">New & updated</h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-6">
                    {filteredApps.map((app, index) => (
                        <div key={index} className="text-center">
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
            </section>

            <Footer />
        </>
    );
}

export default Kids;
