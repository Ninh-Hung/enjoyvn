import React from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const navItems = [
  { label: "Travel App", id: "travel" },
  { label: "Food App", id: "food" },
  { label: "Features", id: "features" },
  { label: "Download", id: "download" },
];

export default function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <div className="container mx-auto">
        <Toolbar className="flex justify-between px-2 md:px-6" aria-label="Main navigation">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="EnjoyVN logo" className="rounded-xl shadow-lg" width={40} height={40} />
            <div className="font-bold text-xl text-brand">EnjoyVN</div>
          </div>
          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                component="a"
                href={`#${item.id}`}
                color="inherit"
                sx={{
                  transition: "color 0.2s, background 0.2s",
                  "&:hover": { color: "#fff", background: "#0A6CFF" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </nav>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <IconButton edge="end" color="inherit" aria-label="menu" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </div>
        </Toolbar>
        {/* Mobile Drawer */}
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <div className="w-56 pt-4">
            <List>
              {navItems.map((item) => (
                <ListItem key={item.id} disablePadding>
                  <ListItemButton component="a" href={`#${item.id}`} onClick={() => setOpen(false)}>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ sx: { color: "#0A6CFF", fontWeight: 500 } }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </div>
        </Drawer>
      </div>
    </AppBar>
  );
}
