import React from "react";
import { Button } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { APP_LINKS } from "../config";

type Props = { className?: string; light?: boolean };

// "Download Travel App": trỏ tới REACT_APP_TRAVEL_APP_URL; rỗng thì cuộn tới #download.
export default function TravelCtaButton({ className, light }: Props) {
  const url = APP_LINKS.travelApp;
  const sx = light
    ? { background: "#fff", color: "#0A6CFF", "&:hover": { background: "#E8F1FF" } }
    : undefined;

  if (url) {
    return (
      <Button
        variant="contained"
        component="a"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<DownloadIcon />}
        className={className}
        sx={sx}
      >
        Download Travel App
      </Button>
    );
  }
  return (
    <Button
      variant="contained"
      component="a"
      href="#download"
      startIcon={<DownloadIcon />}
      className={className}
      sx={sx}
    >
      Download Travel App
    </Button>
  );
}
