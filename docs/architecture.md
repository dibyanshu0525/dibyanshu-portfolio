# System Architecture & Technical Design

## 1. Executive Summary

This repository hosts the personal portfolio and enterprise analytics showcase of **Dibyanshu Sharma** (BI Engineer & Consultant at Deloitte, Pune). The application combines a modern React/Next.js frontend with an asynchronous Python FastAPI backend, integrated dynamically with Dibyanshu's live Medium publication feed (`https://dibyanshusharma16.medium.com/`).

```
                              +-------------------------------------------+
                              |              Visitor Browser              |
                              +--------------------+----------------------+
                                                   |
                             HTTPS / JSON          |
                                                   v
                            +-----------------------------------------------+
                            |             Next.js 15 (Frontend)             |
                            |  - App Router (Website Route Group)           |
                            |  - Server & Client Components                 |
                            |  - Tailwind CSS + Lucide Icons                |
                            |  - Dynamic Medium Blog Hook                   |
                            +-------+-------------------------------+-------+
                                    |                               |
       Direct RSS JSON Fallback     |                               | REST API (JSON)
       (api.rss2json.com)           |                               |
                                    v                               v
                     +---------------------------+    +----------------------------+
                     |    Medium RSS Feed        |    |      FastAPI Backend       |
                     |    (@dibyanshusharma16)   |<---|  - Health, Contact, Blog   |
                     +---------------------------+    |  - Dynamic Feed Caching    |
                                                      |  - Project Catalog API     |
                                                      +----------------------------+
```

---

## 2. Technology Stack & Responsibilities

| Technology | Responsibility |
|---|---|
| **Next.js (App Router)** | Primary frontend framework, routing, server-side rendering (SSR), search engine optimization (SEO), and dynamic route handling (`/projects/[slug]`). |
| **React.js** | Modular, reusable UI components (Hero, ProjectCard, MediumArticleCard, ContactForm, ThemeToggle). |
| **TypeScript** | End-to-end frontend type safety, interfaces for Projects, BlogPosts, Experience, and Contact payloads. |
| **Python 3.10+** | Backend programming language for high performance and native data manipulation. |
| **FastAPI** | High-performance asynchronous REST API framework with Pydantic validation, OpenAPI documentation (`/docs`), and CORS middleware. |
| **Tailwind CSS** | Styling engine with custom design system, light/dark mode support, and responsive breakpoints. |
| **Medium RSS Engine** | Dynamic publication syndication pulling posts directly from `https://dibyanshusharma16.medium.com/`. |

---

## 3. Dynamic Medium Blog Integration Architecture

The blog page implements a resilient multi-tier fetching strategy:

1. **Tier 1 (FastAPI Backend Gateway)**:
   - Endpoint: `GET /api/v1/blog`
   - Checks an in-memory cached response (TTL: 1 hour) to respect external rate limits.
   - Queries Medium's RSS feed via the JSON bridge with custom HTTP headers and timeouts.
   - Cleans HTML excerpts, strips tracking pixels, computes estimated reading time, and extracts cover images.

2. **Tier 2 (Direct Client/Edge Fallback)**:
   - If the local backend is offline or undergoing maintenance, `useMediumBlog` and `api-client.ts` directly call the Medium JSON RSS bridge from the browser.

3. **Tier 3 (Seed Fallback)**:
   - In offline or network-constrained environments, high-fidelity seed posts based on Dibyanshu's real published articles are served instantly without error.

---

## 4. Frontend Design System & Theme

Inspired by enterprise analytics tooling and the DataPilot interface:
- **Palette**: Neutral slate bases (`#F7F8FC` light, `#0B0F19` dark), violet/indigo primary gradients (`from-violet-600 to-indigo-600`), and emerald/amber functional indicators.
- **Micro-Badges**: Pill badges featuring icons and uppercase tracked typography (`tracking-[0.14em]`).
- **Cards**: Soft elevation with subtle borders (`border-slate-200/90`) and smooth hover lifts (`hover:-translate-y-1`).
- **Responsive Drawer**: Mobile glass navigation supporting one-handed thumb interaction.
