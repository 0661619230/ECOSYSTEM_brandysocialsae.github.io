# Security policy

## Scope and ownership

This repository is maintained for the
[Brandysocialsae](https://github.com/brandysocialsae) account. It contains a
public website and an optional, separately hosted API. A hidden route or a
client-side check is not an authorization boundary; the API must authorize
protected data and actions on every request.

## Secrets and access

- Keep GitHub OAuth secrets, database credentials, and hosting credentials in
  deployment settings or ignored local environment files.
- Never commit credentials, private user data, or sensitive API responses.
- Use least-privilege access for repository, OAuth, database, and hosting
  accounts; revoke access that is no longer needed.
- Rotate a secret immediately if it may have been exposed.
- Use HTTPS for production API and database connections.
- Keep dependencies, authentication integrations, and database services
  updated.

## Authentication and sessions

GitHub access tokens must not be written to the database, browser storage,
logs, or source control. Configure production cookies with secure settings,
and ensure OAuth callback URLs, CORS origins, and frontend URLs match the
trusted deployment configuration. Protected profile data must only be
returned to authorized accounts.

## Music sharing and media

Music files and saved audio links remain in the visitor’s browser unless they
explicitly pair with a shared music room. Pairing uploads imported audio and
shares saved links with other clients that have the room code. Treat pairing
codes as secrets, share them only with trusted devices, and do not publish
private audio URLs or media without permission.

## Vulnerability reporting

Use GitHub's private vulnerability reporting for this repository when
available. Otherwise, contact
[@brandysocialsae](https://github.com/brandysocialsae) privately. Do not
publish unpatched vulnerability details, credentials, or personal information
in public issues or discussions. Include the affected file or endpoint, its
impact, and a minimal reproduction, with secrets and personal data removed.
