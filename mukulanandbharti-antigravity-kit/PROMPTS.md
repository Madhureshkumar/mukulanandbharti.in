# Antigravity Prompts — mukulanandbharti.in

How to use: paste `AGENTS.md` into your project root first. Then run these
prompts **one at a time**. Approve the plan, review the diff, test on your
phone, commit. Never paste the next prompt until the previous one is verified.
Replace [brackets] with your real details.

## Prompt 0 — Setup (no agent, 30 min)
Install Antigravity, Git, and Node. Create the project folder and a private
GitHub repo. Put `AGENTS.md` in the root. Keep ready: WhatsApp number,
Instagram handle, 3 spec video files or posters.

## Prompt 1 — Plan
```
/plan Read AGENTS.md. Plan a static Astro site with pages /, /work,
/packages, /about, /start, /privacy, /terms and a 404 page. All editable
content must come from src/data/site.ts. Mobile-first, WhatsApp as the
primary call to action. List every file, component, and the acceptance
criteria for each page. Do not write code yet.
```

## Prompt 2 — Scaffold
```
Approved. Create the Astro project structure from the plan only — folders,
empty pages, and components. No styling yet. Run the build and show me the
output. List every file you created.
```

## Prompt 3 — Data and layout
```
Create src/data/site.ts with this content: owner name Mukul Anand Bharti,
WhatsApp [your number], Instagram [your handle], packages Trial ₹1,499
(1 video), Starter ₹4,999 (3 videos), Monthly ₹9,999 (8 videos) and
₹14,999 (12 videos), scope 20-30s 9:16 captions script-approval-first
1 revision, and the FAQs I paste below. Then build the base layout with
header, footer, and a sticky mobile WhatsApp button. CSS variables:
background #FFF9F2, ink #1A1512, accent #E8590C. Fonts Poppins + Hind.
[paste your FAQs]
```

## Prompt 4 — Homepage
```
Build the homepage sections in this order: hero, honest proof strip
(building in public, spec work labelled, AI content labelled), 3 work
previews, problem and offer, packages, how it works, about teaser, FAQ,
final WhatsApp call to action. Use Hinglish copy, short sentences. Use my
brief wording verbatim where given and flag any copy you invent.
Headline direction: AI UGC ads for businesses that need customers, not
just content.
```

## Prompt 5 — Work page
```
Build the /work page with video cards. Each card: poster image, video with
preload="none" and captions, hook text, script structure
(Hook, Problem, Demo, CTA), a visible SPEC/SAMPLE label, and which package
it maps to. Use placeholder entries from src/data/site.ts so I can swap in
my real spec videos. No real brand logos, no fake results.
```

## Prompt 6 — Packages page
```
Build the /packages page: comparison table of Trial, Starter, and Monthly
from src/data/site.ts, what is included and not included (no ad
management, no outcome guarantees), how payment and delivery work, and a
WhatsApp button per package with a prefilled message naming that package.
```

## Prompt 7 — About and Start pages
```
Build /about: who I am, why Hindi-first AI UGC, building in public, what I
will and will not claim. No police or uniform references. Then build
/start: a short form (name, business type, what you sell, WhatsApp number)
with a WhatsApp fallback button, and a note that I reply personally.
Form endpoint is a placeholder I will replace.
```

## Prompt 8 — Legal drafts
```
Draft /privacy and /terms pages for a solo service provider in India
selling AI UGC video services. Mark both clearly at the top: DRAFT —
review before publish. Keep them short and plain-language. Do not invent
a business registration, GST number, or address.
```

## Prompt 9 — Verify in browser
```
/browser Open the local site at mobile width. Screenshot home, work,
packages, about, and start. Click every link and button. Report console
errors, horizontal overflow, contrast problems, and tap targets under
44px. Do not fix anything yet — list the problems first.
```

## Prompt 10 — Fix pass
```
Fix only the problems from your report that I approve below, one file at a
time. After each fix, rebuild and tell me how to test it on my phone.
[paste approved fixes]
```

## Prompt 11 — SEO and launch basics
```
Add per-page titles and meta descriptions, Open Graph tags and image,
favicon, sitemap.xml, robots.txt, canonical URLs, and Person plus
ProfessionalService structured data that matches the visible content
exactly. No review or rating schema. Then list what I must do manually in
Google Search Console and Analytics.
```

## Prompt 12 — Deploy checklist (you click, agent guides)
```
Give me a step-by-step checklist to deploy this Astro site to Cloudflare
Pages free tier and connect the custom domain mukulanandbharti.in,
including build command, output folder, DNS records to check, HTTPS, and
www redirect. Do not deploy anything yourself. Explain each step in
simple Hinglish/English.
```

## Daily loop after v1 (4 hrs)
1. One prompt, one task. 2. Review diff. 3. Test on phone.
4. Commit with a clear message. 5. Note tomorrow's single task. Stop at 9 pm.

## Red-flag prompts — never accept these from the agent
- Adding testimonials, client logos, or stats you did not supply
- Adding a paid tool, tracker, or dependency without cost explained
- Deploying, pushing, or messaging anyone on your behalf
- Asking for passwords, OTPs, or payment details
