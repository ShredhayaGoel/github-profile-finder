import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import Loading from "./components/Loading";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const cleanedUsername = username.trim();

    //  Empty input check
    if (!cleanedUsername) {
      setError("Please enter a username");
      setUser(null);
      return;
    }

    // Space validation
    if (cleanedUsername.includes(" ")) {
      setError("GitHub usernames cannot contain spaces");
      setUser(null);
      return;
    }

    console.log("Searching for:", cleanedUsername);

    try {
      setLoading(true);
      setError("");
      setUser(null);

      const res = await fetch(
        `https://api.github.com/users/${cleanedUsername}`,
      );
      const data = await res.json();

      if (res.status !== 200) {
        throw new Error("User not found");
      }

      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
        GitHub Profile Finder
      </h1>

      {/* Search Bar */}
      <SearchBar
        username={username}
        setUsername={setUsername}
        handleSearch={handleSearch}
      />

      {/* Loading */}
      {loading && <Loading />}

      {/* Error */}
      {error && (
        <p className="mt-6 text-red-400 text-center font-medium">{error}</p>
      )}

      {/* Profile Card */}
      {user && !loading && <ProfileCard user={user} />}
    </div>
  );
};

export default App;
