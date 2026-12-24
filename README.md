# Al-Radwan Real Estate

A bilingual (Arabic and English) real-estate platform where visitors browse, search and filter properties, and admins manage listings from a protected dashboard.

**[Live Demo](https://tark0realstate.lovable.app)**

## Features

**For visitors**
- Property listings with search, sorting and filters for type, price, bedrooms, bathrooms, sale type and status
- Property pages with an image gallery, and compound pages that list the units inside each compound
- Arabic and English interface with right-to-left support
- WhatsApp buttons that open a chat about a property
- Responsive layout for mobile and desktop

**For admins**
- Login with Supabase Auth and a protected dashboard
- Add, edit and delete properties through validated forms
- Image and video uploads to Supabase Storage
- Listings that refresh in real time when the data changes

## Tech Stack

| Area | Tools |
| --- | --- |
| Front-end | React 18, TypeScript, Vite, React Router |
| UI | Tailwind CSS, shadcn/ui, Framer Motion |
| Data and forms | TanStack Query, React Hook Form, Zod |
| Localization | i18next, react-i18next |
| Back-end | Supabase (PostgreSQL, Auth, Storage, Realtime) |
| Testing | Vitest, React Testing Library |

## Security

- Row Level Security: everyone can read properties, only admins can add, edit or delete them.
- Owner contact details live in a separate table that only admins can read.
- Only admins can upload files to storage.

## Getting Started

You need Node.js 18 or later and a Supabase project.

```sh
git clone https://github.com/mohammedSayedRADWAN/al-radwan-property-platform.git
cd al-radwan-property-platform
npm install
cp .env.example .env
npm run dev
```

Fill in `.env` with the values from your Supabase project settings:

```
VITE_SUPABASE_PROJECT_ID=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_URL=
```

The database schema is in [`supabase/`](supabase).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run the tests |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  components/     UI components, forms and page sections
  contexts/       Authentication context
  hooks/          Data hooks for properties and compounds
  i18n/           Arabic and English translations
  integrations/   Supabase client and generated types
  pages/          Application pages
  services/       Compound queries and file uploads
  utils/          Formatters and validators
supabase/         Migrations, schema and seed data
```

## Author

**Mohamed Sayed**: [GitHub](https://github.com/mohammedSayedRADWAN) | [LinkedIn](https://www.linkedin.com/in/mohamed-sayed-radwan/)
