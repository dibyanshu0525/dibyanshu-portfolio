# Deploying Your Portfolio to Render (Step-by-Step Guide)

Render is an ideal, developer-friendly cloud platform for deploying this full-stack portfolio. You can deploy both the **FastAPI Backend** and the **Next.js Frontend** using Render's Free Tier.

There are two easy methods:
- **Method A (Recommended)**: **1-Click Blueprint (`render.yaml`)** — Render automatically provisions and links both services.
- **Method B**: **Manual Dashboard Setup** — Setting up each service step-by-step.

---

## Pre-requisite: Push Your Project to GitHub

1. Open your terminal in the portfolio directory (e.g. `my-portfolio` or the root workspace).
2. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Dibyanshu Sharma Portfolio"
   ```
3. Create a new repository on [GitHub](https://github.com/new) (e.g., `portfolio2.0` or `my-portfolio`).
4. Link and push your repository:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```

---

## Method A: Automated Deployment via Blueprint (Easiest)

We have already configured `render.yaml` for you.

1. Log in to [Render](https://dashboard.render.com/).
2. In the top-right corner, click **New +** and select **Blueprint**.
3. Connect your GitHub account and choose your portfolio repository.
4. Render will automatically read `render.yaml` and discover:
   - **`dibyanshu-portfolio-backend`** (Python Web Service)
   - **`dibyanshu-portfolio-frontend`** (Node.js Web Service)
5. Review the plan (both default to the **Free** tier) and click **Apply**.
6. Render will build both services concurrently and automatically inject the backend URL into the frontend!

---

## Method B: Manual Dashboard Setup

If you prefer to configure the services manually via the Render UI:

### Step 1: Deploy the FastAPI Backend

1. In Render Dashboard, click **New +** > **Web Service**.
2. Select your GitHub repository.
3. Configure the settings:
   - **Name**: `dibyanshu-portfolio-backend`
   - **Region**: Closest to your audience (e.g., *Singapore* or *Frankfurt*)
   - **Branch**: `main`
   - **Root Directory**: `my-portfolio/backend` (or `backend` if `my-portfolio` is your repo root)
   - **Runtime**: `Python 3`
   - **Build Command**: 
     ```bash
     pip install -r requirements.txt
     ```
   - **Start Command**: 
     ```bash
     uvicorn app.main:app --host 0.0.0.0 --port $PORT
     ```
   - **Instance Type**: `Free`
4. Expand **Advanced** > **Environment Variables** and add:
   | Key | Value |
   |---|---|
   | `PYTHON_VERSION` | `3.11.9` |
   | `ENVIRONMENT` | `production` |
   | `CORS_ORIGINS` | `*` |
   | `MEDIUM_USERNAME` | `dibyanshusharma16` |
5. Click **Create Web Service**.
6. Once deployed, note down your backend URL (e.g., `https://dibyanshu-portfolio-backend.onrender.com`). Verify it by visiting `https://<backend-url>/docs` or `https://<backend-url>/api/v1/health`.

---

### Step 2: Deploy the Next.js Frontend

1. In Render Dashboard, click **New +** > **Web Service**.
2. Select the same GitHub repository.
3. Configure the settings:
   - **Name**: `dibyanshu-portfolio-frontend`
   - **Branch**: `main`
   - **Root Directory**: `my-portfolio/frontend` (or `frontend` if `my-portfolio` is your repo root)
   - **Runtime**: `Node`
   - **Build Command**: 
     ```bash
     npm install && npm run build
     ```
   - **Start Command**: 
     ```bash
     npm start
     ```
   - **Instance Type**: `Free`
4. Expand **Advanced** > **Environment Variables** and add:
   | Key | Value | Description |
   |---|---|---|
   | `NODE_VERSION` | `20.18.0` | Node.js version |
   | `NEXT_PUBLIC_BACKEND_URL` | `https://dibyanshu-portfolio-backend.onrender.com/api/v1` | **Use your actual backend URL from Step 1 with `/api/v1` appended** |
   | `NEXT_PUBLIC_MEDIUM_USERNAME` | `dibyanshusharma16` | Your Medium profile username |
5. Click **Create Web Service**.
6. Render will run the Next.js build, compile all pages, and launch the site. Once complete, your site will be live at:
   `https://dibyanshu-portfolio-frontend.onrender.com`

---

## 💡 Important Tips for Render Free Tier

1. **Free Tier Cold Starts**:
   - On the Free tier, Render spins down Web Services after 15 minutes of inactivity. When a new visitor arrives, the backend may take 30–50 seconds to spin back up.
   - **Why your portfolio is resilient**: Our frontend architecture was specifically built with **multi-tier fallback**. Even if the backend is waking up from sleep, the frontend will seamlessly fetch your Medium articles via the direct RSS bridge or display local cache instantly without breaking!
2. **Custom Domains**:
   - In Render, click on your frontend service > **Settings** > **Custom Domains**.
   - You can link any custom domain (e.g. `dibyanshusharma.com` or `dibyanshu.dev`) with free automatic SSL certificates provided by Let's Encrypt.
3. **Automatic Continuous Deployment (CI/CD)**:
   - Whenever you push new commits to your `main` branch on GitHub, Render automatically triggers a zero-downtime rebuild and redeploys the updated code.
