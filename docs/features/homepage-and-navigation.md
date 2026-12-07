# Homepage and navigation

[Documentation index](../README.md) · [Section index](README.md)

Single-page section layout, interactive marquee/drawer controls, responsive navigation, and theme persistence.

## Scope & Invariants

- **Section Order**: `Hero` → `AboutMe` → `ProjectHub` → `Technologies` → `GitHubActivity` → `Footer` inside `SiteShell`.
- **Theme Persistence**: `ThemeToggle` reads/writes `localStorage` (`theme`) and toggles `.dark` on `document.documentElement`; `app/root.tsx` bootstraps theme before hydration.
- **Reduced Motion**: Marquee and editorial transitions respect `prefers-reduced-motion: reduce`.

## Navigation & Shell

- **`Navbar`** (`app/components/layout/Navbar.tsx`): Fixed top bar with brand anchor, desktop section links (`Projects`, `Experience`, `Contact`), `ThemeToggle`, and a mobile menu trigger (`min-h-10 px-2 -ml-2` for touch accessibility).
- **`MobileOverlay`** (`app/components/layout/MobileOverlay.tsx`): **Top-Down Editorial Drawer (M2)** anchored below the navbar (`Projects`, `Experience`, `Contact`). Uses `inert={!open}` for focus isolation and supports backdrop tap-to-close. `ThemeToggle` lives in `Navbar` only (not duplicated inside the drawer).
- **`VerticalStepper`** (`app/components/layout/VerticalStepper.tsx`): Desktop side progress indicator tracking active homepage sections.
- **`FloatingContact`** (`app/components/interactive/FloatingContact.tsx`): Floating quick-contact trigger and popover.

## Sections

- **`Hero`** (`app/components/sections/Hero.tsx`): Displays avatar (`public/images/avt.webp`), subtitle (`Quantitative Research - Financial Engineering`), headline (`Explore, develop & iterate.`), and positioning summary.
- **`AboutMe`** (`app/components/sections/AboutMe.tsx`):
  - Bio & `Open to work` status block.
  - **Current Focus** minimalist marquee (`animate-focus-marquee`, `47s` duration) with edge gradient mask, `›` → `⌄` chevron rotation (`260ms`), hover hold across marquee and detail drawer, smooth open/close (`grid-rows` + `lastFocusTitle`, `400ms`), Option B cross-fade, `onTouchStart` pause, outside-tap dismiss on mobile, and `min-h-9` Close button.
  - `Education` (`2024 - 2028`) and `Ton Duc Thang University Startup Club` (`2024 - Present`).
- **`Technologies`** (`app/components/sections/Technologies.tsx`): Categorized technical stack grid without redundant subtitle prose.
- **`Footer`** (`app/components/layout/Footer.tsx`): Closing connect prompt and external links.

## Source references

- `app/routes/home.tsx` → `Home`
- `app/components/layout/SiteShell.tsx` → `SiteShell`
- `app/components/layout/Navbar.tsx` → `Navbar`
- `app/components/layout/MobileOverlay.tsx` → `MobileOverlay`
- `app/components/layout/VerticalStepper.tsx` → `VerticalStepper`
- `app/components/sections/Hero.tsx` → `Hero`
- `app/components/sections/AboutMe.tsx` → `AboutMe`
- `app/components/sections/Technologies.tsx` → `Technologies`
- `app/components/layout/Footer.tsx` → `Footer`
- `src/lib/sectionNavigation.ts` → `navigateToSection`

## Related documents

- [Project Hub](project-hub.md)
- [GitHub Activity](github-activity.md)
- [Styling and assets](../design/styling-and-assets.md)
