import { mutation, query } from './_generated/server';
import { generateRandom } from "../lib/utils";
import { v } from 'convex/values';

export const getRandomFace = query({
    args: {},

    handler: async (ctx) => {
        const rows = await ctx.db.query("faces").collect()
        const tableNumRows = rows.length;

        const index = generateRandom(0, tableNumRows - 1);
        return rows[index];
    }
});

export const smashFace = mutation({
    args: {
        id: v.id("faces")
    }, 

    handler: async (ctx, args) => {
        const face = await ctx.db.get("faces", args.id);
        let facePoints = face?.points!;

        facePoints++;

        return await ctx.db.patch("faces", args.id, {
            points: facePoints
        })
    }
});

export const getMashes = query({
    args: {},

    handler: async (ctx) => {
        return await ctx.db.query("faces")
                        .withIndex("by_points")
                        .order("desc")
                        .collect()
    }
});