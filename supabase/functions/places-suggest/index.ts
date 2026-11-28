// Public address suggestions for the airport transfer form (South Africa only).
// Visitors are not signed in, so the caller must send the site's publishable key; inputs are bounded.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const GATEWAY = "https://connector-gateway.lovable.dev/google_maps";
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!req.headers.get("apikey") && !req.headers.get("authorization")) return json({ error: "unauthorized" }, 401);
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  const MAPS = (Deno.env.get("GOOGLE_MAPS_API_KEY_2") ?? Deno.env.get("GOOGLE_MAPS_API_KEY_1") ?? Deno.env.get("GOOGLE_MAPS_API_KEY"));
  if (!LOVABLE_API_KEY || !MAPS) return json({ error: "Address suggestions are not configured" }, 500);
  try {
    const body = await req.json();
    const token = typeof body.sessionToken === "string" && /^[\w-]{8,64}$/.test(body.sessionToken) ? body.sessionToken : undefined;
    const headers = (mask: string) => ({
      Authorization: `Bearer ${LOVABLE_API_KEY}`, "X-Connection-Api-Key": MAPS,
      "Content-Type": "application/json", "X-Goog-FieldMask": mask,
    });
    let res: Response;
    if (body.action === "details") {
      const id = String(body.placeId ?? "");
      if (!/^[\w-]{10,300}$/.test(id)) return json({ error: "bad placeId" }, 400);
      res = await fetch(`${GATEWAY}/places/v1/places/${id}${token ? `?sessionToken=${token}` : ""}`, { headers: headers("displayName,formattedAddress") });
    } else {
      const input = String(body.input ?? "").trim().slice(0, 150);
      if (input.length < 3) return json({ suggestions: [] });
      res = await fetch(`${GATEWAY}/places/v1/places:autocomplete`, {
        method: "POST", headers: headers("suggestions.placePrediction.placeId,suggestions.placePrediction.text.text"),
        body: JSON.stringify({ input, sessionToken: token, includedRegionCodes: ["za"] }),
      });
    }
    const text = await res.text();
    if (!res.ok) {
      console.error(`Maps gateway [${res.status}]: ${text}`);
      // Fail soft: the guest can still type the address by hand.
      return json({ suggestions: [], unavailable: true });
    }
    const d = JSON.parse(text);
    if (body.action === "details") {
      const name = d.displayName?.text ?? "", addr = d.formattedAddress ?? "";
      return json({ label: name && !addr.startsWith(name) ? `${name}, ${addr}` : addr || name });
    }
    return json({
      suggestions: (d.suggestions ?? []).filter((s: any) => s.placePrediction).slice(0, 5)
        .map((s: any) => ({ placeId: s.placePrediction.placeId, text: s.placePrediction.text.text })),
    });
  } catch (e) {
    console.error(e);
    return json({ suggestions: [], unavailable: true });
  }
});
