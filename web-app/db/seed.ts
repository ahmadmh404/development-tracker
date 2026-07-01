import "dotenv/config";
import { db } from "./index";
import { features, projects, tasks, decisions } from "@//db/schema";
import {
  mockProjects,
  mockFeatures,
  mockTasks,
  mockDecisions,
} from "../mockData";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Insert projects
    for (const project of mockProjects) {
      const [inserted] = await db
        .insert(projects)
        .values({
          name: project.name,
          description: project.description,
          status: project.status,
          techStack: project.techStack,
          lastUpdated: project.lastUpdated,
          createdAt: project.createdAt,
        })
        .returning();

      console.log(`✅ Inserted project: ${inserted.name}`);
    }

    // Insert features
    for (const feature of mockFeatures) {
      await db.insert(features).values({
        name: feature.name,
        description: feature.description,
        priority: feature.priority,
        status: feature.status,
        effortEstimate: feature.effortEstimate,
        projectId: feature.projectId,
        createdAt: feature.createdAt,
      });
    }
    console.log(`✅ Inserted ${mockFeatures.length} features`);

    // Insert tasks
    for (const task of mockTasks) {
      await db.insert(tasks).values({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate,
        effortEstimate: task.effortEstimate,
        featureId: task.featureId,
        createdAt: task.createdAt,
      });
    }
    console.log(`✅ Inserted ${mockTasks.length} tasks`);

    // Insert decisions
    for (const decision of mockDecisions) {
      await db.insert(decisions).values({
        date: decision.date,
        text: decision.text,
        pros: decision.pros,
        cons: decision.cons,
        alternatives: decision.alternatives,
        featureId: decision.featureId,
        createdAt: decision.createdAt,
      });
    }
    console.log(`✅ Inserted ${mockDecisions.length} decisions`);

    console.log("🎉 Seeding complete!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }

  process.exit(0);
}

seed();
