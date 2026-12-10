---
trigger: model_decision
description: Apply when touching auth, sessions, tokens, file uploads, user input, headers, CORS, secrets, payments, RLS policies, or any externally exposed endpoint
---
# Security baseline (OWASP-aligned)
**Identity**: use a vetted provider (Supabase Auth/Clerk/Auth0); never roll own crypto. Hash passwords with argon2id/bcrypt/scrypt (never MD5/SHA family alone). Short-lived access tokens (5–15 min) + rotating refresh tokens with **reuse detection** (if a previously used refresh token is replayed, revoke the entire token family); HttpOnly, Secure, SameSite cookies; lockout/backoff after repeated failures; MFA for admins.
**JWT & JWKS**: pin asymmetric algorithms (`RS256`/`ES256`) server-side (never trust `alg` from header); validate `exp`/`nbf`/`iat`/`aud`/`iss`; cache JWKS locally with single forced refresh on unrecognized `kid` (rate-limit refreshes against DoS); keep payload small with zero secrets.
**OAuth/OIDC**: authorization code + PKCE; verify `state`; exact-match `redirect_uri`; least-privilege scopes; no implicit flow.
**AuthZ**: deny by default; enforce on the server per request and per object (prevent IDOR/BOLA); RLS enabled on every Supabase table with explicit policies; role checks never from client-supplied fields; prefer UUIDs over sequential ids in URLs.
**Input/Output**: validate and normalize at the boundary (Zod); parameterized queries only; encode output (XSS defense); validate `Content-Type`; limit body size and upload type/size; scan or isolate uploads (signed URLs, separate bucket/CDN).
**SSRF (OWASP API7)**: never fetch arbitrary user-supplied URLs from backend servers; route outbound fetches through an isolated egress proxy with strict domain/IP allowlists and network firewall blocks for RFC 1918 private subnets, loopback, and cloud metadata IPs (`169.254.169.254`).
**Webhooks**: verify `HMAC-SHA256` against the raw unparsed byte body using `crypto.timingSafeEqual`; enforce a signed timestamp window ($\pm 5$ min) + Redis nonce/event-ID deduplication to stop replay attacks.
**Browser & Edge hardening**: HTTPS (TLS 1.3) + HSTS; CSP (start strict, `default-src 'self'`); `X-Content-Type-Options: nosniff`; frame-ancestors/`X-Frame-Options`; Referrer-Policy; CORS allow-list (never `*` with credentials or blind `Origin` reflection); CSRF protection (`SameSite` + Synchronizer Token for cookie auth); remove `x-powered-by`; front public origins with WAF + CDN L7 DDoS protection.
**Data & Secrets**: return only needed fields; encrypt sensitive data at rest (KMS/AES-256) and in transit; inject runtime secrets via Vault / Secrets Manager (never `.env` files in images/git); never log secrets/PII; redact in error trackers.
**Abuse**: rate limit per IP + per user + per route (stricter on login/OTP/reset); bot protection (Arcjet/Turnstile); throttle expensive endpoints.
**Supply chain**: lockfile committed; automated dependency audit (Dependabot/Renovate + SBOM CycloneDX/SPDX); pin GitHub Actions to full commit SHAs; CI secret scanning (TruffleHog/Gitleaks); least-privilege OIDC/CI tokens.
**Ops**: debug off in prod; directory listing off; private APIs allow-listed; audit log for admin/finance actions; alerts on auth anomalies; tested rollback.
**Fail closed**: on auth/validation uncertainty, deny.
For deep review use the `api-security-audit` skill or `/security-audit`.
