# MarginPilot

MarginPilot is a practical ecommerce unit-economics workspace. It helps independent sellers estimate per-order profit, marketplace fees, target pricing and break-even sales volume.

## Current features

- Product profit calculator with product, shipping, packaging, marketing and marketplace fee inputs.
- Marketplace fee estimator with percentage, fixed and additional per-order charges.
- Target selling-price estimate for a chosen profit margin.
- Break-even unit calculator using per-order contribution and monthly fixed costs.
- Currency display options for USD, GBP, EUR, CAD, AUD and PKR.
- Responsive layout with no account or backend requirement.
- Practical seller guides and visible FAQs.
- Standalone privacy, terms, disclaimer and contact pages.
- Basic search metadata, social sharing metadata, favicon and crawler access file.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Calculation assumptions

- Percentage marketplace fees are calculated against the entered selling price.
- Fixed and additional fees are treated as per-order amounts.
- Profit is selling price less entered variable costs and estimated marketplace fees.
- Break-even units are monthly fixed costs divided by positive contribution per sale, rounded up.
- Taxes, refunds, discounts, storage, returns, payment reserves and other costs are excluded unless entered in an available field.

Marketplace fee structures vary. Users should confirm exact charges with their selling platform.

## Deployment

The app builds to the static `dist/` directory and can be hosted on a static hosting platform such as Cloudflare Pages. No domain, DNS or deployment configuration is included yet.


## Launch checklist

- Replace the contact-email placeholders in the policy and contact pages with a monitored public address.
- Add the final production domain to the sitemap and canonical metadata once the domain is selected.
- Review the privacy policy again before enabling analytics, advertising scripts, cookies, forms or third-party embeds.
- Complete accessibility, cross-browser and mobile-device checks before publishing.
