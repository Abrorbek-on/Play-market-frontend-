import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, KeyRound } from "lucide-react";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        otp: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const res = await fetch("http://localhost:5000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    otp: Number(formData.otp)
                })
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message || "Ro‘yxatdan o‘tishda xatolik!");

            setSuccess("✅ Ro‘yxatdan o‘tish muvaffaqiyatli!");
            setTimeout(() => navigate("/login"), 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                {/* HEADER */}
                <div className="p-6 border-b bg-gradient-to-r from-green-400 to-blue-500 text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">
                            📱
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Ro‘yxatdan o‘tish</h2>
                            <p className="text-sm opacity-90">Yangi hisob yarating</p>
                        </div>
                    </div>
                </div>

                {/* BODY */}
                <div className="p-6">
                    {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</div>}
                    {success && <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg">{success}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Full name */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <User size={16} /> To‘liq ism
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Ismingizni kiriting"
                                className="mt-1 w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <Mail size={16} /> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="siz@example.com"
                                className="mt-1 w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <Lock size={16} /> Parol
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Parol kiriting"
                                className="mt-1 w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        {/* OTP */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <KeyRound size={16} /> OTP kod
                            </label>
                            <input
                                type="text"
                                name="otp"
                                value={formData.otp}
                                onChange={handleChange}
                                placeholder="123456"
                                className="mt-1 w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white py-2 rounded-lg font-semibold shadow-md transition disabled:opacity-50"
                        >
                            {loading ? "⏳ Yuklanmoqda..." : "🚀 Ro‘yxatdan o‘tish"}
                        </button>
                    </form>

                    <div className="mt-4 text-center text-sm">
                        <Link to="/login" className="text-green-600 hover:underline font-medium">
                            Hisobingiz bormi? Kirish
                        </Link>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 text-xs text-gray-500 text-center">
                    <span className="font-medium">📲 Mobil ilova</span> — Google Play uslubida
                </div>
            </div>
        </div>
    );
}

export default Register;
