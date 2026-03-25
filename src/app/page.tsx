"use client";

import { useState } from "react";

const PLATFORMS = [
  { value: "shopify", label: "Shopify", color: "#96bf48" },
  { value: "amazon", label: "Amazon", color: "#ff9900" },
  { value: "etsy", label: "Etsy", color: "#f56400" },
  { value: "woocommerce", label: "WooCommerce", color: "#7f54b3" },
  { value: "ebay", label: "eBay", color: "#e53238" },
  { value: "general", label: "General", color: "#3b82f6" },
];

const CATEGORIES = [
  "Electronics", "Clothing & Fashion", "Home & Kitchen", "Beauty & Health",
  "Sports & Outdoors", "Toys & Games", "Food & Beverages", "Jewelry",
  "Pet Supplies", "Books & Stationery", "Automotive", "Other",
];

export default function Home() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [features, setFeatures] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [platform, setPlatform] = useState("shopify");
  const [keywords, setKeywords] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleGenerate() {
    if (!productName) return;
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, category, features, targetAudience, platform, keywords }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || data.error); return; }
      setResult(data.descriptions);
      setRemaining(data.remaining);
    } catch { setError("Something went wrong."); }
    finally { setLoading(false); }
  }

  function copyAll() {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-4 pt-16 pb-8 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full text-sm"
          style={{ background: "rgba(37,99,235,0.15)", color: "#93c5fd", border: "1px solid rgba(37,99,235,0.3)" }}>
          Free for e-commerce sellers
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Product Descriptions That<br />
          <span className="gradient-text">Actually Sell</span>
        </h1>
        <p className="text-lg md:text-xl mb-8" style={{ color: "var(--muted)" }}>
          AI-generated, SEO-optimized copy for Shopify, Amazon, Etsy & more.
          <br />5 free per day. No signup.
        </p>
      </section>

      <section className="max-w-2xl mx-auto px-4 pb-8">
        <div className="card p-6 md:p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Product Name *</label>
            <input type="text" placeholder="e.g., Bamboo Wireless Charging Pad" value={productName} onChange={(e) => setProductName(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Platform</label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {PLATFORMS.map((p) => (
                <button key={p.value} onClick={() => setPlatform(p.value)}
                  className="p-2 rounded-lg text-center text-sm transition-all"
                  style={{
                    background: platform === p.value ? `${p.color}20` : "var(--bg)",
                    border: `1px solid ${platform === p.value ? p.color : "var(--border)"}`,
                    color: platform === p.value ? p.color : "var(--muted)",
                  }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select...</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Target Audience</label>
              <input type="text" placeholder="e.g., tech-savvy millennials" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>Key Features / Selling Points</label>
            <textarea rows={3} placeholder="e.g., Made from sustainable bamboo, Qi-compatible, LED indicator, anti-slip base, 10W fast charging"
              value={features} onChange={(e) => setFeatures(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted)" }}>SEO Keywords <span className="text-xs" style={{ color: "#52525b" }}>(optional)</span></label>
            <input type="text" placeholder="e.g., wireless charger, eco-friendly, bamboo phone charger" value={keywords} onChange={(e) => setKeywords(e.target.value)} />
          </div>

          <button onClick={handleGenerate} disabled={loading || !productName} className="btn-primary w-full text-center text-lg">
            {loading ? <span>Generating copy<span className="loading-dots"></span></span> : "Generate Product Copy"}
          </button>

          {remaining !== null && (
            <p className="text-center text-sm" style={{ color: "var(--muted)" }}>{remaining} free generation{remaining !== 1 ? "s" : ""} remaining today</p>
          )}
        </div>
      </section>

      {error && (
        <section className="max-w-2xl mx-auto px-4 pb-4">
          <div className="rounded-lg p-4" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <p className="text-red-400">{error}</p>
          </div>
        </section>
      )}

      {result && (
        <section className="max-w-3xl mx-auto px-4 pb-12 fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Your Product Copy</h2>
            <button onClick={copyAll} className="copy-btn" style={{ position: "static" }}>{copied ? "Copied!" : "Copy All"}</button>
          </div>
          <div className="result-card">
            <div className="text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why <span className="gradient-text">DescribeIt</span>?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Platform-Optimized", desc: "Copy tailored for Shopify, Amazon, Etsy — each platform has different SEO rules.", icon: "🎯" },
            { title: "SEO Built In", desc: "Keyword-rich titles, meta descriptions, and bullet points that rank.", icon: "📈" },
            { title: "A/B Ready", desc: "Get two description variants to test which converts better.", icon: "🔬" },
          ].map((f) => (
            <div key={f.title} className="card p-6 text-center">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm" style={{ color: "var(--muted)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
        <p className="text-center mb-12" style={{ color: "var(--muted)" }}>Built for e-commerce sellers of all sizes.</p>
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { name: "Free", price: "$0", period: "", features: ["5 descriptions/day", "All platforms", "Full copy suite", "Copy to clipboard"], cta: "Current Plan", hl: false },
            { name: "Seller", price: "$19", period: "/mo", features: ["Unlimited descriptions", "Bulk generation (CSV)", "Brand voice training", "Image-to-description", "Priority support"], cta: "Start Seller Plan", hl: true },
            { name: "Agency", price: "$49", period: "/mo", features: ["Everything in Seller", "10 brand profiles", "API access", "Team seats", "White-label export"], cta: "Start Agency Plan", hl: false },
          ].map((plan) => (
            <div key={plan.name} className="card p-6" style={plan.hl ? { border: "1px solid rgba(59,130,246,0.5)" } : {}}>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                {plan.hl && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(37,99,235,0.3)", color: "#93c5fd" }}>Popular</span>}
              </div>
              <p className="text-3xl font-bold mb-4">{plan.price}{plan.period && <span className="text-sm font-normal" style={{ color: "var(--muted)" }}>{plan.period}</span>}</p>
              <ul className="space-y-2 text-sm mb-6" style={{ color: "var(--muted)" }}>
                {plan.features.map((f) => <li key={f}>&#10003; {f}</li>)}
              </ul>
              <button className={plan.hl ? "btn-primary w-full text-center" : "w-full py-2 rounded-lg font-medium"}
                style={plan.hl ? {} : { border: "1px solid var(--border)", color: "var(--muted)" }}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="max-w-4xl mx-auto px-4 py-8 text-center text-sm" style={{ color: "var(--muted)", borderTop: "1px solid var(--border)" }}>
        <p>DescribeIt &mdash; AI product description generator for e-commerce.</p>
      </footer>
    </main>
  );
}
