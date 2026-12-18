import { APP_LINKS } from "../config";

export type NavChild = {
  label: string;
  // Không có href = chưa sẵn sàng -> hiển thị disabled "Coming soon".
  href?: string;
  external?: boolean;
};

export type NavItem = {
  label: string;
  id: string;
  children?: NavChild[];
};

export const COMING_SOON_SUFFIX = " - Coming soon";

export const navItems: NavItem[] = [
  {
    label: "Travel",
    id: "travel",
    children: [
      { label: "Download app", href: "#download" },
      { label: "Go to landingpage", href: "https://travel.enjoyvn.com", external: true },
    ],
  },
  {
    label: "Food",
    id: "food",
    children: [
      // Food chưa có bản tải: để trống href cho tới khi phát hành.
      { label: "Download app" },
      { label: "Go to landing page", href: APP_LINKS.foodApp || undefined, external: true },
    ],
  },
  { label: "Features", id: "features" },
  { label: "Download", id: "download" },
];
