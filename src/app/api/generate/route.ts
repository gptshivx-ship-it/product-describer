import { generateText } from "@/lib/llm";
import { NextRequest, NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const FREE_LIMIT = 5;
const WINDOW_MS = 24 * 60 * 60 * 1000;

function checkRate(ip: string) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) { rateLimitMap.set(ip, { count: 0, resetAt: now + WINDOW_MS }); return { count: 0, limited: false }; }
  return { count: entry.count, limited: entry.count >= FREE_LIMIT };
}
function increment(ip: string) { const entry = rateLimitMap.get(ip); if (entry) entry.count++; }

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { limited, count } = checkRate(ip);
  if (limited) return NextResponse.json({ error: "limit", message: "Daily limit reached. Upgrade for unlimited!" }, { status: 429 });

  const { productName, category, features, targetAudience, platform, keywords } = await request.json();
  if (!productName) return NextResponse.json({ error: "Product name is required" }, { status: 400 });

  const prompt = `You are an expert e-commerce copywriter. Generate product descriptions optimized for ${(platform || "Shopify").toUpperCase()}.

PRODUCT: ${productName}
Category: ${category || "general"} | Audience: ${targetAudience || "general consumers"} | Keywords: ${keywords || "none"}
Features: ${features || "not specified"}

Generate:
1. MAIN DESCRIPTION (150-300 words, SEO-optimized, benefit-focused)
2. SHORT DESCRIPTION (50-80 words)
3. BULLET POINTS (5-7, benefit-first format)
4. SEO TITLE (under 70 chars)
5. META DESCRIPTION (under 160 chars)
6. A/B VARIANT (alternative main description)

Format each section clearly with headers.`;

  try {
    const text = await generateText(prompt);
    increment(ip);
    return NextResponse.json({ descriptions: text, remaining: FREE_LIMIT - count - 1 });
  } catch (err) {
    console.error("Generation error:", err);
    return NextResponse.json({ error: "Failed to generate." }, { status: 500 });
  }
}
