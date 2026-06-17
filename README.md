# CMO Imports & Exports Portal

A high-fidelity, dynamic web application and admin portal designed for **CMO Imports & Exports** to manage cargo tracking, logistics catalogs, client quotes, and team profiles. Built with **Next.js**, **Tailwind CSS**, and **Supabase**.

---

## 🌟 Key Features

* **Dynamic Cargo Catalog**: Separate real-time catalogs for Import and Export goods with full specifications, responsive image galleries, and filterable components.
* **Supabase Integration**: Live database connection managing:
  * Products (Imports / Exports catalog listings)
  * Team Board Members (About page organization structure)
  * Real-time Quote requests & contact form submissions
* **Secure Admin Control Panel**: Includes authentication (`@supabase/ssr`) with complete CRUD operations:
  * Add, edit, and delete products and team members.
  * Live site settings management (contact numbers, emails, stats, operating hours).
  * Direct image upload integration via **Supabase Storage**.
* **Modern UI/UX**: Premium aesthetic featuring responsive layouts, micro-interactions, and GSAP animations.

---

## 🛠️ Architecture & Tech Stack

* **Frontend Framework**: Next.js 14 (App Router)
* **Styling**: Tailwind CSS
* **Database & Auth**: Supabase (Postgres, GoTrue Auth, Storage Buckets)
* **Animations**: GSAP (GreenSock Animation Platform)

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed.

### 2. Installation
Clone this repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and specify your Supabase keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the portal locally.

---

## 📦 Deployment & Build
To build the application for production:
```bash
npm run build
npm start
```
