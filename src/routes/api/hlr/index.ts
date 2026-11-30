import { createFileRoute } from "@tanstack/react-router";
import { corsHeaders, json, verifyApiKey } from "@/lib/hlr.server";

// Health-style endpoint preserved from the original site.
export const Route = createFileRoute("/api/hlr/")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => new Response(null, { status: 200, headers: corsHeaders(request) }),
      GET: async ({ request }) => {
        if (!verifyApiKey(request)) return json(request, 401, { error: "Unauthorized" });
        const number = new URL(request.url).searchParams.get("number") || "";
        if (!number) return json(request, 400, { error: "Phone number is required" });
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin.from("telkomsel").select("prefix").not("prefix", "is", null).limit(1);
          if (error) throw error;
          return json(request, 200, { ok: true, count: data?.length ?? 0 });
        } catch (e) {
          console.error("HLR GET error:", e);
          return json(request, 500, { error: "Internal server error" });
        }
      },
    },
  },
});
