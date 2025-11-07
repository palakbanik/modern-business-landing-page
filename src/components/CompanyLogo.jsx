import React from "react";

import slack from "../assets/slack.png";
import amazon from "../assets/amazon.png";
import wooCommerce from "../assets/wooCommerce.png";
import meundies from "../assets/meundies.png";
import sitePoint from "../assets/sitePoint.png";

const CompanyLogo = () => {
    const logos = [slack, amazon, wooCommerce, meundies, sitePoint];
    return (
        <div className="w-full container mx-auto py-20 gap-8 flex flex-col sm:flex-row items-start sm:items-center overflow-hidden">
            <div className="w-[300px] shrink-0 px-8 text-gray-600 border-l-4 border-blue-500 bg-white py-2 text-xl sm:text-base font-semibold text-left z-10">
                Proud partner at <br /> Hubspot & Segment
            </div>

            <div className="flex whitespace-nowrap animate-marquee">
                {logos.map((logo, i) => (
                    <img
                        src={logo}
                        alt="company logo"
                        key={i}
                        className="w-36 h-8 mx-12 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
                    />
                ))}
                {logos.map((logo, i) => (
                    <img
                        src={logo}
                        alt="company logo"
                        key={`duplicate-${i}`}
                        className="w-36 h-8 mx-12 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
                    />
                ))}
            </div>
        </div>
    );
};

export default CompanyLogo;
