// Admin API for quotation requests. Every call needs the header
//   Authorization: Bearer <ADMIN_PASSWORD>
// where ADMIN_PASSWORD is a secret set in the Pages project settings.
//   GET  /api/admin/quotes             -> JSON list
//   GET  /api/admin/quotes?format=csv  -> CSV file download
//   POST /api/admin/quotes {id, status} or {id, delete: true}

const STATUSES = ["new", "contacted", "done"];
const COLUMNS = ["id", "created_at", "name", "phone", "email", "company", "service", "budget", "message", "source", "status"];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const ua = new Uint8Array(x);
  const ub = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < ua.length; i++) diff |= ua[i] ^ ub[i];
  return diff === 0;
}

async function authorized(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const header = request.headers.get("authorization") || "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  return given !== "" && (await sameSecret(given, env.ADMIN_PASSWORD));
}

function toCsv(rows) {
  const cell = (v) => {
    let s = v == null ? "" : String(v);
    // Stop spreadsheet apps from running formulas typed into the form.
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const lines = [COLUMNS.join(",")].concat(rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(",")));
  return "﻿" + lines.join("\r\n"); // BOM so Excel shows Bangla text correctly
}

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ ok: false, error: "Database is not connected." }, 500);
  if (!(await authorized(request, env))) return json({ ok: false, error: "Wrong password." }, 401);

  if (request.method === "GET") {
    const { results } = await env.DB.prepare(`SELECT ${COLUMNS.join(", ")} FROM quotes ORDER BY id DESC`).all();
    if (new URL(request.url).searchParams.get("format") === "csv") {
      const date = new Date().toISOString().slice(0, 10);
      return new Response(toCsv(results), {
        headers: {
          "content-type": "text/csv; charset=utf-8",
          "content-disposition": `attachment; filename="quotation-requests-${date}.csv"`,
          "cache-control": "no-store",
        },
      });
    }
    return json({ ok: true, quotes: results });
  }

  if (request.method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid request." }, 400);
    }
    const id = Number(body.id);
    if (!Number.isInteger(id)) return json({ ok: false, error: "Missing id." }, 400);
    if (body.delete === true) {
      await env.DB.prepare("DELETE FROM quotes WHERE id = ?").bind(id).run();
      return json({ ok: true });
    }
    if (!STATUSES.includes(body.status)) return json({ ok: false, error: "Unknown status." }, 400);
    await env.DB.prepare("UPDATE quotes SET status = ? WHERE id = ?").bind(body.status, id).run();
    return json({ ok: true });
  }

  return json({ ok: false, error: "Method not allowed." }, 405);
}
