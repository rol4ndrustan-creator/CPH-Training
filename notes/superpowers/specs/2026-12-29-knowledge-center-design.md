# CPH Knowledge Center: Design

Status: direction approved; visual design under review
Date: 2026-12-29

Labels: **[Owner]** = decided by the owner. **[Proposal]** = the designer's call, open to correction.


## Revision, 30 December 2026: Six Compact Modules

This section replaces the 29-topic structure and the separate tool and review pages wherever the text below differs.

**[Owner]** Fewer, bigger modules that each last a few days; repeated content is fine; smaller text; less scrolling and fewer pages; soft skills and internal SOPs to be included later. **[Proposal]** Everything in the list below is how that is met, pending owner approval.

- Six modules: Kenali Ban, Pilih dan Rawat Ban, Kenali Pelumas, Pilih Pelumas, Menjual B2B (soft skill), SOP untuk Sales.
- Each module is five daily study screens of about 15 minutes. Day 5 is customer cases and a final quiz.
- Repeated content between days and modules is intended. Days 2 to 4 open with a short recap.
- Desktop: one day fits one screen at 1440 x 900. Phone: each day has three tabs (Materi, Jual, Uji) and stays under two screens.
- The tyre size reader and lube finder sit on the home page. Search opens the exact block.
- Body text is 15 px on desktop, 14 px in tables.
- SOP content is written only after the site is closed to the public. Until then the module shows its outline.
- Reference mockup: `docs/design/mockup.html`.

## Owner Decision, First Draft (takes priority over the sections below)

- **[Owner]** The first draft is public. No login and no Cloudflare Access for now, so GitHub Pages is suitable.
- **[Owner]** Content is published without prior approval so the owner can review the draft. Pages are labelled "Draf"; the approval rule in section 6 applies later.
- **[Owner]** The visual design is shown before the site is built.
- **[Proposal]** While it is public, the site holds product knowledge only (stages 1 and 2). SOP, onboarding, incentive, KPI and customer information stays out. Sections 8 and 10 apply again before any of that is added.

## 1. Intent

PT Catur Putraharmonis (CPH) distributes tyres and lubricants. Its training material is spread over about 60 slide decks, PDFs and videos in Google Drive, with several copies of the same deck. A salesperson cannot search it quickly or revise from it on a phone.

- **[Owner]** A knowledge center, mainly for sales people, focused on product knowledge: tyres and lubes first.
- **[Owner]** Easy to remember and easy to search. Useful, nothing fancy.
- **[Owner]** Modular, so other divisions can be added. Built in stages.
- **[Owner]** Open to CPH staff only.
- **[Proposal]** Main situation: a salesperson with a phone, before or during a customer visit, needs a correct answer in seconds. Second situation: a new hire learning the basics.

## 2. Goals, Non-Goals and Anti-Goals

Goals for stage 1 (targets, to be measured in a pilot):
- In a pilot with 3 to 5 sales people, at least 8 of 10 typical product questions are answered within 30 seconds each.
- For an agreed list of 20 test searches, the right page is in the first three results.
- A new division can be added by adding files only, with no code change.

Non-goals for now: user accounts inside the site, scores, certificates, manager reports, an admin editing screen, video hosting, prices, stock.

Anti-goals: internal material readable by the public; wrong technical advice shown with confidence; copied slide decks that nobody reads.

## 3. Approaches

| Approach | For | Against |
|---|---|---|
| **A. Small custom static site, content in text files, behind an email login (chosen, proposal)** | Good search, the two tools and recall questions are possible; very low running cost; content is versioned | Editing goes through the repository, so someone must do it |
| B. Google Sites | No build; staff can edit it | Weak control of search; no size reader, lube finder or spaced review |
| C. LMS such as Moodle | Accounts, scores, reports | Server and administration work; built for courses rather than quick lookup |

A fits the "find it fast and remember it" purpose. If scores and reports become necessary, revisit C.

## 4. What People See

Language **[Proposal]**: Bahasa Indonesia, keeping common English trade terms. Headings in Title Case.

**Home:** search box first, then divisions (Ban, Pelumas), the two tools, and "Ulangi Hari Ini" (questions due for review).

**Search:** results while typing, across topics, glossary, products and machines. Handles codes ("15W-40", "15w40", "10.00-20", "GL5"), Indonesian and English synonyms (ban/tyre/tire, oli/pelumas/lube, gemuk/grease, gardan/differential) and small typing errors. No result: show nearest topics and the division list.

**Topic page**, always in this order:
1. Ringkasan 30 Detik
2. Penjelasan, with a table or diagram where it helps
3. Kata ke Pelanggan: plain wording a salesperson can use
4. Kesalahan Umum
5. Uji Ingatan: three questions, answer shown after an attempt, with the reason
6. Topics to read next; source document; last-checked date

**Baca Ukuran Ban (tyre size reader):** type a marking, get each part explained. Supports metric (195/55R16 87V, 265/75R16LT), conventional (10.00-20 16PR, 7.50-16) and tubeless truck (11R22.5) forms. Unrecognised input says so and shows examples; it never guesses.

**Cari Pelumas (lube finder):** choose machine, then component; see product options. Data comes from the existing "Product Knowledge Lube" deck: off-highway truck, highway truck/bus, excavator, bulldozer, wheel loader, motor grader, forklift, compactor, and the industrial machines. Always shows the deck's own warning: general recommendation, follow the equipment maker's manual.

**Review:** questions answered wrongly return after 1 day, then 3, 7 and 21 days when answered correctly. Progress is stored only on that device. Losing it is acceptable.

## 5. Stages

