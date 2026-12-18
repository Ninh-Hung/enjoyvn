import React from "react";
import { Button } from "@mui/material";

type Props = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

// Nút store: có href thì là link, rỗng thì disabled kèm nhãn "Coming soon".
export default function StoreButton({ label, href, icon }: Props) {
  const sx = {
    background: "#0A0A0A",
    color: "#fff",
    "&:hover": { background: "#262626" },
    "&.Mui-disabled": { background: "#9CA3AF", color: "#fff" },
  };

  if (!href) {
    return (
      <Button variant="contained" disabled startIcon={icon} sx={sx}>
        {label} - Coming soon
      </Button>
    );
  }
  return (
    <Button
      variant="contained"
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      startIcon={icon}
      sx={sx}
    >
      {label}
    </Button>
  );
}
