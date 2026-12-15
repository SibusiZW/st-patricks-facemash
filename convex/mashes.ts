import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const createMash = mutation({
    args: {
        faceId: v.id("faces")
    },

    handler: async (ctx, args) => {
        return await ctx.db.insert("mashes", {
            faceId: args.faceId
        })
    }
})