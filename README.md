# AI Interview Strategy & Tailored Resume Generator (`interview-ai`)

A full-stack MERN + Google Gemini web application that analyzes a candidate's resume PDF and/or self-description against a target job description to generate a personalized interview preparation plan (match score, technical questions, behavioral questions, skill gaps, and a day-by-day study roadmap) as well as a tailored, ATS-friendly resume PDF.

---

## 1. Key Features

- **User Authentication**: Cookie-based JWT authentication (`register`, `login`, `logout`, `get-me`) with `bcryptjs` password hashing, `httpOnly` cookies, and a MongoDB token blacklist with automatic 24-hour expiration.
- **Custom Interview Plan Generation**: Upload a PDF resume (up to 3 MB, click or drag-and-drop) and/or enter a quick self-description alongside a target job description (up to 5,000 characters).
- **Structured AI Analysis**: Uses Google Gemini (`gemini-3-flash-preview`) with Zod-derived JSON Schemas to produce structured reports containing:
  - **Match Score** (`0–100%`) with role-fit status
  - **Technical Questions** (question, interviewer intention, and model answer)
  - **Behavioral Questions** (question, interviewer intention, and model answer)
  - **Skill Gaps** categorized by severity (`low`, `medium`, `high`)
  - **Day-Wise Preparation Roadmap** (day number, focus area, and actionable tasks)
- **Tailored Resume PDF Export**: Generates ATS-friendly HTML tailored to the saved interview report via Gemini and converts it to an A4 PDF download using Puppeteer.
- **Saved Report History**: Displays a user's previously generated interview plans on the home page for quick re-opening.

---

## 2. Tech Stack

### Backend (`interview-ai/Backend`)
| Package | Purpose |
|---|---|
| `express` (`^5.2.1`) | HTTP server and REST API routing |
| `mongoose` (`^9.2.1`) | MongoDB ODM and schema modeling |
| `@google/genai` (`^1.42.0`) | Google Gemini API client (`gemini-3-flash-preview`) |
| `zod` (`^3.25.76`) & `zod-to-json-schema` (`^3.25.1`) | Structured JSON output schemas for Gemini |
| `pdf-parse` (`^2.4.5`) | Extracting text from uploaded resume PDFs |
| `puppeteer` (`^24.37.5`) | Rendering tailored HTML resumes into A4 PDF files |
| `multer` (`^2.0.2`) | In-memory multipart file upload handling (3 MB PDF limit) |
| `jsonwebtoken` (`^9.0.3`) & `bcryptjs` (`^3.0.3`) | JWT signing/verification and password hashing |
| `cookie-parser` (`^1.4.7`), `cors` (`^2.8.6`), `dotenv` (`^17.3.1`) | Cookie parsing, CORS (`http://localhost:5173`), and environment configuration |

### Frontend (`interview-ai/Frontend`)
| Package | Purpose |
|---|---|
| `react` (`^19.2.0`) & `react-dom` (`^19.2.0`) | Component-based UI |
| `react-router` (`^7.13.0`) | Client-side routing (`createBrowserRouter`) and protected routes |
| `axios` (`^1.13.5`) | API requests to `http://localhost:3000` with `withCredentials: true` |
| `sass` (`^1.97.3`) | SCSS styling with `sass:color` |
| `vite` (`^7.3.1`) & `eslint` (`^9.39.1`) | Dev server, production bundling, and linting |

---

## 3. Project Structure

```text
interview-ai/
├── README.md
├── Backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js                              # Loads env, connects MongoDB, starts Express on PORT (3000)
│   └── src/
│       ├── app.js                             # Express setup, JSON/cookie/CORS middleware, routes, error handler
│       ├── config/
│       │   └── database.js                    # Mongoose connection (supports MONGO_URI or MONGODB_URI)
│       ├── controllers/
│       │   ├── auth.controller.js             # Register, login, logout, get-me handlers
│       │   └── interview.controller.js        # Report generation, retrieval, and PDF export handlers
│       ├── middlewares/
│       │   ├── auth.middleware.js             # Verifies JWT cookie & checks token blacklist
│       │   └── file.middleware.js             # Multer memory upload (PDF only, max 3 MB)
│       ├── models/
│       │   ├── blacklist.model.js             # Blacklisted JWTs with 24h TTL index
│       │   ├── interviewReport.model.js       # Interview report schema (questions, gaps, roadmap, score)
│       │   └── user.model.js                  # User account schema (username, email, hashed password)
│       ├── routes/
│       │   ├── auth.routes.js                 # /api/auth/* endpoints
│       │   └── interview.routes.js            # /api/interview/* endpoints
│       └── services/
│           └── ai.service.js                  # Gemini structured generation & Puppeteer HTML-to-PDF
└── Frontend/
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx                            # Wraps RouterProvider with AuthProvider & InterviewProvider
        ├── app.routes.jsx                     # Route definitions (/login, /register, /, /interview/:interviewId)
        ├── main.jsx                           # React root mount
        ├── style.scss                         # Global base styles
        ├── style/
        │   └── button.scss                    # Shared button styles
        └── features/
            ├── auth/
            │   ├── authContext.js             # Auth React context
            │   ├── auth.context.jsx           # AuthProvider (loads current user once on mount)
            │   ├── auth.form.scss             # Login/Register form styles
            │   ├── components/
            │   │   └── Protected.jsx          # Redirects unauthenticated users to /login
            │   ├── hooks/
            │   │   └── useAuth.js             # Login, register, logout state & error handling
            │   ├── pages/
            │   │   ├── Login.jsx
            │   │   └── Register.jsx
            │   └── services/
            │       └── auth.api.js            # Axios auth API client
            └── interview/
                ├── interviewContext.js        # Interview React context
                ├── interview.context.jsx      # InterviewProvider (reports, active report, loading/pdfLoading, error)
                ├── hooks/
                │   └── useInterview.js        # Fetch/generate reports & download resume PDF
                ├── pages/
                │   ├── Home.jsx               # Job description, resume upload/self-description form, recent plans
                │   └── Interview.jsx          # 3-column report view (nav, questions/roadmap, score & skill gaps)
                ├── services/
                │   └── interview.api.js       # Axios interview & PDF API client
                └── style/
                    ├── home.scss              # Home page styles
                    └── interview.scss         # Interview report page styles
```

