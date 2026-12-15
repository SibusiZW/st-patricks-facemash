import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    faces: defineTable({
        title: v.string(),
        imageUrl: v.string(),
    }),

    mashes: defineTable({
        faceId: v.id("faces"),
    }).index("by_face_id", ["faceId"])
})