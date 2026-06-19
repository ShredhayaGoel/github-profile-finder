import React from "react";

const Loading = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center px-4">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Text */}
      <p className="mt-4 text-lg sm:text-xl text-gray-200 font-medium text-center">
        Fetching GitHub Profile...
      </p>
    </div>
  );
};

export default Loading;
