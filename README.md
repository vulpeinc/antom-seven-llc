# ANTOM SEVEN LLC — Corporate Website

Static website (HTML/CSS/JS/SVG, no build step). Fonts self-hosted (Inter, Manrope — SIL OFL). No external requests.

## Data used (source)
| Field | Value | Source |
|---|---|---|
| Legal name | ANTOM SEVEN LLC | Articles of Organization (WY SOS, filed Nov 23, 2026, ID 2026-002142067) |
| Entity / State | Limited liability company / Wyoming | Articles of Organization |
| Principal office & mailing | 525 Randall Ave, Ste 100-890, Cheyenne, WY 82001 | Articles of Organization |
| Registered agent | Registered Agents Inc, 30 N Gould St, Ste R, Sheridan, WY 82801 | Articles of Organization |
| Activity | Marketing and creative services; content creation; communication solutions for brands and businesses | Client intake |
| E-mail | contacto@antomseven.com | Client request (Dec 11, 2026) |
| Domain | antomseven.com | Client |
| Packages & Pricing (3 tiers, EUR) and billing/refund clause | as provided | Client request (Dec 11, 2026) |

## Not published (on purpose)
Owner/member name, passport data, phone number (+57, foreign — publish only if the client confirms), EIN (not issued yet), organizer data.

## Structure
```
index.html  about.html  privacy.html  terms.html
style.css   script.js   vercel.json   README.md
assets/  logo-mark.svg favicon.svg hero-creative.svg about-creative.svg
         apple-touch-icon.png og-image.png fonts/
```

## Domain
www.antomseven.com (canonical and og:url set on every page).

## Deploy — GitHub + Vercel
1. Create a GitHub repository and upload all files in this folder (keep the structure).
2. Vercel → Add New → Project → import the repo.
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command / Output Directory / Install Command: **empty**
3. Deploy.
4. Settings → Domains: add `www.antomseven.com` (Production) and `antomseven.com` (redirect 308 → www).

## DNS (at the registrar)
| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `cname.vercel-dns.com` |

Use the exact DNS values shown by Vercel if Vercel provides project-specific records.
Do not delete MX, SPF, DKIM, DMARC or Google verification records used for email.

## Notes for KYC
- Address 525 Randall Ave, Ste 100-890 is a virtual/mail-handling address. It must match the address used on bank/fintech applications.
- E-mail uses the company domain (contacto@antomseven.com). Make sure the mailbox receives mail (MX records) before publishing.

## Change log
- 2026-12-11: e-mail changed to contacto@antomseven.com on all pages; Packages & Pricing section added below Our services; Privacy and Terms now state legal name, Wyoming and business address in the opening paragraph; Terms §9 Billing, Cancellations & Refunds added (Contact moved to §10).
