import React from "react";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import { useTranslation } from "react-i18next"; // ✅ Import i18next hook

const Footer = () => {
  const { t } = useTranslation(); // ✅ Get translation function

  return (
    <footer className="bg-gradient-to-r from-[#f0f9ff] to-[#e0f2fe] text-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold text-gray-900">{t("footer.companyName")}</h2>
          <p className="text-sm mt-2 text-gray-700">{t("footer.companyDescription")}</p>
        </div>

        {/* Navigation Links */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{t("footer.quickLinks")}</h2>
          <ul className="mt-3 space-y-2">
            <li><a href="/jobs" className="hover:text-blue-500 transition">{t("footer.browseJobs")}</a></li>
            <li><a href="/about" className="hover:text-blue-500 transition">{t("footer.aboutUs")}</a></li>
            <li><a href="/contact" className="hover:text-blue-500 transition">{t("footer.contact")}</a></li>
            <li><a href="/faq" className="hover:text-blue-500 transition">{t("footer.faq")}</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{t("footer.followUs")}</h2>
          <div className="flex justify-center md:justify-start space-x-4 mt-3">
            <a href="#" className="hover:text-blue-500 transition transform hover:scale-110"><Facebook /></a>
            <a href="#" className="hover:text-blue-500 transition transform hover:scale-110"><Twitter /></a>
            <a href="#" className="hover:text-blue-500 transition transform hover:scale-110"><Linkedin /></a>
            <a href="mailto:support@jobportal.com" className="hover:text-blue-500 transition transform hover:scale-110"><Mail /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-300 mt-6 pt-4 text-center text-sm text-gray-700">
        © {new Date().getFullYear()} <span className="font-semibold text-gray-900">{t("footer.companyName")}</span>. {t("footer.rightsReserved")}
      </div>
    </footer>
  );
};

export default Footer;
