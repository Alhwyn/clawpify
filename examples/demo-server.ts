import demo from "./demo.html";

const port = process.env.DEMO_PORT ? parseInt(process.env.DEMO_PORT, 10) : 3847;

Bun.serve({
  port,
  routes: {
    "/": demo,

    "/api/chat": {
      POST: async (req) => {
        try {
          const body = (await req.json()) as { message?: string };
          const message = (body?.message || "").trim() || "(empty)";

          const response =
            `**Demo (local mock)**\n\n` +
            `You said: *${message.slice(0, 200)}${message.length > 200 ? "…" : ""}*\n\n` +
            `With a real Clawpify + Shopify setup, the agent would call the Admin GraphQL API ` +
            `via the \`shopify_graphql\` tool. Configure \`~/.clawpify/.env\` and run \`bun start\` for the full agent, ` +
            `or add the MCP server in Claude / OpenClaw.`;

          return Response.json({ response, sessionId: "demo" });
        } catch {
          return Response.json({ error: "Invalid JSON body" }, { status: 400 });
        }
      },
    },
  },

  fetch() {
    return new Response("Not found", { status: 404 });
  },
});

console.log(
  `  (If Chrome is available, a tab should open. Working directory: ${process.cwd()})\n`
);

try {
  const proc = Bun.spawn(["google-chrome", url, "--no-first-run"], {
    stdout: "ignore",
    stderr: "ignore",
  });
  proc.unref();
} catch {
  // ignore if browser fails (headless, etc.)
}
