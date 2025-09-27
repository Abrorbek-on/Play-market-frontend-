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

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 shadow-md relative transition-colors">
            <div className="w-[150px]">
                <Link to="/">
                    <img src="/assets/googleplay.png" alt="google play" />
                </Link>
            </div>

            <ul className="hidden md:flex space-x-8 text-gray-700 dark:text-gray-200 font-medium text-lg">
                <li>
                    <Link to="/ " className="hover:text-green-600 cursor-pointer">
                        {t("navbar.games")}
                    </Link>
                </li>
                <li>
                    <Link to="/app" className="hover:text-green-600 cursor-pointer">
                        {t("navbar.apps")}
                    </Link>
                </li>
                <li>
                    <Link to="/books" className="hover:text-green-600 cursor-pointer">
                        {t("navbar.books")}
                    </Link>
                </li>
                <li>
                    <Link to="/kids" className="hover:text-green-600 cursor-pointer">
                        {t("navbar.kids")}
                    </Link>
                </li>
            </ul>

            <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-200">
                <SearchIcon className="h-6 w-6 hover:text-green-600 cursor-pointer" />
                <AccountCircleIcon className="h-6 w-6 hover:text-green-600 cursor-pointer" />

                <div className="flex gap-2">
                    <button onClick={() => changeLanguage("uz")}>🇺🇿</button>
                    <button onClick={() => changeLanguage("en")}>🇬🇧</button>
                </div>

                <button
                    onClick={() => setMode(mode === "light" ? "dark" : "light")}
                    className="focus:outline-none"
                >
                    {mode === "light" ? (
                        <DarkModeIcon className="h-6 w-6 cursor-pointer hover:text-yellow-500" />
                    ) : (
                        <LightModeIcon className="h-6 w-6 cursor-pointer hover:text-blue-400" />
                    )}
                </button>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden focus:outline-none"
                >
                    {menuOpen ? (
                        <CloseIcon className="h-7 w-7" />
                    ) : (
                        <MenuIcon className="h-7 w-7" />
                    )}
                </button>
            </div>

            {menuOpen && (
                <div className="absolute top-[70px] left-0 w-full bg-white dark:bg-gray-900 shadow-md md:hidden z-50 transition-colors">
                    <ul className="flex flex-col items-center space-y-4 py-6 text-gray-700 dark:text-gray-200 font-medium text-lg">
                        <li>
                            <Link to="/games" onClick={() => setMenuOpen(false)} className="hover:text-green-600">
                                {t("navbar.games")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/apps" onClick={() => setMenuOpen(false)} className="hover:text-green-600">
                                {t("navbar.apps")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/books" onClick={() => setMenuOpen(false)} className="hover:text-green-600">
                                {t("navbar.books")}
                            </Link>
                        </li>
                        <li>
                            <Link to="/kids" onClick={() => setMenuOpen(false)} className="hover:text-green-600">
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
