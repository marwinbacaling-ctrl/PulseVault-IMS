# PulseVault IMS — Inventory & Employee Management System

An industrial console application built with **React**, **TypeScript**, **Vite**, **Chakra UI v3**, **React Router DOM**, and **Supabase**, featuring role-based access control (RBAC), field-level phone encryption, Row Level Security (RLS), and client-side form validation.

## Live Deployment

- Service Type: Static Site (`PulseVault-IMS`)
- Service ID: `srv-dcjsbslbedkc738nmr7g`
- Repository: `marwinbacaling-ctrl/PulseVault-IMS` (`main` @ `5ea5079`, Live)
- Live URL: https://pulsevault-ims.onrender.com
- Risk Assessment Plan: See [`RISK_ASSESSMENT.md`](./RISK_ASSESSMENT.md)

## System Accounts

- **Admin**
  - Email: `pulsevault.admin@gmail.com`
  - Password: `PulseVault123!`
- **Standard Staff**
  - Email: `pulsevault.emp@gmail.com`
  - Password: `Employee123!`[cite: 10]

## Key Features

- **Dark Industrial UI:** Slate & steel-blue console (`#020617` canvas, `#0F172A` surfaces, `#2563EB` / `#60A5FA` accents) across Login, Header, Dashboard, Employees, and Users.
- **Role-Based Access Control (RBAC):** Evaluates `is_admin` from `public."ems-users"` to gate create, edit, and delete controls.
- **Field-Level Phone Protection:** Encrypts employee phone numbers before storage and validates names, emails, and contact formats on submit.
- **Supabase REST + Auth Integration:** Uses `VITE_SUPABASE_URL` with `VITE_SUPABASE_ANON_KEY` (and `VITE_SUPABASE_PUBLISHABLE_KEY` fallback) against `public."ems-users"` and `public."ems-employees"`.

## Architecture & Project Structure

```text
src/
├── components/
│   ├── dialogs/          # EmployeeFormDialog, UserFormDialog
│   ├── Employees/        # EmployeeTable
│   └── Users/            # UserTable
├── hooks/                # useEmployees, useUsers
├── pages/
│   └── Protected/        # Dashboard, Employees, Users
├── types/                # employee.ts, user.ts
└── utils/                # supabaseRest.ts
```

## Environment Variables

Configure these in `.env.local` for local development and in **Render → Environment** before deploying:

```env
VITE_SUPABASE_URL=[https://mchzsllmznybyfswjsvx.supabase.co](https://mchzsllmznybyfswjsvx.supabase.co)
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
VITE_ENCRYPTION_KEY=replace-with-a-strong-random-secret
```

## Local Setup & Verification

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the table, seed, and RLS SQL script in the Supabase SQL Editor (`ems-users` and `ems-employees`).
3. Confirm your Supabase project is active (paused free-tier projects must be resumed before testing).
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Render Deployment

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **SPA Rewrite Rule:** Add `/*` → `/index.html` (Rewrite, `200`) so direct loads and reloads on `/dashboard`, `/employees`, and `/users` work.