import { query } from "./_generated/server";

export const getTaskList = query({
  args: {},
  handler: async (ctx) => {
    const tasks = await ctx.db.query("tasks").collect();

    return tasks;
  },
});
