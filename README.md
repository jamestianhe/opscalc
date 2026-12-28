# OpsCalc Engineering Hub — Free Embeddable Niche B2B Calculator Micro-Tool Suite

A fast, zero-dependency, 100% static web hub containing four high-intent B2B calculators designed for organic SEO traffic, iframe backlink embeds (`?embed=1`), and contextual conversion to Gumroad digital toolkits.

## Included Calculators

1. **Manufacturing OEE, Six Sigma PPM & COPQ Calculator** (`calculators/oee-copq-calculator.html`)
   - Computes Availability, Performance, Quality, Overall OEE, gap to 85% World-Class OEE, Defect PPM, Sigma estimate, and annual scrap/rework savings.
   - Funnels to: Manufacturing Quality, OEE & COPQ BI Starter Kit ($39) — `https://onehandmen.gumroad.com/l/ieckrt`
2. **A/B Test Sample Size, MDE & CUPED Variance Reduction Calculator** (`calculators/ab-test-cuped-calculator.html`)
   - Computes sample size and test duration for conversion rate or continuous metrics, plus exact CUPED sample reduction and days saved from pre-experiment correlation (`rho`).
   - Funnels to: AI Agent Analytics Skill Pack ($29) — `https://onehandmen.gumroad.com/l/caskk`
3. **Cloud GPU vs. On-Premises AI Inference TCO Calculator** (`calculators/cloud-gpu-tco-calculator.html`)
   - Models hourly cloud GPU spend vs. hardware CapEx, power draw, PUE, electricity rate, and annual ops with an inline SVG 12/24/36-month breakeven chart.
   - Funnels to: n8n B2B Automation Blueprints ($39) — `https://onehandmen.gumroad.com/l/bpkle`
4. **US Import Tariff & Landed Cost Margin Calculator** (`calculators/import-tariff-landed-cost.html`)
   - Computes FOB, freight, insurance, base HTS duty, Section 301 additional tariff, statutory MPF ($32.71 min / $634.62 max), HMF (0.125%), true landed unit cost, and gross margin.
   - Funnels to: B2B Operations & Compliance Storefront — `https://onehandmen.gumroad.com`

## 2-Minute $0 Deployment Guide

### Option A: Cloudflare Pages ($0/month, unlimited bandwidth)
1. Push this folder (`bhw_calculator_hub`) to a public or private GitHub repository.
2. Open the Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Select the repository, leave the **Build command** blank, and set **Build output directory** to `/` (or `bhw_calculator_hub` if stored in a subfolder).
4. Click **Save and Deploy**. Your site goes live at `https://<project>.pages.dev` in under 60 seconds.
5. Replace `YOUR-DOMAIN-OR-PAGES-URL` in `sitemap.xml` and `robots.txt` with your live URL and submit the sitemap in Google Search Console.

### Option B: GitHub Pages ($0/month)
1. Push this folder to a GitHub repository.
2. Go to **Settings** -> **Pages** -> **Build and deployment** -> **Deploy from a branch** (`main`, `/ (root)`).
3. Your hub goes live at `https://<username>.github.io/<repo>/`.

### Embeddable Widget Feature (`?embed=1`)
Append `?embed=1` to any calculator URL to strip the site navigation and footer for clean iframe embedding on niche blogs, Notion pages, or internal wikis. Every calculator includes a one-click **Copy Embed Code** button.

## Cost & Realistic Profitability Timeline

- **Upfront Launch Cost**: $0 (free Cloudflare Pages / GitHub Pages subdomain; optional $10-$12/yr custom domain later).
- **Ongoing Monthly Cost**: $0/month (pure static HTML/CSS/JS, zero backend servers, zero third-party APIs).
- **Breakeven**: Immediate (first Gumroad conversion at $29-$59 yields pure profit; if adding a $12 custom domain later, 1 sale covers the full year).
- **First Sales Window**: 4-8 weeks via long-tail tool SEO + Reddit/community answers linking to the free calculators.
- **3-6 Month Steady-State Estimate**: $150-$600/month combined from cross-sold Gumroad toolkits and optional display/affiliate monetization once organic traffic matures.
