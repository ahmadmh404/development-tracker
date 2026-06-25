import { ProjectStatus } from "@/types";

type ProjectStatusStylesType = {
  bg: string;
  variant: "default" | "secondary" | "outline";
  badge: string;
};

export const projectIndicatorStyles: Record<
  ProjectStatus,
  ProjectStatusStylesType
> = {
  planning: {
    bg: "bg-yellow-500",
    variant: "secondary",
    badge: "",
  },
  "in-progress": {
    bg: "bg-blue-500",
    variant: "default",
    badge: "bg-blue-500",
  },
  launched: {
    bg: "bg-green-500",
    variant: "default",
    badge: "bg-green-500",
  },
  archived: {
    bg: "bg-gray-500",
    variant: "outline",
    badge: "",
  },
};
