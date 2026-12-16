/**
 * Project data — structured around the portfolio's thesis:
 * "The seams are where software breaks. I build the whole thing."
 *
 * ⚠️  Update `repo` with individual repository URLs before publishing.
 * ⚠️  Add `demo` URLs when live deployments are available.
 * ⚠️  Verify `metrics` with real numbers from your experience.
 */

// ── Case Study types ──────────────────────────────────────────────────────────

export interface CaseStudyTechChoice {
  name: string;
  reason: string;
}

export interface CaseStudyTimeline {
  milestone: string;
  duration: string;
  description: string;
}

export interface CaseStudyChallenge {
  title: string;
  body: string;
  solution: string;
}

export interface CaseStudyImpact {
  metric: string;
  description: string;
}

export interface CaseStudyLearning {
  title: string;
  body: string;
}

export interface CaseStudyAlternative {
  option: string;
  why: string;
  chosen: string;
}

export interface CaseStudyOptimization {
  title: string;
  description: string;
  before?: string;
  after?: string;
}

export interface CaseStudyTesting {
  strategy: string;
  types: string[];
  coverage?: string;
  tools?: string[];
  notes?: string;
}

export interface CaseStudyDbField {
  name: string;
  type: string;
  key?: "pk" | "fk";
}

export interface CaseStudyDbEntity {
  name: string;
  fields: CaseStudyDbField[];
}

export interface CaseStudy {
  context: string;
  objectives: string[];
  techChoices: CaseStudyTechChoice[];
  timeline: CaseStudyTimeline[];
  challenges: CaseStudyChallenge[];
  impact: CaseStudyImpact[];
  learned: CaseStudyLearning[];
  alternatives?: CaseStudyAlternative[];
  optimizations?: CaseStudyOptimization[];
  testing?: CaseStudyTesting;
  wouldDoDifferently?: CaseStudyLearning[];
  dbSchema?: CaseStudyDbEntity[];
  screenshots?: { label: string; description: string }[];
}

// ── Project interface ─────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  featured: boolean;
  system: string;
  seam: string;
  outcome: string;
  honest?: string;
  status?: "in-progress" | "complete";
  tech: string[];
  repo: string | null;
  demo: string | null;
  metrics?: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  caseStudy?: CaseStudy;
}

// ── Projects ──────────────────────────────────────────────────────────────────

