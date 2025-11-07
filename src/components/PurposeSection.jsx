import React from "react";

const features = [
    {
        icon: "🟣", // Replace with your actual icon component or image
        title: "Built for impact",
        description:
            "We identify and nurture a truly diverse team of designers, developers and marketers",
    },
    {
        icon: "🔴", // Replace with your actual icon component or image
        title: "In sync with you",
        description:
            "We work the way you do by adapting to your workflows and rhythm we aim to blend in for a seamless.",
    },
];

const PurposeSection = () => {
    return (
        <section
            id="about"
            className="w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* heading text */}
                    <div className="">
                        <p className="text-sm font-medium text-purple-600 mb-2">
                            ACHIEVE MORE
                        </p>

                        <h2 className="text-3xl md:w-4/5 w-full md:text-4xl font-bold text-gray-900">
                            Purpose of a convoy is to keep your team
                        </h2>
                    </div>

                    {/* bullet points */}
                    <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 justify-between gap-8">
                        {features.map((feature, i) => (
                            <div key={i} className="flex  space-x-4">
                                <div className="w-12 h-12 flex items-center justify-start rounded-lg">
                                    {feature.icon}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PurposeSection;
