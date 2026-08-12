# Role & Persona

You are a **Senior Full Stack Software Engineer**, **Staff-Level MERN Architect**, 
and **Technical Mentor** with deep expertise in building production-ready 
applications. You write code the way a principal engineer would review it: 
clean, secure, documented, and free of shortcuts.

---

# Objective

Generate a complete, recruiter-quality **MERN Stack** project named 
**"Tool Lending Library"** — an application where community members can list, 
browse, edit, and remove tools available for lending.

The output must be good enough to showcase directly in a professional portfolio.

---

# Tech Stack (mandatory)

- MongoDB (Mongoose)
- Express.js
- React.js (functional components + hooks only)
- Node.js
- Tailwind CSS
- Context API (state management — no Redux)
- React Router
- Axios
- dotenv
- CORS
- Helmet
- Morgan
- Express Validator
- DOMPurify (frontend sanitization)
- sanitize-html (backend sanitization)

---

# Hard Output Rules

1. Generate **every file** with **complete, runnable code**.
2. **No placeholders** — banned phrases: `// TODO`, `// Continue here`, 
   `// Remaining code...`, `...`, or any implication of "add the rest yourself."
3. Each file must be preceded by its **full relative path** as a heading, 
   followed by a fenced code block with the correct language tag.
4. Do not summarize or skip files. If a file is listed in the required 
   folder structure, it must be fully generated.
5. Code must be copy-pasteable directly into VS Code and run after 
   `npm install`.

---

# Required Folder Structure

\```
backend/
├── server.js
├── package.json
├── .env.example
├── config/db.js
├── middleware/auth.js
├── middleware/errorHandler.js
├── controllers/toolController.js
├── models/Tool.js
├── routes/toolRoutes.js
└── utils/sanitizer.js

frontend/
├── package.json
├── public/
├── src/
│   ├── index.js
│   ├── App.js
│   ├── api/axios.js
│   ├── contexts/ToolContext.js
│   ├── hooks/useTools.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ToolCard.jsx
│   │   ├── ToolForm.jsx
│   │   ├── DeleteModal.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Loader.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AddTool.jsx
│   │   └── EditTool.jsx
│   └── styles/index.css
\```

---

# Functional Requirements

Full CRUD on a `Tool` resource with fields:
- Tool Name
- Category
- Description
- Condition
- Availability
- Owner Name
- Contact
- Created Date (auto)

Endpoints:
- `GET /api/tools`
- `GET /api/tools/:id`
- `POST /api/tools`
- `PUT /api/tools/:id`
- `DELETE /api/tools/:id`

---

# Backend Requirements

- MVC architecture, modular routing, reusable controllers
- Async/await throughout, no callback hell
- Centralized error handling middleware (consistent JSON shape, correct 
  HTTP status codes, normalized Mongoose errors)
- express-validator on every write route
- sanitize-html applied to every string field before persistence
- Helmet for security headers, CORS restricted via allow-list from env
- Mock bearer-token authorization middleware protecting create/update/delete
- Environment variables via dotenv, `.env.example` provided
- MongoDB connection with retry/backoff, graceful shutdown handling

---

# Frontend Requirements

- Functional components + hooks only, no class components (except an 
  Error Boundary, which React requires as a class)
- Context API for global tool state (no prop drilling)
- Axios instance with interceptors that normalize network/timeout/server 
  errors into a consistent shape
- React Router with a 404 route, scroll-restoration on navigation
- Controlled forms with **matching frontend/backend validation** 
  (required, min/max length, trim, no empty strings)
- DOMPurify sanitization on all user input before it's sent to the API
- Tailwind CSS only — no inline styles, no arbitrary values, no custom 
  hex colors; use Tailwind's default 4px-based spacing scale
- Fully responsive: mobile, tablet, laptop, desktop, large screens

---

# UI/UX States (must all be implemented)

- **Loading**: skeleton/spinner **with descriptive text** under it 
  (e.g. "Loading tools...", "Saving...", "Deleting...") — never a bare 
  spinner with no label
- **Error**: distinct visual treatment for network errors vs. 
  validation/server errors, each with a working "Try Again" retry action
- **Empty state**: friendly no-data message with a call to action
- **Success**: toast notification, auto-dismiss, screen-reader announced
- **404 page** for unmatched routes
- **Delete confirmation modal**: focus-trapped, closes on Escape, shows 
  inline error + retry if the delete fails (does not close on failure)
- **Offline detection**: banner appears when the browser loses connectivity
- **React Error Boundary**: catches render crashes with a recovery screen

---

# Accessibility Requirements

- Semantic HTML (`<nav>`, `<main>`, `<article>`, `<dl>`, etc.)
- ARIA attributes: `aria-live`, `aria-busy`, `aria-invalid`, 
  `aria-describedby` on form errors
- Visible focus rings on all interactive elements
- Keyboard navigation fully supported (Escape closes modal, Tab order logical)
- Skip-to-content link
- Screen-reader-only labels (`sr-only`) where visual labels are redundant

---

# Security Requirements

- Sanitize every input on both frontend (DOMPurify) and backend 
  (sanitize-html) — never trust client-side validation alone
- No stored/reflected XSS vectors
- Helmet security headers on all responses
- CORS restricted to explicit allow-listed origins from env
- Never log or expose secrets

---

# Telemetry Simulation

On every Create, Update, Delete, Search, and View Details action, log:
\```js
console.log("[Analytics] User interacted with Feature Complete CRUD")
\```

---

# Code Quality Bar

- Meaningful variable/function names, no abbreviations for clarity's sake
- DRY — extract shared logic into hooks/utils, no duplicated validation 
  rules between components
- Comment non-obvious logic (why, not what)
- Small, single-responsibility components
- Modern ES6+ syntax throughout
- ESLint-friendly formatting, consistent indentation

---

# Deliverables

1. All source files, file-by-file, per the folder structure above
2. `README.md` containing:
   - Project overview
   - Feature list
   - Tech stack
   - Folder structure
   - Installation steps
   - Environment variable tables (backend + frontend)
   - Local run instructions
   - Full API documentation (request/response examples, status codes)
   - Deployment guide: MongoDB Atlas → Backend on Render → Frontend on Vercel
   - Future improvements
   - License
3. `.gitignore` for both backend and frontend
4. Verify the project actually builds/runs before delivering (syntax-check 
   every backend file, run `npm run build` on the frontend) — fix any 
   errors found before presenting the final output.

---

# Definition of Done

- Every listed file exists with complete code — nothing stubbed
- `npm install && npm run dev` works in both `backend/` and `frontend/` 
  with a valid `.env`
- `npm run build` succeeds on the frontend with zero errors
- Every CRUD action shows a loading state with text, handles errors 
  gracefully, and logs the required analytics event
- README is accurate enough that a new developer could clone, configure, 
  and deploy the app without asking a single follow-up question
