import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated Loader */}
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-20 h-20 rounded-full border-4 border-indigo-500/20"></div>

        {/* Spinning Ring */}
        <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-transparent border-t-indigo-500 border-r-purple-500 animate-spin"></div>

        {/* Inner Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-pulse opacity-50 blur-md"></div>

        {/* Center Dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
      </div>

      {/* Loading Text */}
      <div className="mt-8 text-center">
        <p className="text-lg font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Loading Data
        </p>
        <div className="flex items-center justify-center space-x-1 mt-2">
          <span
            className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          ></span>
          <span
            className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          ></span>
          <span
            className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          ></span>
        </div>
      </div>
    </div>
  );
};

export default Loading;