export const projects: Project[] = [

  // ── 1. HandyMath ────────────────────────────────────────────────────────────
  {
    id: "handymath",
    title: "HandyMath",
    category: "Education · AI · Full-Stack",
    year: "2023",
    featured: false,
    system:
      "A full-stack math education platform with computer vision OCR, automatic equation solving (SymPy), Three.js 3D visualization, and a Django REST backend. The student photographs a problem — the system reads it, solves it, and explains it.",
    seam:
      "I designed the schema, built the API, wired the OCR and SymPy solver, and built the React + Three.js interface. The same engineer understood every layer — so the camera input, the math engine, and the 3D visualization never contradicted each other.",
    outcome:
      "Solo build: OCR pipeline → SymPy solver → Django REST API → React interface with Three.js 3D graphs. Four months from schema design to deployment.",
    honest:
      "The first schema had no native place for session-based progress state. Real users revealed it the moment they tried to resume their work. I rebuilt the data model in week three — the second version was significantly cleaner, and the rebuild took two days.",
    tech: ["React", "TypeScript", "Django REST", "Python", "JWT", "OpenCV", "SymPy", "Three.js"],
    repo: "https://github.com/lamii21/HandyMath",
    demo: null,
    metrics: "Solo build · 4 months · OCR + SymPy + 3D",
    problem:
      "Students were disengaging because the system had no memory — no way to track where they left off, what difficulty matched their current state, or what they'd mastered. And solving problems required paper — the student had no way to photograph a question and get an immediate explanation.",
    solution:
      "Designed the relational schema before writing code. OCR (OpenCV) reads the student's handwritten or printed problem. SymPy solves it symbolically and produces step-by-step reasoning. Three.js renders the function in 3D where relevant. Progress is native to the data model — not bolted on.",
    architecture:
      "Camera → OpenCV OCR → SymPy solver → Django REST API → PostgreSQL (progress schema) → React + Three.js; the schema shaped every UI interaction from day one.",
    caseStudy: {
      context:
        "Year 2 at EMSI. I wanted to build something that stretched every layer of the stack — not a tutorial project. I chose education because progress tracking is a genuine relational modeling problem, and I added OCR and SymPy because I wanted to understand what it takes to make software that reasons about mathematical input, not just stores it.",
      objectives: [
        "OCR pipeline: photograph a math problem → extract text using OpenCV",
        "Symbolic solver: parse the extracted equation with SymPy, produce step-by-step solution",
        "3D visualization: render function graphs with Three.js for geometric and calculus problems",
        "Django REST API with JWT authentication and relational progress tracking",
        "Deploy to production — not just localhost",
      ],
      techChoices: [
        {
          name: "OpenCV",
          reason:
            "Computer vision library for image preprocessing and text region detection. The raw camera image needs binarization, noise removal, and contour detection before OCR can run reliably.",
        },
        {
          name: "SymPy",
          reason:
            "Python symbolic math library. Unlike numerical solvers, SymPy produces exact symbolic answers and intermediate steps — which is what a student needs to understand the solution, not just check it.",
        },
        {
          name: "Three.js",
          reason:
            "3D rendering in the browser. For functions and geometric problems, a rendered 3D graph is a more useful explanation than a text description. Three.js lets the student rotate and inspect the graph.",
        },
        {
          name: "Django REST",
          reason:
            "Python backend with a strong ORM. The data modeling primitives map directly to the schema: User, Exercise, Progress, SolverLog. Batteries included for auth, serialization, and the REST API.",
        },
      ],
      alternatives: [
        {
          option: "Tesseract OCR (out-of-the-box, no preprocessing)",
          why: "Tesseract performs well on standard printed text but fails on mathematical notation (∫, Σ, √, fractions) without custom training data. Without preprocessing, recognition rate on math problems was too low to be useful.",
          chosen: "OpenCV for preprocessing (binarization, denoising, contour detection) fed into the OCR pipeline — domain-specific preparation before recognition rather than relying on a general-purpose model.",
        },
        {
          option: "SciPy / NumPy numerical solver",
          why: "Numerical solvers produce floating-point approximations — 0.33333... instead of 1/3, no intermediate steps. A student checking their work needs to see the algebraic transformations, not a decimal result.",
          chosen: "SymPy — symbolic computation that produces exact answers (1/3, √2, π) and step-by-step intermediate expressions that match what a student would write on paper.",
        },
        {
          option: "Firebase / Firestore (NoSQL)",
          why: "Firebase was fast to set up, but the progress tracking requirement is inherently relational: a user completes many exercises, each exercise has many attempts, each attempt has a score and a timestamp. Modeling that in a document store required denormalization that made queries awkward.",
          chosen: "Django REST with PostgreSQL — the ORM maps directly to the relational structure, and the Progress join table (user × exercise × attempt_count × score) became a natural, queryable entity.",
        },
        {
          option: "React Native (mobile-first for camera access)",
          why: "The camera integration is more natural on mobile. React Native was considered for direct camera access. Rejected because validating the OCR pipeline itself was the hard problem — adding mobile build complexity during development would have slowed that down.",
          chosen: "React web with a file upload / camera input — simpler to build and debug. The OCR pipeline was validated first; mobile is the logical next step.",
        },
      ],
      optimizations: [
        {
          title: "OCR preprocessing pipeline",
          description: "Raw camera images produced inconsistent recognition on mathematical symbols. Added adaptive thresholding (not fixed threshold — adjusts per image region), Gaussian blur to reduce noise, and morphological operations to close gaps in symbol contours.",
          before: "~60–70% recognition accuracy on printed problems, significantly lower on handwritten",
          after: "~85–90% on printed input with the full preprocessing pipeline; handwritten improved but remains harder",
        },
        {
          title: "Three.js renderer lifecycle hook",
          description: "The initial Three.js integration created a new WebGLRenderer on every React render cycle, leaking GPU memory when navigating between exercises. Extracted into a custom useEffect hook that creates the renderer once, updates the scene on function change, and disposes renderer + geometry on unmount.",
          before: "WebGLRenderer instances not disposed — GPU memory leak on navigation",
          after: "Clean lifecycle — single renderer per component mount, fully disposed on unmount",
        },
        {
          title: "Progress data model v2",
          description: "Version 1 stored progress state as a field on the Exercise model — wrong cardinality. Rebuilt as a dedicated Progress join table between User and Exercise, with attempt_count, score, and completed_at as first-class fields. Queries for 'all exercises for user X' and 'completion rate per topic' became natural SQL joins.",
          before: "Progress state on Exercise model — one row per exercise, no per-user state, impossible to track multiple attempts",
          after: "Progress(user_id, exercise_id, score, attempt_count, completed_at) — correct cardinality, clean queries, per-user per-exercise tracking",
        },
      ],
      testing: {
        strategy: "Manual end-to-end testing of the OCR pipeline against a curated equation test set. Django REST Framework tests for API endpoint correctness. Manual UI testing across the exercise and progress flows.",
        types: ["Manual OCR (curated equation test set)", "Django REST Framework API tests", "Manual UI flow testing"],
        tools: ["Django REST Framework test client", "pytest", "Manual browser testing"],
        notes: "OCR was tested against a set of handwritten and printed equations ranging from simple arithmetic to integrals and fractions. Edge cases discovered iteratively: symbol recognition improved through preprocessing tuning rather than model retraining.",
      },
      wouldDoDifferently: [
        {
          title: "Start with a constrained math subset.",
          body: "Building OCR for the full range of mathematical notation from day one was too ambitious. Starting with basic algebra only — single variable, integer coefficients — would have let me validate the full pipeline (OCR → parse → solve → display) faster. Add integral and differential notation in a second pass.",
        },
        {
          title: "Add asynchronous task processing from the start.",
          body: "OCR and SymPy solving are both synchronous operations that block the request thread. For a classroom with concurrent students, this would create visible latency. I would add Celery with a Redis broker from the beginning — not as a later optimization.",
        },
        {
          title: "Write OCR tests before the pipeline.",
          body: "I wrote tests retroactively — after the OCR was working — which means they tested existing behavior rather than specified behavior. Test-first would have caught symbol dictionary gaps earlier and made the preprocessing tuning more systematic.",
        },
      ],
      dbSchema: [
        {
          name: "User",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "email", type: "VARCHAR(255)" },
            { name: "password_hash", type: "VARCHAR(255)" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "Exercise",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "topic", type: "VARCHAR(100)" },
            { name: "difficulty", type: "SMALLINT" },
            { name: "equation_raw", type: "TEXT" },
            { name: "solution_steps", type: "JSONB" },
          ],
        },
        {
          name: "Progress",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "user_id", type: "UUID", key: "fk" },
            { name: "exercise_id", type: "UUID", key: "fk" },
            { name: "score", type: "SMALLINT" },
            { name: "attempt_count", type: "INTEGER" },
            { name: "completed_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "SolverLog",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "exercise_id", type: "UUID", key: "fk" },
            { name: "raw_ocr_text", type: "TEXT" },
            { name: "parsed_expr", type: "TEXT" },
            { name: "solver_output", type: "JSONB" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
      ],
      timeline: [
        {
          milestone: "Schema Design",
          duration: "Weeks 1–3",
          description:
            "Designed the relational schema first. Three core entities: User, Exercise, Progress. The Progress model — a join table with completion_date, score, and attempt_count — is what makes session continuity possible.",
        },
        {
          milestone: "OCR Pipeline",
          duration: "Weeks 4–6",
          description:
            "OpenCV preprocessing (binarize, denoise, detect text regions) → OCR → mathematical expression parser. Handling handwritten vs. printed input required separate preprocessing paths.",
        },
        {
          milestone: "SymPy Solver",
          duration: "Weeks 6–8",
          description:
            "Parsing the extracted string into a SymPy expression. Solving it. Extracting step-by-step intermediate results. Formatting the solution for display in the React interface.",
        },
        {
          milestone: "Django REST API",
          duration: "Weeks 8–10",
          description:
            "Models, serializers, viewsets, JWT authentication. 15+ API endpoints: users, exercises, progress, solver invocation, result retrieval.",
        },
        {
          milestone: "React + Three.js Interface",
          duration: "Weeks 10–14",
          description:
            "Camera input, exercise display, solver result rendering, progress dashboard. Three.js 3D graph for function visualization. Schema rebuild (v2) at day 17 — Progress model redesigned.",
        },
        {
          milestone: "Deployment",
          duration: "Week 15",
          description:
            "First production deployment. Found a missing DATABASE_URL env var. Fixed, documented, redeployed. Django settings split into dev/prod configurations.",
        },
      ],
      challenges: [
        {
          title: "OCR accuracy on handwritten input",
          body: "Handwritten mathematical notation is one of the hardest OCR targets. Symbols like ∫, Σ, and √ don't appear in standard OCR training sets. An expression like '∫x²dx' is ambiguous without context.",
          solution:
            "Separate preprocessing paths for printed (higher binarization threshold) and handwritten input. A custom symbol dictionary for common math notation. For ambiguous cases, the system surfaces the parsed expression back to the student before solving — a confirmation step that catches misreadings.",
        },
        {
          title: "Schema for progress state",
          body: "Where does 'a student is 60% through topic X with 3 attempts' live in the database? Version 1 had progress state on the Exercise model — wrong cardinality.",
          solution:
            "A Progress model as a join table between User and Exercise, with completion_date, score, and attempt_count. The rebuild took two days and produced significantly cleaner queries — filtering by user, by topic, or by completion status all became natural.",
        },
        {
          title: "Three.js integration with React",
          body: "Three.js is imperative; React is declarative. Managing the Three.js renderer lifecycle inside React components — creating, updating, and disposing the canvas — required careful use of useEffect and useRef.",
          solution:
            "A custom React hook that encapsulates the Three.js scene lifecycle. The hook takes the mathematical function as a dependency and re-renders the scene on function change. Cleanup runs on unmount. The React component is declarative; the Three.js work is isolated in the hook.",
        },
      ],
      impact: [
        {
          metric: "End-to-end",
          description: "Camera input → OCR → SymPy solve → 3D render, in one system",
        },
        {
          metric: "4 months",
          description: "Solo build from schema design to production deployment",
        },
        {
          metric: "15+ endpoints",
          description: "Auth, exercises, progress, solver invocation, result retrieval",
        },
      ],
      learned: [
        {
          title: "Computer vision requires domain-specific preprocessing.",
          body: "Generic OCR fails on mathematical notation. The preprocessing pipeline — binarization, noise removal, symbol detection — is as important as the recognition model. Understanding what makes math notation hard to read is prerequisite to building a system that reads it.",
        },
        {
          title: "Symbolic computation is a different kind of software.",
          body: "SymPy doesn't compute a numeric answer — it reasons about expressions. Understanding how SymPy represents expressions internally (as expression trees) changed how I designed the solver output and the step-by-step explanation format.",
        },
        {
          title: "Schema first, always.",
          body: "The Progress entity wasn't obvious on day one. The rebuild took two days and produced significantly cleaner queries. The interface was a consequence of the data model — not a driver of it.",
        },
      ],
    },
  },

  // ── 2. Annassim Smart RH ──────────────────────────────────────────────────────────────
  {
    id: "smart-rh",
    title: "Annassim Smart RH",
    category: "SaaS · HR Management · AI",
    year: "2026",
    featured: false,
    system:
      "End-of-year engineering project (PFA), built in a team of two for Annassim, a land-development company where I was already working freelance. A SaaS HR management platform with AI-assisted recruitment scoring, employee dashboards, leave management, and automated HR workflows. Multi-tenant: each client company's data is isolated at the database level.",
    seam:
      "Designed with my teammate the full SaaS architecture — data isolation, role-based access, AI analysis, and dashboard — as one integrated system. The AI scoring module needed the employee data model to be designed for analysis from the start.",
    outcome:
      "A deployed multi-tenant SaaS HR platform with AI-powered recruitment, employee management, leave workflows, and HR analytics dashboards. Defended in June 2026 as our end-of-year project (PFA).",
    tech: ["Next.js", "TypeScript", "Spring Boot", "Java", "PostgreSQL", "AI", "Tailwind CSS"],
    repo: "https://github.com/lamii21/RH",
    demo: null,
    metrics: "End-of-year project (PFA) · Team of two · Multi-tenant SaaS",
    problem:
      "SMEs manage HR with disconnected tools — employee records in spreadsheets, recruitment in email, leave requests in WhatsApp. HR managers spend more time on data entry than on people. No single view of the workforce.",
    solution:
      "A unified SaaS platform where all HR data lives in one system. AI-assisted recruitment scoring reduces manual screening time. Row-level security ensures complete data isolation between client companies. Dashboards give HR managers real-time visibility into their workforce.",
    architecture:
      "Next.js SaaS dashboard → Spring Boot REST API (RBAC) → PostgreSQL (row-level security per tenant) → AI analysis layer → automated workflow engine",
    caseStudy: {
      context:
        "Final-year engineering project at EMSI. The brief was to design and build a production-quality SaaS application demonstrating architecture, AI integration, and system design. We chose HR management because the domain has real, unsolved complexity — most SMEs manage HR with spreadsheets, and the gap between what's possible and what they have is large.",
      objectives: [
        "Multi-tenant SaaS architecture with row-level data isolation per client company",
        "AI-assisted recruitment: CV scoring and candidate ranking",
        "Employee management, leave workflows, and HR analytics dashboards",
        "Role-based access: HR manager, line manager, employee views of the same data",
        "Production-quality architecture delivered as a graduation project",
      ],
      techChoices: [
        {
          name: "Next.js / TypeScript",
          reason:
            "Complex SaaS dashboard with role-based views, multi-step forms, and real-time data. Next.js SSR provides fast initial loads for authenticated pages; TypeScript caught the majority of UI state bugs at compile time — critical for a system where role mismatches could expose the wrong data.",
        },
        {
          name: "Spring Boot / PostgreSQL",
          reason:
            "Spring Boot's security and REST ecosystem handled RBAC enforcement at the API layer. PostgreSQL's row-level security enforces tenant isolation at the database level — not just in application code.",
        },
        {
          name: "AI (recruitment scoring)",
          reason:
            "AI analysis layer for recruitment scoring and workforce analytics — CV skill extraction and candidate ranking integrated with the backend.",
        },
      ],
      alternatives: [
        {
          option: "MongoDB / NoSQL for HR data",
          why: "HR data is deeply relational: employees belong to departments, departments have managers, leave requests have approvers, candidates apply to postings. Modeling these relationships in documents requires denormalization and loses referential integrity.",
          chosen: "PostgreSQL — relational schema where foreign keys and joins model HR relationships naturally, and row-level security enforces tenant isolation at the database engine level.",
        },
        {
          option: "Single-tenant architecture (one DB per client)",
          why: "One database per client is operationally expensive at scale — schema migrations require running against N databases, monitoring multiplies, and the deployment pipeline grows with each new client.",
          chosen: "Multi-tenant with row-level security from day one. Every table has an org_id column; PostgreSQL RLS ensures every query is automatically scoped to the requesting tenant without application-level filtering.",
        },
        {
          option: "Django REST Framework (Python backend)",
          why: "Django would have been faster to prototype. Rejected because the team had stronger Java expertise and the Spring Boot security model mapped cleanly to the RBAC requirements.",
          chosen: "Spring Boot — Spring Security handles RBAC enforcement with a well-defined model; JWT role claims are a first-class concept in the Spring security context.",
        },
        {
          option: "Dedicated ML microservice (separate Python service)",
          why: "A separate service for the AI scoring would require inter-service communication (HTTP or message queue), additional deployment complexity, and network latency on every recruitment scoring call.",
          chosen: "Embedded AI module within the Spring Boot backend — same process, no network hop, simpler deployment at this scale.",
        },
      ],
      optimizations: [
        {
          title: "Index on org_id for all RLS-scoped tables",
          description: "Row-level security policies filter every query by org_id. Without an index, each query scans the full table before applying the RLS filter. Adding a B-tree index on org_id across all tenant-scoped tables ensures the RLS predicate is evaluated on the index, not the full table.",
          before: "Full table scan on every RLS-filtered query — linear cost as tenant data grows",
          after: "Index scan on org_id — constant-time tenant scoping regardless of total row count",
        },
        {
          title: "Eager loading for HR dashboard aggregates",
          description: "The executive dashboard showed headcount, department breakdown, leave pipeline, and open positions. Early version made a separate query per metric — 8 queries per page load. Consolidated into 3 aggregate queries using Spring Data JPA projections.",
          before: "8 separate database queries per dashboard page load",
          after: "3 aggregate queries covering the same data — reduced DB round-trips, faster page paint",
        },
        {
          title: "JWT role claim — no extra DB lookup per request",
          description: "Early version fetched the user's role from the database on every authenticated request to determine RBAC permissions. Moved the role into the JWT payload at login — the API reads role from the token, not the database.",
          before: "Extra database query per authenticated request to fetch user role",
          after: "Role read from JWT token — zero extra DB lookup, stateless authorization",
        },
      ],
      testing: {
        strategy: "Spring Boot integration tests for API endpoints with RBAC coverage. Manual multi-tenant isolation testing — verifying that authenticated requests from Tenant A never return data from Tenant B under any conditions.",
        types: ["API endpoint tests (Spring Boot)", "Multi-tenant isolation tests", "RBAC permission coverage", "Manual UI testing"],
        tools: ["Spring Boot Test / JUnit", "Manual browser testing"],
        notes: "Multi-tenant isolation was tested by creating two organizations with overlapping employee names and verifying that no cross-tenant data appeared in any API response. Every RBAC-restricted endpoint was tested with tokens for all three roles (HR manager, line manager, employee).",
      },
      wouldDoDifferently: [
        {
          title: "Build a single-tenant MVP first.",
          body: "Multi-tenancy is the right architecture, but it added complexity to every layer from day one. A single-tenant version with correct HR data modeling would have been faster to validate. Adding multi-tenancy in a second phase — once the core HR flows were proven — would have been cleaner.",
        },
        {
          title: "Separate the AI scoring into its own service.",
          body: "Embedding the AI module in the Spring Boot backend was fast to build, but it creates a tight coupling between the scoring model and the API release cycle. A dedicated FastAPI microservice for AI scoring would let the model be updated independently of the rest of the platform.",
        },
        {
          title: "Add Playwright E2E tests from the start.",
          body: "Manual testing of multi-role views was time-consuming and error-prone. Playwright tests asserting that the HR manager view shows leave approvals, the employee view does not, and the line manager view shows only their team — written once and run on every change.",
        },
      ],
      dbSchema: [
        {
          name: "Organization",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "name", type: "VARCHAR(200)" },
            { name: "plan_type", type: "VARCHAR(50)" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "User",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "org_id", type: "UUID", key: "fk" },
            { name: "email", type: "VARCHAR(255)" },
            { name: "role", type: "VARCHAR(50)" },
            { name: "is_active", type: "BOOLEAN" },
          ],
        },
        {
          name: "Employee",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "org_id", type: "UUID", key: "fk" },
            { name: "user_id", type: "UUID", key: "fk" },
            { name: "department_id", type: "UUID", key: "fk" },
            { name: "contract_type", type: "VARCHAR(50)" },
            { name: "start_date", type: "DATE" },
          ],
        },
        {
          name: "LeaveRequest",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "employee_id", type: "UUID", key: "fk" },
            { name: "start_date", type: "DATE" },
            { name: "end_date", type: "DATE" },
            { name: "status", type: "VARCHAR(50)" },
            { name: "approver_id", type: "UUID", key: "fk" },
          ],
        },
        {
          name: "Candidate",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "org_id", type: "UUID", key: "fk" },
            { name: "cv_path", type: "TEXT" },
            { name: "extracted_skills", type: "JSONB" },
            { name: "overall_score", type: "NUMERIC(5,2)" },
            { name: "status", type: "VARCHAR(50)" },
          ],
        },
      ],
      timeline: [
        {
          milestone: "Architecture Design",
          duration: "Weeks 1–3",
          description:
            "Multi-tenant SaaS architecture. How does data isolation work between organizations? Row-level security in PostgreSQL. Role-based access control across the stack.",
        },
        {
          milestone: "Core HR Data Layer",
          duration: "Weeks 4–7",
          description:
            "Employee, department, role, and contract models. Leave management with approval workflows. The data layer is the foundation everything else depends on.",
        },
        {
          milestone: "AI Recruitment Module",
          duration: "Weeks 8–10",
          description:
            "CV upload, NLP parsing, skill extraction, ML scoring. Candidates ranked by match quality against open positions. Score breakdown visible to HR reviewers.",
        },
        {
          milestone: "Dashboards + Workflows",
          duration: "Weeks 11–14",
          description:
            "Executive HR dashboard: headcount, turnover, leave pipeline, recruitment funnel. Automated workflows for leave approval, onboarding checklists, and notifications.",
        },
        {
          milestone: "Testing + Deployment",
          duration: "Weeks 15–16",
          description:
            "End-to-end testing across all modules. Multi-tenant isolation tests. Production deployment and final-year project defense.",
        },
      ],
      challenges: [
        {
          title: "Multi-tenant data isolation",
          body: "A SaaS HR platform handles different companies' employee data. These datasets must never be visible across tenants — a breach is both a technical failure and a legal one.",
          solution:
            "Row-level security in PostgreSQL ensures every query is automatically scoped to the requesting tenant's organization. The application layer never sees cross-tenant data — the isolation is enforced at the database level, not just in application code.",
        },
        {
          title: "Role-based access across the full stack",
          body: "An HR manager, a line manager, and an employee all use the same platform but see completely different views of the same data. Access control logic had to be consistent between the API and the UI.",
          solution:
            "JWT-encoded role claims, enforced in the Django API at every endpoint, and reflected in the React router to show/hide views. One source of truth for roles — the token — not duplicated logic across two layers.",
        },
        {
          title: "AI recruitment scoring explainability",
          body: "The AI scoring module produces a ranked list of candidates. A score without explanation is not trusted by HR reviewers — they need to know why a candidate ranked where they did.",
          solution:
            "Score breakdown by dimension: technical skill match, experience level alignment, domain relevance. HR reviewers see the contributing factors, not just the number. The AI is a tool that helps them decide, not a decision maker.",
        },
      ],
      impact: [
        {
          metric: "Multi-tenant",
          description: "Row-level security for complete per-company data isolation",
        },
        {
          metric: "AI-assisted",
          description: "Recruitment scoring with explainable breakdown per candidate",
        },
        {
          metric: "Graduation project",
          description: "Production-quality SaaS architecture, delivered and defended",
        },
      ],
      learned: [
        {
          title: "Multi-tenancy is an architectural decision, not a feature.",
          body: "Adding multi-tenant isolation after the fact is expensive and error-prone. Designing row-level security into the schema from day one — and testing it from day one — is the only approach that produces reliable isolation.",
        },
        {
          title: "Role-based access must be consistent across the stack.",
          body: "Access control logic duplicated in the API and the UI diverges over time. JWT-encoded role claims enforced at the API, reflected in the UI, with one definition of what each role can do — that's the only sustainable pattern.",
        },
        {
          title: "The graduation project is a systems design exercise.",
          body: "The interesting decisions were architectural: multi-tenancy, access control, AI integration, workflow automation. Writing the code was the implementation of design decisions made earlier. Getting the design right first made the implementation cleaner.",
        },
      ],
    },
  },

  // ── 3. RecrutAI ────────────────────────────────────────────────────────────
  {
    id: "recrute-ai",
    title: "RecrutAI",
    category: "AI · Speech · NLP · Simulation",
    year: "2024",
    featured: false,
    system:
      "A Python-based vocal interview simulator. The system poses interview questions, captures the candidate's spoken response, transcribes it with speech-to-text processing, and evaluates the answer using NLP techniques to produce a score and structured feedback.",
    seam:
      "Built the full pipeline as one system: question generation, audio capture, transcription, and NLP evaluation. The transcription quality directly determines scoring accuracy — each stage feeds the next.",
    outcome:
      "A working vocal interview practice tool built in Python. Candidates receive questions, speak their answers, and receive an NLP-scored evaluation of their response.",
    tech: ["Python", "Speech Recognition", "NLP", "Machine Learning"],
    repo: "https://github.com/lamii21/RecrutAI",
    demo: null,
    metrics: "Voice input · NLP scoring · Automated feedback",
    problem:
      "Practicing for technical interviews requires another person to play the interviewer — or a static list of questions with no feedback. Candidates have no way to practice verbal answers and receive structured feedback outside of real interviews.",
    solution:
      "An automated vocal interview simulator: the system poses a question, captures the candidate's spoken answer, transcribes it with speech-to-text processing, and evaluates it using NLP to provide a score and structured feedback.",
    architecture:
      "Question prompt → audio capture → speech-to-text transcription → NLP analysis → score + feedback",
    caseStudy: {
      context:
        "Built RecrutAI as a Python-based vocal interview practice tool. The core challenge was building a pipeline that goes from a spoken answer to a meaningful evaluation — covering audio capture, speech-to-text transcription, and NLP-based scoring in one system. Practice sessions previously required a human interviewer; RecrutAI removes that dependency.",
      objectives: [
        "Generate interview questions and pose them to the candidate",
        "Capture the candidate's spoken response as audio",
        "Transcribe the spoken answer to text using speech-to-text processing",
        "Evaluate the transcribed answer with NLP techniques and return a score with structured feedback",
      ],
      techChoices: [
        {
          name: "Python",
          reason:
            "Python is the natural choice for a speech + NLP pipeline. The audio, transcription, and NLP libraries are all well-supported in Python, and a single-language stack avoided the overhead of inter-service communication.",
        },
        {
          name: "Speech Recognition",
          reason:
            "The core technical challenge of this project is getting from spoken audio to text that NLP can evaluate. Speech-to-text accuracy directly determines the quality of the downstream scoring — the transcription stage is the most critical part of the pipeline.",
        },
        {
          name: "NLP / ML Scoring",
          reason:
            "Evaluating a verbal answer requires more than keyword matching — the system needs to assess structure, relevance, and coverage. NLP analysis of the transcription produces a score and identifies specific areas for improvement.",
        },
      ],
      alternatives: [
        {
          option: "Human interviewer for evaluation (no NLP scoring)",
          why: "A human evaluator produces higher-quality feedback than an NLP model, but requires scheduling and availability — defeating the purpose of an always-available practice tool.",
          chosen: "Automated NLP scoring — lower evaluation quality than a human, but available on demand and consistent across sessions.",
        },
        {
          option: "Typed answers instead of spoken",
          why: "Text input avoids the speech-to-text transcription step entirely, eliminating the accuracy risk. But the goal is specifically vocal interview practice — the speaking and speech clarity aspects are part of what's being practiced.",
          chosen: "Voice input — the transcription challenge is inherent to the goal of the project.",
        },
      ],
      testing: {
        strategy: "Manual testing with sample interview questions across different response lengths and speaking speeds. Transcription accuracy tested against known answers. NLP scoring tested against a set of strong and weak sample responses.",
        types: ["Manual transcription accuracy testing", "NLP scoring validation (strong vs. weak responses)", "End-to-end flow testing"],
        tools: ["Manual testing", "Python"],
        notes: "The most important test was whether the scoring produced meaningful differentiation between a strong and a weak answer to the same question. Transcription errors were catalogued to understand where accuracy dropped.",
      },
      wouldDoDifferently: [
        {
          title: "Handle transcription errors explicitly.",
          body: "When speech-to-text misrecognizes a word, the NLP scoring is penalized for a transcription failure rather than an answer quality failure. A confidence score from the transcription step — flagging low-confidence words — would let the scoring layer distinguish between unclear speech and weak content.",
        },
        {
          title: "Add per-question scoring rubrics.",
          body: "A generic NLP score across any answer to any question doesn't capture what a strong answer to that specific question looks like. Domain-specific rubrics — expected key points per question type — would produce more useful feedback.",
        },
      ],
      timeline: [
        {
          milestone: "Pipeline design",
          duration: "Week 1",
          description:
            "Designed the audio → transcription → NLP evaluation pipeline. The transcription accuracy problem was identified as the critical dependency — everything downstream depends on it.",
        },
        {
          milestone: "Speech-to-text + NLP implementation",
          duration: "Weeks 2–3",
          description:
            "Audio capture and speech-to-text transcription. NLP analysis of transcribed answers — keyword coverage, structure evaluation, relevance scoring.",
        },
        {
          milestone: "Scoring + feedback output",
          duration: "Week 4",
          description:
            "Score calculation and structured feedback generation from NLP output. Testing against sample answers of varying quality.",
        },
      ],
      challenges: [
        {
          title: "Speech-to-text accuracy determines scoring quality",
          body: "A transcription error silently degrades the NLP score — the system penalizes content it never heard correctly. This is a fundamental constraint of the speech → text → NLP pipeline.",
          solution:
            "Testing with varied speaking speeds and noise conditions to understand the accuracy boundaries. Designed the scoring output to surface transcription confidence alongside the NLP score.",
        },
        {
          title: "Defining what 'good answer' means in NLP terms",
          body: "An interview answer is assessed on structure, relevance, and coverage of expected points — dimensions that don't map directly to standard NLP metrics.",
          solution:
            "Translated interview evaluation criteria into NLP-computable features: keyword coverage, sentence-level structure, length appropriateness. The scoring is a weighted combination, not a single metric.",
        },
      ],
      impact: [
        {
          metric: "Automated",
          description: "Voice input to NLP-scored feedback in one Python pipeline",
        },
        {
          metric: "Always-available",
          description: "Practice sessions without scheduling a human interviewer",
        },
        {
          metric: "Spoken practice",
          description: "Specifically targets verbal communication, not just written answers",
        },
      ],
      learned: [
        {
          title: "Transcription accuracy is the pipeline's bottleneck.",
          body: "Every downstream component — NLP analysis, scoring, feedback — depends on the transcription being correct. A transcription error doesn't produce a visible failure; it produces a silently wrong score. Understanding the accuracy boundary of the transcription step was prerequisite to trusting the output.",
        },
        {
          title: "NLP scoring requires a definition of 'good'.",
          body: "A generic NLP metric doesn't capture what a strong interview answer looks like. Translating human evaluation criteria — structure, coverage, relevance — into computable features was the key design challenge.",
        },
        {
          title: "Voice input changes the user experience entirely.",
          body: "Building for voice interaction is different from building for typed input. The pipeline needs to handle pauses, filler words, and varying audio quality as part of normal use — not as edge cases.",
        },
      ],
    },
  },

  // ── 5. FlowForge ETL ────────────────────────────────────────────────────────
  {
    id: "flowforge-etl",
    title: "FlowForge ETL",
    category: "Data Engineering · Automation",
    year: "2025",
    featured: true,
    system:
      "Built during my internship at Yazaki. Ingest, transform, expose. Raw BOM Excel files go in; clean, queryable output comes out of a FastAPI endpoint. A React dashboard visualizes the pipeline output. No manual steps in between.",
    seam:
      "Built the ingestion logic, the transformation layer, the API, and the React visualization — then validated each layer against the previous one. The pipeline is meaningless without the consumer that reads it.",
    outcome:
      "Cut weekly BOM processing from 8 hours of manual Excel work to under 4 minutes of automated processing. FastAPI exposes the clean data; React visualizes it.",
    honest:
      "Version one broke on Excel formatting variants I hadn't seen in the test files. Defensive parsing is harder than happy-path parsing. Version two handled every production format variant without exception.",
    tech: ["Python", "Pandas", "FastAPI", "React", "PostgreSQL", "openpyxl"],
    repo: "https://github.com/lamii21/FlowForge-ETL",
    demo: null,
    metrics: "8 h → under 4 min · Yazaki Morocco internship",
    problem:
      "Industrial BOM files from manufacturing systems arrived as complex, inconsistently-formatted Excel exports. The team was spending approximately 8 hours per week on manual processing — copy-paste, reformatting, validation by hand.",
    solution:
      "An automated pipeline that ingests, cleans, transforms, and exposes data via a FastAPI endpoint — any downstream tool connects once and always receives clean data. A React dashboard visualizes the weekly BOM output for the engineering team.",
    architecture:
      "Excel BOM → format detector → openpyxl parser → Pandas transform → SQLAlchemy persist → FastAPI endpoint → React dashboard",
    caseStudy: {
      context:
        "Industrial internship at Yazaki, a global automotive wire-harness manufacturer. The manufacturing engineering team was spending approximately 8 hours every week manually processing Bill of Materials (BOM) data from Excel files. The files were inconsistently formatted across software versions. I built the full pipeline — from Excel parsing to React visualization — to replace the manual process entirely.",
      objectives: [
        "Automate the full BOM processing cycle — zero manual steps",
        "Handle all Excel formatting variants present in the production archive",
        "Expose clean data via FastAPI for downstream tools",
        "React dashboard for engineering team to inspect pipeline output",
      ],
      techChoices: [
        {
          name: "openpyxl",
          reason:
            "Direct Excel file access at the cell level. The BOM files had merged cells and formatting structures that pandas.read_excel() couldn't handle reliably — openpyxl let me inspect the raw cell structure before parsing.",
        },
        {
          name: "Pandas",
          reason:
            "Once openpyxl extracted the raw structure, Pandas handled the transformation. Standard tool for tabular data manipulation after the hard parsing work is done.",
        },
        {
          name: "FastAPI",
          reason:
            "Async Python API layer. Automatic OpenAPI documentation. Exposes the clean pipeline output to any downstream tool — dashboards, scripts, or reporting systems.",
        },
        {
          name: "React / TypeScript",
          reason:
            "Dashboard for the engineering team to inspect the pipeline's output — BOM hierarchy visualization, processing status, exception log. TypeScript caught prop mismatches at build time.",
        },
      ],
      alternatives: [
        {
          option: "pandas.read_excel() (out-of-the-box)",
          why: "pandas.read_excel() works on well-structured Excel files. The Yazaki BOM files had merged cells spanning multiple columns, shifted header rows, and custom indentation to encode BOM hierarchy — none of which pandas.read_excel() handles correctly without manual preprocessing.",
          chosen: "openpyxl for cell-level access — read the raw cell grid, detect format variant, then parse with explicit logic per variant.",
        },
        {
          option: "Apache Airflow for scheduling",
          why: "Airflow is the standard for production ETL scheduling, but it requires a separate server, a metadata database, and operational overhead not justified for a single-pipeline weekly job.",
          chosen: "Custom Python script with scheduled execution — simpler, no infrastructure overhead at this scale.",
        },
        {
          option: "SQLite for persistence",
          why: "SQLite is file-based and requires no server. Rejected because the manufacturing team's downstream tools (Power BI, existing reporting scripts) expected a connectable database, not a file.",
          chosen: "SQLAlchemy with a proper database backend — clean ORM interface, standard connection string for downstream tools.",
        },
        {
          option: "Power BI direct connector (no FastAPI layer)",
          why: "Power BI can connect directly to Excel or a database without a FastAPI intermediary. But the FastAPI layer provides a clean, versioned API contract for any future downstream consumer — not just Power BI.",
          chosen: "FastAPI as an intermediary — any tool can consume the clean data through a standard HTTP API, not just the current visualization tool.",
        },
      ],
      optimizations: [
        {
          title: "Format detection before full parse — fail fast",
          description: "The v1 parser assumed all files had the same format. It would process a file completely before detecting that the output was wrong. v2 detects the format variant in the first 20 rows before attempting a full parse. Unknown formats are rejected immediately with a clear error rather than silently producing wrong output.",
          before: "Full parse before format check — wrong output discovered after processing",
          after: "Format detection in first 20 rows — reject unknown formats before any data processing",
        },
        {
          title: "openpyxl read-only (streaming) mode for large files",
          description: "Loading large Excel files into memory with openpyxl's default mode was slow and memory-intensive. Switched to read_only mode (streaming) for the initial format detection pass — reads cells without loading the entire file into memory.",
          before: "Full file load into memory for format detection — slow on large BOM files",
          after: "Streaming read for format detection — low memory overhead, faster first-row inspection",
        },
        {
          title: "Output schema validation before FastAPI exposure",
          description: "Added a Pydantic validation step between the Pandas transform and the FastAPI endpoint. If the transformed output doesn't match the expected BomRecord schema, the pipeline fails loudly before any consumer sees wrong data.",
          before: "No output validation — malformed data could reach FastAPI consumers",
          after: "Pydantic schema check before exposure — invalid output caught at the pipeline boundary",
        },
      ],
      testing: {
        strategy: "Full regression testing against the production archive: every historical BOM file run through the v2 pipeline and output verified. Edge case catalogue built from v1 failure modes — each failure became a named test case.",
        types: ["Full archive regression (all historical files)", "Edge case catalogue from v1 failures", "FastAPI endpoint tests", "Output schema validation tests"],
        coverage: "100% of known production file format variants handled after v2",
        tools: ["pytest", "FastAPI TestClient", "Manual output comparison against expected BOM structure"],
        notes: "The v1 failure mode catalogue was the most valuable testing artifact. Each formatting variant that broke v1 was documented, named, and turned into a specific test case. v2 was built against these test cases, not discovered from them.",
      },
      wouldDoDifferently: [
        {
          title: "Run the full archive against the parser before shipping v1.",
          body: "v1 was built and tested on a small sample of 'nice' files. Running it against the full production archive before declaring it complete would have caught the formatting variants immediately — before they caused a silent failure in production. Test breadth over test depth for a parser.",
        },
        {
          title: "Build the format detector as a standalone module with its own tests.",
          body: "The format detector was embedded in the parser in v1. Extracting it into a separate module with its own test suite would have made it easier to add new format variants incrementally — and would have prevented the detector from being accidentally coupled to the parsing logic.",
        },
        {
          title: "Write a format specification document with Yazaki engineering.",
          body: "The BOM file format was implicit knowledge in the manufacturing team's heads. A one-page document specifying the expected format variants, header row positions, and hierarchy encoding — reviewed and signed off by the engineering team — would have caught format assumptions before they became parser bugs.",
        },
      ],
      dbSchema: [
        {
          name: "BomRecord",
          fields: [
            { name: "id", type: "INTEGER", key: "pk" },
            { name: "part_number", type: "VARCHAR(100)" },
            { name: "description", type: "TEXT" },
            { name: "quantity", type: "NUMERIC(10,3)" },
            { name: "level", type: "INTEGER" },
            { name: "parent_id", type: "INTEGER", key: "fk" },
            { name: "file_source", type: "VARCHAR(255)" },
            { name: "processed_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "ProcessingLog",
          fields: [
            { name: "id", type: "INTEGER", key: "pk" },
            { name: "filename", type: "VARCHAR(255)" },
            { name: "format_variant", type: "VARCHAR(50)" },
            { name: "status", type: "VARCHAR(50)" },
            { name: "records_count", type: "INTEGER" },
            { name: "error_message", type: "TEXT" },
            { name: "processed_at", type: "TIMESTAMP" },
          ],
        },
      ],
      timeline: [
        {
          milestone: "Domain Study",
          duration: "Days 1–4",
          description:
            "Read manufacturing documentation before writing code. Understanding BOM as a hierarchical tree — assemblies containing sub-assemblies — changed how I designed the parser's data structure.",
        },
        {
          milestone: "Parser v1 (happy path)",
          duration: "Days 5–7",
          description:
            "Built the first version assuming consistent formatting. Worked on test files. Broke immediately on the first production file from the archive.",
        },
        {
          milestone: "Edge Case Discovery",
          duration: "Days 8–10",
          description:
            "Ran v1 against the full archive. Catalogued every formatting variant: shifted header rows, merged cells, inconsistent column naming across software versions.",
        },
        {
          milestone: "Defensive Rewrite (v2)",
          duration: "Days 11–14",
          description:
            "Format detection before parsing. Defensive assumptions — check before trusting. Validation step that verifies output structure before it reaches downstream consumers.",
        },
        {
          milestone: "FastAPI + React Dashboard",
          duration: "Days 15–20",
          description:
            "FastAPI endpoint exposing clean output. React dashboard for the engineering team — BOM visualization, status, exception log. Handoff documentation.",
        },
      ],
      challenges: [
        {
          title: "Inconsistent Excel formatting across software versions",
          body: "The BOM files had been generated by different versions of the production management software over several years. No two file vintages were formatted the same way. Version 1 broke on the first production file.",
          solution:
            "Format detector that identified which variant it was reading before attempting to parse. Each variant had its own parsing branch. Defensive parsing — check before assuming.",
        },
        {
          title: "Understanding BOM hierarchy",
          body: "A BOM is a tree: assemblies contain sub-assemblies, sub-assemblies contain parts. Parsing it flat produces incorrect output. The hierarchy is embedded in the Excel structure — indentation, level codes, group rows.",
          solution:
            "Two days reading manufacturing documentation before writing code. Understanding the hierarchy changed the data structure I designed: nested tree instead of flat list. Domain knowledge made the parser correct.",
        },
        {
          title: "Version 1 silently producing wrong output",
          body: "V1 worked on 40% of the archive and silently produced wrong output on the rest — no error, just wrong data. Silent failures are worse than loud ones.",
          solution:
            "Explicit format detection, error logging for unknown formats, and a validation step that verified output structure before passing it to the FastAPI layer. Fail loudly, not silently.",
        },
      ],
      impact: [
        {
          metric: "8h → 4min",
          description: "Weekly BOM processing cycle, 99.2% time reduction",
        },
        {
          metric: "0 manual steps",
          description: "Between Excel export and FastAPI output + React dashboard",
        },
        {
          metric: "100% archive",
          description: "All production file format variants handled after v2",
        },
      ],
      learned: [
        {
          title: "Domain knowledge is not optional.",
          body: "I couldn't have written a correct BOM parser without understanding what a BOM is — hierarchically — before reading a line of code. The two days reading manufacturing documentation is why the parser handled the hierarchy correctly.",
        },
        {
          title: "Test coverage based on examples is insufficient.",
          body: "The test files all used the same formatting vintage. Production data will always contain variants your test set doesn't. Building v1 was fast; discovering its failure modes cost more time than building it.",
        },
        {
          title: "Defensive parsing is a discipline.",
          body: "Check format assumptions before trusting them. Log unknown formats loudly. Validate output structure before passing it downstream. Fail explicitly, not silently.",
        },
      ],
    },
  },

  // ── 6. HijabiShop ────────────────────────────────────────────────────────────
  {
    id: "hijabshop",
    title: "HijabiShop",
    category: "E-Commerce · Full-Stack · AI",
    year: "2024",
    featured: false,
    system:
      "Full-stack modest fashion e-commerce platform with an AI-powered color pairing recommendation engine. The system suggests complementary products based on color theory — catalog, cart, checkout, and intelligent styling in one platform.",
    seam:
      "Built the full e-commerce stack and the AI color recommendation layer together. The recommendation system needed color metadata to be native to the product data model — designed in from the start, not retrofitted.",
    outcome:
      "A deployed e-commerce platform with product catalog, cart, checkout, order management, and an AI color pairing recommendation engine for modest fashion.",
    tech: ["Next.js", "TypeScript", "Python", "AI", "Tailwind CSS", "PostgreSQL"],
    repo: "https://github.com/lamii21/HijabiShop",
    demo: null,
    metrics: "Full-stack · AI color recommendations",
    problem:
      "Modest fashion customers often struggle to build coherent wardrobes. Individual pieces are easy to find, but knowing what colors and styles pair well together requires expertise most customers don't have.",
    solution:
      "An AI-powered color recommendation system embedded in the product pages. When a customer views a product, the system suggests complementary items based on color theory rules and the product's color family.",
    architecture:
      "Next.js product pages → color metadata schema → Python recommendation API → complementary product list → React display component",
    caseStudy: {
      context:
        "A modest fashion e-commerce platform built for customers who know what they want to wear but need help building a coherent wardrobe. The standard e-commerce experience shows products in isolation — this platform shows how products fit together. Color pairing is the core differentiating feature.",
      objectives: [
        "Full e-commerce platform: catalog, cart, checkout, orders",
        "AI color recommendation: suggest complementary products using color theory",
        "Mobile-first, accessible UI for fashion e-commerce",
        "Order management for the store operator",
      ],
      techChoices: [
        {
          name: "Next.js / TypeScript",
          reason:
            "SSR for product pages (SEO — fashion search traffic depends on being indexed), client-side for cart and checkout. TypeScript throughout for type-safe prop passing.",
        },
        {
          name: "AI / Color Recommendation",
          reason:
            "Python service that applies color theory rules to product metadata. Complementary, analogous, and neutral combinations suggested based on the product's color family and tone.",
        },
        {
          name: "PostgreSQL",
          reason:
            "Relational data for products, orders, inventory. Color metadata stored as structured attributes on each product — the recommendation query is a SQL join, not a separate ML model call.",
        },
      ],
      alternatives: [
        {
          option: "ML model for color recommendations (trained)",
          why: "Training an ML model for color recommendations requires labeled data: product pairs rated as 'good match' / 'bad match'. This data doesn't exist at launch. A model trained on generic color data wouldn't capture the domain-specific rules of modest fashion styling.",
          chosen: "Rule-based color theory: explicit logic for complementary, analogous, and neutral combinations. Transparent, explainable, and doesn't require training data. The rules can be updated by a stylist without retraining.",
        },
        {
          option: "Shopify (hosted e-commerce platform)",
          why: "Shopify would eliminate backend work, but it also eliminates control over the product data model. The color recommendation system requires color metadata (hue, tone, saturation) as first-class product attributes — Shopify's product model doesn't support this natively.",
          chosen: "Next.js with a custom PostgreSQL schema — full control over the product model, color attributes as first-class fields.",
        },
        {
          option: "Real-time recommendation computation (on page load)",
          why: "Computing color recommendations in real-time on every product page view would add latency proportional to the catalog size. As the catalog grows, page load time grows with it.",
          chosen: "Pre-computed recommendations at product creation: when a product is added, its compatible products are computed once and stored in a ColorCompatibility table. Page load is a simple index scan, not a computation.",
        },
        {
          option: "Supabase (instead of direct PostgreSQL)",
          why: "Supabase adds a hosted Postgres with a REST API and real-time capabilities. The real-time capability is not needed for a product catalog. Direct PostgreSQL gives more control over the color recommendation query.",
          chosen: "Direct PostgreSQL with full SQL control over color compatibility joins.",
        },
      ],
      optimizations: [
        {
          title: "Pre-computed color compatibility",
          description: "Color recommendations are computed once when a product is created and stored in the ColorCompatibility table. Every product page load reads from this table — no computation at request time. When a new product is added, its compatibility with the existing catalog is computed in the background.",
          before: "Real-time computation on page load — O(catalog size) computation per page view",
          after: "Pre-computed at product creation — O(1) lookup per page view, computation paid once",
        },
        {
          title: "SSR for product pages — SEO and first paint",
          description: "Product pages are server-rendered: complete HTML including product data and recommendations on the initial response. Search engine crawlers see full content. The first paint is a complete page, not a loading skeleton waiting for client-side data fetching.",
          before: "Client-side rendering — crawlers saw empty HTML, slower first meaningful paint",
          after: "SSR — crawlable HTML, faster first paint, recommendations included in initial payload",
        },
        {
          title: "Progressive disclosure for mobile recommendations",
          description: "The recommendation panel adds visual complexity that overwhelms small screens. Fashion e-commerce receives the majority of its traffic on mobile. Collapsed the recommendation panel by default on mobile; expanded on tap. Desktop shows it inline.",
          before: "Full recommendation panel shown on all screen sizes — overwhelming on mobile",
          after: "Progressive disclosure — collapsed on mobile, expanded on tap, inline on desktop",
        },
      ],
      testing: {
        strategy: "Manual color recommendation verification across product hue families. Checkout flow testing for cart state and order creation. Mobile responsive testing using browser DevTools emulation.",
        types: ["Manual color recommendation verification", "Checkout flow E2E", "Mobile responsive testing", "SSR output verification"],
        tools: ["Manual browser testing", "Chrome DevTools mobile emulation", "Next.js dev mode for SSR verification"],
        notes: "Color recommendations were manually verified for representative products across all hue families (warm rose, cool blue, neutral beige) and saturation levels. Each complementary, analogous, and neutral pairing rule was tested with at least one product.",
      },
      wouldDoDifferently: [
        {
          title: "Add payment processing from the start.",
          body: "The checkout flow ends without a real payment step — the order is created but no money moves. Integrating Stripe from the beginning would have made the platform actually usable for a real launch. Payment integration is harder to retrofit than to design in.",
        },
        {
          title: "Use vector similarity for recommendations.",
          body: "Rule-based color theory works but requires manually encoding fashion expertise. A product embedding model — where products are represented as vectors and recommendations are nearest neighbors — would capture more nuanced style relationships without requiring explicit rules.",
        },
        {
          title: "Add photography guidelines for product images.",
          body: "Fashion e-commerce lives or dies on image quality. The platform has no constraints on how product photos are taken — inconsistent lighting, backgrounds, and angles make the catalog look incoherent. A style guide for product photography would have been more impactful than the recommendation engine.",
        },
      ],
      dbSchema: [
        {
          name: "Product",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "name", type: "VARCHAR(200)" },
            { name: "price", type: "NUMERIC(10,2)" },
            { name: "stock", type: "INTEGER" },
            { name: "primary_hue", type: "VARCHAR(50)" },
            { name: "tone", type: "VARCHAR(20)" },
            { name: "saturation_level", type: "VARCHAR(20)" },
            { name: "category", type: "VARCHAR(100)" },
          ],
        },
        {
          name: "ColorCompatibility",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "product_id", type: "UUID", key: "fk" },
            { name: "recommended_id", type: "UUID", key: "fk" },
            { name: "compatibility_type", type: "VARCHAR(50)" },
          ],
        },
        {
          name: "Cart",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "session_id", type: "VARCHAR(255)" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "Order",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "customer_email", type: "VARCHAR(255)" },
            { name: "total", type: "NUMERIC(10,2)" },
            { name: "status", type: "VARCHAR(50)" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
      ],
      timeline: [
        {
          milestone: "Product Catalog + Color Schema",
          duration: "Weeks 1–2",
          description:
            "Designed the product schema with color metadata as a first-class attribute: primary hue, tone (warm/cool/neutral), saturation level. The recommendation system depends on this being native to the data model.",
        },
        {
          milestone: "E-Commerce Core",
          duration: "Weeks 3–5",
          description:
            "Product pages, cart state, checkout flow, order creation. SSR for product pages. Cart persistence across sessions.",
        },
        {
          milestone: "Color Recommendation API",
          duration: "Week 6",
          description:
            "Python service that returns complementary product IDs for a given product's color attributes. Color theory rules encoded as explicit logic — transparent, not a black box.",
        },
        {
          milestone: "UI Integration + Order Management",
          duration: "Weeks 7–8",
          description:
            "Recommendation display on product pages. Store operator dashboard for order management and inventory. Mobile-first responsive design.",
        },
      ],
      challenges: [
        {
          title: "Color metadata modeling",
          body: "Color is multi-dimensional: hue, saturation, tone, cultural context. A simple 'color: red' field is insufficient for recommendation logic.",
          solution:
            "Modeled each product's color as a structured object: primary hue, tone (warm/cool/neutral), and saturation level. The recommendation logic operates on these dimensions, not on color names.",
        },
        {
          title: "Recommendation quality vs. page load speed",
          body: "Computing color recommendations in real-time on every product page view adds latency. Pre-computing for every product pair doesn't scale as the catalog grows.",
          solution:
            "Computed recommendations at product creation time and cached them. When a new product is added, its recommendations are computed against the existing catalog and stored. Page load doesn't trigger live recommendation computation.",
        },
        {
          title: "Mobile-first UX with complex recommendations",
          body: "Product pages with recommendations add visual complexity that can overwhelm small screens. Fashion e-commerce gets most of its traffic on mobile.",
          solution:
            "Progressive disclosure: the recommendation panel is collapsed by default on mobile and expands on tap. Desktop shows it inline. Same content, context-appropriate presentation.",
        },
      ],
      impact: [
        {
          metric: "End-to-end",
          description: "Catalog, cart, checkout, orders, and AI recommendations in one platform",
        },
        {
          metric: "Color theory AI",
          description: "Complementary product suggestions based on structured color attributes",
        },
        {
          metric: "Mobile-first",
          description: "Progressive disclosure design for fashion e-commerce mobile traffic",
        },
      ],
      learned: [
        {
          title: "Domain knowledge shapes the data model.",
          body: "Color recommendation only works if color is a first-class concept in the schema. Designing the product model with color as a structured attribute from day one — not a string field — made the recommendation feature possible without retrofitting.",
        },
        {
          title: "Pre-computation beats real-time for recommendations.",
          body: "Computing recommendations at product creation time, rather than at page load, means fast page loads and a computation cost paid once per product, not on every user visit.",
        },
        {
          title: "Progressive disclosure is a design principle, not a mobile trick.",
          body: "Collapsing the recommendation panel on mobile and expanding on tap is the right answer for any context where adding information risks overwhelming the primary content.",
        },
      ],
    },
  },

  // ── 7. Riad Lbanat ──────────────────────────────────────────────────────────
  {
    id: "riad-lbanat",
    title: "Riad Lbanat",
    category: "Restaurant System · Backend",
    year: "2024",
    featured: false,
    system:
      "Built for a real client to replace a paper-based order system. Every transaction becomes a database row — inventory updates in real-time, reports query live data, nothing gets transcribed twice.",
    seam:
      "The relational data model determined the interface. I built both simultaneously, which meant the UI never asked the database for something it wasn't designed to give.",
    outcome:
      "Replaced a manual paper-based process. Order tracking and inventory management in one system. ASP.NET Core API with a structured SQL schema.",
    tech: ["C#", "ASP.NET Core", "SQL Server", "Entity Framework"],
    repo: "https://github.com/lamii21/Riad-lbanat",
    demo: null,
    metrics: "Real client · Live deployment",
    problem:
      "A paper-based system for tracking orders and inventory meant errors, lost tickets, and zero visibility into daily revenue or stock levels.",
    solution:
      "A web application where every order is a database row — inventory depletes on sale, reports query live data, nothing is transcribed manually.",
    architecture:
      "Entity Framework Core → SQL Server → ASP.NET Core Web API; the relational model drives UI logic, not the other way around.",
    caseStudy: {
      context:
        "A real client: a restaurant owner managing orders and inventory on paper. Lost tickets, inaccurate stock counts, no daily revenue visibility. Different from personal projects because the requirements came from a real business problem, not from my own curiosity about a technical challenge.",
      objectives: [
        "Replace the paper system with a digital one the owner could actually use",
        "Inventory updates in real-time — depletes automatically on every sale",
        "Daily revenue and stock reporting from live data",
        "Weekly client reviews with working demos, not specification documents",
      ],
      techChoices: [
        {
          name: "C# / ASP.NET Core",
          reason:
            "Client requirement — their existing server infrastructure was Windows-based, and the hosting environment supported .NET natively. Stack choice determined by the deployment target.",
        },
        {
          name: "SQL Server",
          reason:
            "Standard for the .NET ecosystem, supported by the client's hosting provider. Robust relational database for order management — transactions, constraints, cascade deletes.",
        },
        {
          name: "Entity Framework Core",
          reason:
            "Code-first migrations, type-safe queries, clean mapping between C# domain models and the database schema. Same ORM pattern as Django — different syntax, same mental model.",
        },
      ],
      alternatives: [
        {
          option: "MySQL instead of SQL Server",
          why: "MySQL is open-source and would have reduced licensing cost. The client's Windows server had an existing SQL Server license and their hosting provider's support team knew SQL Server — switching would have created a support gap.",
          chosen: "SQL Server — consistent with the client's existing infrastructure and support capability.",
        },
        {
          option: "Django / Python backend",
          why: "Django would have been faster to build in. The client's IT contact was a .NET developer who would maintain the system after handoff — Python was unfamiliar to them.",
          chosen: "ASP.NET Core — technology the client's team could maintain and extend without external help.",
        },
        {
          option: "Desktop application (Windows Forms / WPF)",
          why: "A desktop app would have required installation on each device in the restaurant. The kitchen tablet, the owner's phone, and the cashier terminal all needed access — a web application is device-agnostic.",
          chosen: "Web application — accessible from any device on the restaurant's network without installation.",
        },
        {
          option: "Manual inventory decrement (application logic)",
          why: "Decrementing inventory in the application service layer (not the database) requires manually handling partial failures: what if the order is created but the inventory update fails? Two separate operations, possible inconsistency.",
          chosen: "Database transaction: Order creation + OrderLineItems + inventory decrement as a single atomic operation in EF Core. Either everything commits or nothing does.",
        },
      ],
      optimizations: [
        {
          title: "Atomic order creation via EF Core transaction",
          description: "The order creation flow involves three operations: create the Order row, create all OrderLineItem rows, and decrement the stock for each MenuItem. Wrapped in a single EF Core transaction — if any step fails, the entire operation rolls back. No partial orders, no phantom inventory decrements.",
          before: "Three separate database operations — partial failure possible, inventory inconsistency risk",
          after: "Single atomic transaction — all three operations commit together or not at all",
        },
        {
          title: "Date-range index for daily reports",
          description: "The daily revenue report queries all orders within a date range. Without an index on created_at, this is a full table scan that grows linearly as orders accumulate. Added a clustered index on created_at — report query time stays constant regardless of order history size.",
          before: "Full table scan for date-range report queries",
          after: "Clustered index scan on created_at — constant-time report generation",
        },
        {
          title: "Eager loading for order detail views",
          description: "Loading an order's detail view triggered N+1 queries: one query for the order, then one query per line item to fetch the MenuItem name. Used EF Core's Include() to eager-load the OrderLineItems with their MenuItems in a single JOIN query.",
          before: "N+1 queries per order detail view — 1 + (number of line items) queries",
          after: "Single JOIN query — one database round-trip for the complete order detail",
        },
      ],
      testing: {
        strategy: "Weekly client UAT sessions with working demos as the primary feedback loop. Manual testing of order flow, inventory decrement, and report generation. SQL query verification against known test data.",
        types: ["Weekly client UAT (User Acceptance Testing)", "Manual order → inventory flow", "Daily report total verification", "SQL constraint testing"],
        tools: ["Manual browser testing", "SQL Server Management Studio for data verification", "Weekly client demo sessions"],
        notes: "Requirements that emerged during client demo sessions (weekly inventory snapshots, table number field on orders, item availability toggle) were incorporated between sessions. Client demos were more valuable than upfront specification.",
      },
      wouldDoDifferently: [
        {
          title: "Add inventory reorder alerts.",
          body: "The system tracks stock levels but doesn't notify the owner when a menu item runs low. A simple threshold check on each inventory update — email or SMS when stock drops below a set level — would have been the most requested feature after handoff.",
        },
        {
          title: "Automate daily PDF report delivery.",
          body: "The daily revenue report is available in the dashboard but requires the owner to log in and export it manually. A scheduled task that emails the report at closing time would have eliminated the main remaining manual step.",
        },
        {
          title: "Write the API specification before building.",
          body: "Mid-project additions (table number, item availability, weekly snapshots) required schema migrations that would have been caught by an upfront API specification. A one-page data dictionary reviewed by the client before coding would have avoided the migration rewrites.",
        },
      ],
      dbSchema: [
        {
          name: "MenuItem",
          fields: [
            { name: "id", type: "INT", key: "pk" },
            { name: "name", type: "NVARCHAR(200)" },
            { name: "price", type: "DECIMAL(10,2)" },
            { name: "category", type: "NVARCHAR(100)" },
            { name: "current_stock", type: "INT" },
            { name: "is_available", type: "BIT" },
          ],
        },
        {
          name: "Order",
          fields: [
            { name: "id", type: "INT", key: "pk" },
            { name: "table_number", type: "INT" },
            { name: "created_at", type: "DATETIME" },
            { name: "total", type: "DECIMAL(10,2)" },
            { name: "status", type: "NVARCHAR(50)" },
          ],
        },
        {
          name: "OrderLineItem",
          fields: [
            { name: "id", type: "INT", key: "pk" },
            { name: "order_id", type: "INT", key: "fk" },
            { name: "menu_item_id", type: "INT", key: "fk" },
            { name: "quantity", type: "INT" },
            { name: "unit_price", type: "DECIMAL(10,2)" },
          ],
        },
        {
          name: "InventoryLog",
          fields: [
            { name: "id", type: "INT", key: "pk" },
            { name: "menu_item_id", type: "INT", key: "fk" },
            { name: "change_quantity", type: "INT" },
            { name: "reason", type: "NVARCHAR(100)" },
            { name: "recorded_at", type: "DATETIME" },
          ],
        },
      ],
      timeline: [
        {
          milestone: "Domain Modeling",
          duration: "Weeks 1–2",
          description:
            "Requirements gathering and entity modeling. Restaurant domain: orders contain line items, line items reference menu items, menu items have inventory quantities. Schema came from understanding this hierarchy.",
        },
        {
          milestone: "Database + API",
          duration: "Weeks 3–5",
          description:
            "SQL Server schema, Entity Framework models, ASP.NET Core Web API endpoints for orders, inventory management, and daily reports.",
        },
        {
          milestone: "Web Frontend",
          duration: "Weeks 6–7",
          description:
            "Interface the owner would actually use — order entry, inventory view, daily totals. Client review every week with a working demo.",
        },
        {
          milestone: "Client Feedback + Deployment",
          duration: "Week 8",
          description:
            "Incorporated client feedback from weekly reviews, deployed to the client's server. Paper system retired the same day.",
        },
      ],
      challenges: [
        {
          title: "Working with a new tech stack",
          body: "C# and ASP.NET Core were new to me on this project. The client requirement determined the stack. I had to ship something working to a real client on a timeline.",
          solution:
            "Read the ASP.NET Core documentation systematically before writing code. Same architectural pattern as Django — models, DTOs, controllers. Different syntax, recognizable structure.",
        },
        {
          title: "Relational modeling for the restaurant domain",
          body: "A sale isn't just a transaction — it cascades: create the Order, create OrderLineItems, decrement Inventory. All in one operation.",
          solution:
            "Modeled the cascade as a database transaction with EF Core navigation properties. Either the full order is recorded with inventory decremented, or nothing is written. Atomicity at the database level.",
        },
        {
          title: "Requirements that evolved mid-build",
          body: "Mid-build, the client realized they also needed weekly inventory snapshots, not just daily totals.",
          solution:
            "Weekly client reviews with a working demo. Seeing the actual software changes what the client thinks they need — more valuable than specifying everything on paper first.",
        },
      ],
      impact: [
        { metric: "Live deployment", description: "Real client, paper system replaced entirely" },
        { metric: "Real-time", description: "Inventory updated automatically on every sale" },
        { metric: "One system", description: "Orders, inventory, and reporting in one database" },
      ],
      learned: [
        {
          title: "Client work requires a different kind of listening.",
          body: "The problem isn't mine to define — it's theirs. Understanding what they're doing with paper before designing the digital version changes what gets built.",
        },
        {
          title: "A new stack is learnable if you read first.",
          body: "ASP.NET Core was new. Reading the architectural pattern first meant I wasn't discovering it through trial and error mid-project. Understanding before coding is the correct order.",
        },
        {
          title: "The domain model encodes the business logic.",
          body: "The order-to-inventory cascade isn't application code written in a service layer — it's a property of the entity relationships. Getting the schema right means getting the business logic right.",
        },
      ],
    },
  },

  // ── 10. OrderHub ────────────────────────────────────────────────────────────────
  {
    id: "orderhub",
    title: "OrderHub",
    category: "SaaS · E-commerce · Automation · Full-Stack",
    year: "2026",
    featured: false,
    status: "complete",
    system:
      "A SaaS order management platform built during my internship at Yzy Digital Technologies. OrderHub centralises orders from multiple e-commerce stores, automates ingestion via Google Apps Script and webhooks, and exposes a unified dashboard backed by Supabase.",
    seam:
      "Building the full stack as one system: Next.js frontend and API routes, an Express.js webhook layer, the Google Apps Script automation that connects existing Google Sheets workflows to the platform, and Supabase as the persistent store.",
    outcome:
      "Delivered at the end of my internship at Yzy Digital Technologies. OrderHub centralises orders from multiple e-commerce stores, automates ingestion via Google Apps Script and webhooks, and exposes a unified dashboard backed by Supabase.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Express.js", "Google Apps Script"],
    repo: "https://github.com/lamii21/OrderHub",
    demo: null,
    metrics: "Multi-store · Google Sheets sync · Delivered at Yzy Digital Technologies",
    problem:
      "E-commerce operations generate order data spread across multiple stores and platforms. Teams spend significant time manually extracting, reconciling, and tracking orders — a process that's error-prone and doesn't scale as order volume grows.",
    solution:
      "A centralised SaaS platform that ingests orders from multiple e-commerce stores via webhooks and Google Apps Script, synchronises with Google Sheets, persists everything in Supabase, and exposes a unified dashboard for order tracking and status management.",
    architecture:
      "E-commerce Store → Google Sheets → Google Apps Script → Webhook → OrderHub Backend (Next.js / Express.js) → Supabase → Dashboard",
    caseStudy: {
      context:
        "Developed during my internship at Yzy Digital Technologies in 2026. The platform addresses a real operational problem: e-commerce teams losing time to manual order reconciliation across multiple stores. The project gave me exposure to real SaaS architecture constraints — multi-store integration, webhook reliability, real-time synchronisation, and the requirements of a tool that production teams depend on.",
      objectives: [
        "Centralise order data from multiple e-commerce stores into a single platform",
        "Automate order ingestion via Google Apps Script and webhooks — zero manual steps in the data flow",
        "Real-time synchronisation between Google Sheets and the OrderHub database (Supabase)",
        "Unified dashboard for order tracking, status management, and workflow automation",
        "REST API layer exposing order data to downstream tools",
      ],
      techChoices: [
        {
          name: "Next.js",
          reason:
            "Full-stack framework for both the dashboard frontend and API routes. Co-locating the frontend and backend in one codebase simplifies deployment and keeps the type system shared across both layers.",
        },
        {
          name: "Supabase",
          reason:
            "Managed PostgreSQL with a real-time subscription layer and a built-in REST API. The real-time capabilities are directly useful for a dashboard that needs to reflect order status changes as they happen across multiple stores.",
        },
        {
          name: "Google Apps Script",
          reason:
            "The existing e-commerce workflow at Yzy Digital Technologies is already built around Google Sheets. Apps Script lets the platform integrate with those existing sheets rather than requiring teams to change their workflow — lower adoption friction when the integration meets people where they already are.",
        },
        {
          name: "Express.js",
          reason:
            "Supplemental backend layer for webhook handling and more complex request routing where Express middleware is more appropriate than Next.js API routes.",
        },
      ],
      challenges: [
        {
          title: "Google Sheets sync reliability",
          body: "Google Sheets is not a database — it has no native change-event stream, no transaction model, and no conflict resolution. Keeping the OrderHub database in sync with live Sheets that operators were editing concurrently required handling write conflicts, stale reads, and Apps Script execution quotas.",
          solution: "Google Apps Script triggers on sheet edits, debounced to avoid rapid-fire webhook calls. Each sync event carries a checksum of the affected rows — the backend rejects duplicates and processes only delta changes, keeping the Supabase store consistent even when Apps Script retries a failed trigger.",
        },
        {
          title: "Multi-store order identity",
          body: "Each connected store generates its own order IDs in its own namespace. The same numeric order ID can exist in two different stores, so a naive ingestion pipeline produces collisions in the orders table.",
          solution: "Composite primary key: (store_id, external_order_id). Every order is identified by the store it came from and the ID the store assigned it — no collision possible, and the store_id FK makes per-store filtering free.",
        },
      ],
      impact: [
        {
          metric: "Multi-store",
          description: "Multiple e-commerce stores connected to a single unified dashboard",
        },
        {
          metric: "Automated ingestion",
          description: "Orders flow from Google Sheets to Supabase without manual export or copy-paste",
        },
        {
          metric: "In development",
          description: "Production deployment and final metrics to be confirmed after handoff",
        },
      ],
      learned: [
        {
          title: "SaaS architecture is about isolation and contracts.",
          body: "Building OrderHub made the multi-store isolation problem concrete: every query, every API response, every webhook must be scoped to the requesting store. Designing the schema with store_id as a first-class FK — not an afterthought — is what made per-store scoping possible without application-level filtering hacks.",
        },
        {
          title: "Google Apps Script is glue, not infrastructure.",
          body: "Apps Script has execution quotas, retry behavior, and timing constraints that don't apply to a standard backend. Treating it as a reliable event bus leads to dropped events. The right mental model: it's a best-effort trigger that fires the webhook, and the backend must be idempotent enough to handle duplicates and gaps.",
        },
        {
          title: "Integration work starts with data contracts, not code.",
          body: "Each e-commerce store sends order data in a slightly different shape. Writing ingestion code before mapping those shapes leads to brittle parsers that break on the second store. Defining the canonical OrderHub order schema first — then writing a normalizer per store — made each new store integration a contained problem.",
        },
      ],
      timeline: [
        {
          milestone: "Architecture & Setup",
          duration: "Weeks 1–2",
          description: "Project architecture, Supabase schema design, Next.js project initialisation, and Google Apps Script integration planning.",
        },
        {
          milestone: "Webhook Integration",
          duration: "In progress",
          description: "Google Apps Script trigger setup, webhook endpoint implementation, and order ingestion pipeline.",
        },
        {
          milestone: "Dashboard UI",
          duration: "In progress",
          description: "Order management interface, status tracking, and workflow automation controls.",
        },
        {
          milestone: "Production deployment",
          duration: "Upcoming",
          description: "Final integration testing, deployment, and production handoff to Yzy Digital Technologies.",
        },
      ],
      dbSchema: [
        {
          name: "orders",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "store_id", type: "UUID", key: "fk" },
            { name: "external_order_id", type: "VARCHAR(255)" },
            { name: "customer_name", type: "VARCHAR(255)" },
            { name: "status", type: "VARCHAR(100)" },
            { name: "total_amount", type: "DECIMAL(10,2)" },
            { name: "created_at", type: "TIMESTAMP" },
            { name: "updated_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "stores",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "name", type: "VARCHAR(255)" },
            { name: "platform", type: "VARCHAR(100)" },
            { name: "webhook_secret", type: "VARCHAR(255)" },
            { name: "sheets_id", type: "VARCHAR(255)" },
            { name: "created_at", type: "TIMESTAMP" },
          ],
        },
        {
          name: "workflows",
          fields: [
            { name: "id", type: "UUID", key: "pk" },
            { name: "store_id", type: "UUID", key: "fk" },
            { name: "trigger_status", type: "VARCHAR(100)" },
            { name: "action_type", type: "VARCHAR(100)" },
            { name: "is_active", type: "BOOLEAN" },
          ],
        },
      ],
    },
  },

  // ── 11. Kawaii Memory Game ──────────────────────────────────────────────────
  {
    id: "kawaii-memory-game",
    title: "Kawaii Memory Game",
    category: "Game · Desktop · Java",
    year: "2024",
    featured: false,
    system:
      "A card-matching memory game built in JavaFX with a kawaii Japanese aesthetic. Flip pairs of cards to find matching symbols — custom graphics, card-flip animations, and a score tracker.",
    seam:
      "Built the game loop, the card-flip state machine, the matching logic, and the JavaFX UI as one system. The visual state and the game state are the same object — no duplicate state between the model and the view.",
    outcome:
      "A playable desktop memory game in Java with custom kawaii-styled cards, card-flip animations, and a match-tracking score system.",
    tech: ["Java", "JavaFX"],
    repo: "https://github.com/lamii21/KawaiiMemoryGame",
    demo: null,
    metrics: "Desktop game · JavaFX · Custom graphics",
    problem:
      "Building a game in JavaFX means managing UI state and game state together — a card flip is both a visual event and a game logic event that must be kept consistent.",
    solution:
      "A state machine for each card (face-down, face-up, matched) that drives the JavaFX animations directly. The UI reads from the card state — the animation is a consequence of the state, not a separate concern.",
    architecture:
      "JavaFX Scene → CardGrid → Card (state: face-down / face-up / matched) → match-check logic → score update",
    caseStudy: {
      context:
        "Built KawaiiMemoryGame as a Java desktop project to learn JavaFX and apply object-oriented design to a real interactive system. A memory card game is deceptively simple — the rules are trivial, but the implementation forces you to think carefully about state: what does a card know about itself, who decides when a match is valid, and how does the visual update follow the game logic without duplicating it.",
      objectives: [
        "Playable card-matching memory game with a complete game loop",
        "Card flip state machine with three states: face-down, face-up, matched",
        "JavaFX animations driven by card state — not managed separately from game logic",
        "Match-checking logic that handles the two-card selection window correctly",
        "Score tracking updated on every successful match",
        "Kawaii visual aesthetic with custom card graphics",
      ],
      techChoices: [
        {
          name: "Java",
          reason:
            "Strong object-oriented model maps directly to the game's entities: Card, CardGrid, GameController. Each card is an object with its own state — not an index in an array with state stored elsewhere.",
        },
        {
          name: "JavaFX",
          reason:
            "JavaFX's scene graph and animation API are a natural fit for a card game. RotateTransition handles the card flip animation; the scene graph represents the card grid. JavaFX treats UI components as objects, which matches how the game models its cards.",
        },
      ],
      alternatives: [
        {
          option: "Java Swing",
          why: "Swing was an option as the older Java UI toolkit. Its event model is more imperative and its rendering pipeline doesn't support hardware-accelerated transitions natively — the flip animation would have required manual repaint scheduling.",
          chosen: "JavaFX — hardware-accelerated scene graph, built-in RotateTransition, and a cleaner component model for a game with many interactive elements.",
        },
        {
          option: "Storing card state outside the Card object",
          why: "An earlier approach stored all card states in a flat array in the GameController — the card itself was just a visual component. This created two sources of truth: the array (game state) and what was displayed (UI state). They drifted.",
          chosen: "State lives on the Card object. The UI reads from card.getState() — the animation is a consequence of a state transition, not an independent operation that has to stay synchronized.",
        },
      ],
      optimizations: [
        {
          title: "State-driven animation — no duplicate state",
          description: "The card flip animation is triggered by a state change on the Card object, not by a separate animation controller that tracks which cards are flipped. CardGrid observes each Card's state; when state changes to FACE_UP or MATCHED, the corresponding RotateTransition fires. Visual state and game state are the same object.",
          before: "Animation controller and game state array maintained separately — easy to get out of sync",
          after: "Single source of truth: card.setState() triggers both the game logic update and the animation",
        },
        {
          title: "Two-card selection window with lock",
          description: "The game must accept exactly two card flips before running match-check — and block all clicks during the flip animation and the reveal delay. Without a lock, fast clicks could select a third card before the first pair was evaluated.",
          before: "No click guard — rapid clicks could select more than two cards before match-check ran",
          after: "Selection lock engaged after the second card flip; unlocked only after match-check completes and non-matched cards return to face-down",
        },
        {
          title: "Card grid shuffle at game start",
          description: "Cards are placed in the grid using a shuffled symbol list — each symbol appears exactly twice, positions randomized with Collections.shuffle(). The shuffle is seeded at game start, not hardcoded, so every new game is a different layout.",
          before: "Fixed card positions — same layout every game",
          after: "Collections.shuffle() at game start — randomized layout each play session",
        },
      ],
      testing: {
        strategy: "Manual playtesting — complete game loops from start to all-matched win state. Edge case testing for rapid clicks, matching the same card twice, and simultaneous card animations.",
        types: ["Manual game loop testing (start to win)", "Edge case: double-click on same card", "Edge case: click during flip animation", "Edge case: all pairs matched simultaneously"],
        tools: ["Manual play testing", "Java debugger for state inspection"],
        notes: "The two most important edge cases: clicking a card while it was mid-animation (the selection lock solved this), and clicking the same card twice to 'match' it with itself (the match-check compares card identities, not just symbols).",
      },
      wouldDoDifferently: [
        {
          title: "Define the state machine formally before coding.",
          body: "The Card state machine emerged organically — FACE_DOWN, FACE_UP, MATCHED were added as needed. Starting with a formal state diagram, including all transitions and guards, would have prevented the click-during-animation edge case from being discovered through playtesting rather than design.",
        },
        {
          title: "Separate the game engine from the JavaFX rendering layer.",
          body: "The GameController is currently coupled to JavaFX — it creates UI nodes directly. Separating a pure-Java game model (no JavaFX imports) from a JavaFX renderer that reads from it would make the game logic testable without launching a JavaFX application.",
        },
      ],
      timeline: [
        {
          milestone: "Game design and card model",
          duration: "Week 1",
          description:
            "Defined the card state machine and the game rules. Which object owns the state? Who runs the match-check? How does the selection window work? Answered these before writing JavaFX code.",
        },
        {
          milestone: "JavaFX scene and card grid",
          duration: "Week 2",
          description:
            "Built the JavaFX scene: CardGrid lays out Card nodes in a grid. Each Card renders its face-down and face-up sides. RotateTransition wired to state changes.",
        },
        {
          milestone: "Game loop and match logic",
          duration: "Week 3",
          description:
            "Selection window, match-check logic, click lock during animation, score update on match, win condition when all pairs matched.",
        },
        {
          milestone: "Kawaii visual design",
          duration: "Week 4",
          description:
            "Custom card graphics, kawaii symbol set, color palette, and card-back pattern. Visual polish — matched cards stay face-up with a distinct visual treatment.",
        },
      ],
      challenges: [
        {
          title: "UI state and game state staying consistent",
          body: "A card flip is both a visual event (animation) and a game event (state change). Managing them separately means they can get out of sync — the card looks face-up but the game doesn't know it is, or vice versa.",
          solution:
            "State lives on the Card object. The animation is triggered by observing state changes — not called directly by the game controller. One state change causes both the game update and the visual update, in that order.",
        },
        {
          title: "The two-card selection window",
          body: "The game must accept exactly two card clicks, run match-check, then either keep matched cards face-up or flip non-matched cards back. Clicks during the animation window must be ignored.",
          solution:
            "A selection lock in the GameController — engaged after the second card is flipped, released after match-check and the return animation complete. Click events check the lock before doing anything.",
        },
        {
          title: "Matching by identity, not just symbol",
          body: "Two cards can show the same symbol. A naive match-check comparing symbols would allow a card to match itself if clicked twice.",
          solution:
            "Match-check compares card object references first: if card1 == card2, ignore the second click. Symbol comparison only runs when the two cards are different objects.",
        },
      ],
      impact: [
        {
          metric: "Complete game loop",
          description: "Playable from start to win state — shuffle, flip, match, score, win",
        },
        {
          metric: "State machine",
          description: "Card state drives animations and match logic — no duplicate state",
        },
        {
          metric: "Desktop",
          description: "Standalone JavaFX application — no browser, no server",
        },
      ],
      learned: [
        {
          title: "State machines make interactive systems predictable.",
          body: "A card with an explicit state (FACE_DOWN / FACE_UP / MATCHED) and defined transitions is easier to reason about than a card with a boolean 'isFlipped' and separate flags for 'isMatched' and 'isAnimating'. Explicit states prevent the combinations that don't make sense from existing.",
        },
        {
          title: "One source of truth eliminates a whole class of bugs.",
          body: "When game state and visual state were maintained separately, they drifted. When the Card object owns its state and the UI reads from it, there is nothing to drift. The bug category disappears.",
        },
        {
          title: "JavaFX's scene graph is an object model, not a paint API.",
          body: "JavaFX components are objects with properties and event handlers — not pixels to be redrawn. Once I stopped thinking about when to repaint and started thinking about what the scene graph should look like given the current state, the animation code became much simpler.",
        },
      ],
    },
  },

  // ── 13. MindTrace ────────────────────────────────────────────────────────────
  {
    id: "mindtrace",
    title: "MindTrace",
    category: "AI · Decision Systems · Architecture",
    year: "2026",
    featured: false,
    status: "in-progress",
    system:
      "An auditable AI decision twin — a system that learns how an individual weighs trade-offs and simulates their reasoning on new decisions. Outputs structured verdicts (ACCEPT / REJECT / UNCERTAIN) with confidence intervals, per-factor contribution analysis, and complete decision traces.",
    seam:
      "The architectural constraint that defines the system: LLMs handle only extraction and explanation. All decision-critical operations — scoring, aggregation, confidence calibration, contradiction detection — are deterministic, unit-tested, and fully reproducible from event logs. The LLM does not make the decision.",
    outcome:
      "Currently in Phase 0 — architecture and specification. Domain models, MCDA mathematics, confidence formulas, API contracts, security threat modeling, and implementation milestones are documented. Application code is being built.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Next.js", "TypeScript", "Redis", "Docker", "numpy", "scipy"],
    repo: "https://github.com/lamii21/mindtrace-ai-decision-twin",
    demo: null,
    metrics: "Architecture phase · MCDA scoring · Deterministic decision engine",
    problem:
      "AI systems that make decisions are opaque — no explanation of how they weighted factors, no reproducible trace, no way to audit why a verdict was reached. An LLM acting as a decision-maker cannot be trusted in high-stakes contexts because its reasoning is neither deterministic nor verifiable.",
    solution:
      "Separate concerns strictly: LLMs extract and explain, deterministic engines decide. Every decision is produced by a MCDA scoring pipeline — Multi-Criteria Decision Analysis with explicit weights, credible intervals, and contradiction detection. The complete decision trace is stored and reproducible from the event log.",
    architecture:
      "Preference learning (interviews + observed choices) → MCDA scoring engine (deterministic) → confidence calibration → verdict (ACCEPT/REJECT/UNCERTAIN) + evidence trail → LLM explanation layer → FastAPI → Next.js dashboard",
    caseStudy: {
      context:
        "MindTrace is a personal architecture project exploring the boundary between AI and decision systems. The core thesis: an AI decision twin is only useful if its reasoning is auditable. Most AI decision tools produce outputs that cannot be traced, reproduced, or challenged — which makes them unsuitable for any high-stakes use case. Phase 0 is architecture and specification; the implementation is in progress.",
      objectives: [
        "Learn individual decision preferences from interviews, observed choices, and declared weights",
        "Score new decisions with a deterministic MCDA engine — not an LLM",
        "Produce structured verdicts with confidence intervals and per-factor contribution breakdown",
        "Store complete decision traces — every verdict reproducible from the event log",
        "LLM layer for extraction and explanation only — never for scoring or aggregation",
      ],
      techChoices: [
        {
          name: "Python / FastAPI",
          reason:
            "FastAPI for the API layer with Pydantic v2 validation on all inputs and outputs. The MCDA scoring engine is pure Python with numpy/scipy — no ML framework needed for deterministic arithmetic.",
        },
        {
          name: "PostgreSQL + pgvector",
          reason:
            "Relational storage for decision events, preference profiles, and audit trails. pgvector for semantic similarity in the preference-learning layer — finding past decisions that are structurally similar to the new one.",
        },
        {
          name: "LLM (extraction only)",
          reason:
            "LLMs are used for two tasks only: extracting structured preference data from natural language interviews, and generating natural-language explanations of decisions already made by the deterministic engine. Deliberately excluded from the scoring path.",
        },
        {
          name: "Next.js / TypeScript",
          reason:
            "Dashboard for reviewing decision traces, editing preference weights, and inspecting confidence intervals. TanStack Query for async state; visx/D3 for the contribution breakdown visualizations.",
        },
      ],
      alternatives: [
        {
          option: "LangChain / agent framework for the decision layer",
          why: "Agent frameworks route decisions through LLM chains — the reasoning is non-deterministic and not reproducible. The same input can produce different verdicts on different runs. Explicitly rejected in the project's Architecture Decision Records.",
          chosen: "Deterministic MCDA engine — same input always produces the same score, credible interval, and verdict. Reproducible from the event log.",
        },
        {
          option: "Neo4j (graph database for preference modeling)",
          why: "A graph database could model the relationships between preferences and past decisions. Rejected because PostgreSQL with pgvector handles the similarity search requirement, and adding Neo4j would require managing two separate storage systems.",
          chosen: "PostgreSQL + pgvector — one database, standard SQL for the relational data, vector similarity for preference retrieval.",
        },
        {
          option: "JWT for session management",
          why: "JWTs are stateless and cannot be individually revoked — a compromised token remains valid until expiry. For a system storing personal decision data, individual session revocation is a hard requirement.",
          chosen: "Opaque session tokens stored in the database — any session can be revoked instantly, with a complete audit trail of session events.",
        },
      ],
      testing: {
        strategy: "Architecture phase — test specifications written before application code. All decision-critical components (MCDA scoring, confidence calibration, contradiction detection) are designed to be unit-tested in isolation with deterministic inputs and outputs.",
        types: ["Unit tests for MCDA scoring engine", "Property-based tests for confidence calibration", "API contract tests (OpenAPI spec)", "Audit trail reproducibility tests"],
        tools: ["pytest", "Pydantic v2 (validation)", "OpenTelemetry (observability)"],
        notes: "The core testability requirement: given an event log, the exact verdict and confidence interval must be reproducible. This is a design constraint, not a test strategy.",
      },
      wouldDoDifferently: [],
      timeline: [
        {
          milestone: "Architecture & Domain Modeling",
          duration: "Phase 0 (current)",
          description:
            "Domain models, MCDA mathematics, confidence formulas, API contracts, security threat modeling. Architecture Decision Records for every major technical choice.",
        },
        {
          milestone: "Core scoring engine",
          duration: "Phase 1 (upcoming)",
          description:
            "MCDA scoring pipeline — preference weights, factor scoring, aggregation, confidence interval calculation, contradiction detection.",
        },
        {
          milestone: "Preference learning + API",
          duration: "Phase 2 (upcoming)",
          description:
            "Structured interview flow, observed-choice learning, FastAPI endpoints, PostgreSQL schema with pgvector.",
        },
        {
          milestone: "Dashboard + LLM explanation layer",
          duration: "Phase 3 (upcoming)",
          description:
            "Next.js decision review dashboard, LLM explanation generation (separate from scoring), decision trace visualization.",
        },
      ],
      challenges: [
        {
          title: "Keeping the LLM out of the decision path",
          body: "The temptation in any AI system is to route more and more logic through the LLM because it's flexible. In a decision twin, this produces a system whose verdicts cannot be reproduced or audited — the LLM's 'reasoning' is a post-hoc narrative, not a verifiable computation.",
          solution:
            "A strict architectural boundary enforced by the component design: the LLM receives the decision trace as input and produces a natural-language explanation as output. It never has write access to the scoring state. The ADRs document this as a non-negotiable constraint.",
        },
        {
          title: "Confidence calibration for preference-based scoring",
          body: "A preference profile built from limited observations produces scores with wide uncertainty. A verdict with no confidence measure is not useful — ACCEPT with 51% confidence is not the same as ACCEPT with 92% confidence.",
          solution:
            "Credible intervals computed from the preference data coverage — how many similar past decisions exist, how consistent the preference weights are across contexts. The confidence interval is a first-class output, not an annotation.",
        },
      ],
      impact: [
        {
          metric: "Auditable",
          description: "Complete decision trace — every verdict reproducible from the event log",
        },
        {
          metric: "Deterministic",
          description: "MCDA scoring engine: same input, same output, every time",
        },
        {
          metric: "In progress",
          description: "Phase 0 complete — implementation underway",
        },
      ],
      learned: [
        {
          title: "Architecture is a constraint system, not a plan.",
          body: "The most important decisions in MindTrace are the ones about what the system will not do — the LLM will not score, will not aggregate, will not make verdicts. Constraints defined upfront make the implementation cleaner than a flexible design that grows into complexity.",
        },
        {
          title: "Reproducibility is a first-class requirement, not a test property.",
          body: "Designing for reproducibility from the start — event sourcing, deterministic scoring, no LLM in the critical path — produces an architecture where reproducibility is natural. Adding it after the fact to a non-deterministic system is expensive.",
        },
      ],
    },
  },

  // ── 14. MeowVerse AI ─────────────────────────────────────────────────────────
  {
    id: "meowverse",
    title: "MeowVerse AI",
    category: "AI · Computer Vision · Full-Stack",
    year: "2026",
    featured: true,
    system:
      "A full-stack web application that analyzes cat photos using computer vision and generative AI. MobileNetV3-Small breed classifier, Grad-CAM explainability, FAISS visual similarity search, and an optional generative layer for stories and portraits — with every output labeled as real prediction, AI-generated, or demo fallback.",
    seam:
      "Built the full pipeline as one system: image upload → preprocessing → ML inference (breed + color + embeddings) → optional Grad-CAM → deterministic personality scoring → optional generative AI. The honest-labeling constraint ran through every layer — no output reaches the user without a clear provenance tag.",
    outcome:
      "87.5% top-1 / 98.6% top-3 accuracy on held-out test set. 457 backend tests passing, 193 frontend tests passing. Production-grade security throughout: opaque session tokens, SQL-level privacy, rate limiting per AI endpoint, content-type validation.",
    tech: ["Python", "FastAPI", "PyTorch", "Next.js", "TypeScript", "PostgreSQL", "Redis", "OpenCV", "FAISS", "Docker"],
    repo: "https://github.com/lamii21/meowverse-ai",
    demo: null,
    metrics: "650 automated tests · 87.5% top-1 · Grad-CAM from scratch",
    problem:
      "Most AI demo apps hide their failure modes — confident wrong predictions, opaque reasoning, hallucinated outputs presented as facts. A computer vision app that doesn't surface where it's uncertain and why it decided what it decided isn't demonstrating AI engineering, it's demonstrating a wrapper.",
    solution:
      "A full production-grade CV pipeline with explicit provenance labeling at every output. Grad-CAM shows why the breed prediction was made. Confidence scores are shown, including cases where the model was confidently wrong. Every generative output is labeled AI-generated — not presented as a real prediction.",
    architecture:
      "Upload → OpenCV preprocessing → MobileNetV3-Small (breed) + color segmentation + FAISS embedding → Grad-CAM → personality scoring (deterministic rules) → optional Claude/OpenAI generative layer → Next.js App Router",
    caseStudy: {
      context:
        "Built MeowVerse AI as a project to demonstrate production-grade ML engineering — not just model accuracy, but the full stack: inference pipeline, explainability, security, test coverage, and honest labeling of AI outputs. The cat domain was chosen deliberately: it's narrow enough to fine-tune a classifier with real accuracy numbers, and the generative layer (stories, portraits) makes the honest-labeling constraint meaningful.",
      objectives: [
        "Breed classification: MobileNetV3-Small fine-tuned on Oxford-IIIT Pet dataset",
        "Grad-CAM implemented from scratch — explainability, not just prediction",
        "FAISS visual similarity search using real 576-dim embeddings",
        "Deterministic personality scoring — rules engine, no ML, no randomness",
        "Generative layer with clear labeling: AI-generated stories and portrait images",
        "Production security: opaque tokens, SQL-level privacy, rate limiting, upload validation",
        "Test coverage: 457 backend tests, 193 frontend tests",
      ],
      techChoices: [
        {
          name: "PyTorch / MobileNetV3-Small",
          reason:
            "MobileNetV3-Small is a lightweight architecture suitable for fine-tuning on a constrained dataset (Oxford-IIIT Pet — 12 cat breeds). PyTorch gives full control over the training loop and the Grad-CAM implementation — no AutoML wrapper that hides how the model works.",
        },
        {
          name: "FAISS",
          reason:
            "Exact cosine-similarity search over real 576-dim visual embeddings. FAISS provides sub-millisecond similarity search at this scale. The embeddings are real — extracted from the classifier's penultimate layer, not randomly initialized.",
        },
        {
          name: "Grad-CAM (from scratch)",
          reason:
            "Grad-CAM implemented without a library to understand the gradient flow, not just call a function. The explainability heatmap shows which image regions drove the breed prediction — making the model's reasoning inspectable.",
        },
        {
          name: "FastAPI / PostgreSQL / Redis",
          reason:
            "FastAPI for async inference endpoints. PostgreSQL with Alembic migrations for user data, session tokens, and the cat universe. Redis for rate limiting per AI endpoint — preventing abuse of the Claude and OpenAI generation calls.",
        },
        {
          name: "Anthropic Claude + OpenAI",
          reason:
            "Claude for personality stories from the scoring output. OpenAI for image-conditioned portrait generation. Both labeled explicitly as AI-generated — the provenance is shown, not hidden.",
        },
      ],
      alternatives: [
        {
          option: "Larger model (ResNet50, EfficientNet)",
          why: "Larger models would likely achieve higher accuracy on the Oxford-IIIT dataset. They also require more compute, slower inference, and more memory — making real-time inference in a web app more expensive.",
          chosen: "MobileNetV3-Small — lightweight enough for fast inference, fine-tuned to 87.5% top-1 accuracy on the held-out test set.",
        },
        {
          option: "JWT for session management",
          why: "JWTs are stateless and cannot be individually revoked. A session token stored in the database can be revoked per-user, per-device, or globally — necessary for a platform with privacy requirements.",
          chosen: "Opaque session tokens with database-side storage — individual revocation, complete session audit trail.",
        },
        {
          option: "ML-based personality scoring",
          why: "Using the breed classifier's embeddings to predict personality would create a system where the personality score is as opaque as the breed prediction. A wrong personality score with no explanation is worse than no personality score.",
          chosen: "Deterministic rules engine — 8 trait scores computed from explicit rules, reproducible, no randomness. The output is explainable because the rules are readable.",
        },
        {
          option: "Approximate nearest-neighbor search (Annoy, ScaNN)",
          why: "At the scale of this project, approximate search introduces recall loss without meaningful speed benefit. Exact cosine similarity with FAISS is fast enough for the dataset size.",
          chosen: "FAISS exact search — correct results, sub-millisecond at this scale.",
        },
      ],
      optimizations: [
        {
          title: "Grad-CAM from scratch — full gradient control",
          description: "Implementing Grad-CAM without a library required hooking into the backward pass manually. The benefit: full control over which layer's gradients are used, and no dependency on a library that abstracts away what's actually happening in the model.",
          before: "Black-box prediction — no indication of which image region drove the classification",
          after: "Grad-CAM heatmap overlaid on the input image — which regions contributed most to the breed prediction",
        },
        {
          title: "Rate limiting per AI endpoint via Redis",
          description: "Claude and OpenAI calls are expensive and abusable. Redis-backed rate limiting per session per endpoint prevents a single user from exhausting the generation budget. The rate limit is per AI endpoint, not global — generation and inference have different limits.",
          before: "No rate limiting — any session could trigger unlimited Claude/OpenAI calls",
          after: "Redis rate limit per session per AI endpoint — generation budget enforced, inference unaffected",
        },
        {
          title: "Decompression bomb remediation",
          description: "Discovered during functional testing: certain crafted image uploads could trigger excessive memory allocation during decompression. Added content-type validation, file size limits, and a decompression guard before any image reaches the ML pipeline.",
          before: "Unconstrained image decompression — potential memory exhaustion on malicious uploads",
          after: "Content-type validation + size limit + decompression guard before the ML pipeline",
        },
      ],
      testing: {
        strategy: "457 backend tests covering inference pipeline, API endpoints, security controls, and ML output validation. 193 frontend tests. Real Docker container verification of ML inference — the model runs in the same environment as production.",
        types: ["ML inference correctness (breed predictions)", "API endpoint tests (FastAPI)", "Security controls (auth, rate limiting, upload validation)", "Frontend component tests (Vitest)", "Docker container ML verification"],
        coverage: "457 backend / 193 frontend tests passing",
        tools: ["pytest", "Vitest", "Docker", "FastAPI TestClient"],
        notes: "4.4% of test predictions were confidently wrong — deliberately reported, not hidden. Identified non-cat robustness limitation: no detection gate exists for non-cat uploads, documented honestly in the project.",
      },
      wouldDoDifferently: [
        {
          title: "Add a non-cat detection gate.",
          body: "The classifier will confidently assign a breed to any image — a dog, a car, a landscape. A binary cat/non-cat gate before the breed classifier would prevent confidently wrong predictions on out-of-domain inputs. The limitation was identified and documented; the fix is the next architectural addition.",
        },
        {
          title: "Fine-tune on a larger, more diverse dataset.",
          body: "Oxford-IIIT Pet covers 12 cat breeds with controlled photography. Real-world cat photos — low light, partial views, mixed breeds — reduce accuracy significantly. A broader dataset with more pose and lighting variation would improve generalization.",
        },
      ],
      timeline: [
        {
          milestone: "ML pipeline design",
          duration: "Week 1–2",
          description:
            "Model selection (MobileNetV3-Small), dataset preparation (Oxford-IIIT Pet), training loop, evaluation on held-out set. 87.5% top-1 accuracy established.",
        },
        {
          milestone: "Grad-CAM + FAISS",
          duration: "Week 3",
          description:
            "Grad-CAM implemented from scratch — backward hook, gradient extraction, heatmap generation. FAISS index built from 576-dim penultimate-layer embeddings.",
        },
        {
          milestone: "FastAPI + PostgreSQL + security layer",
          duration: "Week 4–5",
          description:
            "API endpoints, database schema, Alembic migrations, opaque session tokens, SQL-level privacy, rate limiting, upload validation. Decompression bomb vulnerability found and fixed.",
        },
        {
          milestone: "Generative layer + labeling system",
          duration: "Week 6",
          description:
            "Claude integration for personality stories, OpenAI for portrait generation. Every output labeled: real prediction / AI-generated / demo fallback.",
        },
        {
          milestone: "Frontend + test suite",
          duration: "Week 7–8",
          description:
            "Next.js App Router, TanStack Query, Vitest. 457 backend tests, 193 frontend tests. Docker container ML inference verification.",
        },
      ],
      challenges: [
        {
          title: "Honest labeling across a heterogeneous output pipeline",
          body: "The app produces four types of output: real ML predictions, deterministic rule outputs, AI-generated text, and AI-generated images. Each has different reliability and provenance. Presenting them uniformly would mislead users about what they're seeing.",
          solution:
            "A provenance tag on every output: REAL PREDICTION (ML), COMPUTED (rules engine), AI GENERATED (LLM/image model), DEMO FALLBACK (when generation fails). The label is part of the component, not an afterthought.",
        },
        {
          title: "Confidently wrong predictions",
          body: "4.4% of test predictions were confidently wrong — high confidence score, wrong breed. Hiding this number would misrepresent the model's reliability.",
          solution:
            "Reported in the project documentation as a known failure rate. Confidence scores are shown in the UI — users see when the model is uncertain. The non-cat detection limitation (no gate for out-of-domain uploads) is documented explicitly.",
        },
        {
          title: "Security on AI generation endpoints",
          body: "LLM and image generation endpoints are expensive per-call and abusable. Standard auth middleware was not enough — a valid session could still exhaust the generation budget.",
          solution:
            "Redis-backed per-session per-endpoint rate limiting, separate from authentication. Generation calls and inference calls have different limits. Upload validation and decompression bomb protection added after a vulnerability was found during testing.",
        },
      ],
      impact: [
        {
          metric: "87.5% top-1",
          description: "Breed classification accuracy on held-out Oxford-IIIT Pet test set",
        },
        {
          metric: "457 + 193 tests",
          description: "Backend and frontend test suites — including ML inference, security, and API coverage",
        },
        {
          metric: "Grad-CAM",
          description: "Explainability implemented from scratch — why the model decided what it decided",
        },
      ],
      learned: [
        {
          title: "Explainability is an engineering task, not a feature.",
          body: "Implementing Grad-CAM from scratch — rather than calling a library — forced me to understand what the gradients actually represent and which layer they should be extracted from. The explainability output is more trustworthy when you understand the mechanism that produces it.",
        },
        {
          title: "Honest failure reporting builds more trust than hidden errors.",
          body: "Documenting the 4.4% confident-wrong rate and the non-cat limitation explicitly makes the project more credible, not less. A model with no documented failure modes is either not tested or misrepresented.",
        },
        {
          title: "Security in ML apps requires domain-specific thinking.",
          body: "Standard web security (auth, HTTPS, CORS) is necessary but insufficient for an ML app. Decompression bomb attacks via image upload, rate limiting per AI endpoint, and SQL-level privacy enforcement are ML-specific concerns that standard security checklists don't cover.",
        },
      ],
    },
  },

  // ── 12. NovaBank360 ──────────────────────────────────────────────────────────
  {
    id: "novabank360",
    title: "NovaBank360",
    category: "Machine Learning · Finance",
    year: "2024",
    featured: false,
    system:
      "An LSTM forecasting model with a transparent preprocessing pipeline. The goal wasn't arbitrary accuracy — it was understanding the prediction boundaries well enough to trust the outputs.",
    seam:
      "The model output is only useful if you understand the preprocessing that produced it. I built the data pipeline and the model together, then had to explain both to understand the results.",
    outcome:
      "LSTM-based forecasting model with a Python data pipeline. The focus was on understanding prediction boundaries, not on achieving arbitrary accuracy targets.",
    tech: ["Python", "TensorFlow/Keras", "Pandas", "Scikit-learn", "Matplotlib"],
    repo: "https://github.com/lamii21/Novabank360",
    demo: null,
    problem:
      "A forecasting model without a transparent data pipeline produces outputs that can't be verified — the model and its inputs are equally important to understand.",
    solution:
      "An LSTM model paired with a clean, inspectable preprocessing pipeline. The focus was on understanding prediction boundaries, not chasing arbitrary accuracy targets.",
    architecture:
      "Pandas (preprocessing) → Keras LSTM → Matplotlib; pipeline clarity prioritized so every model input and output stays explainable.",
    caseStudy: {
      context:
        "Built NovaBank360 as a financial risk prediction model using LSTM — a recurrent architecture suited to time-series dependencies in sequential financial data. The project started from an existing dataset. The core thesis: a model's output is only as trustworthy as the pipeline that produced its inputs. The preprocessing and the model were built together, not one after the other.",
      objectives: [
        "Train an LSTM model to predict financial risk from sequential data",
        "Build a transparent preprocessing pipeline — every transformation inspectable and documented",
        "Understand and characterize prediction boundaries, not just optimize loss",
        "Visualize model behavior with Matplotlib to validate outputs aren't artifacts of the pipeline",
      ],
      techChoices: [
        {
          name: "TensorFlow / Keras",
          reason:
            "Keras provides a clean API for defining LSTM layers, configuring sequence inputs, and adding regularization (Dropout, EarlyStopping). The high-level abstraction let me focus on architecture decisions rather than low-level tensor management.",
        },
        {
          name: "Pandas",
          reason:
            "Tabular financial data manipulation — feature engineering, rolling windows, normalization, train/test split with temporal ordering preserved. Pandas operations are inspectable at every step, which was essential to the 'transparent pipeline' goal.",
        },
        {
          name: "Scikit-learn",
          reason:
            "MinMaxScaler for feature normalization before LSTM input, and evaluation metrics. Scikit-learn scalers serialize cleanly — the same scaler used at training time can be applied at inference time, preventing data leakage.",
        },
        {
          name: "Matplotlib",
          reason:
            "Visualizing predicted vs. actual risk, training loss curves, and feature distributions. Plots were the primary tool for understanding where the model failed and whether failures were model problems or pipeline problems.",
        },
      ],
      alternatives: [
        {
          option: "ARIMA / traditional time-series models",
          why: "ARIMA is interpretable and well-suited to stationary time series. Financial risk data has non-linear dependencies that ARIMA cannot capture — its assumptions about linearity and stationarity don't hold for the patterns in this dataset.",
          chosen: "LSTM — captures long-range temporal dependencies and non-linear patterns without requiring stationarity assumptions.",
        },
        {
          option: "Random Forest / Gradient Boosting (tabular ML)",
          why: "Tree-based models perform well on tabular data and are fast to train. They treat each row independently — there is no native concept of sequence. Financial risk depends on what happened in the previous N periods, not just the current snapshot.",
          chosen: "LSTM with sequence windows — the model explicitly receives the last N time steps as its input, preserving the temporal structure.",
        },
        {
          option: "Larger LSTM model (more layers, more units)",
          why: "A deeper model has more capacity to capture complex patterns. On a financial dataset of this size, it also overfits faster — the model memorizes the training data instead of generalizing.",
          chosen: "Constrained LSTM architecture with Dropout and EarlyStopping — fewer parameters, regularization at each recurrent layer, training stopped when validation loss stopped improving.",
        },
      ],
      optimizations: [
        {
          title: "Dropout on LSTM layers to reduce overfitting",
          description: "The model initially memorized training sequences — training loss dropped smoothly while validation loss diverged after a few epochs. Added recurrent Dropout within the LSTM cells (not just between layers) to prevent co-adaptation of units on specific sequences.",
          before: "Validation loss diverged from training loss after ~10 epochs — classic overfitting signature",
          after: "Dropout rate tuned to reduce the train/validation gap — model generalizes rather than memorizes",
        },
        {
          title: "EarlyStopping on validation loss",
          description: "Without early stopping, training continued past the generalization peak — validation loss increased while training loss kept decreasing. EarlyStopping with patience=10 halts training at the epoch with the lowest validation loss and restores those weights.",
          before: "Fixed epoch count — training continued into overfit territory",
          after: "EarlyStopping with weight restoration — model saved at its generalization peak, not its training minimum",
        },
        {
          title: "Temporal train/test split — no shuffle",
          description: "Standard random train/test splits leak future data into the training set when applied to time series. A random split means some 'training' examples come from later in the sequence than 'test' examples — the model sees the future. Applied a strict temporal split: all training data precedes all test data.",
          before: "Random split — future data leaking into training set, inflated evaluation metrics",
          after: "Temporal split — training set ends before test set begins, evaluation reflects real-world conditions",
        },
      ],
      testing: {
        strategy: "Train/validation/test split with temporal ordering preserved. Loss curves plotted at each epoch to detect overfitting early. Predicted vs. actual risk visualized with Matplotlib for qualitative evaluation alongside quantitative metrics.",
        types: ["Temporal train/validation/test split", "Loss curve monitoring (training vs. validation)", "Predicted vs. actual visualization", "Overfitting diagnosis via Dropout ablation"],
        tools: ["Keras callbacks (EarlyStopping, ModelCheckpoint)", "Matplotlib", "Scikit-learn metrics"],
        notes: "Overfitting was the dominant failure mode throughout. Each architectural decision — number of layers, units, Dropout rate — was evaluated by its effect on the train/validation gap, not on training loss alone.",
      },
      wouldDoDifferently: [
        {
          title: "Baseline model first.",
          body: "Starting with LSTM immediately made it hard to know whether the complexity was justified. A simple linear regression or ARIMA baseline first would have quantified exactly how much the LSTM improved over a trivial model — and would have set a realistic expectation for what 'good' looks like on this data.",
        },
        {
          title: "Feature importance analysis before architecture tuning.",
          body: "Tuning LSTM architecture while unsure which input features actually contain signal is backwards. A feature importance pass — even with a simple tree model — before LSTM training would have identified which features to include and which to drop before spending training time on them.",
        },
        {
          title: "Track experiments systematically.",
          body: "Each configuration — Dropout rate, sequence length, number of layers — was evaluated manually by reading Matplotlib plots. A lightweight experiment tracker (even a spreadsheet) mapping hyperparameter combinations to validation loss would have made the search faster and reproducible.",
        },
      ],
      timeline: [
        {
          milestone: "Data exploration and preprocessing",
          duration: "Week 1–2",
          description:
            "Exploratory analysis of the existing dataset — distributions, missing values, temporal structure. Feature engineering: rolling statistics, normalization with MinMaxScaler, sequence window construction. Temporal train/test split.",
        },
        {
          milestone: "Baseline LSTM architecture",
          duration: "Week 3",
          description:
            "First LSTM model: two layers, no regularization. Trained to convergence. Observed overfitting immediately — validation loss diverged from training loss within 15 epochs.",
        },
        {
          milestone: "Regularization and architecture tuning",
          duration: "Week 4",
          description:
            "Introduced recurrent Dropout, EarlyStopping, and ModelCheckpoint. Tested different sequence window lengths and layer sizes. Tracked train/validation gap across configurations.",
        },
        {
          milestone: "Visualization and evaluation",
          duration: "Week 5",
          description:
            "Predicted vs. actual risk plots. Loss curve analysis. Characterizing prediction boundaries — where the model is reliable and where it isn't.",
        },
      ],
      challenges: [
        {
          title: "Overfitting on financial time-series data",
          body: "Financial data is noisy and has relatively few truly independent observations — sequential data points are correlated. The LSTM learned training sequences instead of generalizing patterns. Validation loss diverged while training loss kept decreasing.",
          solution:
            "Recurrent Dropout within LSTM cells (not just between layers), EarlyStopping with patience=10 and weight restoration to the best epoch, and a reduced model complexity. The combination of regularization and early stopping contained the train/validation gap.",
        },
        {
          title: "Temporal data leakage",
          body: "A random train/test split on time-series data leaks future information into the training set — some 'training' examples are chronologically later than 'test' examples. The model appears to generalize but is actually trained on the future.",
          solution:
            "Strict temporal split: the training set ends at a fixed cutpoint, the test set begins after it. No shuffling at any stage of the pipeline. The evaluation metric reflects what the model would actually see in deployment.",
        },
        {
          title: "Pipeline transparency vs. model complexity",
          body: "As the model grew more complex, it became harder to tell whether a poor prediction was a model failure or a pipeline failure — bad preprocessing feeding a correct model looks the same as correct preprocessing feeding a bad model.",
          solution:
            "Built the preprocessing pipeline as a series of inspectable steps, each one visualized with Matplotlib before the next step consumed its output. Model errors could be traced back through the pipeline to their origin.",
        },
      ],
      impact: [
        {
          metric: "LSTM",
          description: "Recurrent architecture for sequential financial risk prediction",
        },
        {
          metric: "Transparent pipeline",
          description: "Every preprocessing step inspectable — model failures traceable to their source",
        },
        {
          metric: "Overfitting solved",
          description: "Dropout + EarlyStopping reduced train/validation gap to an acceptable range",
        },
      ],
      learned: [
        {
          title: "Preprocessing is half the model.",
          body: "A bad preprocessing step produces inputs that look reasonable and silently degrade model output. Building the pipeline as a series of visualized, validated steps — not as a block of code run once before training — is what makes model behavior interpretable.",
        },
        {
          title: "Overfitting in LSTM requires recurrent regularization, not just layer dropout.",
          body: "Standard Dropout between layers reduces overfitting on the output. Recurrent Dropout within the LSTM cell prevents the hidden state from memorizing specific sequence patterns. Both are necessary — layer Dropout alone was not sufficient.",
        },
        {
          title: "Prediction boundaries matter more than peak accuracy.",
          body: "A model that achieves high accuracy on easy cases and fails silently on hard ones is dangerous in a risk context. Understanding where the model is reliable — and documenting those boundaries — is more valuable than optimizing aggregate metrics.",
        },
      ],
    },
  },
  // ── Industrial Vision AI ────────────────────────────────────────────────────
  {
    id: "industrial-vision-ai",
    title: "Industrial Vision AI",
    category: "AI · Computer Vision · Quality Inspection",
    year: "2026",
    featured: true,
    system:
      "Automatic classification of surface defects on steel sheets (NEU-CLS dataset). A custom CNN, ResNet50 and MobileNetV2 were compared under a frozen protocol; the selected model is served by a FastAPI backend with a React interface, Grad-CAM heatmaps and a real-time command-line mode for a production line.",
    seam:
      "The model only predicts: the conformity status of a part is assigned or validated by a quality operator. The interface always separates the model's prediction from the validated status, so the system can be audited and trusted on the shop floor.",
    outcome:
      "The deployed MobileNetV2 made 0 errors on the 270-image test set, used exactly once (95% interval on the error rate: 0 to 1.36%), and runs at 26 ms per image on CPU.",
    honest:
      "The model choice was fixed by a selection rule written before seeing the test results, and the test set was opened a single time. A perfect score on a clean dataset says more about the protocol than about every real factory: the next step is validation on images from a real line.",
    tech: ["Python", "PyTorch", "OpenCV", "Grad-CAM", "FastAPI", "React", "TypeScript", "pytest"],
    repo: "https://github.com/lamii21/Industrial-Vision-AI",
    demo: null,
    metrics: "0 errors on 270 test images · 26 ms per image on CPU · Grad-CAM",
    problem:
      "Visual inspection of steel surfaces is slow, tiring and inconsistent between operators. A model that only outputs a label, without showing where it looked, is hard to trust for a quality decision.",
    solution:
      "Leak-checked stratified split (70/15/15), three architectures compared with paired statistics, Grad-CAM explanations for every prediction, and an application that keeps the human operator as the final decision-maker.",
    architecture:
      "NEU-CLS images → anti-leak split checks → CNN / ResNet50 / MobileNetV2 training → frozen selection rule → shared predictor → FastAPI API + Grad-CAM → React interface · CLI watch mode for a production line",
  },

  // ── Big Data Multi-Tenant ──────────────────────────────────────────────────
  {
    id: "big-data-multi-tenant",
    title: "Big Data Multi-Tenant",
    category: "Data Engineering · Streaming · Lakehouse",
    year: "2026",
    featured: true,
    system:
      "A big data platform for a multi-tenant SaaS: order events stream through Kafka into a Spark 3.5 cluster and land in a MinIO data lake organised in Bronze, Silver and Gold layers with Delta Lake, then feed graph analysis with GraphX and GraphFrames.",
    seam:
      "Everything runs from one Docker Compose stack — Kafka in KRaft mode, a Spark master with two workers, MinIO, the History Server and JupyterLab — with the driver and executors on the same image so Python versions never drift.",
    outcome:
      "Both milestones delivered: RDDs, Spark SQL, Structured Streaming, a Spark–Kafka–Delta pipeline and graph analysis, documented in a full technical report.",
    tech: ["Apache Spark", "Kafka", "Delta Lake", "MinIO", "GraphFrames", "Scala", "Python", "Docker"],
    repo: "https://github.com/lamii21/big-data-multi-tenant",
    demo: null,
    metrics: "Kafka → Spark → Delta Lake · Bronze / Silver / Gold · GraphFrames",
    problem:
      "A SaaS serving many tenants generates a continuous flow of order events that must be cleaned, isolated per tenant and turned into analytics without losing data on restarts.",
    solution:
      "A medallion lakehouse: raw events in Bronze, cleaned and deduplicated data in Silver, business aggregates in Gold, with streaming checkpoints so the pipeline resumes exactly where it stopped.",
    architecture:
      "producer.py → Kafka (orders, 3 partitions) → Spark Structured Streaming → MinIO s3a://lake (bronze / silver / gold, Delta) → Spark SQL + GraphFrames → reports",
  },

  // ── TbibLmakina ────────────────────────────────────────────────────────────
  {
    id: "tbiblmakina",
    title: "TbibLmakina",
    category: "Full-Stack · Offline-First Mobile · Industrial Maintenance · AI",
    year: "2026",
    featured: false,
    system:
      "A maintenance management system (CMMS / GMAO) for Moroccan industrial SMEs — \"tbib lmakina\" means \"the machine's doctor\" in Darija. Operators report a breakdown by scanning a QR code and typing a PIN, managers turn requests into work orders, technicians execute them on an Android app that works with no network, and preventive work orders are generated automatically from calendars and IoT meter readings.",
    seam:
      "One Spring Boot API is the only door to a single PostgreSQL database, shared by a React back office, an operator portal, a workshop TV screen and a Flutter app. The phone keeps an encrypted local copy and an ordered queue of operations; every write carries an ID created on the device, so a replay never creates a duplicate and the server stays the single source of truth.",
    outcome:
      "Final-year project built in a team of two over 10 phases: 957 automated tests passing locally (413 API integration tests on a real PostgreSQL), and the specification's acceptance criterion — two phones offline, 20 interleaved operations, zero data lost, exactly one conflict — automated as an integration test.",
    honest:
      "Field acceptance on two physical phones over 4G and a 50-user load test are still open, and the failure-risk model is trained on simulated data (Weibull failures): its AUC of 0.835 ranks machines well, but its average precision of 0.080 means it should prioritise inspections, not trigger interventions on its own.",
    status: "in-progress",
    tech: ["Spring Boot", "Java 21", "PostgreSQL", "pgvector", "React", "TypeScript", "Flutter", "SQLite", "FastAPI", "MQTT", "Docker"],
    repo: null,
    demo: null,
    metrics: "957 tests · offline sync with 0 data loss · MTBF / MTTR checked to the cent",
    problem:
      "Most Moroccan industrial SMEs still run maintenance on paper and Excel: breakdowns are discovered late, there is no history per machine, spare parts run out or pile up, and nobody can compute availability or the real cost of a stoppage. Technicians often work where there is no network, so a web-only tool loses their input.",
    solution:
      "A full CMMS: equipment tree with QR labels, request → work order lifecycle as an explicit state machine with lockout/tagout checks, calendar and meter-based preventive plans, a stock ledger with weighted average cost, real-time dashboards (MTBF, MTTR, availability, Pareto, live downtime cost, workshop floor plan, Andon screen), an offline-first technician app with field-by-field conflict resolution, and an AI module (7-day failure-risk prediction with SHAP explanations, and a diagnostic copilot that cites past work orders).",
    architecture:
      "React back office · operator portal (QR + PIN) · Andon TV · Flutter app (SQLCipher + operation queue) → Spring Boot API (JWT, RBAC, state machine, STOMP WebSocket) → PostgreSQL 16 + pgvector (21 Flyway migrations) · MinIO for files · Mosquitto MQTT ← IoT simulator · FastAPI risk model + local LLM copilot",
    caseStudy: {
      context:
        "Final-year engineering project (PFA, 5th year, EMSI Rabat), built with TEMMAR Inass. The brief was a CMMS for industrial SMEs with an offline mobile app; we extended it with a lockout/tagout safety check, a live cost-of-stoppage counter, a workshop floor plan, an IoT simulator and an AI module, all in French and Arabic (RTL).",
      objectives: [
        "Turn reactive, paper-based maintenance into a measured and planned process.",
        "Let a technician finish a whole work order with no network, without ever losing an input.",
        "Compute MTBF, MTTR and availability from exact timestamps, and prove the formulas against a hand-computed reference set.",
        "Keep every critical business rule enforced by the database itself, not only by application code.",
      ],
      techChoices: [
        { name: "UUID v7 identifiers", reason: "Created on the phone while offline, collision-free and time-ordered, so a replayed operation is recognised instead of duplicated." },
        { name: "PostgreSQL constraints and partial unique indexes", reason: "A downtime cannot end before it starts, a request yields at most one work order, a preventive plan never has two open work orders, and stock can never go negative — even under concurrent writes." },
        { name: "Stock as a ledger of movements", reason: "The quantity on hand is always the sum of receipts, issues, returns and adjustments, which gives a full audit trail and a cost per work order and per machine." },
        { name: "Incremental sync with a trigger-maintained cursor", reason: "The cursor is the start of the oldest open transaction, so a long transaction that commits late is never missed; hard deletes leave tombstones." },
        { name: "Flutter with an encrypted SQLite database", reason: "The UI only reads and writes locally; each input and its queued operation are written in the same transaction." },
      ],
      timeline: [
        { milestone: "Foundations", duration: "Phases 0–2", description: "Monorepo, Docker Compose, CI, data model, JWT auth with 6 roles, equipment tree, documents and QR label sheets." },
        { milestone: "Core CMMS", duration: "Phases 3–5", description: "Requests and work orders as a state machine, operator portal with PIN login, preventive plans with an MQTT IoT simulator, threshold alerts, stock and purchasing." },
        { milestone: "Offline mobile", duration: "Phases 6–7", description: "Flutter technician app, operation queue, incremental sync, field-level merge and a manager page to resolve conflicts." },
        { milestone: "Steering and AI", duration: "Phases 8–10", description: "KPI dashboards, floor plan, Andon screen, PDF/Excel exports, failure-risk model, diagnostic copilot, final documentation." },
      ],
      challenges: [
        {
          title: "\"The most advanced status wins\" is wrong when the office goes backwards.",
          body: "If a manager reopens a finished work order and an offline phone later sends its old \"Done\", a naive rule silently undoes the manager's decision.",
          solution: "The server compares against the version the phone had read before the input: a backwards move made after that version turns the phone's transition into a conflict that the manager resolves, and the technician's inputs are kept.",
        },
        {
          title: "Parallel sending can reorder operations.",
          body: "Sending queues in parallel made a part issue arrive after the work order was closed, so the server refused it.",
          solution: "Two notions of group: the send group (everything about one work order, in order) and the blocking group (a refused part issue never blocks the report). Parallelism happens only across different work orders.",
        },
        {
          title: "Phone clocks are often wrong.",
          body: "Labour times and machine restart times come from the phone, so a skewed clock would distort MTTR and availability.",
          solution: "The app measures its offset against the server's Date header and corrects timestamps before sending; the server also bounds them.",
        },
      ],
      impact: [
        { metric: "0 data lost", description: "Two phones offline, 20 interleaved operations replayed twice: every time entry and photo present, no duplicate, exactly one conflict." },
        { metric: "957 tests", description: "249 API unit, 413 API integration (Testcontainers), 164 web, 20 end-to-end browser scenarios, 95 mobile, 1 Android emulator, 15 AI." },
        { metric: "100 ops < 10 s", description: "Offline queue sent over a simulated 4G latency in under 10 seconds." },
        { metric: "98.16 %", description: "Availability on the hand-computed reference set (5 failures, MTBF 141.35 h, MTTR 2.65 h), checked to the cent in tests." },
      ],
      learned: [
        { title: "Offline-first is a data-model decision, not a feature.", body: "Client-generated IDs, versions, soft deletes and an append-only history had to be in the schema from the first migration; adding them later would have meant rewriting every table." },
        { title: "Let the database refuse bad data.", body: "Check constraints and partial unique indexes caught race conditions that unit tests on the service layer never reproduced." },
        { title: "Write down every non-obvious decision.", body: "22 architecture decision records made it possible to explain each trade-off, and to hand the project over between tools and teammates without losing context." },
      ],
      testing: {
        strategy: "Integration tests on a real PostgreSQL in Docker for every business rule, end-to-end browser scenarios in French and Arabic, and a manual field checklist per phase.",
        types: ["Unit", "Integration (Testcontainers)", "End-to-end (Playwright)", "Mobile widget and sync tests", "Android emulator", "AI model tests"],
        tools: ["JUnit", "Testcontainers", "Vitest", "Playwright", "flutter_test", "pytest"],
        notes: "Field acceptance on two physical phones over 4G is still to be done before the defence.",
      },
    },
  },

];

/** Returns the project marked as featured. Falls back to first project. */
export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

/** Returns all projects except the featured one. */
export const catalogProjects = projects.filter((p) => !p.featured);

// ── Home page selections — order matches the CV and the GitHub profile ───────

const FEATURED_ORDER = ["industrial-vision-ai", "meowverse", "flowforge-etl", "big-data-multi-tenant"];

/** The four projects shown first, in the same order as the CV and GitHub README. */
export const featuredProjects: Project[] = FEATURED_ORDER
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));

const MORE_ORDER = ["tbiblmakina", "smart-rh", "orderhub", "mindtrace", "hijabshop", "handymath", "recrute-ai", "riad-lbanat", "novabank360", "kawaii-memory-game"];

/** Everything else, most relevant first. */
export const moreProjects: Project[] = [
  ...MORE_ORDER.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p)),
  ...projects.filter((p) => !FEATURED_ORDER.includes(p.id) && !MORE_ORDER.includes(p.id)),
];
