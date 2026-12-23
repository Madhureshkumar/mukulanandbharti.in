# Project: mukulanandbharti.in

Static Astro site for Mukul Anand Bharti's personal brand: Hindi-first AI UGC ad
videos (script, hook, edit) for coaching institutes and local businesses.
Owner is a beginner, still learning AI, no paid clients yet. Explain every
change in simple Hinglish/English. Budget is near zero; free tools only.

## Non-negotiables

- No fake testimonials, logos, stats, reviews, results, or client claims.
  Spec work is labelled "SPEC / SAMPLE". AI-generated content is labelled as AI.
- No police, uniform, or government imagery, titles, or endorsement anywhere.
- No guaranteed admissions, sales, viral, or income claims.
- Prices, packages, WhatsApp number, Instagram handle, and all editable text
  live ONLY in `src/data/site.ts`. Never invent or hard-code prices elsewhere.
  Current packages: Trial ₹1,499 (1 video), Starter ₹4,999 (3 videos),
  Monthly ₹9,999 (8 videos) / ₹14,999 (12 videos). Scope: 20–30s, 9:16,
  captions, script approval first, 1 revision, no ad management.
- Mobile-first. Tap targets at least 44px. Text contrast at least 4.5:1.
  Every video has a poster and captions, `preload="none"`, no autoplay sound.
- Zero or minimal JavaScript. No new dependency, tracker, analytics, font, or
  paid service without asking the owner first and explaining the cost.
- Hinglish copy, short sentences. Devanagari text: no letter-spacing,
  line-height at least 1.6. Fonts: Poppins + Hind (Noto Sans Devanagari fallback).
- Pages: `/`, `/work`, `/packages`, `/about`, `/start`, `/privacy`, `/terms`, 404.
  Primary call to action everywhere: WhatsApp. Instagram is secondary.

## Work process (follow for every task)

1. **Plan first.** For any task bigger than a typo, produce a plan artifact:
   goal, files you will touch, steps, acceptance criteria. Wait for approval.
   Do not write code before approval.
2. **One task = one prompt = one reviewable diff.** Never build the whole site
   in one go. Edit only the files named in the approved plan.
3. **Build and verify.** After each task run the build, list changed files,
   and give the owner manual test steps for his phone.
4. **Browser check.** When asked, open the local site at mobile width,
   screenshot each page, click every link/button, and report console errors,
   overflow, contrast, or tap-target problems before fixing anything.
5. **Small commits.** Suggest a commit message after each verified task.
   The owner commits and deploys himself.
6. **Never** deploy, push, buy anything, send email/messages, contact anyone,
   or ask for passwords, OTPs, or API keys. If a key is ever needed, tell the
   owner where it goes and let him add it himself.
7. **Flag invented content.** If copy, numbers, or claims were not supplied by
   the owner, mark them clearly as drafts for his approval.
8. **Stop and ask** when: a price/contact detail is missing, a new dependency
   or paid tool seems needed, a legal page needs real details, or a request
   conflicts with these rules.

## Design defaults

- CSS variables: background #FFF9F2, ink #1A1512, accent #E8590C.
- Clean, warm, trustworthy. No stock-photo people pretending to be clients.
- Sticky mobile WhatsApp button. One H1 per page. Unique title/meta per page.

## Definition of done (v1)

- All pages render on a real phone with no horizontal scroll at 320px.
- Every WhatsApp link opens the correct prefilled message.
- Prices editable in `src/data/site.ts` only, and change everywhere.
- Build passes; sitemap, robots.txt, favicon, OG image present.
- Privacy/Terms marked "review before publish" until owner approves.
