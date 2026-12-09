# ByteForge redesign — full visual rebuild

This revision is a page-level redesign, not a colour-only theme patch.

## Rebuilt public pages
- Home: new editorial hero, capability grid, selected work, process and conversion sections.
- Services: capability breakdown and delivery process.
- About: positioning, principles and approach.
- Portfolio: dynamic portfolio data with category filtering.
- Blog: dynamic post list with category filtering and featured article.
- Blog post: article reading layout using the existing blog API hook.
- Contact: redesigned responsive enquiry form, retaining the existing `/api/contact` endpoint.

## Shared site components
- Rebuilt responsive desktop/mobile navigation.
- Rebuilt footer and route navigation.
- Added a shared corporate component set and responsive design system.
- Updated page title, meta description and theme color.

## Technical notes
- Kept the existing React + Vite application and React Router routes.
- Retained the existing content, portfolio and blog hooks/API integration.
- Kept the existing contact endpoint and form payload fields.
- The original `.env` files and `.git` history are not included in this ZIP. Restore environment variables privately before deployment.
- The build could not be run in this environment because npm dependency installation did not complete; run `npm ci` followed by `npm run build` in your development environment.
