import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorScheme } from "@mui/material/styles";
import { Link } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { t, i18n } = useTranslation();
    const { mode, setMode } = useColorScheme();

    const changeLanguage = (lang) => i18n.changeLanguage(lang);

    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 shadow-md relative transition-colors duration-300">
            <div className="w-[150px]">
                <Link to="/">
                    <img src="/assets/googleplay.png" alt="google play" />
                </Link>
            </div>

            <ul className="hidden md:flex space-x-8 text-gray-700 dark:text-gray-200 font-medium text-lg transition-colors duration-300">
                <li>
                    <Link to="/" className="hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                        {t("navbar.games")}
                    </Link>
                </li>
                <li>
                    <Link to="/app" className="hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                        {t("navbar.apps")}
                    </Link>
                </li>
                <li>
                    <Link to="/books" className="hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                        {t("navbar.books")}
                    </Link>
                </li>
                <li>
                    <Link to="/kids" className="hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                        {t("navbar.kids")}
                    </Link>
                </li>
            </ul>

            <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-200 transition-colors duration-300">
                <SearchIcon className="h-6 w-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer transition-colors duration-300" />
                <AccountCircleIcon className="h-6 w-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer transition-colors duration-300" />

                <div className="flex gap-2">
                    <button onClick={() => changeLanguage("uz")}>🇺🇿</button>
                    <button onClick={() => changeLanguage("en")}>🇬🇧</button>
                </div>

                <button
                    onClick={() => setMode(mode === "light" ? "dark" : "light")}
                    className="focus:outline-none"
                >
                    {mode === "light" ? (
                        <DarkModeIcon className="h-6 w-6 cursor-pointer hover:text-yellow-500 transition-colors duration-300" />
                    ) : (
                        <LightModeIcon className="h-6 w-6 cursor-pointer hover:text-blue-400 transition-colors duration-300" />
                    )}
                </button>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden focus:outline-none"
                >
                    {menuOpen ? (
                        <CloseIcon className="h-7 w-7 transition-transform duration-300" />
                    ) : (
                        <MenuIcon className="h-7 w-7 transition-transform duration-300" />
                    )}
                </button>
            </div>

            {menuOpen && (
                <div className="absolute top-[70px] left-0 w-full bg-white dark:bg-gray-900 shadow-md md:hidden z-50 transition-colors duration-300">
                    <ul className="flex flex-col items-center space-y-4 py-6 text-gray-700 dark:text-gray-200 font-medium text-lg transition-colors duration-300">
                        <li>
                            <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-green-600 dark:hover:text-green-400">
                                {t("navbar.games")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/app" onClick={() => setMenuOpen(false)} className="hover:text-green-600 dark:hover:text-green-400">
                                {t("navbar.apps")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/books" onClick={() => setMenuOpen(false)} className="hover:text-green-600 dark:hover:text-green-400">
                                {t("navbar.books")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/kids" onClick={() => setMenuOpen(false)} className="hover:text-green-600 dark:hover:text-green-400">
                                {t("navbar.kids")}
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
