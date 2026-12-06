# Veteran Impact Alliance

This is the official website code for Veteran Impact Alliance (VIA) at [viavets.org](https://viavets.org). The organization is in formation.

The site does not claim 501(c)(3) status, does not call gifts tax-deductible, and does not accept donations.

The official logo is the raster file in `public/brand/via-logo-original.jpg`. Do not redraw it. `public/brand/via-logo.jpg` is that same file, resized for the pages. Favicons are crops of the official mark, not a new drawing.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run favicons
npm run dev
```

The dev server listens on port **4180**: [http://127.0.0.1:4180](http://127.0.0.1:4180).

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

## Deploy

The site is a static Astro build. Either host below has a free tier that can serve `viavets.org`.

### Netlify

1. Push this repository to the Git host you use.
2. In Netlify, add a new site from that repository.
3. Build command: `npm run build`. Publish directory: `dist`. `netlify.toml` already sets both.
4. Deploy. Netlify Forms reads the three forms (`post-interest`, `launch-list`, `contact`) from the built HTML. After the first production deploy, open **Forms** in the Netlify dashboard and confirm all three appear. Submit one test on each.
5. Forms are delivered only after that Netlify deploy. A local preview does not send email.

`src/data/site.ts` sets `formMode` to `"netlify"` so the forms include `data-netlify="true"`. Leave that value if you host on Netlify.

### Vercel

1. Import the repository in Vercel. Framework preset: Astro. `vercel.json` sets the build command and `dist` output.
2. Netlify Forms do not run on Vercel. Before the first production deploy, edit `src/data/site.ts`:
   - Set `formMode` to `"formspree"`.
   - Replace `YOUR_FORM_ID` in `formEndpoint` with the id from a form you create at [formspree.io](https://formspree.io).
3. Create one Formspree form, or three if you want separate inboxes. The three site forms post to the same endpoint and set a subject (`VIA post interest`, `VIA launch list`, `VIA contact`).
4. Formspree’s `_next` field returns people to `https://viavets.org/thanks`.
5. Redeploy after the edit. Send a test from each form.

## Connect viavets.org

The domain is registered at Squarespace. Keep Squarespace as the registrar. Point DNS at the host. Do not change nameservers unless you intend to move DNS itself.

Use the apex domain `viavets.org` as the primary URL, and redirect `www.viavets.org` to it. Add both names in the host so it can issue certificates.

### In the host

**Netlify:** Site configuration → Domain management → Add domain → `viavets.org`, then add `www.viavets.org`. Set `viavets.org` as the primary domain. Netlify will show the records to create. They are the ones below if Netlify has not changed its load-balancer addresses. If the dashboard shows different addresses, use the dashboard.

**Vercel:** Project → Settings → Domains → add `viavets.org` and `www.viavets.org`. Set `viavets.org` as the primary domain so `www` redirects to it. Use the records below unless Vercel’s domain screen shows different targets.

### In Squarespace

1. Sign in at Squarespace and open **Domains**.
2. Open `viavets.org` → **DNS** → **DNS settings**.
3. If a Squarespace website is connected to the domain, disconnect it. Preset Squarespace website records will override custom records.
4. Remove existing **A** records on `@` and any **CNAME** on `www` that still point at Squarespace.
5. Add the records for the host you chose. Squarespace calls the apex host `@`.

**If the site is on Vercel**

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

**If the site is on Netlify**

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `75.2.60.5` |
| A | `@` | `99.83.190.102` |
| CNAME | `www` | your site subdomain, such as `something.netlify.app` |

Use the exact `www` target Netlify shows. It is not the same for every site.

6. Save. Certificates are issued by the host after DNS resolves. That can take from a few minutes to 48 hours. Do not enable a separate Squarespace SSL product for this domain.

HTTPS is the live URL: `https://viavets.org`.

## Forms

| Form | Page | Netlify form name |
| --- | --- | --- |
| Post consultation | `/for-posts` | `post-consultation` |
| Post Financial Snapshot | `/posts/financial-snapshot` | `post-financial-snapshot` |
| Launch list | `/donate` | `launch-list` |
| Contact | `/contact` | `contact` |

### Post Financial Snapshot

`/posts/financial-snapshot` is the consultation financial intake. A draft is stored in the browser’s localStorage under `via-financial-snapshot-v1` and is never written into this repository. Do not commit submissions, uploads, or exports.

Jake plans to host on Vercel. Netlify Forms do not run there, so the recommended mode for this form is Formspree:

1. Create one Formspree form for the snapshot.
2. In `src/data/site.ts`, set `formMode` to `"formspree"`.
3. Replace `YOUR_FORM_ID` in `formEndpoint` with that form’s id. That single URL is the TODO endpoint for this intake and for the other site forms.

File upload stays off while the endpoint is still the placeholder, or while `formMode` is `"netlify"`. After the real Formspree URL is set, the document step accepts files. Until then, the page tells the post that VIA will request the documents after the consultation. The form never asks for Social Security numbers, full bank account numbers, or passwords.

Each form includes a honeypot and a required privacy checkbox. None of them take a payment while donations are closed.

## Donations flag

`donationsEnabled` in `src/data/site.ts` is `false`. Leave it false until all of these are true:

- VIA is incorporated.
- VIA is registered with the Florida Department of Agriculture and Consumer Services under Chapter 496 (charitable solicitation).
- Counsel confirms VIA may solicit.

With the flag **off**, `/donate` explains the work gifts are meant to fund and offers a “join the list” form. It has no payment button.

With the flag **on**:

1. Set `donationUrl` to a real payment link: a Stripe Payment Link, a Givebutter campaign, a Zeffy form, or a PayPal donation link.
2. Paste the disclosure required by Fla. Stat. 496.411 into `solicitationDisclosure`.
3. Put the FDACS registration number in `solicitationRegistration`.

Do not invent the disclosure or the number. If the flag is on and those fields are empty, the page shows TODO slots instead of a live gift button. The README list below repeats those TODOs.

## Brand

Colors, used as specified:

| Name | Hex |
| --- | --- |
| Olive | `#4B5320` |
| Navy | `#101E2C` |
| Charcoal | `#252525` |
| Steel gray | `#9CA3AF` |
| White | `#FFFFFF` |

Steel gray is used for rules and borders. Body text is charcoal, which meets WCAG AA on white. Olive and navy text on white also clears AA.

The logo is used whole, on white. There is no approved reverse version, so the color logo is not placed on navy.

## TODO placeholders

Nothing below is invented content. Do not fill these with guessed names, numbers, or partners.

1. **Formspree endpoint, required for Vercel and recommended for the financial snapshot.** `formMode` and `formEndpoint` in `src/data/site.ts`. The URL still contains `YOUR_FORM_ID`.
2. **Public email.** None is published. Contact is the form only. `src/pages/contact.astro` and `src/pages/privacy.astro`.
3. **Phone number.** Not published. Do not invent one.
4. **Street or mailing address.** Not published. Do not publish a home address.
5. **Privacy-request address.** The privacy notice says to use the contact form. The notice itself is marked for counsel review on `/privacy`.
6. **Counsel review of the privacy notice.** Visible TODO on `/privacy`.
7. **Incorporation status.** Copy says VIA is in formation and not yet incorporated. Update it after Sunbiz accepts the articles, including the document number, only once that number is real.
8. **EIN.** Do not add until the IRS issues one.
9. **501(c)(3) determination.** Do not claim tax-exempt status or deductibility until a determination letter exists. `donationsEnabled` stays false until then, and until item 10 is done.
10. **Florida charitable solicitation registration and the Fla. Stat. 496.411 disclosure.** `solicitationRegistration` and `solicitationDisclosure` in `src/data/site.ts`. Do not invent them.
11. **Payment link.** `donationUrl` in `src/data/site.ts`. Stripe Payment Link, Givebutter, Zeffy, or PayPal. Empty until donations are actually open.
12. **Donor solicitation copy from the brand packet.** Held until counsel says VIA may solicit. The donate page describes intended use without a campaign.
13. **Board and other team members.** Only Jake Whetstone is named, as founder. Other directors are not chosen.
14. **Approved fees.** Planning ranges exist in the brand packet and are illustrative. They are not on the site.
15. **Approved budget and sponsorship levels.** Illustrative figures in the packet are not on the site.
16. **Partners, pilots, testimonials, and impact statistics.** None are confirmed. Do not add logos for the VFW, the American Legion, or AMVETS. Those names appear only as the kinds of organizations VIA intends to serve.
17. **Vector, reverse, and monochrome logo.** Still to be commissioned. Keep using the raster master.
18. **Trademark.** Do not add ® or ™. Clearance is pending.
19. **Social profiles.** None are linked.
20. **Analytics.** None are installed.
21. **Official contact details in the footer** once items 2–4 exist.

Search the repository for `TODO` to find the markers in source.
