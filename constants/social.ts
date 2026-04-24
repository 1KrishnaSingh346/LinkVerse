import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaDiscord,
  FaTelegram,
  FaSpotify,
  FaTiktok,
  FaTwitch,
  FaDribbble,
  FaMedium,
  FaReddit,
  FaGlobe,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const SOCIAL_MAP: Record<
  string,
  { icon: React.ElementType; bg: string; color: string }
> = {
  github: { icon: FaGithub, bg: "#24292e", color: "#fff" },
  linkedin: { icon: FaLinkedin, bg: "#0077b5", color: "#fff" },
  twitter: { icon: FaXTwitter, bg: "#000", color: "#fff" },
  x: { icon: FaXTwitter, bg: "#000", color: "#fff" },
  youtube: { icon: FaYoutube, bg: "#ff0000", color: "#fff" },
  instagram: { icon: FaInstagram, bg: "#e1306c", color: "#fff" },
  facebook: { icon: FaFacebook, bg: "#1877f2", color: "#fff" },
  discord: { icon: FaDiscord, bg: "#5865f2", color: "#fff" },
  telegram: { icon: FaTelegram, bg: "#0088cc", color: "#fff" },
  spotify: { icon: FaSpotify, bg: "#1db954", color: "#fff" },
  tiktok: { icon: FaTiktok, bg: "#000", color: "#fff" },
  twitch: { icon: FaTwitch, bg: "#9146ff", color: "#fff" },
  dribbble: { icon: FaDribbble, bg: "#ea4c89", color: "#fff" },
  medium: { icon: FaMedium, bg: "#000", color: "#fff" },
  reddit: { icon: FaReddit, bg: "#ff4500", color: "#fff" },
};

export function getSocial(url: string) {
  try {
    const host = new URL(url).hostname.replace("www.", "");

    for (const key of Object.keys(SOCIAL_MAP)) {
      if (host.includes(key)) return SOCIAL_MAP[key];
    }
  } catch {}

  return {
    icon: FaGlobe,
    bg: "#f1f5f9",
    color: "#64748b",
  };
}