// Task Type
export type Task = {
  id: string;
  description: string;
  status: "To Do" | "In Progress" | "Done";
  effortEstimate: string | null;
  createdAt: Date;
  featureId: string;
  title: string;
  dueDate: Date | null;
};

// Decision Type
export type Decision = {
  date: Date;
  id: string;
  text: string;
  pros: string[] | null;
  cons: string[] | null;
  alternatives: string | null;
  createdAt: Date;
  featureId: string;
};

// Feature Type
export type Feature = {
  id: string;
  name: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  status: "To Do" | "In Progress" | "Done";
  effortEstimate: string | null;
  createdAt: Date;
  projectId: string;
};

// Project Type
export type Project = {
  id: string;
  name: string;
  description: string;
  status: "In Progress" | "Planning" | "Launched" | "Archived";
  techStack: string[];
  lastUpdated: Date;
  createdAt: Date;
};
