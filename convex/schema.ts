import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    faces: defineTable({
        title: v.string(),
        imageUrl: v.string(),
        points: v.optional(v.number())
    }).index("by_points", ["points"])
})