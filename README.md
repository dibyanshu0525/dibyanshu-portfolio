# Dibyanshu Sharma — Portfolio Website

> **Lead BI Engineer & Consultant @ Deloitte**  
> 5.2+ years of experience leading enterprise Power BI, Databricks, and Generative AI platforms.  
> Microsoft Certified: DP-203, PL-300, DP-900, AZ-900.

An elegant, modern portfolio website built with **Next.js (App Router)**, **React.js**, **TypeScript**, and **FastAPI (Python)**, featuring dynamic real-time integration with Medium (`https://dibyanshusharma16.medium.com/`).

---

## 🌟 Key Highlights

- **Dynamic Medium Blog**: Automatically syndicates latest articles, read times, tags, and thumbnails from Dibyanshu's Medium profile using FastAPI and client-side fallback bridges.
- **Enterprise Case Studies**: Deep dives into **DataPilot** (Conversational AI BI platform), **NRM India Dashboard** (Net Revenue Management for FMCG leadership), and Deloitte's **50+ Power BI Transitions** to Unity Catalog.
- **Modern Theme & UX**: Clean, elegant design system matching executive enterprise analytics interfaces with Dark/Light theme toggle, responsive drawer navigation, and accessible typography.
- **Production-Ready Tech Stack**:
  - **Frontend**: Next.js 15 (App Router), React 18/19, TypeScript, Tailwind CSS, Lucide Icons.
  - **Backend**: Python 3.10+, FastAPI, Pydantic v2, Uvicorn, HTTPX asynchronous client.
  - **DevOps**: Docker, Docker Compose, automated development scripts.

---

## 📁 Repository Structure

```
my-portfolio/
│
├── frontend/                       # Next.js application
│   │
│   ├── public/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── documents/
│   │   │   └── Dibyanshu_Sharma_Resume.pdf  # Downloadable resume
│   │   └── fonts/
│   │
│   ├── src/
│   │   │
│   │   ├── app/                    # Application routes
│   │   │   ├── (website)/
│   │   │   │   ├── page.tsx        # Homepage
│   │   │   │   ├── about/          # Academic background, bio, principles
│   │   │   │   ├── projects/       # Projects showcase & [slug] deep dives
│   │   │   │   ├── experience/     # Deloitte career & 50+ dashboard history
│   │   │   │   ├── skills/         # Competency matrix & certifications
│   │   │   │   ├── blog/           # Dynamic Medium blog feed
│   │   │   │   └── contact/        # Contact form with validation
│   │   │   ├── layout.tsx
│   │   │   ├── globals.css
│   │   │   ├── not-found.tsx
│   │   │   └── sitemap.ts
│   │   │
│   │   ├── components/             # Reusable components
│   │   │   ├── ui/                 # Buttons, cards, badges, theme toggle
│   │   │   ├── layout/             # Navbar, footer
│   │   │   └── sections/           # Hero, featured projects, metrics
│   │   │
│   │   ├── features/               # Feature-specific modules
│   │   │   ├── projects/
│   │   │   ├── contact/
│   │   │   └── blog/               # Medium article card & feed sync
│   │   │
│   │   ├── content/                # Seed data & resume content
│   │   ├── lib/                    # Shared utilities & API client
│   │   ├── hooks/                  # useTheme, useMediumBlog
│   │   ├── types/                  # TypeScript interfaces
│   │   └── config/                 # Site configuration
│   │
│   ├── tests/
│   ├── .env.example
│   ├── next.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── backend/                        # FastAPI application
│   │
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI entry point
│   │   │
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── router.py
│   │   │       └── endpoints/
│   │   │           ├── health.py
│   │   │           ├── contact.py
│   │   │           ├── projects.py
│   │   │           └── blog.py     # Dynamic Medium RSS parser
│   │   │
│   │   ├── core/                   # Config, security, logging
│   │   ├── schemas/                # Pydantic models
│   │   ├── models/                 # Database models
│   │   ├── services/               # Business logic & cache
│   │   ├── repositories/           # In-memory storage & seeds
│   │   ├── db/                     # DB connection utilities
│   │   ├── middleware/             # CORS middleware
│   │   └── utils/                  # RSS & text sanitizers
│   │
│   ├── tests/                      # Pytest suite
│   ├── migrations/
│   ├── .env.example
│   ├── pyproject.toml
│   └── Dockerfile
│
├── docs/                           # Technical documentation
│   ├── architecture.md
│   └── api-documentation.md
│
├── scripts/                        # Automation scripts
│   ├── dev.ps1                     # PowerShell local dev runner
│   └── dev.sh                      # Unix bash local dev runner
│
├── infrastructure/                 # Deployment configuration
│   └── docker-compose.yml
│
├── .gitignore
├── README.md
└── LICENSE
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v20/24)
- **Python** 3.10+
- **npm** or **pnpm**

### 2. Running Frontend
```bash
cd my-portfolio/frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Running Backend (FastAPI)
```bash
cd my-portfolio/backend
pip install -e .
python -m uvicorn app.main:app --reload --port 8000
```
Open [http://localhost:8000/docs](http://localhost:8000/docs) for the interactive Swagger UI.

### 4. Running Both with One Command
**On Windows:**
```powershell
.\my-portfolio\scripts\dev.ps1
```

**On Linux / macOS:**
```bash
chmod +x my-portfolio/scripts/dev.sh
./my-portfolio/scripts/dev.sh
```

### 5. Running with Docker Compose
```bash
cd my-portfolio/infrastructure
docker compose up --build
```

---

## 🧪 Running Tests

### Backend Tests (pytest)
```bash
cd my-portfolio/backend
python -m pytest tests/
```
All 9 tests verify the health endpoint, project catalog filtering, dynamic Medium blog synchronization, and contact form validation.

### Frontend Production Build
```bash
cd my-portfolio/frontend
npm run build
```

---

## 📬 Contact & Connect

- **Author**: Dibyanshu Sharma
- **Email**: [dibyanshusharma16@gmail.com](mailto:dibyanshusharma16@gmail.com)
- **Phone**: +91 7979858941
- **Location**: Pune, Maharashtra, India
- **Medium**: [https://dibyanshusharma16.medium.com/](https://dibyanshusharma16.medium.com/)
- **LinkedIn**: [https://www.linkedin.com/in/dibyanshu0507/](https://linkedin.com/in/dibyanshu)