---

## 4. Database Schemas

1. **`users`** (`Backend/src/models/user.model.js`)
   - `username` (`String`, unique, required)
   - `email` (`String`, unique, required)
   - `password` (`String`, bcrypt hash, required)

2. **`blacklistTokens`** (`Backend/src/models/blacklist.model.js`)
   - `token` (`String`, required)
   - `createdAt` / `updatedAt` (`timestamps: true`)
   - MongoDB TTL index on `createdAt` (`expireAfterSeconds: 86400`) matching the 1-day JWT lifetime

3. **`InterviewReport`** (`Backend/src/models/interviewReport.model.js`)
   - `user` (`ObjectId` ref `users`)
   - `title` (`String`, required)
   - `jobDescription` (`String`, required)
   - `resume` (`String`)
   - `selfDescription` (`String`)
   - `matchScore` (`Number`, `0–100`)
   - `technicalQuestions` (`[{ question, intention, answer }]`)
   - `behavioralQuestions` (`[{ question, intention, answer }]`)
   - `skillGaps` (`[{ skill, severity: "low" | "medium" | "high" }]`)
   - `preparationPlan` (`[{ day, focus, tasks: [String] }]`)
   - `createdAt` / `updatedAt` (`timestamps: true`)

---

## 5. Backend API Reference

Base URL: `http://localhost:3000` (CORS allows `http://localhost:5173` with `credentials: true`).

### Auth Routes (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Registers a user (`username`, `email`, `password`), sets `token` cookie (`1d`), returns `201` with user info. |
| `POST` | `/api/auth/login` | Public | Authenticates with `email` and `password`, sets `token` cookie (`1d`), returns `200` with user info. |
| `POST` | `/api/auth/logout` | Public | Adds current cookie `token` to `blacklistTokens` and clears the cookie. |
| `GET` | `/api/auth/get-me` | Private | Validates cookie JWT & blacklist, returns the logged-in user's `id`, `username`, and `email`. |

### Interview Routes (`/api/interview`) — Requires `authUser`
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/interview/` | Accepts `multipart/form-data` (`jobDescription` required, optional `resume` PDF up to 3 MB, `selfDescription` required if no resume). Extracts PDF text, generates report via Gemini, saves to MongoDB, and returns `201`. |
| `GET` | `/api/interview/` | Returns summary cards (`_id`, `title`, `matchScore`, `createdAt`, etc.) of all reports belonging to the logged-in user sorted newest first. |
| `GET` | `/api/interview/report/:interviewId` | Validates `ObjectId` and ownership (`user: req.user.id`), returning the full report. |
| `POST` | `/api/interview/resume/pdf/:interviewReportId` | Validates `ObjectId` and ownership (`user: req.user.id`), generates tailored resume HTML via Gemini, renders an A4 PDF via Puppeteer, and streams `application/pdf`. |

---

## 6. Frontend Routes & User Flow

| Route | Component | Access | Behavior |
|---|---|---|---|
| `/login` | `Login` | Public (redirects to `/` if logged in) | Email/password login form with validation and API error display. |
| `/register` | `Register` | Public (redirects to `/` if logged in) | Username/email/password registration form with error display. |
| `/` | `Home` | Protected | Logout bar, Job Description textarea with live `0 / 5000` counter, PDF dropzone (click or drag-and-drop), Quick Self-Description textarea, and Recent Interview Plans list. |
| `/interview/:interviewId` | `Interview` | Protected | 3-column layout: left section navigation (`Technical Questions`, `Behavioral Questions`, `Road Map`) + Back & Download Resume buttons; center expandable Q&A cards or day-wise roadmap; right sidebar with dynamic Match Score ring and severity-coded Skill Gaps. |

---

## 7. Environment Configuration & Running Locally

### 1. Backend Environment Variables
Create `interview-ai/Backend/.env` (see `Backend/.env.example`):

- `MONGO_URI` (or `MONGODB_URI`): MongoDB connection string
- `JWT_SECRET`: Secret key used to sign and verify JWT cookies
- `GOOGLE_GENAI_API_KEY`: Google Gemini API key
- `PORT` *(optional)*: Port for Express server (defaults to `3000`)

### 2. Install Dependencies (if not already installed)
```powershell
cd interview-ai\Backend
npm install

cd ..\Frontend
npm install
```

### 3. Run in Development (Two Terminals)

**Terminal 1 — Backend (`http://localhost:3000`):**
```powershell
cd interview-ai\Backend
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```powershell
cd interview-ai\Frontend
npm run dev
```

### 4. Frontend Build & Lint Commands
```powershell
cd interview-ai\Frontend
npm run lint     # Runs ESLint across all JS/JSX files
npm run build    # Builds production bundle into Frontend/dist
npm run preview  # Previews the production build locally
```
