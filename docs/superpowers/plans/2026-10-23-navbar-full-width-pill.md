# Full-Width Pill Navbar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the navigation bar into a modern, standard full-width pill layout with cleaner spacing, active pill states, enhanced brand hierarchy, and seamless mobile responsiveness.

**Architecture:** Consolidate navigation styles across layout and component stylesheets into a single cohesive full-width pill design system (`border-radius: 9999px`, frosted glass backdrop, capsule active states). Update `Navbar.jsx` to manage scroll-elevation, active section tracking, and mobile drawer accessibility with scroll-lock.

**Tech Stack:** React 19, Tailwind CSS / vanilla CSS modules, Vite, Framer Motion.

**Spec:** Direct user request ("Full-width pill — Keep all items but redesign with better spacing, active states, and cleaner hierarchy but clean and standard") and design baseline in `docs/refresh/README.md`.

## Global Constraints

- Retain all navigation links: Projects, Experience, Skills, About, Contact, and View Resume.
- Maintain existing brand elements: ST monogram mark, full name "Sai Teja Adapa", and "Open to roles" status badge.
- Preserve 900px responsive breakpoint and existing keyboard navigation (Escape to close, focus return).
- No broken links or layout shifts on desktop or mobile viewports.
- All 19 existing node tests must continue to pass, and `npm run build` must succeed without warnings/errors.

## Review Focus

1. Mobile drawer body scroll lock (opening mobile menu should disable background page scroll).
2. Active state visual clarity (capsule pill highlight instead of overlapping underline).
3. Scroll elevation transition (smooth padding and shadow change without jitter).
4. Accessibility: proper ARIA roles, labels, and keyboard Escape behavior.
5. Touch targets: minimum 44px height for interactive elements on mobile.

---

### Task 1: Consolidate and Refine Full-Width Pill CSS

**Files:**
- Modify: `src/styles/layout.css:11-26`
- Modify: `src/styles/components.css:480-640`

**Interfaces:**
- Consumes: CSS custom properties from `src/styles/tokens.css` (`--color-nav-glass`, `--color-accent`, `--color-accent-soft`, `--color-border-subtle`, `--color-surface`, `--color-text`, `--color-muted`).
- Produces: Clean class definitions for `.site-header`, `.site-nav`, `.nav-scrolled`, `.site-brand`, `.brand-mark`, `.brand-name`, `.brand-accent`, `.site-links`, `.nav-link`, `.nav-link.active`, `.nav-actions`, `.resume-action`, and `.menu-toggle`.

- [ ] **Step 1: Clean legacy conflicting nav styles from `src/styles/layout.css`**
Remove outdated underline and font-size overrides in `layout.css` so they do not conflict with the pill system.

- [ ] **Step 2: Implement full-width pill styles in `src/styles/components.css`**
- Style `.site-nav` as a floating full-width pill with `border-radius: 9999px`, padding `0.5rem 1rem`, frosted glass backdrop, and subtle border.
- Add smooth elevation transitions for `.site-nav.nav-scrolled`.
- Style `.nav-link` as subtle rounded pills with soft hover and active background highlights (`--color-accent-soft`) and text accent (`--color-accent`).
- Enhance `.brand-accent` with a live pulsing green indicator dot.
- Style mobile overlay (`@media (max-width: 900px)`) with clean floating sheet, staggered item entrance, and full-width resume action.

- [ ] **Step 3: Verify build with updated CSS**
Run: `npm run build`
Expected: Production build succeeds without errors.

---

### Task 2: Enhance `Navbar.jsx` Interaction and Accessibility

**Files:**
- Modify: `src/components/layout/Navbar.jsx`

**Interfaces:**
- Consumes: `navigation` from `../../content/portfolio`, `ResumeLink` from `../ResumeLink`, `ScrollProgress` from `../../motion/ScrollProgress`.
- Produces: Refined accessible `Navbar` React component.

- [ ] **Step 1: Add body scroll lock on mobile menu toggle**
Add an effect in `Navbar.jsx` that sets `document.body.style.overflow = 'hidden'` when `isMenuOpen` is true on mobile, resetting it on close.

- [ ] **Step 2: Clean active indicator rendering**
Ensure `.nav-link` gets `.active` class and `aria-current="page"` cleanly when `activeSection === link.id`, removing any extraneous DOM elements that interfere with the capsule layout.

- [ ] **Step 3: Update brand click behavior**
Ensure clicking the brand logo smoothly navigates to the top/hero and closes the mobile drawer if open.

- [ ] **Step 4: Verify build and runtime tests**
Run: `npm test && npm run build`
Expected: All tests pass, build succeeds.

---

### Task 3: Full Verification and Visual Sanity Check

**Files:**
- Verify: Full test suite, production build, and local dev preview.

- [ ] **Step 1: Execute test suite**
Run: `npm test`
Expected: 19 / 19 tests pass.

- [ ] **Step 2: Execute production build**
Run: `npm run build`
Expected: Exit code 0, all prerendered pages generated cleanly.

- [ ] **Step 3: Confirm no console errors or regressions**
Verify bundle output and manifest integrity.
