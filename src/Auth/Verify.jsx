"use client";

import React, { useState, useEffect } from "react";
import { Mail, KeyRound, ListChecks, CheckCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function VerifyPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState(location.state?.email || "");
    const [otp, setOtp] = useState("");
    const [type, setType] = useState(location.state?.type || "REGISTER");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [payload, setPayload] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();
        if (!email) return setMessage("Iltimos, emailni kiriting.");
        if (!otp) return setMessage("Iltimos, OTP kodini kiriting.");
        if (!type) return setMessage("Iltimos, tasdiqlash turini tanlang.");
        setPayload({ email, otp, type });
    }

    useEffect(() => {
        if (!payload) return;

        async function verifyOTP() {
            try {
                setLoading(true);
                setMessage("");
                const res = await fetch("http://localhost:5000/verifications/verify", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Xatolik yuz berdi");
                setMessage(`✅ ${data.message || "Tasdiq muvaffaqiyatli!"}`);
                setTimeout(() => navigate("/register"), 1500);
            } catch (err) {
                setMessage(`❌ Xatolik: ${err.message}`);
            } finally {
                setLoading(false);
                setPayload(null);
            }
        }

        verifyOTP();
    }, [payload, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-200">
                <div className="p-6 border-b border-gray-100 text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center text-3xl">
                        ▶
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">OTP Tasdiqlash</h2>
                    <p className="text-sm text-gray-500 mt-1">Email orqali yuborilgan kodni kiriting</p>
                </div>

                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <ListChecks size={16} /> Tasdiqlash turi
                            </label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="REGISTER">REGISTER</option>
                                <option value="RESET_PASSWORD">RESET_PASSWORD</option>
                                <option value="RESET_EMAIL">RESET_EMAIL</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Mail size={16} /> Elektron pochta
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="siz@example.com"
                                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <KeyRound size={16} /> OTP kod
                            </label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="123456"
                                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-green-500 tracking-widest text-center text-lg"
                            />
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold shadow-sm transition disabled:opacity-50"
                            >
                                <CheckCircle size={16} />
                                <span>{loading ? "Tekshirilmoqda..." : "Tasdiqlash"}</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => { setEmail(""); setOtp(""); setType("REGISTER"); setMessage(""); }}
                                className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                Tozalash
                            </button>
                        </div>
                    </form>

                    {message && (
                        <div className={`mt-5 p-3 rounded-lg text-sm shadow-sm 
                            ${message.startsWith("✅")
                                ? "bg-green-50 border border-green-200 text-green-800"
                                : "bg-red-50 border border-red-200 text-red-700"}`}>
                            {message}
                        </div>
                    )}
                </div>


            </div>
        </div>
    );
}
