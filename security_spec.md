# Security Specification — Shatak Garg Healthcare Management Portfolio

## 1. Data Invariants

1. **Public Portfolio Readability vs. Admin-Only Mutation**: Public visitors may read published portfolio collections (`portfolio_settings/main`, `education`, `internship_departments`, `projects`, `certifications`, `achievements`, `interests`), but MUST NEVER create, update, or delete any portfolio content.
2. **Verified Bootstrapped Admin Identity**: Administrative access is strictly gated by `request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'shatakgarg@gmail.com'`. Unverified emails, spoofed unverified claims, or any other signed-in Google account MUST be denied.
3. **Contact Submission PII Isolation**: Visitor contact inquiries in `/contact_submissions/{submissionId}` contain PII (`name`, `email`, `message`). Public visitors may ONLY `create` a strictly validated submission with `status == 'new'` and `createdAt == request.time`. Public visitors and non-admin signed-in users MUST NEVER `get`, `list`, `update`, or `delete` any document in `/contact_submissions`.
4. **No Shadow Fields & Bounded Volumes**: Every write enforces `keys().hasAll(...)` and `keys().hasOnly(...)` plus explicit `.size()` ceilings on all strings and lists to prevent schema pollution and Denial-of-Wallet attacks.
5. **Path Variable Hardening**: Every single-document target (`get`, `create`, `update`, `delete`) validates document IDs via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
6. **Temporal Integrity & Immutability**: `createdAt` on contact submissions MUST equal `request.time` and remain immutable on admin status updates. `updatedAt` on portfolio collections MUST equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path | Malicious Payload / Operation | Expected Result |
|---|---|---|---|---|
| 1 | Unauthenticated Portfolio Defacement | `/projects/case-1` | `update` with modified `title` as anonymous user | `PERMISSION_DENIED` |
| 2 | Non-Admin Signed-In Mutation | `/portfolio_settings/main` | `update` signed in as `attacker@gmail.com` (`email_verified: true`) | `PERMISSION_DENIED` |
| 3 | Unverified Admin Email Spoof | `/projects/case-1` | `create` with `email: 'shatakgarg@gmail.com'`, `email_verified: false` | `PERMISSION_DENIED` |
| 4 | Contact PII Scraping (`list`) | `/contact_submissions` | `list` query as anonymous or non-admin signed-in user | `PERMISSION_DENIED` |
| 5 | Contact PII Targeted Read (`get`) | `/contact_submissions/sub-1` | `get` as anonymous or non-admin signed-in user | `PERMISSION_DENIED` |
| 6 | Contact Shadow Field Injection | `/contact_submissions/sub-2` | `create` with extra ghost key `isAdmin: true` | `PERMISSION_DENIED` |
| 7 | Contact Status Forgery on Create | `/contact_submissions/sub-3` | `create` with `status: 'replied'` instead of `'new'` | `PERMISSION_DENIED` |
| 8 | Client Timestamp Spoofing | `/contact_submissions/sub-4` | `create` with backdated client timestamp `createdAt != request.time` | `PERMISSION_DENIED` |
| 9 | Resource Exhaustion (Oversized String) | `/contact_submissions/sub-5` | `create` with `message` > 3000 characters | `PERMISSION_DENIED` |
| 10 | ID Poisoning | `/contact_submissions/../../evil` or 200-char ID | `create` with invalid document ID format | `PERMISSION_DENIED` |
| 11 | Value Poisoning on Admin Update | `/contact_submissions/sub-1` | Admin `update` setting `status: 'invalid_state'` or changing `email` | `PERMISSION_DENIED` |
| 12 | Unbounded List Injection | `/projects/case-2` | Admin `create` with `skills` array exceeding 15 items or non-string first element | `PERMISSION_DENIED` |
