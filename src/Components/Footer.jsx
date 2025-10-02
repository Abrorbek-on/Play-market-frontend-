import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Youtube, Instagram, Github, Send } from "lucide-react";

function Footer() {
    const [active, setActive] = useState("Top free");
    const { t } = useTranslation();

    return (
        <footer className="border-t px-4 py-10 text-sm text-gray-700 mt-[50px]">
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:justify-between gap-10 mb-8">
                <div>
                    <h4 className="font-semibold mb-2">{t("footer.googlePlay")}</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">{t("footer.playPass")}</a></li>
                        <li><a href="#" className="hover:underline">{t("footer.playPoints")}</a></li>
                        <li><a href="#" className="hover:underline">{t("footer.giftCards")}</a></li>
                        <li><a href="#" className="hover:underline">{t("footer.redeem")}</a></li>
                        <li><a href="#" className="hover:underline">{t("footer.refundPolicy")}</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">{t("footer.kidsFamily")}</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">{t("footer.parentGuide")}</a></li>
                        <li><a href="#" className="hover:underline">{t("footer.familySharing")}</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-gray-200 pt-6">
                <div className="flex flex-wrap gap-4 text-gray-600">
                    <a href="#" className="hover:underline">{t("footer.terms")}</a>
                    <a href="#" className="hover:underline">{t("footer.privacy")}</a>
                    <a href="#" className="hover:underline">{t("footer.about")}</a>
                    <a href="#" className="hover:underline">{t("footer.developers")}</a>
                    <a href="#" className="hover:underline">{t("footer.store")}</a>
                    <span>{t("footer.vat")}</span>
                </div>

                <div className="flex gap-4 text-gray-600">
                    <a href="https://@abrorbekkarimov1                                      " target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
                        <Youtube size={22} />
                    </a>
                    <a href="https://t.me/ka0o9" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
                        <Send size={22} />
                    </a>
                    <a href="https://github.com/Abrorbek-on" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
                        <Github size={22} />
                    </a>
                    <a href="https://instagram.com/username" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600">
                        <Instagram size={22} />
                    </a>
                </div>

                <div className="text-gray-600">
                    {t("footer.region")}
                </div>                                                      
            </div>
        </footer>
    );
}

export default Footer;
