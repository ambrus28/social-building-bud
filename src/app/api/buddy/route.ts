// A "Társat keresek" jelentkezéseket továbbítja egy Google Sheethez kötött Apps Scriptnek.
// A webhook címe és a titkos kulcs csak a szerveren van (Vercel env), a böngésző nem látja.

type Payload = {
  name?: string;
  email?: string;
  activities?: string[];
  days?: string[];
  lang?: string;
  district?: string;
  note?: string;
  locale?: string;
  consent?: boolean;
  website?: string; // honeypot: valódi felhasználó üresen hagyja
};

const clean = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const url = process.env.BUDDY_SHEET_WEBHOOK;
  const secret = process.env.BUDDY_SHEET_SECRET;
  if (!url || !secret) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Botok kitöltik a rejtett mezőt: csendben elfogadjuk, de nem továbbítjuk.
  if (clean(body.website)) return Response.json({ ok: true });

  const email = clean(body.email, 200);
  const name = clean(body.name, 80);
  const activities = Array.isArray(body.activities) ? body.activities.map((a) => clean(a, 60)).filter(Boolean) : [];
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || activities.length === 0 || body.consent !== true) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const row = {
    secret,
    name,
    email,
    activities: activities.join(", "),
    days: Array.isArray(body.days) ? body.days.map((d) => clean(d, 40)).join(", ") : "",
    lang: clean(body.lang, 30),
    district: clean(body.district, 80),
    note: clean(body.note, 1000),
    locale: body.locale === "en" ? "en" : "hu",
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(row),
      redirect: "follow",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !data?.ok) return Response.json({ ok: false, error: "sheet_failed" }, { status: 502 });
  } catch {
    return Response.json({ ok: false, error: "sheet_unreachable" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
