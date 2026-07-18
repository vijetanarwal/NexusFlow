<div align="center">

# ⚡ NexusFlow

### Connect Everything. Automate Anything.

A developer-first workflow automation and integration platform — build automated pipelines that connect Slack, GitHub, Email, and any REST API, with automatic retries, dead-letter handling, and full observability built in.

[![App](https://img.shields.io/badge/App-Live-1652F0?style=for-the-badge)](https://nexus-flow-seven-xi.vercel.app)
[![API](https://img.shields.io/badge/API-Live-1652F0?style=for-the-badge)](https://nexusflow-itza.onrender.com/health)
[![Docs](https://img.shields.io/badge/Swagger-Docs-1652F0?style=for-the-badge)](https://nexusflow-itza.onrender.com/api-docs)

<br/>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 📑 Table of Contents

- [What It Actually Does](#-what-it-actually-does)
- [Screenshots](#-screenshots)
- [Live Links](#-live-links)
- [Try It — Swagger](#-try-it-yourself--option-1-swagger-no-sign-up-needed)
- [Try It — Dashboard](#-try-it-yourself--option-2-the-dashboard-full-ui)
- [Tech Stack](#-tech-stack)
- [Connectors](#-connectors)
- [Running It Locally](#-running-it-locally)

---

## 🧩 What It Actually Does

Every workflow follows the same simple shape:

```
Trigger → Action → Action → Action → Logs → Dashboard
```

- **Trigger** — what starts the workflow (manual, webhook, cron, GitHub event, etc.)
- **Actions** — a chain of steps that run in order (fetch data, transform it, send a Slack message, send an email, and more)
- **Data flows between steps** — using `{{action_type.field}}` syntax, one action's output can feed directly into the next action's input (e.g. a name fetched from an API can show up in an email subject line)
- **Reliability built in** — if a step fails, it automatically retries up to 3 times with exponential backoff. If it still fails, it's moved to a Dead Letter Queue and flagged on the dashboard — nothing silently disappears
- **Everything is logged** — every action, every attempt, every result is stored and viewable per execution

---

## 📸 Screenshots

<table>
<tr>
<td width="50%" valign="top">

**Dashboard**
Live counts of total workflows, running/success/failed executions, queue health, and a real-time activity feed.

<img src="https://github.com/user-attachments/assets/acc54b82-2519-49bd-9a0a-93fff575a970" width="100%"/>

</td>
<td width="50%" valign="top">

**Workflow Builder**
Creating a multi-step automation: choosing a trigger, chaining actions in order, and configuring each one.

<img src="https://github.com/user-attachments/assets/d272d15b-d14e-44c4-a2a5-b78251e96035" width="100%"/>

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Execution Logs**
A full step-by-step trace of a single run, showing exactly what each action did and whether it succeeded, retried, or failed.

<img src="https://github.com/user-attachments/assets/39cf3dc4-7347-485c-8679-36f7db05c8d7" width="100%"/>

</td>
<td width="50%" valign="top">

**Connections**
Adding a real integration (e.g. Slack), with live verification against the actual service before it's saved.

<img src="https://github.com/user-attachments/assets/dbbd9ff5-a5b1-4d81-b4b8-50588fdcf1a0" width="100%"/>

</td>
</tr>
<tr>
<td colspan="2" align="center" valign="top">

**Swagger API Docs**
The full REST API, organized by resource, testable directly from the browser.

<img src="https://github.com/user-attachments/assets/ee60a004-2f49-4b8b-a4dd-be06e31d114a" width="60%"/>

</td>
</tr>
</table>

---

## 🔗 Live Links

<div align="center">

| | |
|---|---|
| **App (Frontend)** | [nexus-flow-seven-xi.vercel.app](https://nexus-flow-seven-xi.vercel.app) |
| **API (Backend)** | [nexusflow-itza.onrender.com](https://nexusflow-itza.onrender.com) |
| **API Docs (Swagger)** | [nexusflow-itza.onrender.com/api-docs](https://nexusflow-itza.onrender.com/api-docs) |

</div>

> ⏱️ The backend runs on a free tier and sleeps after 15 minutes of inactivity. The first request after that may take 30–60 seconds to wake it up — after that, it runs normally.

---

## 🧪 Try It Yourself — Option 1: Swagger (no sign-up needed)

Test the whole engine directly from the API docs using an action chain that needs **no credentials at all** — it makes a real call to a public API (GitHub) and transforms the result.

1. Open the **[Swagger docs](https://nexusflow-itza.onrender.com/api-docs)**
2. Open **`POST /workflows`** → **"Try it out"** → paste this in:

<details>
<summary><b>📋 Click to expand sample request body</b></summary>

```json
{
  "name": "Sample Test Workflow",
  "description": "Fetches live data from GitHub and transforms it — safe to run, no credentials required",
  "triggerType": "manual",
  "actions": [
    { "type": "log", "sequence": 1, "config": { "message": "Starting test workflow" } },
    { "type": "http_request", "sequence": 2, "config": { "url": "https://api.github.com/users/octocat", "method": "GET" } },
    { "type": "transform_data", "sequence": 3, "config": { "mapping": { "name": "http_request.responseData.name", "followers": "http_request.responseData.followers" } } },
    { "type": "delay", "sequence": 4, "config": { "ms": 1000 } }
  ]
}
```

</details>

3. Click **Execute** → copy the `id` from the response
4. Open **`POST /execute/{workflowId}`** → paste that id → **Execute** (this queues the run)
5. Wait 2–3 seconds, then open **`GET /execution/{id}`** with the `executionId` from step 4 → **Execute** — you'll see every step's real result in the `logs` array, including the actual data pulled from GitHub

Want to test a real integration (Slack or Email)? Create a `POST /connections` first with your **own** Slack bot token or email API key — NexusFlow verifies real credentials against the real service before saving, so you'll know immediately if it worked.

---

## 🖱️ Try It Yourself — Option 2: The Dashboard (full UI)

1. Open **[the app](https://nexus-flow-seven-xi.vercel.app)** — no login required, the dashboard is open by default
2. Go to **Workflows** → **"+ New Workflow"**
3. Name it, leave the trigger as `manual`, add an action (try `log` or `http_request` — no setup needed)
4. Click **Create Workflow**, then hit **Run** on the workflow card
5. Go to **Executions** → click the run you triggered → see the full step-by-step log
6. Go to **Dashboard** → watch the live counters update (Total Workflows, Success, Failed, Queue Health)

Want to try Slack or Email? Go to **Connections** → **"+ New Connection"** → use your own Slack bot token or email API key. NexusFlow verifies it live and tells you immediately if it's valid.

Signing in (optional, sidebar) makes any workflow you create **private to you** — everyone else only sees shared/guest workflows.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Axios |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | PostgreSQL via Prisma ORM |
| **Queue & Cache** | Redis, BullMQ (retries, exponential backoff, dead letter queue) |
| **Auth** | JWT (access + refresh), bcrypt — optional, not required to use the app |
| **Docs & Logging** | Swagger/OpenAPI, Winston, Morgan |
| **Security** | Helmet, CORS, rate limiting |
| **Deployment** | Docker, Docker Compose (local) · Render + Neon + Redis (backend) · Vercel (frontend) |

---

## 🔌 Connectors

| Connector | Status |
|---|---|
| Generic REST API (`http_request`) | ✅ Live |
| Email (via Resend API) | ✅ Live |
| Slack | ✅ Live |
| GitHub Issues | ✅ Implemented |
| Google Sheets | ✅ Implemented |
| Webhook (inbound trigger) | ✅ Live |
| Data transform / log / delay | ✅ Live |
| Database write, PDF generation | 🚧 Planned — stubbed for the MVP |

Adding a new connector is intentionally simple: one file implementing a single function, plus one line in the connector registry — no changes needed anywhere else in the engine.

---

## 💻 Running It Locally

```bash
git clone https://github.com/vijetanarwal/NexusFlow.git
cd NexusFlow
docker compose up -d --build
```

| Service | URL |
|---|---|
| Frontend | `http://localhost:4173` |
| Backend | `http://localhost:5000` |
| API Docs | `http://localhost:5000/api-docs` |

Requires Docker Desktop. All migrations run automatically on startup.

<div align="center">

<br/>



</div>
