# Supabase Setup

## 1. Create Project
- Go to supabase.com, create project
- Copy Project URL, anon key, service_role key from Settings > API

## 2. Run Migrations
- Open SQL Editor
- Execute `supabase/migrations/20260101000000_init_schema.sql`
- Execute `supabase/migrations/20260101000001_rls_policies.sql`
- Execute `supabase/migrations/20260101000002_storage_bucket.sql`

## 3. Create Admin User
- Authentication > Users > Add User
- Email: admin@yourdomain.com, Password: strong-password
- Copy the user UUID
- SQL Editor: `INSERT INTO profiles (id, email, role) VALUES ('<uuid>', 'admin@yourdomain.com', 'admin');`

## 4. Disable Public Signup
- Authentication > Providers > Email
- Toggle "Enable Signup" OFF
- Save

## 5. Environment Variables
Copy `.env.example` to `.env.local`, fill actual values.

## 6. Access Rules
- Public (anon): SELECT only on published projects + public tables
- Admin (authenticated + profiles.role='admin'): full CRUD on all tables
- Non-admin authenticated: SELECT only (no write)

## 7. Storage
- Bucket `portfolio-media` is public-read
- Admin can upload/delete via authenticated session
- File path convention: `projects/{project_id}/{filename}`