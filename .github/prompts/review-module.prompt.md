**Task:** Review recent changes to a specific module.

**Given:** Diff or code snippet from a module.

**Check:** 
- Architecture compliance (module boundaries, no direct cross-module DB calls).
- Code correctness and style.
- Security (no sensitive data exposure).
- Testing adequacy.

Return issues found or “No issues” if all good.
