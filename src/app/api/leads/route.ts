import { NextResponse } from "next/server";
import { insertLead, supabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
  source?: unknown;
  types?: unknown;
};

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Campo isca: robôs preenchem, pessoas não. Responde ok sem gravar.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const nome = text(body.name, 120);
  const telefone = text(body.phone, 30).replace(/[^\d+]/g, "");
  const email = text(body.email, 160);
  const mensagem = text(body.message, 2000);
  const origem = text(body.source, 120) || "/";
  const consent = body.consent === true;
  const tipos = Array.isArray(body.types)
    ? body.types.filter((x): x is string => typeof x === "string").map((x) => x.trim().slice(0, 40)).filter(Boolean).slice(0, 8)
    : [];

  const digits = telefone.replace(/\D/g, "");
  if (nome.length < 2) return NextResponse.json({ error: "invalid_name" }, { status: 422 });
  if (digits.length < 10 || digits.length > 13)
    return NextResponse.json({ error: "invalid_phone" }, { status: 422 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "invalid_email" }, { status: 422 });
  if (!consent) return NextResponse.json({ error: "consent_required" }, { status: 422 });

  if (!supabaseConfigured()) {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }

  try {
    const saved = await insertLead({
      nome,
      telefone,
      email: email || null,
      mensagem: mensagem || null,
      origem,
      consent,
      tipo_peca: tipos.length ? tipos.join(", ") : null,
    });
    if (!saved) return NextResponse.json({ error: "save_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "save_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
