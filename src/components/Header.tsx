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
  Collapse,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import NavDropdown from "./NavDropdown";
import { COMING_SOON_SUFFIX, navItems } from "./navItems";

const textSx = { color: "#0A6CFF", fontWeight: 500 };

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const closeDrawer = () => setOpen(false);

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <div className="container mx-auto">
        <Toolbar className="flex justify-between px-2 md:px-6" aria-label="Main navigation">
          <div className="flex items-center gap-2">
            <img src="/logo.webp" alt="EnjoyVN logo" className="rounded-xl shadow-lg" width={40} height={40} />
            <div className="font-bold text-xl text-brand">EnjoyVN</div>
          </div>
          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) =>
              item.children ? (
                <NavDropdown key={item.id} label={item.label} items={item.children} />
              ) : (
                <Button
                  key={item.id}
                  component="a"
                  href={`#${item.id}`}
                  color="inherit"
                  sx={{ "&:hover": { color: "#fff", background: "#0A6CFF" } }}
                >
                  {item.label}
                </Button>
              )
            )}
          </nav>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <IconButton edge="end" color="inherit" aria-label="menu" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </div>
        </Toolbar>
        {/* Mobile Drawer */}
        <Drawer anchor="right" open={open} onClose={closeDrawer}>
          <div className="w-64 pt-4">
            <List>
              {navItems.map((item) => (
                <React.Fragment key={item.id}>
                  <ListItem disablePadding>
                    {item.children ? (
                      <ListItemButton onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
                        <ListItemText primary={item.label} primaryTypographyProps={{ sx: textSx }} />
                        {expanded === item.id ? <ExpandLess /> : <ExpandMore />}
                      </ListItemButton>
                    ) : (
                      <ListItemButton component="a" href={`#${item.id}`} onClick={closeDrawer}>
                        <ListItemText primary={item.label} primaryTypographyProps={{ sx: textSx }} />
                      </ListItemButton>
                    )}
                  </ListItem>
                  {item.children && (
                    <Collapse in={expanded === item.id} timeout="auto" unmountOnExit>
                      <List disablePadding>
                        {item.children.map((child) => (
                          <ListItem key={child.label} disablePadding>
                            <ListItemButton
                              sx={{ pl: 4 }}
                              disabled={!child.href}
                              onClick={closeDrawer}
                              {...(child.href
                                ? {
                                    component: "a",
                                    href: child.href,
                                    ...(child.external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
                                  }
                                : {})}
                            >
                              <ListItemText
                                primary={child.href ? child.label : `${child.label}${COMING_SOON_SUFFIX}`}
                              />
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </React.Fragment>
              ))}
            </List>
          </div>
        </Drawer>
      </div>
    </AppBar>
  );
}
