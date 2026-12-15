# Build-only social-card fonts

Manrope Medium (500) and Bold (700) were instantiated from the upstream variable font at https://github.com/google/fonts/tree/main/ofl/manrope. The SIL Open Font License and copyright notice are preserved in `Manrope-OFL.txt`.

Static weights make social-card rendering deterministic in resvg on deployment servers; no system font, font download or Chrome install is required at build time. These font files are build inputs and are not added to the browser JavaScript bundle.
