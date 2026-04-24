"use client";

import { useAuth } from "@/hooks/useAuth";
import { useLinks } from "@/hooks/useLinks";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import {
  Plus,
  Trash2,
  Loader2,
  ExternalLink,
  Copy,
  Share2,
  Check,
} from "lucide-react";
import { getSocial } from "@/constants/social";

export default function Dashboard() {
  const { user } = useAuth();
  const { links, loading, addLink, deleteLink } = useLinks();

  const [newLink, setNewLink] = useState({ title: "", url: "" });
  const [isAdding, setIsAdding] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const publicUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/u/${user?.username}`
      : "";

  // ADD LINK
  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    const res = await addLink(newLink.title, newLink.url);
    if (res?.success) {
      setNewLink({ title: "", url: "" });
    }
    setIsAdding(false);
  };

  // CONFIRM DELETE
  const confirmDelete = async () => {
    if (!deleteId) return;
    await deleteLink(deleteId);
    setDeleteId(null);
  };

  // COPY
  const handleCopy = async () => {
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // SHARE
  const handleShare = async () => {
    const data = {
      title: "My LinkVerse",
      text: "Check out my profile",
      url: publicUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {}
    } else {
      handleCopy();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl text-blue-600 font-black italic">
            Dashboard
          </h1>
          <p className="text-sm text-gray-600">
            Manage your links and profile
          </p>
        </div>

        <div className="bg-white border-2 border-black rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-center shadow-[4px_4px_0px_0px_black] mb-8">

          <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-black flex items-center justify-center font-bold text-blue-700">
            {user?.name?.charAt(0)}
          </div>

          <div>
            <p className="font-semibold text-black">{user?.name}</p>
            <p className="text-sm text-gray-500">@{user?.username}</p>
          </div>

          <div className="flex gap-2 sm:ml-auto">

            <a
              href={`/u/${user?.username}`}
              target="_blank"
              className="p-2 border-2 border-black rounded-md bg-white text-black hover:bg-blue-800 hover:text-white transition"
            >
              <ExternalLink size={16} />
            </a>

            <button
              onClick={handleCopy}
              className="p-2 border-2 border-black rounded-md bg-white text-black hover:bg-blue-800 hover:text-white transition"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>

            <button
              onClick={handleShare}
              className="p-2 border-2 border-black rounded-md bg-white text-black hover:bg-blue-800 hover:text-white transition"
            >
              <Share2 size={16} />
            </button>

          </div>
        </div>

        <form
          onSubmit={handleAddLink}
          className="bg-white border-2 border-black rounded-xl p-5 space-y-4 shadow-[4px_4px_0px_0px_black] mb-8"
        >
          <p className="font-bold text-sm text-black">Add New Link</p>

          <input
            type="text"
            placeholder="e.g. Portfolio"
            value={newLink.title}
            onChange={(e) =>
              setNewLink({ ...newLink, title: e.target.value })
            }
            className="w-full border-2 border-black rounded-lg px-3 py-2 text-sm text-black placeholder:text-gray-400 outline-none"
            required
          />

          <input
            type="text"
            placeholder="https://yourlink.com"
            value={newLink.url}
            onChange={(e) =>
              setNewLink({ ...newLink, url: e.target.value })
            }
            className="w-full border-2 border-black rounded-lg px-3 py-2 text-sm text-black placeholder:text-gray-400 outline-none"
            required
          />

          <button
            disabled={isAdding}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg text-sm font-bold border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition"
          >
            {isAdding ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Plus size={16} />
            )}
            Add Link
          </button>
        </form>

        <div className="space-y-3">
          <p className="font-bold text-sm text-black mb-2">Your Links</p>

          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-blue-600" />
            </div>
          ) : links.length === 0 ? (
            <p className="text-sm text-gray-500">
              No links added yet.
            </p>
          ) : (
            links.map((link) => {
              const social = getSocial(link.url);
              const Icon = social.icon;

              return (
                <div
                  key={link._id}
                  className="bg-white border-2 border-black rounded-lg px-4 py-3 flex justify-between items-center shadow-[3px_3px_0px_0px_black]"
                >
                  <div className="flex items-center gap-3 min-w-0">

                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: social.bg }}
                    >
                      <Icon size={16} color={social.color} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-black truncate">
                        {link.title}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {link.url}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() => setDeleteId(link._id)}
                    className="p-2 border-2 border-black rounded-md bg-white text-black hover:bg-red-500 hover:text-white transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })
          )}
        </div>

      </main>

      {/* DELETE MODAL */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white border-2 border-black rounded-xl p-6 w-[90%] max-w-sm shadow-[6px_6px_0px_0px_black]">

            <h2 className="text-lg font-bold text-black mb-2">
              Delete this link?
            </h2>

            <p className="text-sm text-gray-600 mb-6">
              This action cannot be undone.
            </p>

            <div className="flex gap-3 justify-end">

              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border-2 border-black rounded-lg font-bold text-black"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white border-2 border-black rounded-lg font-bold"
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}