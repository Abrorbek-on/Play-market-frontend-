"use client";

import React, { useState, useEffect } from "react";
import { Mail, Send as SendIcon, ListChecks } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SendPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [type, setType] = useState("REGISTER");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [payload, setPayload] = useState(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return setMessage("Iltimos, emailni kiriting.");
    if (!type) return setMessage("Iltimos, tasdiqlash turini tanlang.");
    setPayload({ email, type });
  }

  useEffect(() => {
    if (!payload) return;

    async function sendOTP() {
      try {
        setLoading(true);
        setMessage("");
        const res = await fetch("http://localhost:5000/verifications/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Xatolik yuz berdi");
        setMessage(`✅ ${data.message || "OTP yuborildi"} — elektron pochtangizni tekshiring.`);
        setSent(true);
      } catch (err) {
        setMessage(`❌ Xatolik: ${err.message}`);
        setSent(false);
      } finally {
        setLoading(false);
        setPayload(null);
      }
    }

    sendOTP();
  }, [payload]);

  function handleVerifyNavigate() {
    navigate("/verify", { state: { email, type } });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* HEADER */}
        <div className="p-6 border-b bg-gradient-to-r from-green-400 to-blue-500 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">
              ✉️
            </div>
            <div>
              <h2 className="text-xl font-bold">OTP Yuborish</h2>
              <p className="text-sm opacity-90">Email orqali tasdiqlash kodi olasiz</p>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Mail size={16} /> Elektron pochta
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="siz@example.com"
                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <ListChecks size={16} /> Tasdiqlash turi
              </span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="REGISTER">REGISTER</option>
                <option value="RESET_PASSWORD">RESET_PASSWORD</option>
                <option value="RESET_EMAIL">RESET_EMAIL</option>
              </select>
            </label>

            <div className="flex items-center justify-between gap-3">
              {!sent && (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-semibold shadow-md transition disabled:opacity-50"
                >
                  <SendIcon size={16} />{" "}
                  <span>{loading ? "Yuborilmoqda..." : "Yuborish"}</span>
                </button>
              )}

              {sent && (
                <button
                  type="button"
                  onClick={handleVerifyNavigate}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-md transition"
                >
                  Tasdiqlashga o'tish
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setEmail("");
                  setType("REGISTER");
                  setMessage("");
                  setSent(false);
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 transition"
              >
                Tozalash
              </button>
            </div>
          </form>

          {message && (
            <div className="mt-5 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm shadow-sm">
              {message}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 text-xs text-gray-500 text-center">
          <span className="font-medium">📲 Mobil ilova</span> — Google Play uslubida
        </div>
      </div>
    </div>
  );
}
