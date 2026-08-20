# ZNS Solana Creator Playbook

A practical guide for creators launching tokens on **ZNS Launchpad** (Solana mainnet).

## Overview

ZNS Launchpad on Solana lets anyone deploy a tradeable SPL token through a native **Meteora Dynamic Bonding Curve (DBC)** that automatically graduates into a **DAMM v2** liquidity pool. No smart contract knowledge, no manual LP setup, no migration scripts.

| Property | Solana Launch |
| --- | --- |
| Token standard | SPL Token |
| Initial pool | Meteora DBC |
| Graduation | Automatic → DAMM v2 |
| Quote asset | Wrapped SOL (wSOL) |
| LP fee | 1% flat (all-in) |
| Creator share | Up to 50% of LP fee |
| Referrer share | 30% of referrer's cut |

## Prerequisites

1. **Solana wallet** — Phantom, Solflare, Backpack, or any Wallet Standard-compatible wallet
2. **SOL for gas** — typically < 0.05 SOL for deployment
3. **Token concept** — name, ticker, narrative (AI can generate these)
4. **Optional: ZNS domain** — unify your creator identity across chains at [zns.bio/search](https://zns.bio/search)

## Step-by-Step Launch

### 1. Open the Solana Launchpad

Navigate to: **[zns.bio/launchpad/create?chain=solana](https://zns.bio/launchpad/create?chain=solana)**

This pre-selects Solana mainnet in the chain picker.

### 2. Connect Your Wallet

Click **Connect Wallet** and approve the connection. Ensure you are on **Solana Mainnet** (not devnet).

### 3. Generate or Enter Token Details

Use the AI creation flow or enter manually:

- **Name** — full token name (e.g., "Pad Frog")
- **Ticker** — 3–6 character symbol (e.g., "PADFROG")
- **Description** — 1–3 sentences for your token page
- **Image** — upload PNG/JPG or generate with AI

The AI engines can produce all four in a single pass. Review output for accuracy and brand fit before proceeding.

### 4. Configure Launch Parameters

Review these on-chain settings carefully:

| Parameter | Recommendation | Why |
| --- | --- | --- |
| Creator lockup | ≥ 30 days | Earns Safe Launch badge; signals commitment |
| LP allocation | ≥ 95% to LP | Higher trust score; better Safe Launch rating |
| Creator buy | ≤ 2% | Avoids sniper/rug optics |
| Fee recipients | Up to 7 wallets | Split with team, advisors, or community |

**Safe Launch badges** are awarded automatically based on immutable on-chain parameters — no application required.

### 5. Review Safe Launch Score

Before confirming, check your launch score:

- **Safe Launch** — ≥ 30d creator lockup OR 100% LP locked
- **Ultra Safe** — ≥ 90d creator lockup OR 100% LP locked

These badges appear on Trending, Explore, Heatmap, and My Tokens views.

### 6. Deploy

Confirm the transaction in your wallet. After deployment:

- Your token page goes live on ZNS Launchpad
- Trading opens immediately on the Meteora DBC
- Graduation to DAMM v2 happens automatically at threshold
- Discussion page and social sharing tools activate

### 7. Promote

Use built-in ZNS tools:

- **AI-generated memes/videos** — auto-watermarked with `$TICKER · SOLANA · ZNS`
- **Token discussion page** — community hub on ZNS
- **Referral link** — earn 30% of referred creators' LP fees
- **Boost packages** — paid reach amplification (optional)

### 8. Track & Claim Earnings

Visit **[zns.bio/launchpad/portfolio](https://zns.bio/launchpad/portfolio)** to:

- View all launched tokens
- Monitor volume and fee accrual
- Claim accumulated LP fee commissions

## Creator Economics

Every swap on your token's pool pays a **1% LP fee** split as:

| Recipient | Share of LP Fee |
| --- | --- |
| Creator | 50% (default, configurable) |
| Referrer | 30% (if referred) |
| ZNS Treasury | 20% |

**Example:** At $100K daily volume, creator earnings ≈ **$500/day** (50% of $1,000 total LP fees).

There is no separate protocol fee — 1% is all-in.

## Technical Architecture (Solana)

```
1. Create SPL token
2. Deploy Meteora DBC pool
3. Open bonding curve → trading begins
4. Graduation threshold reached
5. DAMM v2 pool created automatically
6. Trading continues without interruption
```

Key properties:

- Immutable programs (no upgrade keys)
- No proxy contracts
- No manual migration
- Fully on-chain settlement

Source: [ZNS Launchpad Technical Overview](https://docs.znsconnect.io/launchpad-technical-overview)

## Content Promotion Checklist

After launch, publish content across channels:

- [ ] Twitter/X thread (see `content/twitter-thread.md`)
- [ ] Long-form blog post (see `content/blog-post.md`)
- [ ] Short walkthrough video (see `content/video-script.md`)
- [ ] Share token page link on Telegram/Discord
- [ ] Pin launch announcement in community channels
- [ ] Engage on token discussion page

## Common Mistakes to Avoid

1. **Launching without a narrative** — memecoins live or die on story; use AI as a starting point, then refine
2. **Skipping Safe Launch params** — traders filter by badge; weak params = less visibility
3. **No post-launch content** — deployment is step 1; distribution is step 2
4. **Ignoring portfolio dashboard** — unclaimed fees are lost opportunity
5. **Wrong network** — double-check Solana mainnet before signing

## Resources

- [ZNS Launchpad (Solana)](https://zns.bio/launchpad/create?chain=solana)
- [Launchpad Portfolio](https://zns.bio/launchpad/portfolio)
- [ZNS Docs](https://docs.znsconnect.io)
- [Launchpad Technical Overview](https://docs.znsconnect.io/launchpad-technical-overview)
- [ZNS on X](https://twitter.com/ZNSConnect)
- [ZNS Telegram](https://t.me/znsconnect)
