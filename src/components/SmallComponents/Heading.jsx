import React from "react";

const Heading = ({ headingText, paraText }) => {
    return (
        <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">{headingText}</h1>
            <p className="text-gray-600">{paraText}</p>
        </div>
    );
};

export default Heading;
