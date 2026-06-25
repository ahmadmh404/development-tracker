import React, { FC, ReactNode } from "react";
import {
  IconEdit,
  IconCircleDot,
  IconProgress,
  IconMessageDots,
  IconCircleCheck,
} from "@tabler/icons-react";
import { TaskStatus } from "@/types";
import { IconType } from "recharts/types/component/DefaultLegendContent";

interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

export interface Status {
  id: string;
  name: string;
  color: string;
  icon: React.FC<IconProps>;
}

const DraftIcon: React.FC<IconProps> = ({ className, style }) => (
  <IconEdit className={className} style={style} size={16} />
);

const TodoIcon: React.FC<IconProps> = ({ className, style }) => (
  <IconCircleDot className={className} style={style} size={16} />
);

const InProgressIcon: React.FC<IconProps> = ({ className, style }) => (
  <IconProgress className={className} style={style} size={16} />
);

const ReviewIcon: React.FC<IconProps> = ({ className, style }) => (
  <IconMessageDots className={className} style={style} size={16} />
);

const CompletedIcon: React.FC<IconProps> = ({ className, style }) => (
  <IconCircleCheck className={className} style={style} size={16} />
);

export const columns: {
  id: TaskStatus;
  name: string;
  color: string;
  icon: FC<IconProps>;
}[] = [
  {
    id: "draft",
    name: "Draft",
    color: "#f97316",
    icon: DraftIcon,
  },
  {
    id: "todo",
    name: "Todo",
    color: "#3b82f6",
    icon: TodoIcon,
  },
  {
    id: "in-progress",
    name: "Inprogress",
    color: "#eab308",
    icon: InProgressIcon,
  },
  {
    id: "review",
    name: "Review",
    color: "#a855f7",
    icon: ReviewIcon,
  },
  {
    id: "completed",
    name: "Completed",
    color: "#22c55e",
    icon: CompletedIcon,
  },
];

export const StatusIcon: React.FC<{
  statusId: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ statusId, className, style }) => {
  const currentStatus = columns.find((s) => s.id === statusId);
  if (!currentStatus) return null;

  const IconComponent = currentStatus.icon;
  return <IconComponent className={className} style={style} />;
};

export const priorityColors: Record<string, { bg: string; text: string }> = {
  urgent: {
    bg: "bg-red-100 dark:bg-red-900/30",
    text: "text-red-600 dark:text-red-400",
  },
  medium: {
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    text: "text-yellow-600 dark:text-yellow-400",
  },
  low: {
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-600 dark:text-green-400",
  },
};
