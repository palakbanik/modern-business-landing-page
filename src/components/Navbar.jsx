import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import BlueButton from "./SmallComponents/BlueButton";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");

    const navLinks = [
        { id: 1, href: "#home", label: "Home" },
        { id: 2, href: "#about", label: "About" },
        { id: 3, href: "#service", label: "Service" },
        { id: 4, href: "#testimonials", label: "Testimonials" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm">
            <div className="w-full mx-auto container flex items-center justify-between px-4 sm:px-6 lg:px-6 h-16 md:h-20">
                {/* logo */}
                <div className="flex items-center gap-1 cursor-pointer">
                    <div className="w-4 h-4 bg-blue-600 rounded-full opacity-70 hover:opacity-100 transition-opacity"></div>
                    <div className="w-4 h-4 bg-pink-600 rounded-full -ml-2 opacity-100 hover:opacity-75 transition-opacity"></div>
                </div>

                {/* mobile menu */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-2"
                >
                    {isMenuOpen ? (
                        <HiX className="size-6" />
                    ) : (
                        <HiMenu className="size-6" />
                    )}
                </button>

                {/* desktop navigation */}
                <ul className="hidden md:flex items-center gap-10">
                    {navLinks.map((item, i) => (
                        <li
                            key={i}
                            onClick={() => setActiveLink(item.href)}
                            className={`text-sm font-medium relative after:absolute after:-bottom-0.5 after:right-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all after:rounded-sm ${
                                activeLink === item.href
                                    ? "text-blue-600 after:w-full"
                                    : "text-gray-600 hover:text-gray-900"
                            }`}
                        >
                            <a key={item.id} href={item.href}>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* get in touch btn */}
                <a href="#newsletter" className="hidden md:block">
                    <BlueButton text={"Get in touch"} />
                </a>
            </div>

            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4">
                    <ul className="container mx-auto px-6 space-y-3">
                        {navLinks.map((item, i) => (
                            <li
                                key={i}
                                className={`text-sm font-medium py-2 ${
                                    activeLink === item.href
                                        ? "text-blue-600"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                                onClick={() => {
                                    setActiveLink(item.href);
                                    setIsMenuOpen(false);
                                }}
                            >
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}

                        <a href="/" className="">
                            <BlueButton text={"Get in touch"} />
                        </a>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
