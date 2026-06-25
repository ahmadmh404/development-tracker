import { server } from "../server.js";
import {
  getFeatureByIdSchema,
  getProjectFeaturesSchema,
  searchFeatureSchema,
} from "../lib/schema";
import { formatFeature } from "../utils/features.js";
import type { Feature } from "../lib/types.js";
import { apiGet } from "../api/client.js";

// =================== register features tools ========================:

/**
 * Get All Projects Tool
 */
server.registerTool(
  "get_project_features",
  {
    description: "Get all the features of a project that is being tracked..",
    inputSchema: getProjectFeaturesSchema,
  },
  async ({ projectId }) => {
    const features = await apiGet<Feature[]>(`/projects/${projectId}/features`);

    if (features == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to project's features.. ",
          },
        ],
      };
    }

    if (features.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `The project has not features.`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Project features being tracked: \n\n ${features.map(formatFeature).join("\n")}`,
        },
      ],
    };
  },
);

/**
 * Search Features Tool
 */

server.registerTool(
  "search_features",
  {
    description: "Search Projects..",
    inputSchema: searchFeatureSchema,
  },
  async ({ search }) => {
    const features = await apiGet<Feature[]>(
      `/search/features/${search.trim()}`,
    );

    if (features == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to search features. ",
          },
        ],
      };
    }

    if (features.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No features were found`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Projects found are: \n\n ${features.map(formatFeature).join("\n")}`,
        },
      ],
    };
  },
);

/**
 * Get Feature Details By ID Tool
 */

server.registerTool(
  "get_feature_details",
  {
    description: "Get feature details by id..",
    inputSchema: getFeatureByIdSchema,
  },
  async ({ projectId, featureId }) => {
    const feature = await apiGet<Feature | null>(
      `/projects/${projectId}/features/${featureId}`,
    );

    if (feature == null) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to get feature details. ",
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `Feature details: \n\n ${formatFeature(feature)}\n`,
        },
      ],
    };
  },
);
