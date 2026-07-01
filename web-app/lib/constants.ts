/**
 * Application-wide constants
 */

import { TaskStatus } from "@/types";
import { faker } from "@faker-js/faker";
import { IconProps } from "@tabler/icons-react";
import { Gavel, ListTodo } from "lucide-react";
import { IconType } from "recharts/types/component/DefaultLegendContent";

// Search configuration
export const MIN_SEARCH_LENGTH = 2;
export const SEARCH_DEBOUNCE_MS = 300;
export const SEARCH_MAX_RESULTS = 5;

// FEATURE SECTION DATA
export const FEATURE_SECTIONS = [
  { label: "Tasks", value: "tasks", icon: ListTodo },
  { label: "Decisions", value: "decisions", icon: Gavel },
];

export const DEFAULT_CALLBACK_URL = "http://localhost:3000";

export const USER_AVATAR_PLACEHOLDER = "/user-placeholder.svg";
