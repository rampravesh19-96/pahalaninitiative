# PAHAL - An Initiative

Premium static website for PAHAL - An Initiative, a Banking and Insurance coaching institute in Bhagalpur.

## Folder Structure

```txt
app/
  about/
  admissions/
  contact/
  courses/
  gallery/
  results/
  globals.css
  layout.tsx
  page.tsx
components/
  sections/
  ui/
content/
  admissions.ts
  contact.ts
  courses.ts
  cta.ts
  faq.ts
  gallery.ts
  institute.ts
  navigation.ts
  pages.ts
  selection-brands.ts
  stats.ts
  testimonials.ts
lib/
  seo.ts
  utils.ts
public/
  images/
```

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build Static Export

```bash
npm run build
```

The static output is generated in `out/`.

## Replace Content

Edit the local content files in `content/`.

- Institute name, city, phone numbers, SEO: `content/institute.ts`
- Hero/director/result media paths: `content/media.ts`
- Page-level hero copy: `content/pages.ts`
- CTA and trust badge content: `content/cta.ts`
- Navigation and footer links: `content/navigation.ts`
- Courses: `content/courses.ts`
- Admissions flow and checklist: `content/admissions.ts`
- Contact cards and FAQs: `content/contact.ts`
- Stats: `content/stats.ts`
- Selection destinations: `content/selection-brands.ts`
- Testimonials: `content/testimonials.ts`
- Gallery data: `content/gallery.ts`
- FAQ content: `content/faq.ts`

## Replace Images

Replace the local files in `public/images/` while keeping the same filenames, or update the paths in the matching content/component files.

Current image paths:

- `/images/hero/hero-students.jpg`
- `/images/director/director-portrait-demo.jpg`
- `/images/gallery/classroom-discussion.jpg`
- `/images/gallery/mentoring-session.jpg`
- `/images/gallery/study-group.jpg`
- `/images/gallery/exam-prep-desk.jpg`
- `/images/gallery/academic-interior.jpg`
- `/images/gallery/aspirant-support.jpg`
- `/images/students/results-celebration-demo.jpg`
- `/images/og/pahal-og.jpg`

Recommended real photo categories to source/download manually:

- serious classroom
- teacher mentoring students
- focused exam preparation
- notebooks/books/desk study setup
- aspirational success moment
- premium academic interior
- consultation/admissions desk

The current photos are royalty-free demo assets stored locally. They are representative academic images and should not be described as verified PAHAL internal photography unless replaced with confirmed institute photos.

## Static-Only Notes

This project uses the Next.js App Router with `output: "export"`. It has no database, no API dependency, no server actions, no CMS, and no authentication.

## Launch Readiness Checklist

- Replace demo images in `public/images/` with final, optimized institute photos.
- Verify both phone numbers in `content/institute.ts` before publishing.
- Confirm the exact street address before adding it anywhere on the site.
- Replace representative student experience blocks only with verified, consented stories.
- Add final favicon and brand assets.
- Review `content/institute.ts` metadata and replace the example `siteUrl` with the live domain.
- Review the Open Graph image at `/images/og/pahal-og.jpg`.
- Test the sticky mobile CTA on real phones.
- Confirm the static inquiry form wording is acceptable, or connect it later to a real lead system.
- Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.
- Deploy the static `out/` folder to Vercel or any static host.
