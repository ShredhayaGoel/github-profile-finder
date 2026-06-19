import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ username, setUsername, handleSearch }) => {
  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log("Searching for:", username);
      handleSearch();
    }
  };

  // Handle button click
  const onSearchClick = () => {
    console.log("Searching for:", username);
    handleSearch();
  };

  return (
    <div className="w-full flex justify-center px-4">
      <div className="w-full max-w-2xl flex flex-col sm:flex-row items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 shadow-lg">
        {/* Input Field */}
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full flex-1 px-4 py-2 rounded-lg bg-transparent border border-gray-300/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {/* Search Button */}
        <button
          onClick={onSearchClick}
          className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition duration-200 w-full sm:w-auto"
        >
          <Search size={18} />
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
