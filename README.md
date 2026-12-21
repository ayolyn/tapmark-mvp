# Product Identity MVP

A starter foundation for a multi-tenant product identity platform. The product name is intentionally undecided. The visual direction is premium editorial for the public site and a practical modern SaaS workspace.

## MVP workflow

1. A user creates an account.
2. A database trigger creates a starter brand workspace and owner membership.
3. The brand adds a product (for example `AYO-001`).
4. The brand generates a high-entropy NFC URL and assigns it to that product.
5. The product is published and a customer can open `/p/{token}`.
6. The public lookup returns minimal product information and records a verification event.
7. The URL can be written to an NTAG215 card with NFC Tools.

**Important security limitation:** NTAG215 is a standard NFC tag. This MVP can confirm that a URL is registered in the product database; it cannot prove that the physical item is genuine because the URL can be copied to another compatible tag. Do not market this as cryptographic anti-counterfeit authentication. A later secure-NFC release needs compatible hardware (for example NTAG424 DNA), secure key provisioning and server-side cryptographic validation.

## Stack

- Next.js App Router + React + TypeScript
- Supabase Auth + PostgreSQL + Row Level Security
- Custom CSS design system (no paid UI kit)
- Vercel-compatible deployment

## Local setup

Requirements: Node.js 20.9+ and an accessible Supabase project.

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL, anon key and local site URL.
3. Apply `supabase/migrations/0001_initial.sql` in the Supabase SQL Editor (or use the Supabase CLI).
4. Install dependencies: `npm install`.
5. Start the app: `npm run dev`.
6. Open `http://localhost:3000`, create an account, then add a product.
7. Open NFC tags, generate a tag URL, copy it immediately, and write it to the NTAG215 card using NFC Tools.

Supabase Auth email confirmation settings affect whether a newly created account can sign in immediately. Configure the local redirect URL in Supabase Auth settings.

## Routes

- `/` marketing landing page
- `/login` sign in and account creation
- `/auth/confirm` email confirmation callback
- `/dashboard` brand workspace overview
- `/dashboard/products` product registry
- `/dashboard/tags` NFC tag generation and inventory
- `/p/[token]` public product registry page (noindex by default)
- `/robots.txt` and `/sitemap.xml` basic SEO endpoints

## Security design in this starter

- Raw public tag tokens are generated using 256 bits of cryptographic randomness.
- Only SHA-256 token hashes are stored in `nfc_tags`.
- Public lookup uses a narrowly scoped database function and returns limited fields.
- Tenant-owned tables use Row Level Security and organization membership checks.
- Supabase service-role keys are not used in the browser.
- Product creation and tag generation run on the server and validate input.

## Before production

This is a development foundation, not a completed security-audited SaaS. Before handling paying brands or making authentication claims:

- Add automated tests for tenant isolation, authentication, tag lifecycle and public lookup.
- Add MFA enforcement for platform administrators and account recovery protections.
- Add rate limiting / bot protection to public verification and authentication routes.
- Add a reviewed CSP, security headers, dependency scanning and secret scanning.
- Add audit logs for tag creation, assignment, revocation, product edits and staff actions.
- Add a secure admin role model and admin portal.
- Add backup/restore testing and operational monitoring.
- Review the SQL security-definer functions and RLS policies with a database security specialist.
- Add privacy notices and retention controls for scan events. This starter deliberately avoids storing precise location, IP address or device fingerprints.
- Implement secure NFC cryptographic validation separately before offering secure authenticity checks.

## Notes

- The starter workspace name is derived from the signup email and can be replaced with a proper onboarding flow.
- The first version intentionally omits payments, subscriptions, customer ownership registration, warranties, supplier portal and advanced analytics.
- The `NTAG215` selection in the tag form is metadata supplied by the operator; it does not electronically inspect the chip. Verify the actual chip model before recording it.
