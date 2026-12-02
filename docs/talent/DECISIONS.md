# MindCompass - Decisions

| ID | Decision | Reason / follow-up |
|---|---|---|
| D-001 | Preserve the existing Django/React stack, SQLite database, and deployment topology. | The project prompt locks this stack and requires additive migrations. |
| D-002 | Treat all thirteen role families explicitly listed in the prompt as the initial catalog. | The prompt states 12 families but enumerates thirteen; retain every named family pending owner review. |
| D-003 | Use the repository's Django Admin for the owner-only candidate reports and interview workflow. | It already lives under `/nextminds-admin/`; this avoids a new admin authentication surface. |
| D-004 | Candidate API responses contain only public assessment content and submission acknowledgements. | Scores, keys, flags, and interpretations remain server-side and owner-only. |
| D-005 | Store the bank as versioned JSON files and cache parsed content per process. | Keeps content out of migrations and avoids recurring disk reads. |
| D-006 | The root README is absent; add project documentation under `docs/` and update `frontend/README.md` only if needed. | Do not fabricate or overwrite a missing project README. |
| D-007 | P0 does not commit generated build output, local environment files, database files, or credentials. | Existing `.gitignore` excludes these artifacts. |

## Decisions requiring owner review

- The role-family count discrepancy (12 stated, 13 listed).
- The requested e-namad snippet embeds a trust-seal code in client-visible HTML. Verify that this is the intended public code and that its current official embed is valid before publishing.
- Prompt destinations specify `info@nextminds.ir`, while existing repository configuration and docs point to `tgsepma@gmail.com`; confirm the operational mailbox and SMTP availability before live notification verification.
- Assessment bands, weights, validity flags, and role-fit scores are provisional product heuristics, not validated psychometric measures. Reports must present them as decision support and require human review.
