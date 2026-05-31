import { Home, User, FolderKanban, Trophy, Palette, Mail, Search, Copy, Github, Linkedin, FileDown } from "lucide-react";
import { contact } from "../data/contact";

export const NAV_ITEMS = [
  { id: "hero", label: "Home", anchor: "#hero", icon: Home },
  { id: "about", label: "About", anchor: "#about", icon: User },
  { id: "projects", label: "Projects", anchor: "#projects", icon: FolderKanban },
  { id: "hackathons", label: "Hackathons", anchor: "#hackathons", icon: Trophy },
  { id: "creative", label: "Creative", anchor: "#creative", icon: Palette },
  { id: "contact", label: "Contact", anchor: "#contact", icon: Mail },
];

function scrollToAnchor(anchor) {
  document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openExternal(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function getCommandGroups() {
  const actionCommands = [
    {
      id: "copy-email",
      label: "Copy Email",
      icon: Copy,
      shortcut: "C",
      action: async () => {
        await navigator.clipboard.writeText(contact.email);
      },
    },
    {
      id: "open-github",
      label: "Open GitHub",
      icon: Github,
      shortcut: "G",
      action: () => openExternal(contact.github),
    },
    {
      id: "open-linkedin",
      label: "Open LinkedIn",
      icon: Linkedin,
      shortcut: "L",
      action: () => openExternal(contact.linkedin),
    },
  ];

  if (contact.resume) {
    actionCommands.push({
      id: "download-resume",
      label: "Download Resume",
      icon: FileDown,
      shortcut: "R",
      action: () => openExternal(contact.resume),
    });
  }

  return [
    {
      label: "Navigate",
      items: NAV_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        icon: item.icon,
        shortcut: `G ${item.label.slice(0, 1).toUpperCase()}`,
        action: () => scrollToAnchor(item.anchor),
      })),
    },
    {
      label: "Actions",
      items: actionCommands,
    },
  ];
}

export const DOCK_SEARCH_ICON = Search;
