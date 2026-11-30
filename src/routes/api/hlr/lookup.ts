import { createFileRoute } from "@tanstack/react-router";
import { checkRateLimit, corsHeaders, isBlockedAgent, json, lookupNumber, verifyApiKey } from "@/lib/hlr.server";

async function respond(request: Request, number: unknown) {
  if (!number || typeof number !== "string") return json(request, 400, { error: "Phone number is required" });
  const out = await lookupNumber(number);
  if (out.error === "invalid") return json(request, 400, { error: "Invalid phone number" });
  if (out.error === "not_found") return json(request, 404, { error: "HLR data not found", reason: "not_found" });
  return json(request, 200, { number, status: "active", rawData: out.result });
}

// Public endpoint preserved from the original site; callers must send X-API-Key.
export const Route = createFileRoute("/api/hlr/lookup")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => new Response(null, { status: 200, headers: corsHeaders(request) }),
      POST: async ({ request }) => {
        try {
          if (isBlockedAgent(request)) return json(request, 403, { error: "Access denied - bot detected" });
          if (!verifyApiKey(request)) return json(request, 401, { error: "Unauthorized - API key required" });
          const rl = await checkRateLimit(request, 10, 60_000);
          if (!rl.allowed) {
            const retry = Math.max(1, Math.ceil((rl.resetTime - Date.now()) / 1000));
            return json(request, 429, { error: "Too many requests. Please try again later.", retryAfter: retry }, {
              "Retry-After": String(retry),
              "X-RateLimit-Limit": "10",
              "X-RateLimit-Remaining": "0",
              "X-RateLimit-Reset": String(rl.resetTime),
            });
          }
          let body: { number?: unknown };
          try {
            body = await request.json();
          } catch {
            return json(request, 400, { error: "Invalid JSON in request body" });
          }
          return await respond(request, body.number);
        } catch (e) {
          console.error("HLR lookup error:", e);
          return json(request, 500, { error: "Internal server error" });
        }
      },
      GET: async ({ request }) => {
        try {
          if (!verifyApiKey(request)) return json(request, 401, { error: "Unauthorized - API key required" });
          return await respond(request, new URL(request.url).searchParams.get("number"));
        } catch (e) {
          console.error("HLR lookup error:", e);
          return json(request, 500, { error: "Internal server error" });
        }
      },
    },
  },
});
