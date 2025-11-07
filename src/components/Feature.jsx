import React from "react";
import Heading from "./SmallComponents/Heading";

const features = [
    {
        icon: "🔍",
        title: "Find out what you need",
        description: "We present you a proposal and discuss nitty-gritty like",
    },
    {
        icon: "⚙️",
        title: "Work out the details",
        description: "Communication protocols apart from engagement models",
    },
    {
        icon: "🚀",
        title: "We get to work fast",
        description: "Protocols apart from engage models, pricing billing",
    },
];

const Feature = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-16">
            {/* heading section */}
            <Heading
                headingText={"How can we help your business?"}
                paraText={
                    "when your resell besnik, you build trust and increase"
                }
            />

            {/* feature section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                    <div key={i} className="flex flex-col items-center p-6">
                        <div
                            className="w-24 h-24 rounded-full mb-6 flex items-center justify-center"
                            style={{
                                background:
                                    i === 0
                                        ? "#F1EFF0"
                                        : i === 1
                                        ? "#FEE7E7"
                                        : "#FFF3E4",
                            }}
                        >
                            <div className="text-3xl">{feature.icon}</div>
                        </div>

                        <h3 className="text-2xl font-medium mb-3">
                            {feature.title}
                        </h3>
                        <p className="text-gray-500 text-center">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* button section */}
            <div className="text-center mt-12">
                <button className="bg-blue-600 text-white cursor-pointer px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-all relative hover:scale-110 duration-300">
                    Become a partner
                    <div className="w-full h-full rounded-full shadow-2xl backdrop-blur-2xl absolute top-0 left-0 bg-blue-600/50 -z-10"></div>
                </button>
            </div>
        </section>
    );
};

export default Feature;
