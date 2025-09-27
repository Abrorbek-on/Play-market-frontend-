import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Mail, Lock } from "lucide-react";

export default function LoginForm() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const { data } = await axios.post("http://localhost:5000/auth/login", {
                email: formData.email,
                password: formData.password,
            });

            if (data?.accessToken) {
                localStorage.setItem("token", data.accessToken);
                localStorage.setItem("refreshToken", data.refreshToken);

                if (data.user) {
                    localStorage.setItem("user", JSON.stringify(data.user));
                }

                navigate("/");
            } else {
                navigate("/register");
            }
        } catch (err) {
            setError("Login yoki parol xato!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200">
                
                <div className="p-6 flex items-center gap-3 border-b">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600 text-2xl font-bold">
                        ▶
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Google Play</h2>
                        <p className="text-sm text-gray-500">Hisobingizga kiring</p>
                    </div>
                </div>

                <div className="p-6">
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <Mail size={16} /> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="siz@example.com"
                                className="mt-2 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <Lock size={16} /> Parol
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Parol kiriting"
                                className="mt-2 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                                required
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={formData.remember}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-green-600"
                                />
                                Remember me
                            </label>
                            <a href="#" className="text-green-600 hover:underline">
                                Forgot?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center items-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold shadow-md transition disabled:opacity-50"
                        >
                            {loading ? "Yuklanmoqda..." : "Login"}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm">
                        <span>Hisobingiz yo‘qmi? </span>
                        <Link
                            to="/register"
                            className="text-green-600 hover:underline font-medium"
                        >
                            Ro‘yxatdan o‘tish
                        </Link>
                    </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 border-t text-sm text-gray-600 text-center">
                    <span className="font-medium">Google Play</span> — Apps, Games, Books & More
                </div>
            </div>
        </div>
    );
}