| Stage | Content |
|---|---|
| 1 | Tyre and lube basics, search, both tools, review questions, login |
| 2 | Brands: Mobil, Champoil, Liqui Moly, Hankook, Laufenn, Dunlop, Maxam, MRF |
| 3 | Selling: SPIN, plant study, inspection, cost per kilometre, TCO, upselling, complaints |
| 4 | SOPs and onboarding. Incentive and KPI files stay in Drive |

Each stage gets its own plan and approval. This document specifies stage 1.

Stage 1 topics, Ban: fungsi; bahan baku; tubeless dan tube type; struktur; radial dan bias; membaca ukuran; ply rating dan load range; load index dan speed symbol; kode produksi; pola telapak; tekanan angin; kapan ban diganti; kesesuaian velg; balancing, spooring dan rotasi; keseragaman pemasangan; biaya per kilometer.

Stage 1 topics, Pelumas: apa itu pelumas dan fungsinya; base oil; aditif; SAE dan viskositas; monograde dan multigrade; ISO VG; API, JASO dan standar mutu; mineral dan sintetik; oli gear dan GL; grease dan NLGI; coolant; sifat pelumas (TBN, flash point, pour point); cara memilih pelumas.

## 6. Content Rules

- Rewrite in our own words from the training decks. Do not paste slides or brand owners' images. Draw simple diagrams ourselves.
- Name the source deck on each page. Where a deck has copies, use the newest version in "TRAINING NEW COMERS B2B", otherwise "PRODUCT SALES".
- Technical facts are checked against standards bodies or manufacturers.
- Every correction goes in a register: deck, what it says, what the site says, evidence, status (proposed, approved, rejected).
- Clear errors: the site shows the corrected fact. Conflicts that depend on company policy: the page says "Menunggu konfirmasi" and shows no single figure as the rule.
- **Nothing unapproved reaches sales staff.** A page is "Draf" until CPH's technical reviewer approves it. The live site publishes approved pages only; reviewers see drafts, clearly labelled, in a separate protected preview.
- Lube finder entries follow the same rule, approved machine by machine. The reviewer confirms that CPH still sells each product and that the recommendation is current. Unapproved machines do not appear.
- Reviews are sent in batches of about five topics.
- Every topic names its deck. A topic with no deck may use standards or manufacturer sources alone, stated on the page.
- Offers and guarantees need an end date and are labelled expired after it.

Known items for the register:

| Item | Deck | Proposed |
|---|---|---|
| Speed symbol V | up to 189 km/h | 240 km/h |
| Diesel API timeline | ends at CJ-4, 2006 | add CK-4 and FA-4 (licensed from 1 December 2016); CL-4 and FB-4 have a first licence date of 1 January 2027 |
| Tread depth limit | 3.0 mm; 3.2 mm truck/bus and 2.4 mm light truck; wear indicator 1.6 mm | company decision needed |
| Hankook and Laufenn 90-day guarantee | 1 January to 31 December 2025 | expired; confirm any current programme (stage 2) |

## 7. How It Is Built [Proposal]

- **Maintenance:** the owner adds divisions and content through the repository, with a template file and a one-page guide for each content type. If a non-technical trainer takes over, an editing screen becomes a separate piece of work.

- **Site:** Astro, static output, content in Markdown with checked fields; the build fails on a missing field, broken link or duplicate ID.
- **Search:** index built with the site and searched in the browser (MiniSearch), with a synonym file. No outside search service.
- **Structure:**

```
content/<division>/division.yaml      name, order, colour, description
content/<division>/topics/*.md        one file per topic, with its questions
content/<division>/glossary.yaml
data/lube-finder.yaml                 machine > component > products
data/synonyms.yaml
docs/corrections.md
```

- Every topic and question has a permanent ID, so links and review progress survive renaming.
- **Look:** CPH logo with its red, black and grey; large tap targets; readable on a cheap phone; no decoration. Logo comes from the training deck until a clean file is supplied.
- **Quality:** automated tests for search, size reader and review timing; browser checks at 1440, 768, 390 and 375 px; keyboard use and contrast at WCAG AA.

## 8. Access and Confidentiality

- The repository must be private **before** any training content is committed. Owner action.
- GitHub Pages is unsuitable: outside GitHub Enterprise Cloud its sites are public even from a private repository.
- Hosting: Cloudflare Pages with Cloudflare Access. Staff enter their email, receive a one-time code, and only listed addresses get in. The production address and all preview addresses must be covered, and tested while logged out before content is deployed.
- The free plan allows up to about 50 users; above that it is paid per user. Headcount to be confirmed by the owner.
- CPH owns the Cloudflare account and the email list. The owner manages both until someone else is named. Every user needs an email they can open on their phone.
- Removing a leaver means removing their address from the list.
- Pages carry a "do not index" instruction. No analytics or outside scripts.
- No customer names, prices, incentives or KPI figures in the content.

## 9. Stage 1 Is Done When

- All listed topics are written, each with three questions and a source, and sent for review.
- The 20 test searches and automated tests pass. The builder drafts the searches and tool samples; two or three sales people correct them before the search is tuned.
- Both tools give correct results on the agreed sample.
- With placeholder content deployed, a logged-out visitor sees only the login page, on the production and preview addresses.
- A sample third division has been added and removed again using files only.

Stage 1 ends there. Three later steps each need the owner's approval: deploying the placeholder version, going live with approved pages, and starting the pilot.

## 10. Open Items for the Owner

1. Who is the technical reviewer for tyres, and for lubes? Work can start without this, but nothing can go live.
2. How many staff need access? This decides whether the free hosting plan is enough.
3. Make the repository private. Content work cannot be committed before this.
