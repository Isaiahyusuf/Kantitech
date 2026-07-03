---
name: lucide-react brand icon removal
description: lucide-react 1.x dropped brand/logo icons (Github, Twitter, Linkedin, etc.), causing "does not provide an export" Vite errors.
---

lucide-react's 1.x line removed brand/company logo icons (Github, Twitter,
Linkedin, Facebook, etc.) that existed in the 0.x line.

**Why:** Importing `Github`/`Twitter`/`Linkedin` from a freshly-installed
`lucide-react` (which resolves to 1.x by default) causes a Vite runtime error:
"The requested module ... does not provide an export named 'Github'" and a
blank white page.

**How to apply:** If a design relies on brand icons from lucide-react, pin
the dependency to a known-good 0.x release (e.g. `lucide-react@0.462.0`)
instead of letting it resolve to latest. Otherwise, source brand icons from a
different package or inline SVGs.
