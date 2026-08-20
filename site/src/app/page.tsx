const features = [
  {
    title: "One-Click Solana Launch",
    description:
      "Deploy an SPL token through Meteora Dynamic Bonding Curve with automatic graduation to DAMM v2 — no code, no manual LP setup.",
  },
  {
    title: "AI-Powered Branding",
    description:
      "Six AI engines generate your token name, ticker, story, art, and promotional content in under 10 seconds.",
  },
  {
    title: "Locked Liquidity by Default",
    description:
      "Every launch ships with on-chain liquidity protections. Safe Launch badges surface rug-proof deployments automatically.",
  },
  {
    title: "Creator Fee Share",
    description:
      "Earn up to 50% of the 1% LP fee on every swap. Track earnings and claim commissions from your portfolio dashboard.",
  },
  {
    title: "Built-In Distribution",
    description:
      "Auto-watermarked assets, token discussion pages, and referral links that share to X and Telegram with your code baked in.",
  },
  {
    title: "Cross-Chain Identity",
    description:
      "Pair your launch with a ZNS domain for a unified Web3 identity across 90+ chains and the Solana ecosystem.",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect Solana Wallet",
    detail: "Open zns.bio/launchpad/create?chain=solana and connect Phantom, Solflare, or Backpack.",
  },
  {
    step: "02",
    title: "Generate Your Token",
    detail: "Use AI to craft name, ticker, description, and artwork — or bring your own brand assets.",
  },
  {
    step: "03",
    title: "Configure Launch Params",
    detail: "Set creator lockup, LP allocation, and fee recipients. Review Safe Launch score before deploying.",
  },
  {
    step: "04",
    title: "Launch & Promote",
    detail: "Confirm the transaction. Your token page goes live instantly with built-in social sharing tools.",
  },
  {
    step: "05",
    title: "Earn & Iterate",
    detail: "Monitor volume, claim LP fees from your portfolio, and boost reach with ZNS promotion packages.",
  },
];

const deliverables = [
  { label: "Creator Playbook", path: "/docs/creator-playbook.md" },
  { label: "Launch Checklist", path: "/docs/launch-checklist.md" },
  { label: "Token Concept ($PADFROG)", path: "/content/token-concept-padfrog.md" },
  { label: "Twitter Thread", path: "/content/twitter-thread.md" },
  { label: "Blog Post", path: "/content/blog-post.md" },
  { label: "Video Script", path: "/content/video-script.md" },
];

export default function Home() {
  return (
    <div className="hero-grid min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-sm font-semibold tracking-wide text-zinc-300">
          ZNS <span className="gradient-text">× Solana</span>
        </div>
        <a
          href="https://zns.bio/launchpad/create?chain=solana"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gradient-to-r from-[#9945ff] to-[#14f195] px-5 py-2 text-sm font-semibold text-black transition hover:opacity-90"
        >
          Launch on ZNS
        </a>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20">
        <section className="py-16 text-center md:py-24">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#14f195]">
            Superteam Earn · Creator Challenge
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Launch on Solana in{" "}
            <span className="gradient-text">One Click</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            A complete creator submission for the ZNS Solana Creator Challenge —
            showcasing ZNS Launchpad&apos;s no-code token deployment, Meteora DBC
            architecture, AI branding tools, and creator economics on Solana
            mainnet.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://zns.bio/launchpad/create?chain=solana"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Try ZNS Launchpad
            </a>
            <a
              href="https://github.com/mykcryptodev/earn-zns-sol-zns-solana-creator-challenge"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-8 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500"
            >
              View Submission Repo
            </a>
          </div>
        </section>

        <section className="glow-card mb-16 rounded-2xl p-8 md:p-10">
          <h2 className="text-2xl font-bold">Token Concept: $PADFROG</h2>
          <p className="mt-4 max-w-3xl text-zinc-400 leading-relaxed">
            This submission includes a fully documented token launch concept —
            <strong className="text-zinc-200"> Pad Frog ($PADFROG)</strong> — a
            community memecoin celebrating ZNS Launchpad&apos;s Solana debut. The
            concept covers AI art prompts, narrative, launch parameters, and a
            7-day promotion calendar ready to deploy on{" "}
            <a
              href="https://zns.bio/launchpad/create?chain=solana"
              className="text-[#14f195] underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              ZNS Launchpad
            </a>
            .
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Ticker", "$PADFROG"],
              ["Chain", "Solana Mainnet"],
              ["Quote Asset", "wSOL"],
              ["Creator Fee", "50% of LP fee"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-black/30 p-4">
                <dt className="text-xs uppercase tracking-wider text-zinc-500">
                  {label}
                </dt>
                <dd className="mt-1 font-semibold text-zinc-100">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Why ZNS Launchpad on Solana
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="glow-card rounded-2xl p-6 transition hover:border-[#9945ff]/40"
              >
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Creator Launch Flow
          </h2>
          <ol className="space-y-4">
            {steps.map((item) => (
              <li
                key={item.step}
                className="flex gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
              >
                <span className="font-mono text-2xl font-bold text-[#9945ff]">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Submission Deliverables
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <a
                key={item.label}
                href={`https://github.com/mykcryptodev/earn-zns-sol-zns-solana-creator-challenge/blob/main${item.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card rounded-xl p-5 text-sm font-medium transition hover:border-[#14f195]/40"
              >
                {item.label} →
              </a>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
          <h2 className="text-2xl font-bold">Ready to Launch?</h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            ZNS Launchpad is live on Solana. No code. Built-in liquidity.
            AI-powered creation. Start building your on-chain creator economy
            today.
          </p>
          <a
            href="https://zns.bio/launchpad/create?chain=solana"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-[#9945ff] to-[#14f195] px-10 py-3 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Launch Your Token on Solana
          </a>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-8 text-center text-xs text-zinc-500">
        ZNS Solana Creator Challenge · Superteam Earn · Submission by{" "}
        <a
          href="https://github.com/mykcryptodev"
          className="text-zinc-400 hover:text-zinc-200"
          target="_blank"
          rel="noopener noreferrer"
        >
          mykcryptodev
        </a>
      </footer>
    </div>
  );
}
