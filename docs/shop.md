# Shop

The trust's online shop runs on **Shopify**, a hosted platform, at
`shop.mountain-heritage.org`. Shopify hosts the product pages, basket,
checkout, payments, order emails and stock. Nothing about the shop lives
in this repo apart from a link to it.

Trustees manage products and orders in the Shopify admin
(`admin.shopify.com`), not in Sveltia.

## Why Shopify

The first version (2026) was built in this repo: products as a content
collection, a client-side basket, and a Worker route creating Stripe
Checkout Sessions. Stripe closed the trust's account during review in
October 2026, citing "fundraising activities", so it never took an order.
Rather than appeal or switch payment providers, the trustees chose
Shopify: they can run it themselves without a developer, and stock,
delivery and order handling come built in. The old code was removed; it
is in git history before the commit "remove stripe shop code" if ever
needed.

## Cost

This is the site's only paid service, agreed by the trustees.

- **Basic plan:** about £25/month, after a discounted trial for the
  first three months. The trial is the point to decide whether to keep it.
- **Card fees:** a percentage plus a fixed amount per sale through
  Shopify Payments. Check the current UK rates on the plan page.

## Setup checklist (one-off)

1. **Account:** own it from a role address (e.g. `shop@` or
   `enquiries@mountain-heritage.org`), not a personal one, and add the
   other trustees as staff so it doesn't depend on one person.
2. **Payments:** set up Shopify Payments. Describe the business as book
   and merchandise sales plus paid research services. Don't describe
   it as fundraising or donations. Donations go through JustGiving (see
   [donations.md](donations.md)), and the Stripe account was refused on
   that point. Shopify Payments in the UK is processed by Stripe. If it
   is refused too, enable PayPal as the payment method instead.
3. **Domain:** in Shopify, *Settings → Domains → Connect existing domain*,
   enter `shop.mountain-heritage.org`. In Cloudflare DNS add:

   | Type  | Name   | Target                | Proxy status |
   | ----- | ------ | --------------------- | ------------ |
   | CNAME | `shop` | `shops.myshopify.com` | DNS only (grey cloud) |

   It must be **DNS only**: Shopify issues the SSL certificate itself,
   and Cloudflare's proxy gets in the way of that. Then click *Verify* in
   Shopify.
4. **Branding:** logo, colours and fonts to match [brand.md](brand.md).
5. **Delivery:** UK flat rate to start, as before. Mark products that
   aren't posted (e.g. the research enquiry) as *not a physical product*
   so no address or postage is asked for.
6. **Policies:** add refund, privacy and terms pages in Shopify (it
   generates templates). Link back to the main site's privacy notice.

## Research enquiries

Trustees drafted a £24 "Research Enquiry" product. In Shopify it should
be a non-physical product, with a text field on the product page (the
theme's *custom line item property*/"text box" block) asking for the
details of the enquiry, so they arrive with the order.

## Linking the main site

Do this once the store is live on `shop.mountain-heritage.org`, not
before, or the links will go nowhere:

- Add `{ href: 'https://shop.mountain-heritage.org', label: 'Shop' }` to
  `navItems` in `src/components/Header.astro`.
- Add `/shop  https://shop.mountain-heritage.org  301` (and `/shop/*`)
  to `public/_redirects`, so the old placeholder URL lands on the store.
- Add a sentence about Shopify to `src/pages/privacy-notice.astro`:
  purchases are handled by Shopify under its privacy policy.
- Delete the Cloudflare Access application "MHT — Shop (pre-launch)",
  which gated the old `/shop` pages.
