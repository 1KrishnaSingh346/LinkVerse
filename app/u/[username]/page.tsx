"use client";

import { useProfile } from "@/hooks/useProfile";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { Loader2, AlertCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import { getSocial } from "@/constants/social";

export default function PublicProfile() {
  const params = useParams();
  const username = params.username as string;

  const { profileData, loading, error } = useProfile(username);
  const { data: session } = useSession();

const isLoggedIn = !!session;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 size={32} className="animate-spin text-blue-600" />
      </div>
    );
  }
  if (error || !profileData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <AlertCircle size={40} className="text-red-500 mb-3" />
        <h1 className="text-lg font-bold text-slate-900 mb-1">
          Profile not found
        </h1>
        <p className="text-slate-500 text-sm mb-5">
          This profile doesn't exist.
        </p>

        <Link
          href="/"
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Go Home
        </Link>
      </div>
    );
  }

  const { user, links } = profileData;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center px-4 py-12">

      {/* 👤 PROFILE */}
      <div className="flex flex-col items-center mb-8 text-center">
        <div className="w-20 h-20 rounded-full border-2 border-blue-600 bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700 overflow-hidden">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          ) : (
            user.name?.charAt(0).toUpperCase()
          )}
        </div>

        <h1 className="text-xl font-bold text-slate-900 mt-3">
          {user.name}
        </h1>
        <p className="text-sm md:text-base text-blue-700">@{user.username}</p>
      </div>
      {/* 🔗 LINKS */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        {links.length === 0 ? (
          <p className="text-center text-gray-700 text-sm font-black">
            No links yet.
          </p>
        ) : (
          links.map((link: any) => {
            const social = getSocial(link.url);
            const Icon = social.icon;
            return (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-400 rounded-xl text-slate-900 text-sm font-medium hover:border-blue-500 hover:shadow-md hover:-translate-y-[1px] transition"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: social.bg }}
                >
                  <Icon size={16} color={social.color} />
                </div>
                <span className="flex-1 truncate">
                  {link.title}
                </span>
                <ExternalLink size={14} className="text-gray-500" />
              </a>
            );
          })
        )}
      </div>
      
      {!isLoggedIn && (
        <div className="mt-12 w-full max-w-sm relative">

          <div className="absolute -top-2 -left-2 w-full h-full bg-yellow-300 border-2 border-black rounded-xl -z-10"></div>
          <div className="bg-white border-2 border-black rounded-xl p-6 text-center shadow-[6px_6px_0px_0px_black]">
            <p className="text-xs font-bold text-gray-500 uppercase mb-2">
              Your digital identity
            </p>
            <h2 className="text-lg font-black italic mb-3">
              Create your <span className="text-black">LinkVerse</span>
            </h2>

            <p className="text-sm text-gray-600 mb-5">
              One powerful link for everything you share.
            </p>
            <Link
              href="/register"
              className="block w-full py-3 bg-blue-600 text-white font-bold border-2 border-black rounded-lg shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
            >
              Get yours free
            </Link>
          </div>
        </div>
      )}

    <div className="mt-10 text-center">
        <p className="text-xs text-gray-400 font-semibold uppercase">
            Powered by
        </p>

        <Link
            href="/"
            className="text-xl font-black italic text-black hover:text-blue-800 transition"
        >
            LinkVerse
        </Link>
    </div>
    </div>
  );
}