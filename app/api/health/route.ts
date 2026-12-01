import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { healthQuerySchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = await checkRateLimit(`health:${ip}`);

  const rateHeaders = {
    "X-RateLimit-Limit": String(rate.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
  };

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: rateHeaders }
    );
  }

  const rawPing = req.nextUrl.searchParams.get("ping") ?? undefined;
  const parsed = healthQuerySchema.safeParse({ ping: rawPing });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request parameters." },
      { status: 400, headers: rateHeaders }
    );
  }

  return NextResponse.json(
    {
      status: "ok",
      service: "parmitha-portfolio",
      echo: parsed.data.ping ?? null,
    },
    { status: 200, headers: rateHeaders }
  );
}
