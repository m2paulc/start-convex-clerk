import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    taskName: v.string(),
    isCompleted: v.boolean(),
    updatedAt: v.number(),
  }),
});
