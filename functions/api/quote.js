// POST /api/quote: saves a quotation request from the contact form into D1.
// Needs a D1 binding named DB (Pages project > Settings > Bindings).

const LIMITS = { name: 120, phone: 40, email: 160, company: 160, service: 120, budget: 80, message: 5000, source: 300 };

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false, error: "Database is not connected." }, 500);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Hidden "website" field: real visitors leave it empty, most spam bots fill it.
  if (body.website) return json({ ok: true });

  const d = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    d[key] = String(body[key] ?? "").trim().slice(0, max);
  }
  if (!d.name || !d.phone || !d.message) {
    return json({ ok: false, error: "Name, phone and project details are required." }, 400);
  }
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }

  await env.DB.prepare(
    "INSERT INTO quotes (name, phone, email, company, service, budget, message, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(d.name, d.phone, d.email || null, d.company || null, d.service || null, d.budget || null, d.message, d.source || null)
    .run();

  return json({ ok: true });
}
