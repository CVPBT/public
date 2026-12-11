# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| `main` | ✅ |
| Older branches and tags | ❌ |

Only the latest commit on `main` is supported. The authenticated product is a separate repository/service and is out of scope here.

## Reporting a vulnerability

Please **do not** report security vulnerabilities in public issues, discussions or pull requests.

Use one of the following private channels:

1. **GitHub private vulnerability reporting** — [Report a vulnerability](https://github.com/CVPBT/public/security/advisories/new) (preferred).
2. **Email** — [help@capcapacity.tech](mailto:help@capcapacity.tech?subject=Security%20report) with the subject `Security report`.

Include as much detail as you can:

- affected URL, route or file;
- steps to reproduce;
- impact and any proof of concept;
- browser/OS, if relevant.

## What to expect

- We aim to acknowledge reports within **5 business days**.
- We will keep you informed while we investigate and fix the issue.
- We will credit you in the advisory if you wish.
- Please give us reasonable time to fix the issue before any public disclosure.

## Scope

In scope:

- this repository and the public site at `https://www.capcapacity.tech`;
- redirect handling and locale routing;
- security headers and client-side behaviour.

Out of scope:

- the authenticated app at `app.capcapacity.tech` (report it through its own repository/process);
- third-party services and infrastructure not controlled by CapCapacity;
- denial-of-service, spam, social engineering and physical attacks.

## Safe harbour

We will not pursue legal action against researchers who act in good faith, avoid privacy violations and data destruction, and follow this policy.
