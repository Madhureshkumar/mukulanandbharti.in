# Build mukulanandbharti.in with Antigravity — tonight

Goal: Hindi-first AI UGC ad services site. Static Astro, WhatsApp-first, Cloudflare Pages free tier later.
Pages: Home / Work / Packages / About / Start + Privacy / Terms.
Packages: ₹1,499 trial · ₹4,999 3-pack · ₹9,999 (8 videos) · ₹14,999 (12 videos).
Instagram: @iam_mukulanandbharti. Placeholders still needed: public WhatsApp number, enquiry email, city, publishable non-uniform photo, domain registrar/DNS details.

## Tonight (one build only — YouTube automation is parked)

1. Create a folder `mukulanandbharti-in` on your computer, unzip this kit into it, open it in Antigravity.
2. Confirm Antigravity can see `AGENTS.md` in the project root. That file is the rules — plan first, one task per prompt, review diff, no deploy without approval, no invented testimonials/prices/claims.
3. Open `PROMPTS.md` and run the prompts in order, one at a time:
   - Setup + plan prompt → approve the plan before any code
   - Scaffold prompt → check the diff, run the local preview
   - Data/layout prompt → all prices/contacts only in `src/data/site.ts`
   - Homepage prompt → screenshot on mobile width and send it to Don
4. Stop after the homepage tonight. Work/Packages/About/Start are the next session.
5. `reference/index.html` is the one-page draft Don already built — use it for copy and pricing only, not as the final code.

## Definition of done for tonight
- Astro project runs locally, homepage renders on mobile width, no fake testimonials/logos/stats, spec/AI work labelled, placeholders clearly marked.
- Nothing deployed, nothing pushed, no money spent without Mukul's explicit approval.

## GitHub route
When the homepage looks right, push to a GitHub repo named `mukulanandbharti-in` and select that same repo for both Antigravity for GitHub and the Muse GitHub app, so Don can review the code.
