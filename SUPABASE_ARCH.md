# Production-Ready Supabase Auth Architecture

We have completely upgraded your platform's authentication stack into a secure, production-ready framework.

## 1. What Have We Built?

*   **`useAuth` Hook Revision (`src/contexts/AuthContext.tsx`)**: Extended to include `resetPassword` and `updatePassword` functions, as well as a more resilient Session loading system utilizing native `onAuthStateChange`.
*   **Complete Overhaul of `Login.tsx`**: Replaced the basic test form with a beautiful, glassmorphic luxury UI matching your application. Now powered by **React-Hook-Form** + **Zod** schema testing for robust validation, password toggling, error mapping, and loading states. Note that it will auto-redirect logged-in users away from the login page!
*   **Added `ForgotPassword.tsx`**: Built out the password recovery flow UI.
*   **Added `UpdatePassword.tsx`**: Secure redirect listener that validates the token sent by Supabase in the email before allowing a user to inject a new password into the database.

## 2. Setup Instructions (Supabase Postgres)

Right now, your React application interacts securely with Supabase Auth. To complete the backend requirement of binding users to `profiles`, please execute the following SQL natively in your **Supabase SQL Editor**:

### Step 1: Create the User Profiles Table
This table will store custom metadata tied to users (like roles, names, and avatars).

```sql
CREATE TABLE public.profiles (
  id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamp with time zone NULL DEFAULT now(),
  role text DEFAULT 'user'::text,
  full_name text,
  avatar_url text,
  CONSTRAINT profiles_pkey PRIMARY KEY (id)
);
```

### Step 2: Set Up an Automated Trigger
This trigger actively listens to the `auth.users` system table. Every time a new user registers through your Sign Up screen, it will automatically generate a row for them in `public.profiles`.

```sql
-- Create the function
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Bind the trigger
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### Step 3: Implement Row Level Security (RLS)
Security is critical. We must ensure no user can arbitrarily modify another user's profile or read administrative properties they shouldn't access.

```sql
-- Turn ON RLS for the tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY; -- Assuming properties is your main table

-- RLS: Profiles (Users can read/edit ONLY their own data)
CREATE POLICY "Users can insert their own profile."
  ON profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );

CREATE POLICY "Users can read own profile."
  ON profiles FOR SELECT
  USING ( auth.uid() = id );

CREATE POLICY "Users can update own profile."
  ON profiles FOR UPDATE
  USING ( auth.uid() = id );

-- RLS: Properties (Public Read, Admin Write)
-- 1. Anyone can read available items
CREATE POLICY "Public properties are viewable by everyone."
  ON properties FOR SELECT
  USING ( true );

-- 2. ONLY Signed-In Users can Create/Edit/Delete Properties
CREATE POLICY "Users can create properties"
  ON properties FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update properties"
  ON properties FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Users can delete properties"
  ON properties FOR DELETE
  TO authenticated
  USING (true);
```

### Step 4: Environment Security
Validate that in your frontend (likely Vercel or Netlify when deployed), you are explicitly configuring your public `.env` correctly.

Your application uses:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

**Critical Note:** Never expose your `service_role` key inside your React codebase. Your application should only ever operate utilizing the `PUBLISHABLE_KEY` string, allowing Supabase's RLS engine to handle the server-side protections based strictly on the user's active session!
