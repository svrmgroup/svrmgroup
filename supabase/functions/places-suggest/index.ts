// Public address suggestions for the airport transfer form (South Africa only).
// Visitors are not signed in, so the caller must send the site's publishable key; inputs are bounded.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const GATEWAY = "https://connector-gateway.lovable.dev/google_maps";
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const PUBLISHABLE = "sb_publishable_IC2RhPPYUUcrcgkKe8u3NA_COjGK1PS";
// Only the SVRM website and its Lovable previews may use the lookup.
const allowedOrigin = (o: string | null) => {
  if (!o) return false;
  try {
    const h = new URL(o).hostname;
    return h === "svrm.group" || h === "www.svrm.group" || h === "localhost" || h.endsWith(".lovable.app") || h.endsWith(".lovableproject.com");
  } catch { return false; }
};
// Per-visitor cap so the paid lookup cannot be drained in bulk.
const hits = new Map<string, { n: number; t: number }>();
const limited = (ip: string) => {
  const now = Date.now(), e = hits.get(ip);
  if (!e || now - e.t > 60_000) { hits.set(ip, { n: 1, t: now }); if (hits.size > 5000) hits.clear(); return false; }
  return ++e.n > 40;
};

// Place details are only looked up for IDs this function itself suggested: each suggestion
// carries a short-lived signature that the details request must return unchanged.
const enc = new TextEncoder();
let hmacKey: Promise<CryptoKey> | null = null;
const getKey = () => hmacKey ??= crypto.subtle.importKey("raw", enc.encode("places-sig:" + (Deno.env.get("LOVABLE_API_KEY") ?? "")), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const sign = async (id: string, exp: number) => {
  const b = new Uint8Array(await crypto.subtle.sign("HMAC", await getKey(), enc.encode(`${id}.${exp}`)));
  return `${exp}.${btoa(String.fromCharCode(...b)).replace(/[+/=]/g, (c) => (c === "+" ? "-" : c === "/" ? "_" : ""))}`;
};
const verify = async (id: string, sig: unknown) => {
  if (typeof sig !== "string") return false;
  const exp = Number(sig.split(".")[0]);
  if (!Number.isFinite(exp) || exp < Date.now() || exp > Date.now() + 20 * 60_000) return false;
  return (await sign(id, exp)) === sig;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!allowedOrigin(req.headers.get("origin"))) return json({ error: "forbidden" }, 403);
  const key = req.headers.get("apikey") ?? (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const expected = [Deno.env.get("SUPABASE_ANON_KEY"), Deno.env.get("SUPABASE_PUBLISHABLE_KEY"), PUBLISHABLE].filter(Boolean);
  if (!key || !expected.includes(key)) return json({ error: "unauthorized" }, 401);
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json({ suggestions: [], unavailable: true }, 429);
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  const MAPS = Deno.env.get("GOOGLE_MAPS_API_KEY_1") ?? Deno.env.get("GOOGLE_MAPS_API_KEY");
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
      if (!(await verify(id, body.sig))) return json({ error: "unknown place" }, 403);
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
    const exp = Date.now() + 15 * 60_000;
    const picks = (d.suggestions ?? []).filter((s: any) => s.placePrediction).slice(0, 5);
    return json({
      suggestions: await Promise.all(picks.map(async (s: any) => ({
        placeId: s.placePrediction.placeId, text: s.placePrediction.text.text, sig: await sign(s.placePrediction.placeId, exp),
      }))),
    });
  } catch (e) {
    console.error(e);
    return json({ suggestions: [], unavailable: true });
  }
});
