# Security policy

## Scope

This repository is maintained for the
[Brandysocialsae](https://github.com/brandysocialsae) account. It contains a
public website and a separately hosted API. The API provides GitHub OAuth
sign-in, profile records, hashed session tokens, and an aggregate profile-link
click counter. It does not store GitHub OAuth access tokens. MongoDB is the
default database provider; PostgreSQL is also supported.

The website is public. A website route, hidden file, or client-side check is
not an authorization boundary. Protected data and actions must be authorized
by the API on every request.

## Account and repository ownership

- The repository owner is responsible for approving maintainers and OAuth
  application access.
- The current API does not enforce a GitHub-login allowlist; any GitHub account
  can complete sign-in. Do not treat OAuth sign-in alone as owner approval or
  use it as an owner-only access gate.
- Before adding owner-only data or actions, implement a server-side,
  fail-closed allowlist and verify it on every relevant API request.
- OAuth, database administrator, repository, and API-host access should use
  least privilege and be limited to owner-approved maintainers.
- Do not infer approval from public profile data, repository access, or
  possession of a valid GitHub account.

## Authentication and sessions

GitHub OAuth requests the `read:user` scope. GitHub access tokens must not be
written to the database, browser storage, logs, or source control.

The API stores the GitHub account ID, username, available profile name and
email, avatar URL, and profile URL. Session tokens are random values; only a
SHA-256 hash is persisted in the database. The browser receives the opaque
session token in an HTTP-only cookie.

Production session cookies must use `HttpOnly`, `Secure`, and appropriate
`SameSite` settings. The current API uses `SameSite=None` with `Secure` for an
HTTPS frontend and `SameSite=Lax` for local HTTP development. Production
frontend URLs, OAuth callback URLs, CORS origins, and API endpoints must use
HTTPS and match the trusted deployment configuration.

## Secrets and infrastructure

GitHub OAuth client secrets, database credentials, and API-host credentials
must remain in deployment settings or ignored local environment files.

- Never commit credentials, private user data, or sensitive API responses.
- Never put secrets in frontend variables, public repository files, or logs.
- Rotate a secret immediately if it may have been exposed.
- Restrict production database access to the API service.
- Use HTTPS for production API and database connections.
- Configure `ALLOWED_ORIGINS` with the exact trusted frontend origins.
- Keep dependencies, authentication integrations, and database services
  updated.

## Browser storage and music sharing

Visitor-added music files and saved audio links stay in the browser unless the
visitor explicitly pairs with a shared music room. Pairing uploads imported
audio to the shared music service and shares saved links with clients using
that room. Anyone with a pairing code can listen to or remove shared tracks.
Treat codes as access credentials and share them only with trusted devices.
Disconnecting a browser removes its local pairing; do not assume it revokes
access for other code holders. Do not use shared rooms for sensitive media or
publish private audio URLs without permission.

## Vulnerability reporting

Do not publish unpatched vulnerability details in a public issue, pull request,
or discussion. Use GitHub private vulnerability reporting for this repository
when available. Otherwise, contact the repository owner privately through
[@brandysocialsae](https://github.com/brandysocialsae).

Include the affected file or endpoint, its impact, and a minimal reproduction.
Remove credentials, personal information, private links, and user data from
reports.

## Security review process

For changes that affect authentication, authorization, secrets, cookies, CORS,
database access, or music sharing:

1. Review the API, environment template, deployment configuration, and this
   policy together.
2. Verify account restrictions server-side before describing any feature as
   owner-only.
3. Verify production HTTPS, cookie settings, and trusted CORS origins.
4. Verify secrets are absent from source and logs.
5. Test OAuth state validation, session expiry and logout, and authorization
   boundaries.
6. Review music-room pairing and sharing-code access when those flows change.

This policy describes the current repository and connected services; it does
not grant authorization to access accounts, infrastructure, or user data.
