import { query } from './_generated/server';
import { generateRandom } from "../lib/utils";

export const getFace = query({
    args: {},

    handler: async (ctx) => {
        const rows = await ctx.db.query("faces").collect()
        const tableNumRows = rows.length;

        const index = generateRandom(0, tableNumRows - 1);
        return rows[index];
    }
})