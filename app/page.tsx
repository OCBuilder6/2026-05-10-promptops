"use client";

import { useState } from "react";

const NAV_LINKS = ["Features", "How It Works", "Pricing"];

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="font-semibold text-zinc-900 text-lg">PromptOps</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors font-medium">
            Sign in
          </button>
          <a
            href="#demo"
            className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Try free
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
          Now with AI model A/B testing
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 leading-[1.05] tracking-tight mb-6">
          Your AI prompts deserve{" "}
          <span className="text-violet-600">version control.</span>
        </h1>
        <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop storing prompts in Notion docs and Slack threads. PromptOps gives
          your team a single platform to write, test, version, and deploy AI
          prompts — with analytics that actually matter.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#demo"
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-colors shadow-lg shadow-violet-200"
          >
            Try the live demo →
          </a>
          <button className="border border-zinc-200 hover:border-zinc-300 text-zinc-700 font-medium px-7 py-3.5 rounded-xl text-base transition-colors bg-white">
            Book a demo
          </button>
        </div>
        <p className="mt-5 text-sm text-zinc-400">
          Free forever for individuals · No credit card required
        </p>
      </div>

      {/* Hero stats */}
      <div className="max-w-3xl mx-auto mt-20 grid grid-cols-3 gap-8">
        {[
          { n: "12k+", label: "Prompts managed" },
          { n: "340+", label: "Teams onboarded" },
          { n: "4.2×", label: "Faster iteration" },
        ].map(({ n, label }) => (
          <div key={label} className="text-center">
            <div className="text-4xl font-bold text-zinc-900">{n}</div>
            <div className="text-sm text-zinc-400 mt-1">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: "📁",
    title: "Prompt Library",
    description:
      "Organize prompts by project, tag, and model. Search across your entire prompt library in milliseconds. No more Ctrl+F in a Google Doc.",
  },
  {
    icon: "🔁",
    title: "Version Control",
    description:
      "Every prompt change is tracked with a full diff. Roll back to any version in one click. Know exactly who changed what and when.",
  },
  {
    icon: "🧪",
    title: "Live Testing",
    description:
      "Test prompts against real AI models directly in the browser. Compare outputs side-by-side and measure latency, token usage, and cost.",
  },
  {
    icon: "📊",
    title: "Analytics Dashboard",
    description:
      "Track which prompts are deployed, how often they're called, and their cost over time. Optimize before it hits your bill.",
  },
  {
    icon: "⚡",
    title: "One-Click Deploy",
    description:
      "Push prompts to production via API or SDK. Your app always fetches the latest approved version — no redeployments needed.",
  },
  {
    icon: "🔗",
    title: "Team Collaboration",
    description:
      "Review, comment, and approve prompt changes before they go live. Built-in approval workflows for regulated industries.",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-zinc-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Everything your prompt engineering team needs
          </h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            From solo developers to enterprise AI teams — PromptOps scales with
            your workflow.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-zinc-100 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-semibold text-zinc-900 mb-2">{title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    step: "01",
    title: "Write your prompt",
    description:
      "Use our rich editor with syntax highlighting for variables, system instructions, and multi-turn conversations.",
  },
  {
    step: "02",
    title: "Test against live models",
    description:
      "Run your prompt against Claude, GPT-4, Gemini, and Llama side-by-side. See latency, tokens, and cost at a glance.",
  },
  {
    step: "03",
    title: "Deploy with confidence",
    description:
      "Merge approved versions to production. Your apps fetch the latest prompt automatically via our API or SDK.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            From messy docs to a clean workflow
          </h2>
          <p className="text-lg text-zinc-500 max-w-xl mx-auto">
            Three steps to ship AI features without the prompt chaos.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {STEPS.map(({ step, title, description }) => (
            <div key={step} className="relative">
              <div className="text-6xl font-black text-zinc-100 mb-4">
                {step}
              </div>
              <h3 className="font-semibold text-zinc-900 text-lg mb-2">
                {title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestResult {
  response: string;
  latency: number;
  inputTokens: number;
  outputTokens: number;
  cost: string;
  model: string;
  error?: string;
}

const DEFAULT_SYSTEM = `You are a concise customer support agent for a B2B SaaS company. 
Always respond in 2-3 sentences maximum. Be friendly but professional.
If you don't know something, say so honestly.`;

const DEFAULT_USER = "Hi, I need help resetting my password. What should I do?";

function PromptTester() {
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM);
  const [userMessage, setUserMessage] = useState(DEFAULT_USER);
  const [result, setResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [version, setVersion] = useState(1);

  const runTest = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/test-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt, userMessage }),
      });
      const data = await res.json();
      setResult(data);
      if (!data.error) setVersion((v) => v + 1);
    } catch {
      setResult({ response: "", latency: 0, inputTokens: 0, outputTokens: 0, cost: "0", model: "", error: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-24 px-6 bg-gradient-to-b from-violet-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            🟣 Live demo — real AI responses
          </div>
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Test a prompt right now
          </h2>
          <p className="text-lg text-zinc-500">
            Edit the system prompt and user message below, then run it against
            Claude Haiku.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 shadow-xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 py-3 bg-zinc-50 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400 font-mono">
                v{version}.0 · customer-support-agent
              </span>
              <span className="text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded font-semibold">
                claude-haiku
              </span>
            </div>
          </div>

          <div className="p-6 grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-2">
                  System Prompt
                </label>
                <textarea
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  rows={7}
                  className="w-full text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-violet-300 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-2">
                  User Message
                </label>
                <textarea
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  rows={3}
                  className="w-full text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-violet-300 font-mono"
                />
              </div>
              <button
                onClick={runTest}
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                {loading ? "Running…" : "▶  Run prompt"}
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-2">
                AI Response
              </label>
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 min-h-[200px] text-sm text-zinc-700 leading-relaxed">
                {loading && (
                  <div className="flex items-center gap-2 text-violet-500">
                    <span className="animate-spin">⟳</span> Generating…
                  </div>
                )}
                {result?.error && (
                  <p className="text-red-500">{result.error}</p>
                )}
                {result && !result.error && (
                  <p className="whitespace-pre-wrap">{result.response}</p>
                )}
                {!loading && !result && (
                  <p className="text-zinc-300 italic">
                    Output will appear here after you run the prompt.
                  </p>
                )}
              </div>

              {result && !result.error && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { label: "Latency", value: `${result.latency}ms` },
                    { label: "Input tokens", value: result.inputTokens },
                    { label: "Output tokens", value: result.outputTokens },
                    { label: "Cost", value: `$${result.cost}` },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="bg-white border border-zinc-100 rounded-lg px-3 py-2"
                    >
                      <div className="text-xs text-zinc-400">{label}</div>
                      <div className="text-sm font-semibold text-zinc-800">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 text-xs text-zinc-400 text-center">
                Results auto-versioned · Free plan: 100 runs/mo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For individual developers exploring prompt engineering.",
    cta: "Get started",
    ctaStyle: "border border-zinc-200 text-zinc-800 hover:border-zinc-300",
    features: [
      "25 prompts",
      "100 test runs / month",
      "Version history (7 days)",
      "1 model (Claude Haiku)",
      "Community support",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For AI teams shipping production features.",
    cta: "Start free trial",
    ctaStyle: "bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-200",
    features: [
      "Unlimited prompts",
      "10,000 test runs / month",
      "Full version history",
      "5 models (GPT-4, Claude, Gemini…)",
      "A/B testing & analytics",
      "Prompt deploy API",
      "5 team members",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large teams with compliance and scale requirements.",
    cta: "Contact sales",
    ctaStyle: "border border-zinc-200 text-zinc-800 hover:border-zinc-300",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "SSO / SAML",
      "Custom model endpoints",
      "Audit logs & compliance",
      "SLA & dedicated support",
      "On-prem deployment",
    ],
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-zinc-500">
            Start free. Scale as your team grows.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 border ${
                plan.highlight
                  ? "bg-violet-600 border-violet-600 text-white"
                  : "bg-white border-zinc-100"
              }`}
            >
              {plan.highlight && (
                <div className="text-xs font-bold text-violet-200 uppercase tracking-widest mb-3">
                  Most popular
                </div>
              )}
              <div className="font-semibold text-lg mb-1">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.period && (
                  <span
                    className={`text-sm ${
                      plan.highlight ? "text-violet-200" : "text-zinc-400"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>
              <p
                className={`text-sm mb-6 ${
                  plan.highlight ? "text-violet-100" : "text-zinc-500"
                }`}
              >
                {plan.description}
              </p>
              <button
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors mb-7 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </button>
              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span
                      className={plan.highlight ? "text-violet-200" : "text-violet-500"}
                    >
                      ✓
                    </span>
                    <span className={plan.highlight ? "text-violet-50" : "text-zinc-600"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-zinc-900 mb-5">
          Stop losing prompts to Slack
        </h2>
        <p className="text-lg text-zinc-500 mb-10">
          Join 340+ teams that manage AI prompts like software engineers manage
          code. Ship faster, break less, scale confidently.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#demo"
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors shadow-lg shadow-violet-200"
          >
            Start for free →
          </a>
          <button className="border border-zinc-200 hover:border-zinc-300 text-zinc-700 font-medium px-8 py-4 rounded-xl text-base transition-colors">
            Schedule a demo
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-100 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-xs">P</span>
          </div>
          <span className="font-semibold text-zinc-700">PromptOps</span>
        </div>
        <p className="text-sm text-zinc-400">
          © 2026 PromptOps. Built by RichF Labs.
        </p>
        <div className="flex gap-5 text-sm text-zinc-400">
          {["Privacy", "Terms", "Docs", "Blog"].map((l) => (
            <a key={l} href="#" className="hover:text-zinc-600 transition-colors">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PromptTester />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
