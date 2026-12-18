import React from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { APP_LINKS } from "../config";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./SocialIcons";

const socials = [
  { label: "EnjoyVN on Facebook", href: APP_LINKS.facebook, icon: <FacebookIcon /> },
  { label: "EnjoyVN on Instagram", href: APP_LINKS.instagram, icon: <InstagramIcon /> },
  { label: "EnjoyVN on TikTok", href: APP_LINKS.tiktok, icon: <TikTokIcon /> },
].filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <img src="/logo.webp" alt="EnjoyVN logo" className="rounded-xl shadow-lg" width={32} height={32} />
            <h3 className="text-xl font-bold text-white">EnjoyVN</h3>
          </div>
          <p className="text-sm">Your gateway to authentic Vietnamese experiences</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">EnjoyVN Travel</h4>
          <ul className="space-y-1 text-sm">
            <li>Check-ins</li>
            <li>Travel guides</li>
            <li>Local tips</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">EnjoyVN Food</h4>
          <p className="text-sm">Coming soon</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          {APP_LINKS.contactEmail && (
            <a className="text-sm hover:text-white" href={`mailto:${APP_LINKS.contactEmail}`}>
              {APP_LINKS.contactEmail}
            </a>
          )}
          {APP_LINKS.privacy && (
            <p className="text-sm mt-1">
              <a className="hover:text-white" href={APP_LINKS.privacy} target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </p>
          )}
          <div className="flex gap-3 mt-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-gray-500 mt-8">
        © {new Date().getFullYear()} EnjoyVN. All rights reserved. From Viet Nam with{" "}
        <FavoriteIcon aria-label="love" sx={{ fontSize: 14, color: "#0A6CFF", verticalAlign: "middle" }} />
      </p>
    </footer>
  );
}
