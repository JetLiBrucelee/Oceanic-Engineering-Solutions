---
name: Admin panel architecture
description: How the password-protected admin panel works — auth, storage, and settings flow.
---

## Auth
- Session-based via `express-session`; secret from `SESSION_SECRET` Replit secret.
- Credentials (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) stored as Replit env vars.
- `requireAdminAuth` middleware checks `req.session.adminLoggedIn === true`.
- Routes: `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/me`.

## Settings storage
- DB table: `site_settings` (key TEXT primary key, value TEXT, updatedAt).
- Keys: `ceo_name`, `ceo_image`, `address_ny`, `address_ak`, `phone`.
- `null` values stored as the sentinel string `"__null__"` (DB has no null in TEXT PK rows).
- Defaults live in `getAllSettings()` in `artifacts/api-server/src/routes/admin.ts`.

## CEO image upload flow
1. Frontend POSTs `{name, size, contentType}` to `/api/storage/uploads/request-url`.
2. Gets back `{uploadURL, objectPath}`.
3. PUTs file directly to presigned GCS URL.
4. Saves `objectPath` (e.g. `/objects/uploads/…`) as `ceo_image` setting.
5. Display URL: `/api/storage${objectPath}`.

## Public settings
- `GET /api/settings` — no auth required; returns current settings with defaults.
- Frontend hook: `useSiteSettings` wraps generated `useGetSiteSettings` (staleTime 10s).
- Components using settings: `Team.tsx`, `CareersPage.tsx`, `Footer.tsx`, `Contact.tsx`.

**Why:** Key/value table allows arbitrary new settings without schema migrations; default values in code avoid null-handling complexity in components.
