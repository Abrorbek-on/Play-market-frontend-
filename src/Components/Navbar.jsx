import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md relative">
      <div className="w-[150px]">
        <img src="/assets/googleplay.png" alt="google play" />
      </div>

      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium text-lg">
        <li className="hover:text-green-600 cursor-pointer">{t("navbar.games")}</li>
        <li className="hover:text-green-600 cursor-pointer">{t("navbar.apps")}</li>
        <li className="hover:text-green-600 cursor-pointer">{t("navbar.books")}</li>
        <li className="hover:text-green-600 cursor-pointer">{t("navbar.kids")}</li>
      </ul>

      <div className="flex items-center space-x-4 text-gray-700">
        <SearchIcon className="h-6 w-6 hover:text-green-600 cursor-pointer" />
        <AccountCircleIcon className="h-6 w-6 hover:text-green-600 cursor-pointer" />

        <div className="flex gap-2">
          <button onClick={() => changeLanguage("uz")}>🇺🇿</button>
          <button onClick={() => changeLanguage("en")}>🇬🇧</button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          {menuOpen ? (
            <CloseIcon className="h-7 w-7 text-gray-700" />
          ) : (
            <MenuIcon className="h-7 w-7 text-gray-700" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-white shadow-md md:hidden z-50">
          <ul className="flex flex-col items-center space-y-4 py-6 text-gray-700 font-medium text-lg">
            <li className="hover:text-green-600 cursor-pointer">{t("navbar.games")}</li>
            <li className="hover:text-green-600 cursor-pointer">{t("navbar.apps")}</li>
            <li className="hover:text-green-600 cursor-pointer">{t("navbar.books")}</li>
            <li className="hover:text-green-600 cursor-pointer">{t("navbar.kids")}</li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
