import React from "react";
import { Users, UserPlus, BookOpen, ExternalLink } from "lucide-react";

const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="w-full flex justify-center px-4 mt-8">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6 text-white">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <img
            src={user.avatar_url}
            alt={user.login}
            className="w-28 h-28 rounded-full border-4 border-white/20 shadow-md"
          />

          {/* User Info */}
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-semibold">{user.name || "No Name"}</h2>
            <p className="text-gray-300">@{user.login}</p>
            <p className="mt-2 text-gray-200 text-sm max-w-md">
              {user.bio || "No bio available"}
            </p>

            {/* Profile Link */}
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-blue-400 hover:text-blue-500 transition"
            >
              View Profile <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {/* Followers */}
          <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg">
            <Users size={20} />
            <div>
              <p className="text-lg font-semibold">{user.followers}</p>
              <p className="text-sm text-gray-300">Followers</p>
            </div>
          </div>

          {/* Following */}
          <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg">
            <UserPlus size={20} />
            <div>
              <p className="text-lg font-semibold">{user.following}</p>
              <p className="text-sm text-gray-300">Following</p>
            </div>
          </div>

          {/* Repos */}
          <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg col-span-2 sm:col-span-1">
            <BookOpen size={20} />
            <div>
              <p className="text-lg font-semibold">{user.public_repos}</p>
              <p className="text-sm text-gray-300">Repositories</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
