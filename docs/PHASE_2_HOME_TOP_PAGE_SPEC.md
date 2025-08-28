# Phase 2 Specification — Home (TOP Page)

Version: 2025-08-28 19:17 +03:00
Owner: MetaReal UI/Platform
Scope: Frontend UI/UX, i18n, forms, content embeds, data wiring

---

## Contents
- [Overview](#overview)
- [Global UX/Theming](#global-uxtheming)
- [Section 1 — Top Hero + Primary CTAs + Embedded Showcases](#section-1--top-hero--primary-ctas--embedded-showcases)
- [Section 2 — Problems & Needs → Solution](#section-2--problems--needs--solution)
- [Section 3 — Services List](#section-3--services-list)
- [Section 4 — 7 Reasons & Service Features](#section-4--7-reasons--service-features)
- [Section 5 — Team](#section-5--team)
- [Section 6 — Webinars](#section-6--webinars)
- [Section 7 — Final CTA & Inquiry Forms](#section-7--final-cta--inquiry-forms)
- [Information Architecture & Components](#information-architecture--components)
- [i18n Keys (EN/JA) — Draft](#i18n-keys-enja--draft)
- [Validation & API](#validation--api)
- [Analytics & SEO](#analytics--seo)
- [Accessibility](#accessibility)
- [Responsive Behavior](#responsive-behavior)
- [Acceptance Criteria](#acceptance-criteria)
- [Open Items](#open-items)

---

## Overview
The Home (TOP) page introduces MetaReal AI Experience, presents problems/needs and solutions, showcases services, reasons to choose, team, webinars, and ends with strong CTAs and forms.

This spec consolidates the provided copy and design notes into implementable sections, with i18n keys, validation rules, and component boundaries.

---

## Global UX/Theming
- Maintain seamless gradient background and vignette overlay consistent with `Hero` → `Footer` theme.
- Light/dark support via CSS variables already defined in `app/globals.css` and `lib/design/tokens.ts`.
- Micro-interactions kept subtle; prioritize readability for dense text.
- Smooth scroll and section anchoring for CTAs (e.g., “Start a Casual AI Consultation”).

---

## Section 1 — Top Hero + Primary CTAs + Embedded Showcases
Content supplied as “Home (TOP Page) 1/7”.

- Main Title:
  - EN: "MetaReal, which has introduced specialized document AI to over 2,000 industries and 6,000 companies, offers the MetaReal AI Experience with super-fast prototyping."
- Services tagline: "Consulting and custom development services for industry-specific generative AI."
- Primary CTAs:
  - Request for Materials
  - Inquiries
  - Start a Casual AI Consultation (Free) — leads to Consultation Form (same page section)
- Consultation Form Fields (see Section 7 for full behavior):
  - Last Name*, First Name*, Company Name*, Company Email Address*, Phone Number (no hyphens)*, Department Name*, Position Title*, Consultation Details (optional)
  - Privacy Policy consent checkbox required
  - Submit: "Apply for AI Consultation"
- Embedded Content:
  - Pivot video embedding (YouTube/Vimeo URL placeholder)
  - President sponsored article embedding (requires eye-catching image)
  - Showcase examples (cards/tiles): Shikiho AI, ELLA, Rakuyaku AI, PR AI
- Design:
  - Emphasize headline via gradient text; secondary copy high contrast for readability.
  - Place CTAs prominently; ensure keyboard focus order and visible focus rings.

---

## Section 2 — Problems & Needs → Solution
Content supplied as “Home (TOP Page) 2/7”.

- Problems ("Do you have these problems?"):
  - AI development can be costly → over-caution and long requirement definition.
  - Internal literacy for AI adoption/dev is insufficient → difficult implementation.
  - Adoption becomes the goal; true problem-solving isn’t achieved.
- Solution:
  - MetaReal AI Experience achieves problem-solving fast via many rapid AI mockups.
- Benefits:
  - Reach a Practical AI via extensive iterations and feedback.
  - Avoid Prolonged Development and cost overruns.
  - Increase Internal AI Literacy through many verifications.
- Needs ("Do you have these needs?"):
  - Ensure Competitiveness; foster AI literacy.
  - Integrate Implicit Knowledge into AI; prevent asset loss.
  - Streamline Internal Operations for complex but uniform tasks.
- Design:
  - Dense content — use multi-column on desktop, generous line-height, bullets, and callouts.

---

## Section 3 — Services List
Content supplied as “Home (TOP Page) 3/4”.

- Service A: AI Consulting
  - Description: Co-creative consulting; build hypotheses and create fast AI mockups to realize solutions; not just strategy/advice.
  - Target Audience: Customers unclear on goals/problems; those who failed prior AI adoption or are struggling now.
- Service B: Custom Development of Industry-Specific AI (PoC → Product)
  - Description: Develop unique, practical AI by repeating fast PoC verifications; can start with small pre-PoC.
  - Target Audience: Customers seeking unique or industry-specific AI.
- Design:
  - Two responsive cards; each with icon, description, target audience, and CTA to contact.

---

## Section 4 — 7 Reasons & Service Features
Content supplied as “Home (TOP Page) 4/4”.

1) AI SaaS Adoption Track Record
2) Global AI Development Knowledge (CTO in Canada, CSO in Thailand)
3) Unique Fast AI Development Tool "MetaReal Agents" (proprietary integrated platform; multi-LLM orchestration)
4) Human-Centric AI (support/enrich human decision-making and creativity)
5) Ultra-Proactive Consulting (hypothesis-driven, speed)
6) Extensive Custom Development (results-oriented, specific industries)
7) Advanced Security and Flexibility (on-prem to cloud; tailored)

- Design notes:
  - Emphasize top 3 via size/color/badge. Use compact layout; consider accordion for mobile.

---

## Section 5 — Team
Content supplied as “Home (TOP Page) 5/4”.

- Members:
  - Goshi Yonekura — Director & CTO (Canada). Bio provided; includes systems like "Metareal AI LLM2" and "Shikiho AI".
  - Shohei Shimoda — Development Manager. Book: "Fundamentals of Generative AI from a Mechanism Perspective". (Bio TBD)
  - Makoto Miyoshi — Executive Officer & CSO (Thailand). Bio provided.
  - Kiyoko Maya — Head of AI Business (Japan). Bio provided.
  - Shimon Akiyama — Executive Officer & CMO. Bio provided.
- Design:
  - Photo, name, role, brief bio, badges (location, expertise). Make UI compact.

---

## Section 6 — Webinars
Content supplied as “Home (TOP Page) 6/4”.

- Reference wireframe: https://exawizards.com/exabase/gpt/lp_ad/
- Display webinars with thumbnail, description, date, and external URL.
- Show both "Currently Accepting" (prominent) and "Archived" together.
- Data source: `Webinar` model via Prisma/MongoDB.

---

## Section 7 — Final CTA & Inquiry Forms
Content supplied as “Home (TOP Page) 7/4”.

- Section A: "First, a Casual Consultation (Free)"
  - Showcase typical consultations received (3 quotes provided in brief list).
  - CTA to Consultation Form.
- Consultation Form (Casual Consultation):
  - Required: Last Name, First Name, Company Name, Company Email, Phone (no hyphens), Department Name, Position Title
  - Optional: Consultation Details
  - Consent: Privacy Policy checkbox is required
  - Submit: "Apply for AI Consultation"
  - On Success: Thank-you message; link/button to download materials; mention email is sent; include blurbs: "Released 50 generative AIs in 50 consecutive days" and "Reason for achieving insane development speed and efficiency".
- Section B: General Inquiry Form (separate tab/accordion)
  - Required: Last Name, First Name, Company Name, Company Email, Phone (no hyphens), Inquiry Details
  - Optional: Department Name / Position Title
  - Submit: "Send"
  - Success screen/message similar structure (without consultation-specific copy)

---

## Information Architecture & Components
Recommended component tree under `components/sections/Home/`:

- `TopHero/`
  - `TopHero.tsx` (headline, brief, CTAs)
  - `Showcases.tsx` (video embed, sponsored article card, 4 example cards)
- `ProblemsNeeds/`
  - `Problems.tsx`
  - `SolutionBenefits.tsx`
- `Services/`
  - `ServiceCard.tsx`
  - `ServicesList.tsx`
- `Reasons/`
  - `ReasonsList.tsx` (emphasize top three)
- `Team/`
  - `TeamGrid.tsx` (cards)
- `Webinars/`
  - `WebinarList.tsx`
  - `WebinarCard.tsx`
- `CTAs/`
  - `ConsultationCTA.tsx`
  - `ConsultationForm.tsx`
  - `InquiryForm.tsx`

Routing/Placement:
- Compose all in `app/page.tsx` under the existing Hero, ensuring consistent backgrounds and anchors.

---

## i18n Keys (EN/JA) — Draft
Suggested keys to add to `lib/i18n/index.ts` when implementing. Copy only what you need initially.

```json
{
  "home": {
    "hero": {
      "title": "MetaReal, which has introduced specialized document AI to over 2,000 industries and 6,000 companies, offers the MetaReal AI Experience with super-fast prototyping.",
      "tagline": "Consulting and custom development services for industry-specific generative AI.",
      "cta": {
        "materials": "Request for Materials",
        "inquiries": "Inquiries",
        "consultation": "Start a Casual AI Consultation (Free)"
      }
    },
    "showcases": {
      "video": { "title": "Pivot Video", "url": "<PIVOT_VIDEO_URL>" },
      "article": { "title": "President Sponsored Article", "imageAlt": "Sponsored article cover" },
      "examples": ["Shikiho AI", "ELLA", "Rakuyaku AI", "PR AI"]
    },
    "problems": {
      "heading": "Do you have these problems?",
      "items": [
        "AI development can be very costly, leading to over-caution and prolonged time in defining requirements.",
        "AI implementation is difficult because internal literacy for AI adoption and development is not yet sufficient.",
        "Adoption becomes the goal, and the actual desired outcome of 'solving problems' is not achieved in the field."
      ]
    },
    "solution": {
      "heading": "Solution",
      "body": "MetaReal AI Experience helps you achieve problem-solving in the shortest time by creating many fast AI mockups.",
      "benefits": [
        "Reach a Practical AI based on extensive feedback.",
        "Avoid prolonged development and missed opportunities.",
        "Increase internal AI literacy through many verifications."
      ]
    },
    "needs": {
      "heading": "Do you have these needs?",
      "items": [
        "Ensure competitiveness by developing and adopting AI; foster AI literacy.",
        "Integrate implicit knowledge and know-how into AI to avoid asset loss.",
        "Streamline internal operations for complex but uniform tasks with AI."
      ]
    },
    "services": {
      "heading": "Services",
      "consulting": {
        "title": "AI Consulting",
        "desc": "Co-creative consulting that builds hypotheses and creates fast AI mockups to realize solutions.",
        "audience": "For customers unclear on goals/problems; popular with those who failed prior AI adoption or are struggling now."
      },
      "custom": {
        "title": "Custom Development of Industry-Specific AI (PoC → Product)",
        "desc": "Develop practical, unique AI via repeated fast prototyping verifications (PoC). Pre-PoC accepted.",
        "audience": "For customers who want to develop unique or industry-specific AI."
      }
    },
    "reasons": {
      "heading": "7 Reasons You'll Choose Us",
      "items": [
        "AI SaaS Adoption Track Record",
        "Global AI Development Knowledge",
        "Unique Fast AI Development Tool 'MetaReal Agents'",
        "Human-Centric AI",
        "Ultra-Proactive Consulting",
        "Extensive Custom Development",
        "Advanced Security and Flexibility"
      ],
      "emphasisNote": "Emphasize the top three with size/color."
    },
    "team": { "heading": "Team" },
    "webinars": { "heading": "Webinars", "referenceWireframe": "https://exawizards.com/exabase/gpt/lp_ad/" },
    "cta": {
      "consultation": {
        "heading": "First, a Casual Consultation (Free)",
        "received": {
          "heading": "We have received the following consultations",
          "examples": [
            "I want to adopt AI, but I'm worried that 'AI will take my job,' so the project is stalled.",
            "I received AI promotion consulting from a big tech company, but the project has been stalled for a long time at the requirements definition and planning stages.",
            "I made a large investment to develop AI, but it failed to be adopted on-site. Next time, I want to introduce a practical AI starting with a small scale."
          ]
        }
      },
      "inquiry": { "heading": "General Inquiry" }
    },
    "forms": {
      "privacy": {
        "label": "I agree to the privacy policy.",
        "error": "Please agree to the privacy policy before submitting."
      },
      "consultation": {
        "submit": "Apply for AI Consultation",
        "successTitle": "Thank you for your inquiry.",
        "successBody": "Thank you for your interest in our service. You can download the materials from the button below or an email.",
        "successMore": "We will introduce more information that will help you understand our service better.",
        "highlights": [
          "Released 50 generative AIs in 50 consecutive days",
          "The reason for achieving insane development speed and efficiency"
        ]
      },
      "general": {
        "submit": "Send",
        "successTitle": "Thank you for your inquiry.",
        "successBody": "Our representative will contact you shortly."
      },
      "fields": {
        "lastName": "Last Name",
        "firstName": "First Name",
        "companyName": "Company Name",
        "companyEmail": "Company Email Address",
        "phone": "Phone Number (no hyphens)",
        "department": "Department Name",
        "position": "Position Title",
        "details": "Consultation Details",
        "inquiryDetails": "Inquiry Details"
      }
    }
  }
}
```

Add JA translations incrementally as content solidifies.

---

## Validation & API
- Validation (Zod suggested):
  - Required: lastName, firstName, companyName, companyEmail (email), phone (digits only), department, position
  - Optional: details
  - Privacy consent: boolean true
- API endpoints (to implement if not present):
  - `POST /api/contact` → creates `ContactSubmission` using `prisma.contactSubmission.create`
  - `GET /api/webinars` (optional) → list webinars with status filter; or fetch directly via Prisma in server components
- Data models: `ContactSubmission`, `Webinar`, `Registration` (see `prisma/schema.prisma`).

---

## Analytics & SEO
- Events:
  - `home_cta_click` with { cta: materials|inquiries|consultation }
  - `form_submit` with { type: consultation|inquiry, success: boolean }
  - `webinar_click` with { id, slug }
- SEO:
  - Descriptive meta title/description using hero content.
  - Structured data for Organization and Event (webinars), if feasible.

---

## Accessibility
- All interactive elements keyboard reachable; visible focus states.
- Form fields with labels, aria-invalid on error, inline errors.
- Sufficient color contrast for text on gradients.
- Motion reduced when `prefers-reduced-motion`.

---

## Responsive Behavior
- Mobile: single-column; accordions for dense lists (reasons, team bios).
- Tablet/Desktop: 2–3 columns for Problems/Needs; grid for Services/Team; prominent current webinars.
- Ensure CTAs remain sticky/obvious without obstructing content.

---

## Acceptance Criteria
- Section 1 displays hero text, three CTAs, and embeds (video + article + 4 example tiles).
- Section 2 shows Problems/Needs, Solution, and Benefits clearly (readable on mobile).
- Section 3 renders two service cards with target audiences.
- Section 4 lists 7 reasons with emphasis on top 3 on desktop and a compact layout on mobile.
- Section 5 shows Team grid with roles and compact bios.
- Section 6 lists Webinars from DB (mock/static acceptable initially) with status differentiation.
- Section 7 provides two forms (Consultation and General Inquiry) with required fields, privacy consent (consultation), validation, success screens, and DB write for consultation submissions.
- All new user-facing strings are sourced via i18n keys.
- Theming matches Hero/Footer gradient + vignette.

---

## Open Items
- Provide asset for President sponsored article (image + URL).
- Confirm Pivot video URL.
- Confirm webinar status logic (accepting vs archived) and sample seed data.
- Add JA translations after copy sign-off.
- Implement `/api/contact` if not already created in codebase; wire to `ContactSubmission`.
