import { useState, useEffect } from "react";

export const useProfile = (username: string) => {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;

    const fetchPublicProfile = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/public/${username}`);
        const data = await res.json();
        console.log("Data : ", data);
        if (res.ok) {
          setProfileData(data);
        } else {
          setError(data.error || "Profile not found");
        }
      } catch (err) {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProfile();
  }, [username]);

  return { profileData, loading, error };
};