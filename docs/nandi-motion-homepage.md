# Nandi Farms animated homepage

The root route `/` renders the approved milk, harvest and egg scroll story. The previous homepage is retained at `/classic-home`. Existing shop and category routes remain available. The final call to action and the story basket link to `/shop`.

The client component is `src/components/nandi-motion/NandiMotionHome.jsx`; `farm-story.js` owns the GSAP ScrollTrigger timeline, projected photo layers and Three.js basket. Its CSS is scoped under `.nandi-motion` to avoid affecting the other routes. Fonts are served through `next/font`.

The sequence includes cap opening, creamy milk pouring/filling, floating photoreal vegetables, diagonal ingredient words, basket handoff, AN Farms egg roll/tray landings and the final lineup. Reverse scrolling reverses the sequence. Reduced motion and a floating-motion pause are supported.

The story basket is a local preview with no checkout or order submission. It does not synchronize with the shop cart. Photoreal assets are generated imagery, not photographs documenting actual farm inventory. See `nandi-motion-assets.md` for provenance. Product cutouts move and tilt in perspective; only the wicker basket is a full 3D model.

Run `npm install` and `npm run dev`, or `npm run build` for the existing static-export build. The repository also includes the previously requested Next.js 16.4.6 security update.

## Integration verification

- Standard `npm run build` passed with all 41 static pages generated, including `/`, `/classic-home`, `/shop` and the category routes. Existing metadataBase advisory remains.
- TypeScript passed as part of the build; focused ESLint checks on the new component, story module, homepage and modified layouts pass with no diagnostics.
- Full-repository lint retains the baseline 25 errors and 97 warnings in existing code.
- Browser-checked the actual Next.js homepage at 1280 × 720 and 390 × 844. Correct calf logo, full photo assets, final lineup, no horizontal overflow, header anchored and stage scroll offset zero.
- Checked local basket add/open, both links to the shop and return navigation. Shop navigation resets scroll to zero, restores body overflow and removes the story canvas. Returning creates exactly one canvas and 33 photographic actors.
- Updated shop navigation to real `/about` and `/shop` routes rather than anchors removed with the previous homepage. Added Next.js 16's `data-scroll-behavior` attribute so route transitions are immediate while in-page story navigation stays smooth.
- HTTP checks passed for `/`, `/shop`, `/shop/vegetables` and `/classic-home`.
- Previous homepage source verified byte-for-byte against the prior root page.

Kivra logging was unavailable because its MCP tools were not connected. No deployment was run as part of this repository update.
