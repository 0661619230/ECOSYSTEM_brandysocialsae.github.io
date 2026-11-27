# Security policy

This starter copy contains a public website and an optional API. The website is
public; a hidden route or client-side check is not an authorization boundary.
Protected data and actions must be authorized by the API on every request.

## Secrets and infrastructure

GitHub OAuth client secrets, database credentials, and API-host credentials
must remain in deployment settings or ignored local environment files.

- Never commit secrets, real credentials, or private user data.
- Rotate a secret immediately if it may have been exposed.
- Restrict production database access to the API service.
- Use HTTPS for production API and database connections.
- Keep dependencies and OAuth/database integrations updated.

## Authentication and sessions

GitHub access tokens must not be written to the database, browser storage,
logs, or source control. Production cookies must use secure settings, and
OAuth callback URLs, CORS origins, and frontend URLs must match the trusted
deployment configuration.

## Vulnerability reporting

Use GitHub's private vulnerability reporting for this repository when it is
available. Do not publish unpatched vulnerability details, credentials, or
personal information in public issues or discussions.

Review changes to authentication, authorization, secrets, cookies, CORS,
database access, and account ownership before deploying them.
