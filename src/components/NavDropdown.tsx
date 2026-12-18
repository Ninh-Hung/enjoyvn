import React from "react";
import { Button, MenuItem, Paper } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { COMING_SOON_SUFFIX, NavChild } from "./navItems";

type Props = { label: string; items: NavChild[] };

// Dropdown desktop: mở khi hover, click hoặc focus bàn phím; đóng khi rời chuột / Escape / blur.
export default function NavDropdown({ label, items }: Props) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={handleBlur}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Button
        color="inherit"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{ "&:hover": { color: "#fff", background: "#0A6CFF" } }}
      >
        {label}
      </Button>
      {open && (
        <Paper role="menu" elevation={4} className="absolute left-0 top-full z-50 min-w-[220px] py-1">
          {items.map((child) => (
            <MenuItem
              key={child.label}
              role="menuitem"
              disabled={!child.href}
              onClick={() => setOpen(false)}
              {...(child.href
                ? {
                    component: "a",
                    href: child.href,
                    ...(child.external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
                  }
                : {})}
            >
              {child.href ? child.label : `${child.label}${COMING_SOON_SUFFIX}`}
            </MenuItem>
          ))}
        </Paper>
      )}
    </div>
  );
}
