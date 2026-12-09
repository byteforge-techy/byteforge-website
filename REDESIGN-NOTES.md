# ByteForge corporate redesign

## Design direction
- Premium corporate technology consultancy aesthetic
- Deep navy, restrained blue, and warm muted-gold accents
- Manrope display typography with DM Sans body typography
- Consistent spacing, restrained shadows, accessible focus states, and reduced-motion support

## Code changes
- Updated shared brand tokens in `src/theme.js`
- Added `src/corporate.css` and imported it from `src/main.jsx`
- Improved top-of-page navigation contrast and wordmark visibility
- Replaced non-functional footer labels with working links to existing routes

## Important deployment notes
- The original `.env` file was intentionally excluded from this handoff archive.
- Restore environment variables privately in your hosting environment before deployment.
- No backend API, database, or contact-form behavior was intentionally changed.
- Google Fonts are loaded remotely; system fallbacks remain available if the font service is blocked.
