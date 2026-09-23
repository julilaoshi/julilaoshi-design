# Maintenance

Maintain two primary routes: Affinity and HTML. Keep Pencil as a compatibility route. Support claims must name the tested application/browser, operation and verification method.

Maintain clear bilingual entrypoints, a self-contained skill instruction package, neutral examples, basic editor behaviour, portable exports and honest promotional copy. Affinity operating instructions belong in `skill/references/affinity.md`; do not promise universal version or file compatibility.

Do not add the maintainer's aesthetics, philosophy, private methods, prompt chains, evaluation criteria, reference libraries or private project material. Public updates are authored and reviewed separately from local skills.

For changes: run `python3 scripts/check_public.py`, JavaScript syntax checks and relevant browser/app checks. Record release-specific evidence in VALIDATION.md. Static checks do not replace visual verification. Update the relevant language pages and CHANGELOG. File issue reports only when actually submitted; do not invent community feedback.
