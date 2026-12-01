# Orchard Park by Caivan (`orchardparkbycaivan.com`)

SEO-focused Next.js App Router landing page & pre-construction buyer blog for **Orchard Park by Caivan** in South Caledon (Mayfield Road & Chinguacousy Road), operated independently by **Team Arora** (RE/MAX Real Estate Centre Inc., Brokerage).

## Brand & Visual System

Styled directly around Caivan’s official Orchard Park palette:
- **Orchard Green (Primary)**: `#556D3E`
- **Deep Canopy Green**: `#243419` / `#141E0E`
- **Orchard Lime Accent**: `#BEDC54`
- **Botanical Sage & Warm Paper**: `#BCCCA7`, `#EDF2E6`, `#F8F9F4`

Includes locally optimized official Caivan Orchard Park renders and Caivan’s November 24, 2026 Amenity Map PDF (`public/documents/orchard-park-amenity-map.pdf`).

## Shared preconstruction lead intake

All Orchard Park forms post to `/api/register`. The server appends to the private Navera Leads spreadsheet, on the `Sheet1` tab, with project `orchard-park-by-caivan` and domain `orchardparkbycaivan.com`. Use the same spreadsheet and service account as Navera through the server variables in `.env.example`.

Columns A:AM keep the Navera layout. Column AN, `Additional Answers`, stores the form name, optional message and selected buyer resource as JSON. The intake preserves separate email and SMS consent, the submission page, and first and latest campaign attribution. Zapier can use the `Project` column for routing and `Additional Answers` for project-specific details.

The API confirms a registration only after Sheets acknowledges one saved row. The thank-you page and conversion event use the accepted submission ID.

## Google Tag Manager, GA4 & Google Ads Setup

Add your IDs in `.env.local` (or Vercel Project Environment Variables) and redeploy:

```bash
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-123456789
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=YourLeadConversionLabel
NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL=YourPhoneClickLabel
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=YourSearchConsoleToken
```

### Easy Google Ads Conversion Setup
You can track conversions via **any** of these built-in methods:
1. **Direct Google Ads Tag**: Set `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`. Every confirmed lead fires `gtag('event', 'conversion', { send_to: 'AW-XXXX/LABEL', transaction_id: leadId, value: 1.0, currency: 'CAD' })` once on `/thank-you`.
2. **GTM Custom Event Triggers**:
   - `generate_lead` — fired once on `/thank-you` after server-confirmed lead persistence (`transaction_id`, `project`, `utm_source`, `home_interest`, `is_realtor`).
   - `phone_click` — fired when clicking `tel:+1-416-910-8923` anywhere on the site.
   - `amenity_map_download` — fired when downloading Caivan’s Amenity Map PDF.

## Local Development & Verification

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # TypeScript typecheck
npm run build    # Production build
```
