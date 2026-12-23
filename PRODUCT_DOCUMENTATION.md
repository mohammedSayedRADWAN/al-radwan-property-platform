# Dynamic Property Hub - Product Documentation & Strategy

## Version: 1.0.0 | Status: Production Ready
**Architect:** Antigravity (Senior Technical Writer & UX Strategist)

---

## 1. Platform Overview
**Dynamic Property Hub (DPH)** is a premier, high-performance real estate SaaS platform designed to bridge the gap between luxury property seekers and real estate professionals. Built with a focus on speed, aesthetics, and reliability, DPH provides a seamless end-to-end experience for property discovery, listing management, and lead generation.

### 1.1 Vision & Mission
To provide a "frictionless property search" experience using modern web technologies that prioritize visual excellence and data integrity.

### 1.2 Technology Stack
*   **Frontend:** React 18+ (Vite), TypeScript, Tailwind CSS.
*   **Backend & Infrastructure:** Supabase (Postgres, Auth, Edge Functions).
*   **State Management:** React Context API & React Query.
*   **Form Handling:** React Hook Form + Zod (Schema Validation).
*   **Internationalization:** i18next (Multi-language support).

---

## 2. User Roles & Permissions
DPH utilizes a Role-Based Access Control (RBAC) system managed via Supabase Row Level Security (RLS).

| Role | Permissions | Dashboard Access |
| :--- | :--- | :--- |
| **Guest** | Public browsing, basic search, view property details. | N/A |
| **Registered User** | Saved properties, inquiry history, profile management. | User Dashboard |
| **Agent / Manager** | List properties, manage own listings, lead tracking. | Agent Portal |
| **Administrator** | Full site control: User management, global listing approval, analytics. | Admin Command Center |

---

## 3. Core Features & Workflows

### 3.1 Property & Compound Discovery
**Purpose:** Empower users to find their dream home or investment with surgical precision.

*   **Key Components:**
    *   **Advanced Search Engine:** 30+ filter parameters (Location, Price Range, Property Type, Amenities, Size).
    *   **Compounds & Projects:** Dedicated pages for real estate developments, showcasing site plans and shared facilities.
    *   **Dynamic Map View:** Real-time Geo-spatial property clustering.
    *   **Keyword Extraction:** Search by proximity or specific "vibe" (e.g., "sea view", "penthouse").
*   **Workflow:**
    1.  User enters location or specific filters on `ListingsPage`.
    2.  System queries Supabase `properties` or `compounds` tables.
    3.  Results rendered via optimized cards with lazy-loaded images.
*   **Troubleshooting:** If no results appear, the system suggests broadening the search radius or clearing specific filters.

### 3.2 Listing Management
**Purpose:** Streamline the process of adding and updating properties for agents.

*   **Inputs:** High-res images, pricing details, Google Maps coordinates, property specifications.
*   **Outputs:** A curated SEO-ready property detail page.
*   **Governance:** Mandatory field validation via Zod ensures data accuracy and high-quality listings.

### 3.3 Messaging & Lead Generation
**Purpose:** Convert anonymous traffic into qualified leads.

*   **Floating WhatsApp Integration:** One-click direct communication with assigned agents.
*   **Inquiry Form:** Structured contact forms on every property page that log leads directly into the database.
*   **Email Notifications:** Automated alerts for new inquiries (configured via Supabase Edge Functions).

---

## 4. Onboarding Instructions

### 4.1 For New Users (Buyers/Sellers)
1.  **Register:** Navigate to `/signup`. Enter Full Name, Email, and Password.
2.  **Verify:** Check email for verification link (Supabase Auth).
3.  **Setup Profile:** Complete profile in the dashboard to enable "Saved Properties" and "Viewing Requests".

### 4.2 For Administrators
1.  **Access:** Login via `/admin-login`.
2.  **Dashboard:** Access analytics, approve pending listings, and manage user roles.
3.  **Data Integrity:** Regularly audit reports for duplicate or expired listings.

---

## 5. Technical Documentation (Backend & API)

### 5.1 Database Schema (Proposed/Existing)
*   **`profiles`**: Stores user metadata, roles, and avatar URLs.
*   **`properties`**: Core table for all real estate assets.
*   **`inquiries`**: Record of all user-to-agent interactions.
*   **`favorites`**: Join table for user-saved properties.

### 5.2 Row Level Security (RLS) Policies
*   **Public Access:** `SELECT` on `properties` where `status = 'published'`.
*   **Private Access:** `SELECT/UPDATE` on `profiles` where `id = auth.uid()`.
*   **Admin Access:** Bypass RLS via service role or specific `admin` role policies.

---

## 6. SEO, Performance & Accessibility

### 6.1 SEO Architecture
*   **Dynamic Metadata:** Every property page generates unique Meta Tags (Title, Description, OpenGraph) using `react-helmet-async`.
*   **SSR/Hydration:** Optimized for search engine crawlers.
*   **Semantic HTML5:** Proper use of `<article>`, `<section>`, and hierarchical heading structures.

### 6.2 Mobile Responsiveness
*   **Touch-Optimized:** Large touch targets for property galleries and filters.
*   **Responsive Grid:** Seamless transition from 1-column (Mobile) to 4-column (Desktop) layouts.

---

## 7. Security & Privacy
*   **JWT Authentication:** Secure session management via Supabase.
*   **Data Encryption:** All sensitive data is encrypted at rest within Supabase Postgres.
*   **Rate Limiting:** Protection against brute-force attacks on auth endpoints.

---

## 8. FAQ & Troubleshooting

**Q: Why can't I see my listing after creation?**
*   **A:** Listings often require "Admin Approval" before going public. Check your dashboard for listing status.

**Q: How do I reset my password?**
*   **A:** Use the "Forgot Password" link on the login page. An OTP or recovery link will be sent to your registered email.

**Q: Is my data safe with Dynamic Property Hub?**
*   **A:** We use banking-level encryption and Supabase's hardened security infrastructure to protect user information.

---
*Documentation crafted with precision for Dynamic Property Hub.*
