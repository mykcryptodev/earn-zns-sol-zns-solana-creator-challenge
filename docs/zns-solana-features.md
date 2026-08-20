# ZNS Launchpad on Solana — Feature Reference

Technical and product features for creators evaluating ZNS Launchpad on Solana mainnet.

## Architecture

| Component | Technology |
| --- | --- |
| Token | SPL Token (Solana native) |
| Initial trading | Meteora Dynamic Bonding Curve (DBC) |
| Post-graduation | Meteora DAMM v2 |
| Quote asset | Wrapped SOL (wSOL) |
| Execution | Fully on-chain, no migration contracts |

### Launch Flow

1. **SPL token created** — standard Solana token mint
2. **Meteora DBC deployed** — bonding curve opens immediately
3. **Trading active** — users can buy/sell from block one
4. **Graduation** — automatic when threshold is met
5. **DAMM v2 pool** — liquidity migrates without manual intervention
6. **Continued trading** — no downtime during graduation

Source: [ZNS Smart Contracts of Launchpad](https://docs.znsconnect.io/smart-contracts-of-launchpad)

## AI Creation Suite

Six AI engines power the launch flow:

| Engine | Output |
| --- | --- |
| Naming (×3) | Catchy token names optimized for X/Telegram virality |
| Story (×3) | Token descriptions and hype copy |
| Art (×3) | Logo and promotional images |
| Video (×3) | Short-form promo clips |

Total time from idea to ready-to-post: **under 10 seconds**.

All generated assets are auto-watermarked: `$TICKER · CHAIN · ZNS`

## Safety Features

### Safe Launch Badges

Awarded automatically on deploy — no manual review:

| Badge | Requirements |
| --- | --- |
| Safe Launch | ≥ 30 days creator lockup OR 100% LP locked |
| Ultra Safe | ≥ 90 days creator lockup OR 100% LP locked |

Badges surface on: Trending, Explore, Heatmap, My Tokens

### On-Chain Protections

- Immutable programs (no upgrade permissions)
- No proxy contracts
- No owner-gated swap logic
- LP locked on-chain
- Anti-snipe protections available

## Fee Economics

| Fee Type | Rate | Notes |
| --- | --- | --- |
| LP fee | 1% per swap | All-in, no hidden protocol fee |
| Creator share | Up to 50% of LP fee | Configurable, up to 7 recipients |
| Referrer share | 30% of referred creator's fees | Via unified referral link |
| ZNS treasury | 20% of LP fee | Protocol sustainability |

### Volume Example

At **$100K daily volume**:

- Total LP fees: $1,000/day
- Creator earnings (50%): **$500/day**
- Referrer earnings (if applicable): varies

## Distribution Tools

| Tool | Description |
| --- | --- |
| Token page | Live page with chart, holders, discussion |
| Discussion | Built-in community chat per token |
| AI memes/videos | Auto-generated, watermarked promo content |
| Social sharing | One-click share to X and Telegram |
| Referral link | Unified link for tokens, domains, NFTs, games |
| Boost packages | Paid reach amplification (optional) |

## Portfolio Dashboard

URL: [zns.bio/launchpad/portfolio](https://zns.bio/launchpad/portfolio)

Features:

- View all launched tokens across chains
- Track volume and fee accrual in real time
- Claim accumulated commissions
- Manage referral earnings

## Comparison: Solana vs EVM Launches

| Feature | Solana | EVM (Base, etc.) |
| --- | --- | --- |
| Pool type | Meteora DBC → DAMM v2 | Uniswap v4 |
| Quote asset | wSOL | WETH |
| Graduation | Automatic | N/A (direct LP) |
| Hook | Native Meteora programs | ZNS Launch Hook |
| AI tools | Same 6-engine suite | Same 6-engine suite |
| Fee model | 1% LP fee | 1% LP fee |

## Supported Networks (Launchpad)

| Network | Status | Chain ID / Network |
| --- | --- | --- |
| Solana Mainnet | ✅ Live | Mainnet-beta |
| Base | ✅ Live | 8453 |
| Robinhood Chain | ✅ Live | 4663 |

## Links

- [Launch on Solana](https://zns.bio/launchpad/create?chain=solana)
- [Explore Tokens](https://zns.bio/launchpad#explore)
- [Portfolio](https://zns.bio/launchpad/portfolio)
- [Economics](https://zns.bio/launchpad#economics)
- [Technical Docs](https://docs.znsconnect.io/launchpad-technical-overview)
- [Contract Addresses](https://docs.znsconnect.io/contract-addresses-of-lauchpad)
