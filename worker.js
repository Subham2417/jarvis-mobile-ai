
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Backend health check
    if (url.pathname === "/api/chat" && request.method === "GET") {
      return Response.json({
        service: "JARVIS Backend",
        status: "running",
        aiBinding: Boolean(env.AI),
        message: "Backend is responding."
      });
    }

    // AI chat endpoint
    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        if (!env.AI) {
          throw new Error("Workers AI binding AI is missing.");
        }

        const body = await request.json();
        const message = body.message;

        if (typeof message !== "string" || !message.trim()) {
          return Response.json(
            { error: "A message is required." },
            { status: 400 }
          );
        }

        
const result = await env.AI.run(MODEL, {
  messages: [
    {
      role: "system",
      content: "You are JARVIS, a helpful personal AI assistant."
    },
    {
      role: "user",
      content: message
    }
  ]
});

const reply =
  typeof result === "string"
    ? result
    : result?.response;

return Response.json({
  reply: reply || "AI returned an empty response.",
  debug: {
    resultType: typeof result,
    resultKeys:
      result && typeof result === "object"
        ? Object.keys(result)
        : []
  }
});

          messages: [
            {
              role: "system",
              content: "You are JARVIS, a helpful personal AI assistant."
            },
            {
              role: "user",
              content: message
            }
          ]
        });

        return Response.json({
          const reply =
  typeof result === "string"
    ? result
    : result?.response;

return Response.json({
  reply: reply || "AI returned an empty response.",
  debug: {
    resultType: typeof result,
    resultKeys: result && typeof result === "object"
      ? Object.keys(result)
      : []
  }
});
        });

      } catch (error) {
        return Response.json({
          error: error.message || "AI request failed."
        }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
