# Qualitative Risk Assessment Plan — PulseVault IMS

## 1. Purpose & Context

This Qualitative Risk Assessment Plan identifies, evaluates, and prioritizes
information security risks within **PulseVault IMS (Inventory & Employee Management System)**
prior to and following deployment on Render (`https://staff-vault-system.onrender.com`).

Because the system stores and processes Sensitive Personal Information (SPI)—such as
employee names, email addresses, and phone numbers—alongside user access roles,
this plan ensures technical controls align with actual threat likelihood and impact.

### 5×5 Likelihood–Impact Rating Scale
- **Risk Score:** `Likelihood (1–5) × Impact (1–5) = 1–25`
- **Action Thresholds:**
  - **Low (1–4):** Accept or monitor during routine maintenance.
  - **Medium (5–9):** Remediate within standard development cycle (60–90 days).
  - **High (10–15):** Prioritize remediation within 30 days; enforce strong controls.
  - **Critical (16–25):** Immediate remediation required before production use.

---

## 2. Asset Identification

1. **`public."ems-employees"` Table (Database)**
   - Core repository storing employee identity and role records (`f_name`, `m_name`,
     `l_name`, `ext_name`, `email`, `phone`, `department`, `position`).

2. **Employee `phone` & `email` Fields (SPI)**
   - Sensitive personal contact data subject to privacy rules and unauthorized access.

3. **`public."ems-users"` Table & Role Flags (`is_admin`)**
   - Governs administrative privileges and access boundaries across the system.

4. **Authentication & Protected Routes**
   - Controls session state across `/login`, `/dashboard`, `/employees`, and `/users`,
     including SPA fallback routing (`/*` → `/index.html`) on Render.

5. **Supabase REST API, Project Lifecycle & Client Config**
   - Project `mchzsllmznybyfswjsvx`, transport headers, and environment variables
     (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SUPABASE_PUBLISHABLE_KEY`,
     `VITE_ENCRYPTION_KEY`) connecting the frontend to Supabase.

---

## 3. Threat, Vulnerability & 5×5 Risk Scoring Matrix

| Asset & Threat Scenario | Vulnerability | Likelihood (1–5) | Impact (1–5) | Score (L × I) | Rating & Action | Implemented Control & Justification |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **`ems-employees` (`phone`):** Unauthorized DB read or leak exposes phone numbers in plaintext. | Client-side XOR/Base64 is reversible obfuscation and falls back to a static key if unset. | 3 (Possible) | 4 (Major) | **12** | **High** — Fix within 30 days | **Client-side encryption (`VITE_ENCRYPTION_KEY`)** encrypts `phone` before `INSERT`/`UPDATE`; rotate Render key and plan server-side `pgcrypto`/Edge Function crypto. |
| **`ems-employees` (`email` & `phone`):** Non-admin staff view or harvest employee contact details. | Missing column-level UI/role filtering on `/employees`. | 4 (Likely) | 3 (Moderate) | **12** | **High** — Fix within 30 days | **Role-Based Access Control (RBAC)** hides/restricts actions for non-admin users; add column-level masking for standard accounts. |
| **`ems-users` & `/users` Route:** Non-admin user visits `/users` directly or calls REST to mutate accounts. | Permissive authenticated RLS policies (`using (true)`) and UI-only admin gating. | 3 (Possible) | 5 (Catastrophic) | **15** | **High** — Fix within 30 days | **Route-level RBAC guard** gates `/users` UI controls; tighten `ems-users` and `ems-employees` RLS write policies to `is_admin = true`. |
| **Auth & Protected Routes:** Unauthenticated user opens `/dashboard`, `/employees`, or `/users`, or reloads a deep link. | Missing session guard or missing Render SPA rewrite rule. | 4 (Likely) | 4 (Major) | **16** | **Critical** — Immediate fix | **Authenticated Session Guard** redirects guests to `/login`; configure Render rewrite `/*` → `/index.html` (`200`). |
| **Employee Add/Edit Form:** Malformed emails, bad phone formats, or empty fields corrupt records. | Missing client-side validation before database submission. | 4 (Likely) | 2 (Minor) | **8** | **Medium** — Standard cycle | **Structured Form Validation** checks required fields, email format, and phone format with inline feedback. |
| **Supabase API, Secrets & Project State:** Exposed credentials or paused project breaks live traffic. | Committing `.env`/demo creds or free-tier inactivity pausing. | 2 (Unlikely) | 5 (Catastrophic) | **10** | **High** — Fix within 30 days | **`.gitignore` + Render env vars** isolate keys; verify Supabase project is active before demos and rotate test passwords. |

---

## 4. Justification & Defense Summary

### 1. Why This Plan Was Created
- Even small-scale employee and inventory systems handle high-value personal data (`email` and `phone`) and role assignments.
- Using a 5×5 matrix prevents ad-hoc security choices and focuses effort on the highest risks first.

### 2. Scoring Rationale
- **Authentication bypass & deep-link failures (Score 16 — Critical)** and **Unauthorized `/users` mutation (Score 15 — High)** top the register because privilege escalation or broken routing compromises access governance.
- **Plaintext `phone` exposure (Score 12 — High)** and **Non-admin SPI visibility (Score 12 — High)** carry Major/Moderate impact due to privacy, phishing, and client-side XOR key-fallback limitations.
- **Input validation (Score 8 — Medium)** sits lower in impact because Supabase parameterized queries mitigate classic SQL injection, leaving data hygiene as the primary concern.

### 3. Prioritization & Control Defense
- Controls were prioritized by risk score:
  1. Enforce session guards, Render SPA rewrites, and server-side RLS admin checks (**Critical / High**).
  2. Strengthen `VITE_ENCRYPTION_KEY` management and scope SPI visibility (**High**).
  3. Maintain client-side form validation for clean records (**Medium**).