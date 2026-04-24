import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./useAuth";

export interface LinkItem {
  _id: string;
  title: string;
  url: string;
}

export const useLinks = () => {
  const { isAuthenticated } = useAuth();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLinks = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const res = await fetch("/api/links");
      const data = await res.json();
      if (res.ok) {
        setLinks(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to fetch links");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const addLink = async (title: string, url: string) => {
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, url }),
      });
      const data = await res.json();
      if (res.ok) {
        setLinks((prev) => [data.link, ...prev]);
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (err) {
      return { success: false, error: "Something went wrong" };
    }
  };

  const deleteLink = async (id: string) => {
    try {
      const res = await fetch("/api/links", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setLinks((prev) => prev.filter((link) => link._id !== id));
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: "Delete failed" };
    }
  };

  return {
    links,
    loading,
    error,
    addLink,
    deleteLink,
    refreshLinks: fetchLinks,
  };
};