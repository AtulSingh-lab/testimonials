// src/data/agencyData.js
import { Boxes, Zap, Triangle, Hexagon, Command, Layers } from "lucide-react";

export const agencyClients = [
  {
    id: 1,
    company: "Lumina Studio",
    description: "Rebranded their entire fintech platform, resulting in a 40% increase in user trust.",
    color: "#FF6B6B", // Coral Red
    textColor: "#FFFFFF",
    rotation: "rotate-[-6deg]", // Tilted Left
    icon: Boxes,
  },
  {
    id: 2,
    company: "Vortex AI",
    description: "Designed a high-conversion landing page for their Series A funding round.",
    color: "#4ECDC4", // Teal
    textColor: "#000000",
    rotation: "rotate-[4deg]", // Tilted Right
    icon: Zap,
  },
  {
    id: 3,
    company: "Apex Gear",
    description: "Built a headless Shopify storefront that improved load times by 2.5s.",
    color: "#FFE66D", // Bright Yellow
    textColor: "#000000",
    rotation: "rotate-[-3deg]", // Slight Left
    icon: Triangle,
  },
  {
    id: 4,
    company: "Stark & Co",
    description: "Modernized a 20-year-old legacy dashboard into a sleek React application.",
    color: "#1A535C", // Deep Blue/Green
    textColor: "#FFFFFF",
    rotation: "rotate-[6deg]", // Hard Right
    icon: Hexagon,
  },
  {
    id: 5,
    company: "Echo Layers",
    description: "Created a design system that scaled across their 5 sub-brands seamlessly.",
    color: "#FF9F1C", // Orange
    textColor: "#FFFFFF",
    rotation: "rotate-[-5deg]", // Left
    icon: Layers,
  },
  {
    id: 6,
    company: "Cmd+Z",
    description: "Full UI/UX overhaul for their creative portfolio platform.",
    color: "#292F36", // Dark Grey
    textColor: "#FFFFFF",
    rotation: "rotate-[3deg]", // Slight Right
    icon: Command,
  },
];