import type { LucideIcon } from "lucide-react";

export type Agent = {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  accent: "orange" | "violet" | "blue" | "green";
  features: string[];
  idealFor: string[];
  pricingLabel: string;
  status: "Available" | "Coming soon";
};
