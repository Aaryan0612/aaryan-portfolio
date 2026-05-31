import {
  BadgeCheck,
  FileDown,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Palette,
  Search,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";
import { contact } from "../data/contact";
import { creativeGallery, creativeShowcases, featuredCreativeWork } from "../data/creative";
import { projectLab, projects } from "../data/projects";
import { skills } from "../data/skills";
import {
  focusLabProjectFromCommand,
  openCreativeFromCommand,
  openProjectFromCommand,
  openSkillFromCommand,
  openStatusFromCommand,
  openWhoFromCommand,
} from "../lib/portfolioEvents";

export const NAV_ITEMS = [
  { id: "hero", label: "Home", anchor: "#hero", icon: Home },
  { id: "about", label: "About", anchor: "#about", icon: User },
  { id: "projects", label: "Projects", anchor: "#projects", icon: FolderKanban },
  { id: "hackathons", label: "Hackathons", anchor: "#hackathons", icon: Trophy },
  { id: "artifacts", label: "Artifacts", anchor: "#artifacts", icon: BadgeCheck },
  { id: "creative", label: "Creative", anchor: "#creative", icon: Palette },
  { id: "contact", label: "Contact", anchor: "#contact", icon: Mail },
];

const SEARCH_TYPE_PRIORITY = {
  project: 40,
  creative: 30,
  skill: 20,
  status: 10,
  navigation: 5,
  external: 4,
  hidden: 3,
};

function scrollToAnchor(anchor) {
  document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scrollToLabItem(id) {
  const target = document.getElementById(`lab-${id}`);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    scrollToAnchor("#projects");
  }

  window.setTimeout(() => {
    focusLabProjectFromCommand(id);
  }, 260);
}

function openExternal(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openProject(id) {
  scrollToAnchor("#projects");
  window.setTimeout(() => {
    openProjectFromCommand(id);
  }, 260);
}

function openCreative(id) {
  scrollToAnchor("#creative");
  window.setTimeout(() => {
    openCreativeFromCommand(id);
  }, 260);
}

function normalize(value) {
  return value.trim().toLowerCase();
}

function buildProjectCommands() {
  const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
  const projectCommands = orderedProjects.map((project) => ({
    id: `project-${project.id}`,
    type: "project",
    label: project.title,
    icon: FolderKanban,
    description: project.summary,
    searchText: project.title,
    keywords: [
      ...project.tags,
      ...project.stack,
      project.status,
      project.detailTitle ?? "",
      ...(project.featuredAccent ? [project.featuredAccent] : []),
      ...(project.featuredStatus ? [project.featuredStatus] : []),
    ],
    action: () => openProject(project.id),
  }));

  const labCommands = projectLab.map((project) => ({
    id: `project-lab-${project.id}`,
    type: "project",
    label: project.title,
    icon: FolderKanban,
    description: `${project.status} build in the projects lab strip.`,
    searchText: project.title,
    keywords: [project.status, "current build", "lab"],
    action: () => scrollToLabItem(project.id),
  }));

  return [...projectCommands, ...labCommands];
}

function buildCreativeCommands() {
  const featuredCommands = featuredCreativeWork.images.map((image) => ({
    id: `creative-${image.id}`,
    type: "creative",
    label: image.title,
    icon: Palette,
    description: image.description,
    searchText: image.title,
    keywords: [image.category, "creative", "branding", "poster", "campaign"],
    action: () => openCreative(image.id),
  }));

  const galleryCommands = [...creativeShowcases, ...creativeGallery].reduce((items, item) => {
    if (items.some((existing) => existing.id === `creative-${item.id}`)) {
      return items;
    }

    items.push({
      id: `creative-${item.id}`,
      type: "creative",
      label: item.title,
      icon: Palette,
      description: item.description ?? item.subtitle,
      searchText: item.title,
      keywords: [item.category, "creative", "branding", "poster"],
      action: () => openCreative(item.id),
    });

    return items;
  }, featuredCommands);

  return galleryCommands;
}

function buildSkillCommands() {
  return skills.map((skill) => ({
    id: `skill-${skill.id}`,
    type: "skill",
    label: skill.title,
    icon: Sparkles,
    description: skill.summary,
    searchText: skill.title,
    keywords: skill.keywords,
    action: () => openSkillFromCommand(skill.id),
  }));
}

export function getCommandGroups() {
  const externalCommands = [
    {
      id: "external-github",
      type: "external",
      label: "GitHub",
      icon: Github,
      shortcut: "G",
      searchText: "GitHub",
      keywords: ["code", "repo", "repositories"],
      action: () => openExternal(contact.github),
    },
    {
      id: "external-linkedin",
      type: "external",
      label: "LinkedIn",
      icon: Linkedin,
      shortcut: "L",
      searchText: "LinkedIn",
      keywords: ["profile", "network"],
      action: () => openExternal(contact.linkedin),
    },
  ];

  if (contact.resume) {
    externalCommands.push({
      id: "external-resume",
      type: "external",
      label: "Resume",
      icon: FileDown,
      shortcut: "R",
      searchText: "Resume",
      keywords: ["cv", "download"],
      action: () => openExternal(contact.resume),
    });
  }

  return [
    {
      label: "Navigation",
      items: NAV_ITEMS.map((item) => ({
        id: item.id,
        type: "navigation",
        label: item.label,
        icon: item.icon,
        shortcut: `G ${item.label.slice(0, 1).toUpperCase()}`,
        searchText: item.label,
        keywords: [item.id, item.anchor.replace("#", "")],
        action: () => scrollToAnchor(item.anchor),
      })),
    },
    {
      label: "Projects",
      items: buildProjectCommands(),
    },
    {
      label: "Creative",
      items: buildCreativeCommands(),
    },
    {
      label: "Skills",
      items: buildSkillCommands(),
    },
    {
      label: "Portfolio Status",
      items: [
        {
          id: "status-current-build",
          type: "status",
          label: "Current Build",
          icon: Sparkles,
          searchText: "Current Build",
          keywords: ["what are you building", "current build", "building now", "befit behit"],
          action: () => openStatusFromCommand("current-build"),
        },
        {
          id: "status-current-obsession",
          type: "status",
          label: "Current Obsession",
          icon: Sparkles,
          searchText: "Current Obsession",
          keywords: ["obsession", "ai agents", "focus"],
          action: () => openStatusFromCommand("obsession"),
        },
        {
          id: "status-operating-mode",
          type: "status",
          label: "Operating Mode",
          icon: Sparkles,
          searchText: "Operating Mode",
          keywords: ["mode", "status", "shipping", "active"],
          action: () => openStatusFromCommand("operating-mode"),
        },
      ],
    },
    {
      label: "External Links",
      items: externalCommands,
    },
    {
      label: "Hidden",
      items: [
        {
          id: "hidden-who-are-you",
          type: "hidden",
          label: "who are you",
          icon: Sparkles,
          searchText: "who are you",
          keywords: ["identity", "version 0.1"],
          action: () => openWhoFromCommand(),
        },
        {
          id: "hidden-timeline",
          type: "hidden",
          label: "timeline",
          icon: User,
          searchText: "timeline",
          keywords: ["curiosity", "discovery", "responsibility", "building", "future commit pending"],
          action: () => scrollToAnchor("#about"),
        },
      ],
    },
  ];
}

export function rankCommandMatch(value, search, keywords = [], type = "navigation") {
  const query = normalize(search);
  if (!query) {
    return 1;
  }

  const source = normalize(value);
  const terms = [source, ...keywords.map((keyword) => normalize(keyword)).filter(Boolean)];
  const typeBoost = SEARCH_TYPE_PRIORITY[type] ?? 0;

  if (terms.some((term) => term === query)) {
    return 100 + typeBoost;
  }

  if (source.startsWith(query)) {
    return 80 + typeBoost;
  }

  if (terms.some((term) => term.startsWith(query))) {
    return 60 + typeBoost;
  }

  if (terms.some((term) => term.includes(query))) {
    return 35 + typeBoost;
  }

  return 0;
}

export const DOCK_SEARCH_ICON = Search;
