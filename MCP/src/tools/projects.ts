import { server } from "../server.js";
import { getProjectByIdSchema, searchProjectSchema } from "../lib/schema";
import type { Project } from "../lib/types.js";
import { formatProject } from "../utils/projects.js";
import { apiGet } from "../api/client.js";

// =================== register project tools ========================:

/**
 * Get All Projects Tool
 */
server.registerTool(
  "get_projects",
  {
    description: "Get all projects that is being tracked..",
  },
  async () => {
    const projects = await apiGet<Project[]>("/projects");

    if (projects == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to retrieve projects. ",
          },
        ],
      };
    }

    if (projects.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No projects were found`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Project being tracked: \n\n ${projects.map(formatProject).join("\n")}`,
        },
      ],
    };
  },
);

/**
 * Search Projects Tool
 */

server.registerTool(
  "search_projects",
  {
    description: "Search Project by name or description",
    inputSchema: searchProjectSchema,
  },
  async ({ search }) => {
    const projects = await apiGet<Project[]>(
      `/search/projects/${search.trim()}`,
    );

    if (projects == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to search projects. ",
          },
        ],
      };
    }

    if (projects.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No projects were found`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Projects found are: \n\n ${projects.map(formatProject).join("\n")}`,
        },
      ],
    };
  },
);

/**
 * Get Project Details By ID Tool
 */

server.registerTool(
  "get_project_details",
  {
    description: "Get project details by id..",
    inputSchema: getProjectByIdSchema,
  },
  async ({ id }) => {
    const project = await apiGet<Project | null>(`/projects/${id}`);

    if (project == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to get project details. ",
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Project found: \n\n ${formatProject(project)}\n`,
        },
      ],
    };
  },
);
