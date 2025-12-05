# Security Policy

## Supported Versions

We release patches for security vulnerabilities in the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

The Milofin team takes security bugs seriously. We appreciate your efforts to responsibly disclose your findings.

### How to Report a Security Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to: **security@milofin.com** (or your preferred contact method)

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

Please include the following information in your report:

- Type of issue (e.g., buffer overflow, SQL injection, cross-site scripting, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

This information will help us triage your report more quickly.

## Preferred Languages

We prefer all communications to be in English.

## Security Update Policy

When we receive a security bug report, we will:

1. Confirm the problem and determine the affected versions
2. Audit code to find any similar problems
3. Prepare fixes for all supported releases
4. Release new security fix versions as soon as possible

## Comments on this Policy

If you have suggestions on how this process could be improved, please submit a pull request.

## Disclosure Policy

We follow the principle of coordinated disclosure:

- Security issues are reported privately
- We work to understand and fix the issue
- We publicly disclose the vulnerability after a fix is available
- Credit is given to the reporter (unless they wish to remain anonymous)

## Bug Bounty Program

At this time, we do not have a paid bug bounty program. We are grateful for security researchers who report vulnerabilities to us responsibly.

## Security Best Practices for Contributors

When contributing to Milofin, please:

- Never commit sensitive data (passwords, API keys, tokens) to the repository
- Use environment variables for sensitive configuration
- Follow secure coding practices
- Keep dependencies up to date
- Review code for potential security issues before submitting PRs

## Known Security Gaps & Future Enhancements

We are aware of the following security considerations and are working to address them:

- Implementation of rate limiting for authentication endpoints
- Two-factor authentication (2FA)
- Session management and token expiration
- Input sanitization and validation
- CSRF protection
- SQL injection prevention

Thank you for helping keep Milofin and our users safe!
