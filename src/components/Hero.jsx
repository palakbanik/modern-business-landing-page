import React from "react";
import { FaStar } from "react-icons/fa";
import { FaLongArrowAltRight } from "react-icons/fa";

import heroImage from "../assets/hero-image.png";

const Hero = () => {
    return (
        <section
            id="home"
            className="container mx-auto flex flex-col md:flex-row justify-between items-center pt-44 pb-6 px-4 sm:px-6 lg:px-8"
        >
            {/* left column */}
            <div className="w-full md:w-1/2 space-y-8">
                {/* star badge */}
                <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 w-fit rounded-full hover:bg-gray-100 transition-colors group cursor-pointer">
                    <span className="text-blue-600 group-hover:text-amber-500 group-hover:scale-110 transition-transform">
                        <FaStar />
                    </span>
                    <span className="font-medium text-sm">
                        Jump start your growth
                    </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    We boost the growth for{" "}
                    <span className="text-blue-600 inline-block relative">
                        Startup to Fortune 500
                        <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-blue-200/60"></span>
                    </span>{" "}
                    Companies{" "}
                    <span className="inline-block -ml-4 animate-pulse mt-2">
                        ⏰
                    </span>
                </h1>

                <p className="text-gray-600 text-lg md:text-xl max-w-xl">
                    Get the most accurate leads, sales people training and
                    conversions, tools and more — all within the same one
                    billing.
                </p>

                <div className="flex gap-3 max-w-md">
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Email Address..."
                        className="flex-1 px-3 md:px-6 py-2 md:py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <button className="bg-blue-600 text-white px-6 md:px-8 py-2.5 md:py-4.5 rounded-xl hover:bg-blue-700 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-300">
                        <FaLongArrowAltRight />
                    </button>
                </div>
            </div>

            {/* right column */}
            <div className="w-full md:w-1/2 mt-16 md:mt-0 pl-0 md:pl-12">
                <div className="relative">
                    <img
                        src={heroImage}
                        alt="hero image"
                        className="rounded-lg z-20 relative hover:scale-[1.02] transition-transform duration-300"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
