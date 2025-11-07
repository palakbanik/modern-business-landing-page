import React from "react";

const BlueButton = ({ text }) => {
    return (
        <button className="w-full bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 text-sm font-medium transition-all hover:shadow-lg hover:shadow-blue-100 cursor-pointer">
            {text}
        </button>
    );
};

export default BlueButton;
