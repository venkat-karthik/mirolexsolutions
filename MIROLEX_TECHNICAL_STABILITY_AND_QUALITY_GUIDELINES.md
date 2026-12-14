# MIROLEX SOLUTIONS
# TECHNICAL STABILITY, ARCHITECTURE & QUALITY GUIDELINES

**Document purpose:** Prevent website breakage, eliminate existing stability issues, establish maintainable frontend architecture, and ensure consistent behaviour across browsers, devices, screen sizes and browser lifecycle events.

**Technology stack:**
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- GSAP and ScrollTrigger (where justified)
- PHP for backend processing
- MySQL where persistent data storage is required

**Important:** This is a production-quality engineering requirement, not merely a list of suggestions. Every coding agent modifying this project must follow these guidelines.

---

# 1. CORE ENGINEERING PRINCIPLES

## 1.1 Do not confuse simplicity of technology with simplicity of implementation

HTML, CSS and vanilla JavaScript are perfectly acceptable for professional websites.

However, an interactive website with multiple pages, complex animations, dynamic layouts and backend integrations requires disciplined architecture.

Do not introduce frameworks unnecessarily.

Instead, establish:
- Consistent architecture.
- Reusable components and functionality.
- Predictable state management.
- Controlled animation lifecycles.
- Reliable event handling.
- Proper error handling.
- Responsive design standards.
- Automated and manual testing.

## 1.2 Stability takes priority over visual effects

When a visual effect conflicts with functionality, prioritize functionality.

The following hierarchy must be respected:

1. Content availability.
2. Navigation and usability.
3. Layout stability.
4. Responsive behaviour.
5. Accessibility.
6. Animation quality.
7. Decorative visual effects.

Never sacrifice basic website functionality to preserve an animation.

## 1.3 Avoid unnecessary rewrites

Before modifying any file:

1. Inspect its existing implementation.
2. Understand its dependencies.
3. Identify what other files depend on it.
4. Identify existing working functionality.
5. Determine the actual cause of the issue.
6. Make the smallest appropriate architectural change.
7. Test every affected page.

Do not rewrite functioning code simply because a different implementation looks cleaner.

Do not remove existing features without justification.

---

# 2. ARCHITECTURE AND CODE ORGANIZATION

## 2.1 Establish a predictable project structure

Maintain a clear separation between page content, styling, shared functionality and backend processing.

Recommended structure:

```text
mirolex-solutions/
│
├── index.html
├── markets.html
├── our-work.html
├── contact.html
│
├── css/
│   ├── base.css
│   ├── variables.css
│   ├── components.css
│   ├── responsive.css
│   ├── index.css
│   ├── markets.css
│   ├── our-work.css
│   └── contact.css
│
├── js/
│   ├── core/
│   │   ├── app.js
│   │   ├── navigation.js
│   │   ├── theme.js
│   │   ├── lifecycle.js
│   │   └── accessibility.js
│   │
│   ├── animations/
│   │   ├── animation-manager.js
│   │   ├── hero.js
│   │   ├── scroll-animations.js
│   │   └── marquee.js
│   │
│   ├── components/
│   │   ├── chat.js
│   │   ├── forms.js
│   │   └── newsletter.js
│   │
│   └── pages/
│       ├── home.js
│       ├── markets.js
│       ├── our-work.js
│       └── contact.js
│
├── php/
│   ├── config/
│   │   └── database.php
│   ├── api/
│   │   ├── contact.php
│   │   └── newsletter.php
│   ├── includes/
│   └── .htaccess
│
├── images/
├── fonts/
│
├── tests/
│
├── README.md
├── MIROLEX_TECHNICAL_STABILITY_AND_QUALITY_GUIDELINES.md
└── .gitignore
```

This is a recommended target structure, not a requirement to reorganize everything immediately.

Migrate incrementally. Preserve existing working paths and deployment compatibility.

## 2.2 Shared functionality

The following functionality should have one authoritative implementation:

- Navigation.
- Theme switching.
- Footer behaviour.
- Common buttons.
- Form validation utilities.
- Animation lifecycle management.
- Accessibility utilities.
- Shared chat assistant behaviour.

Avoid implementing slightly different versions of the same functionality on different pages.

A correction to shared navigation should not require four independent implementations.

## 2.3 Page-specific functionality

Each page should initialize only the functionality it requires.

For example:
- Homepage: Hero, marquee, homepage animations.
- Markets: Market cards and map interactions.
- Our Work: Timeline and case-study animations.
- Contact: Contact form, newsletter and FAQ interactions.

Do not initialize homepage-specific animations on every page.

Use explicit page initialization or dedicated page entry scripts.

## 2.4 Avoid global namespace pollution

Avoid defining unnecessary global variables and functions.

Use JavaScript modules where the deployment environment supports them.

Use `type="module"` and explicit imports/exports for newly modularized code.

Do not assume that every script executes in the expected order without verifying dependencies.

If retaining classic scripts, establish a documented loading order and avoid duplicate initialization.

---

# 3. BROWSER TAB MINIMIZATION AND PAGE LIFECYCLE

**HIGH PRIORITY — Address the existing stability problems.**

Modern browsers reduce background-tab activity to conserve CPU, memory and battery.

This affects:
- requestAnimationFrame.
- setTimeout.
- setInterval.
- CSS animations.
- GSAP timelines.
- ScrollTrigger.
- Video and media playback.
- Event processing.

The website must not assume that animations and timers run continuously.

## 3.1 Handle visibilitychange

Implement a centralized browser visibility lifecycle manager.

Listen for:

`document.visibilitychange`

When the document becomes hidden:

- Pause nonessential animations.
- Pause expensive continuous background effects.
- Suspend unnecessary visual updates.
- Avoid starting new animation sequences.
- Preserve the current visual state.
- Do not reset scroll positions.
- Do not destroy essential application state.

When the document becomes visible again:

- Re-evaluate the current layout.
- Recalculate dimensions when necessary.
- Resume eligible animations from their appropriate states.
- Refresh ScrollTrigger measurements when required.
- Ensure pinned sections are correctly positioned.
- Check for images and fonts that loaded while the tab was hidden.

Do not blindly restart every animation from the beginning.

Do not blindly resume all timelines either. Each animation should have an intentional lifecycle.

## 3.2 Handle pageshow and pagehide

Implement appropriate handling for:

- `pageshow`
- `pagehide`
- `visibilitychange`

Browsers may use the Back/Forward Cache (bfcache) to restore a previous page without fully reloading it.

When a page is restored from bfcache:

- Check whether event listeners were duplicated.
- Check whether GSAP instances remain valid.
- Check whether ScrollTrigger has correct measurements.
- Check whether menus and overlays are in the correct state.
- Verify that forms and user input have not been unexpectedly reset.
- Revalidate layout dimensions where necessary.

Do not assume pageshow always means a completely fresh page initialization.

## 3.3 Handle window resize and orientation changes

The website must respond correctly to:

- Browser resizing.
- Device rotation.
- Mobile address bar expansion and collapse.
- Desktop display scaling.
- Changes in available viewport height.
- Responsive navigation changes.

Use debounced or appropriately scheduled layout updates.

Avoid executing expensive recalculations continuously during resize.

Use ResizeObserver for components whose dimensions genuinely need to be monitored.

Avoid creating multiple observers for the same element.

## 3.4 Avoid timer-dependent visual states

Do not use arbitrary setTimeout calls to assume that:

- Images have loaded.
- Fonts are ready.
- Sections have reached their final dimensions.
- GSAP animations have completed.
- ScrollTrigger has initialized.

Use actual readiness signals and explicit initialization sequences.

---

# 4. GSAP AND SCROLLTRIGGER STABILITY

**HIGH PRIORITY — The current website uses scroll-pinned and animated sections.**

GSAP and ScrollTrigger are powerful, but incorrect lifecycle management can cause major layout problems.

## 4.1 Animation initialization

Every animation should:

1. Verify that its target elements exist.
2. Initialize only once per page lifecycle.
3. Avoid duplicate timelines.
4. Use explicit cleanup where necessary.
5. Avoid depending on arbitrary delays.
6. Respect reduced-motion preferences.
7. Handle viewport changes.

Never initialize the same ScrollTrigger multiple times because of repeated page events.

## 4.2 ScrollTrigger refresh management

ScrollTrigger measurements can become inaccurate when page geometry changes.

Potential causes:
- Images loading.
- Fonts loading.
- Dynamic content insertion.
- Accordion expansion.
- Viewport changes.
- Theme-related layout changes.
- Tab visibility restoration.
- Browser history restoration.

Implement a controlled refresh mechanism.

Use `ScrollTrigger.refresh()` only when appropriate.

Do not call it continuously or from every scroll event.

Schedule refreshes after significant layout changes.

When multiple changes happen together, consolidate refresh requests.

## 4.3 Pinning-related problems

Scroll-pinned sections can cause:

- Incorrect document height.
- Unexpected blank spaces.
- Jumping scroll positions.
- Overlapping sections.
- Incorrect pin spacing.
- Broken mobile layouts.
- Incorrect positioning after returning to a minimized tab.

Requirements:

- Use pinning only when it genuinely improves storytelling.
- Avoid pinning large sections unnecessarily.
- Avoid nested pinning unless thoroughly tested.
- Keep pinning logic isolated.
- Verify pinSpacing behaviour.
- Test different viewport heights.
- Ensure content remains accessible without animation.
- Disable or simplify complex pinning on smaller screens where necessary.

Do not force desktop-style pinned animations onto mobile devices.

## 4.4 GSAP context and cleanup

Use `gsap.context()` for page or component animation groups where appropriate.

Revert or clean up animations when their owning component is destroyed or reinitialized.

Do not leave orphaned timelines or ScrollTriggers.

## 4.5 Avoid animation conflicts

Do not let GSAP and CSS simultaneously control the same transform or opacity property without a deliberate ownership strategy.

For example, if GSAP controls an element's transform, avoid another CSS animation continuously changing the same transform.

Define which system controls each animated property.

## 4.6 Scroll position restoration

Do not unnecessarily reset:

`window.scrollTo(0, 0)`

on:
- Tab restoration.
- Visibility restoration.
- Resize.
- Theme changes.
- Animation refresh.

Only reset scroll position during deliberate navigation where appropriate.

---

# 5. CSS AND LAYOUT STABILITY

## 5.1 Prevent layout shifts

Reserve space for images and other content before they load.

Use:
- Explicit width and height attributes.
- CSS aspect-ratio.
- Appropriate image containers.
- Stable dimensions for major sections.

Avoid elements appearing suddenly and pushing existing content down.

## 5.2 Control stacking contexts

The website contains layered backgrounds, floating images, navigation, chat widgets and overlays.

Define a documented z-index scale.

Example:

```css
:root {
  --z-background: 0;
  --z-content: 1;
  --z-floating: 10;
  --z-header: 100;
  --z-dropdown: 200;
  --z-overlay: 300;
  --z-modal: 400;
  --z-chat: 500;
}
```

Do not assign arbitrary z-index values throughout the codebase.

Remember that transforms, opacity, filters and positioned elements can create stacking contexts.

Avoid using excessively large z-index values to fix underlying stacking problems.

## 5.3 Prevent horizontal overflow

Test all sections for accidental horizontal scrolling.

Pay particular attention to:
- Floating images.
- Animated marquees.
- Large headings.
- World maps.
- Navigation.
- Absolute positioning.
- Decorative pseudo-elements.

Do not automatically apply `overflow-x: hidden` to the entire website to conceal layout problems.

Identify and correct the actual overflowing element.

## 5.4 Avoid excessive absolute positioning

Use absolute positioning for decorative layers and controlled overlays.

Use Flexbox and CSS Grid for primary page layouts.

Do not position all major sections using fixed pixel coordinates.

The website must adapt to different screen sizes and content lengths.

## 5.5 Avoid excessive fixed heights

Avoid fixed heights for content-heavy sections.

Prefer:
- min-height.
- max-width.
- clamp().
- Flexible grid layouts.
- Responsive spacing.
- Content-driven sizing.

Fixed heights are appropriate only for elements with predictable dimensions.

## 5.6 CSS isolation

Avoid broad selectors that unintentionally affect unrelated components.

Examples of risky patterns:

```css
section img { ... }
button { ... }
div p { ... }
```

Prefer component-specific classes.

Do not duplicate conflicting CSS rules across multiple stylesheets.

Establish a consistent naming convention.

## 5.7 Theme consistency

Light and dark modes must both be fully supported.

Use CSS custom properties for:
- Backgrounds.
- Text.
- Borders.
- Cards.
- Buttons.
- Shadows.
- Interactive states.

Test every page in both themes.

Do not allow hardcoded colours in individual components to break dark mode.

---

# 6. RESPONSIVE DESIGN

The website must be responsive by design, not merely scaled down from desktop.

## Required test widths

| Device category | Width |
|---|---:|
| Small mobile | 320–360px |
| Standard mobile | 375–390px |
| Large mobile | 414–430px |
| Tablet | 600–768px |
| Small laptop | 900–1024px |
| Desktop | 1280–1440px |
| Large desktop | 1600–1920px |

## 6.1 Mobile-specific requirements

- Proper mobile navigation.
- No horizontal overflow.
- No overlapping floating images.
- Readable typography.
- Appropriate button sizes.
- Proper form layouts.
- Accessible touch targets.
- No content hidden by fixed elements.
- No desktop scroll-pinning dependency.
- No hover-only functionality.

## 6.2 Viewport height

Do not assume `100vh` behaves consistently on mobile.

Use modern viewport units where appropriate:

- `svh`
- `lvh`
- `dvh`

Provide suitable fallbacks.

Be particularly careful with hero sections, fixed navigation and full-screen animations.

## 6.3 Touch interactions

Hover effects must not be essential to understanding or using the website.

Ensure menus, buttons, cards and chat controls work with touch input.

Prevent accidental interactions caused by overlapping floating elements.

---

# 7. IMAGES, FONTS AND ASSET LOADING

## 7.1 Image handling

- Use correctly sized images.
- Prefer WebP or AVIF where supported by the deployment pipeline.
- Provide sensible fallbacks.
- Set image dimensions.
- Use appropriate object-fit.
- Avoid loading unnecessarily large images on mobile.
- Lazy-load below-the-fold images.
- Do not lazy-load critical hero images unnecessarily.

## 7.2 Image loading and animation

Do not start dimension-dependent image animations before the required image dimensions are available.

Use image loading events or appropriate layout observers.

Ensure failed images do not break the page layout.

Provide meaningful alt text for informative images.

Use empty alt text for purely decorative images.

## 7.3 Fonts

The existing website uses the Archivo variable font.

Ensure:
- Font files load correctly.
- Fallback fonts are configured.
- Text remains readable before custom fonts load.
- Font loading does not cause major layout shifts.
- Font weights and variable axes are used consistently.

Use `document.fonts.ready` when an operation genuinely depends on final font metrics.

Do not block the entire page waiting for nonessential font resources.

---

# 8. JAVASCRIPT RELIABILITY

## 8.1 Null-safe initialization

Before attaching event listeners or accessing element properties, verify that the target exists.

Page-specific scripts must not crash on pages where their target elements are absent.

## 8.2 Prevent duplicate event listeners

Repeated initialization can create:
- Multiple click handlers.
- Duplicate form submissions.
- Repeated navigation events.
- Multiple animation timelines.
- Multiple observers.

Establish an initialization strategy that guarantees one active instance per component.

## 8.3 Avoid race conditions

Do not assume all resources are ready when a script executes.

Handle:
- DOM readiness.
- Image loading.
- Font loading.
- Third-party library readiness.
- API responses.
- User interactions during loading.

Use explicit loading and error states.

## 8.4 Avoid memory leaks

Clean up:
- Event listeners.
- IntersectionObservers.
- ResizeObservers.
- MutationObservers.
- GSAP timelines.
- ScrollTriggers.
- Unnecessary timers.
- Animation frames.

Do not create new observers or timers every time a component is opened.

## 8.5 Avoid excessive DOM manipulation

Do not repeatedly rebuild large parts of the DOM during scrolling.

Use efficient updates.

Avoid unnecessary forced synchronous layout calculations caused by repeatedly reading and writing layout properties.

Batch layout reads and writes where practical.

## 8.6 Error handling

A failure in a nonessential component must not break the entire website.

For example:
- Chat assistant failure must not affect navigation.
- Map animation failure must not hide market information.
- Newsletter failure must not break the contact page.
- One missing image must not collapse an entire section.

Use appropriate error handling and graceful fallbacks.

---

# 9. ACCESSIBILITY AND USER EXPERIENCE

Accessibility is a production requirement.

Implement:

- Semantic HTML5.
- Correct heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible form labels.
- Descriptive button names.
- Appropriate ARIA attributes where needed.
- Sufficient contrast.
- Reduced-motion support.
- Accessible error and success messages.
- Logical tab order.

## 9.1 Reduced motion

Respect:

`prefers-reduced-motion: reduce`

When enabled:
- Disable unnecessary decorative animations.
- Avoid forced scroll-pinning.
- Reduce parallax.
- Avoid continuous motion.
- Preserve access to all content.

Do not make important information available only through animations.

## 9.2 Navigation

Ensure:
- Mobile navigation opens and closes correctly.
- Escape closes applicable overlays.
- Keyboard focus is managed appropriately.
- Dropdowns do not obstruct content.
- Active page state is accurate.
- Navigation works without JavaScript where practical.

## 9.3 Floating elements

The WhatsApp and Ask Mirolex buttons must:
- Avoid covering important content.
- Avoid overlapping each other.
- Respect mobile safe-area insets.
- Remain accessible.
- Have appropriate labels.
- Work in both themes.

---

# 10. PHP BACKEND INTEGRATION

The website will use PHP for server-side processing.

Keep frontend and backend responsibilities separate.

## 10.1 Contact form

The PHP endpoint must:
- Accept POST requests.
- Validate required fields.
- Validate email addresses.
- Sanitize and normalize input.
- Reject unexpected field types.
- Implement spam protection.
- Return structured responses.
- Handle server errors gracefully.

Never trust client-side validation alone.

## 10.2 Newsletter subscription

Implement:
- Email validation.
- Duplicate subscription handling.
- Persistent storage.
- Subscription status.
- Clear success and failure responses.
- Appropriate consent handling.
- Unsubscribe functionality.
- Secure handling of subscriber information.

Prefer double opt-in if the chosen newsletter workflow supports it.

Do not expose subscriber information publicly.

## 10.3 Security

The backend must consider:

- SQL injection.
- Cross-site scripting (XSS).
- Cross-site request forgery (CSRF).
- Spam and automated submissions.
- Rate limiting.
- Email header injection.
- Sensitive configuration exposure.
- Session security where sessions are used.
- Access control.
- Error information leakage.

Use PDO with prepared statements for database access.

Do not concatenate user input into SQL queries.

Escape user-provided content before displaying it in HTML.

Store credentials outside publicly accessible directories.

Never commit database passwords, API keys or private credentials to Git.

Use HTTPS in production.

## 10.4 API communication

When JavaScript communicates with PHP:
- Use appropriate HTTP methods.
- Handle HTTP error responses.
- Handle malformed JSON.
- Implement loading states.
- Prevent accidental duplicate submissions.
- Provide meaningful user feedback.
- Handle network failures.
- Do not expose internal PHP error messages to visitors.

Do not display a success message until the server confirms successful processing.

---

# 11. PERFORMANCE AND RESOURCE MANAGEMENT

## 11.1 Animation performance

Prefer:
- Transform.
- Opacity.
- Efficient compositing.

Avoid continuous animation of:
- Width.
- Height.
- Top.
- Left.
- Margin.
- Expensive filters.

Use `will-change` sparingly.

Do not apply it to every animated element.

## 11.2 Background effects

The animated sky, cloud layers and decorative elements must not consume excessive resources.

Implement a reduced-motion fallback.

Pause unnecessary effects when the page is hidden.

Consider simplifying effects on low-powered mobile devices.

## 11.3 Third-party dependencies

The existing project uses GSAP and external resources.

For each dependency:
- Document its purpose.
- Load it only where needed.
- Pin versions where practical.
- Avoid unnecessary dependencies.
- Handle unavailable resources gracefully.
- Avoid blocking critical content.

Do not add libraries merely to solve problems that can be addressed with a few reliable lines of JavaScript.

## 11.4 Loading performance

Aim for good Core Web Vitals.

Pay particular attention to:

- LCP — Largest Contentful Paint.
- CLS — Cumulative Layout Shift.
- INP — Interaction to Next Paint.

Optimize the hero image, font loading, layout stability and main-thread work.

Do not treat animation complexity as more important than actual loading and interaction performance.

---

# 12. CROSS-PAGE CONSISTENCY

All four pages must behave like one coherent website.

Verify consistency in:

- Header.
- Footer.
- Navigation.
- Theme switching.
- Button styles.
- Typography.
- Spacing.
- Colour palette.
- Chat assistant.
- WhatsApp button.
- Responsive behaviour.

Avoid page-specific CSS overrides that unintentionally change shared components.

Ensure internal navigation works from every page.

Ensure the active navigation item accurately reflects the current page.

---

# 13. BROWSER COMPATIBILITY

Test the website in:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari where available.
- Android Chrome.
- iOS Safari.

Check:
- CSS compatibility.
- JavaScript compatibility.
- Font rendering.
- Viewport behaviour.
- Sticky positioning.
- Fixed elements.
- Scroll restoration.
- Animation performance.
- Form behaviour.

Do not rely exclusively on one desktop browser.

---

# 14. TESTING AND DEBUGGING STRATEGY

Do not consider a change complete merely because it works immediately after editing.

Test the affected page under different conditions.

## 14.1 Functional testing

Verify:
- All navigation links.
- All buttons.
- Theme switching.
- Mobile navigation.
- Forms.
- Chat assistant.
- WhatsApp links.
- Newsletter submission.
- FAQ interactions.
- Page transitions.

## 14.2 Lifecycle testing

Perform these specific tests:

1. Open the homepage and scroll through all sections.
2. Minimize the browser tab for approximately 30 seconds.
3. Return to the tab.
4. Check the scroll position.
5. Check pinned sections.
6. Check all animated elements.
7. Repeat while an animation is in progress.
8. Repeat while the page is loading.
9. Switch to another tab and return.
10. Refresh the page while scrolled down.
11. Navigate backwards and forwards using browser controls.
12. Resize the browser while animations are running.
13. Rotate a mobile device.
14. Open the website with reduced motion enabled.

Expected result:

No blank sections, unexpected jumps, broken pinning, duplicated animations, stuck overlays or inaccessible content.

## 14.3 Performance testing

Use Chrome DevTools and Lighthouse.

Inspect:
- Console errors.
- Network failures.
- Failed image requests.
- JavaScript exceptions.
- Memory growth.
- Layout shifts.
- Long-running main-thread tasks.
- Unnecessary network requests.
- Animation frame performance.

Use the Performance panel when investigating animation or tab-restoration problems.

Use the Memory panel when investigating suspected leaks.

## 14.4 Responsive testing

Test every page at the documented viewport widths.

Do not assume that fixing the homepage automatically fixes the other pages.

---

# 15. AUTOMATED QUALITY ASSURANCE

Introduce lightweight automated checks where practical.

Recommended tools:

- HTML validation.
- Lighthouse.
- Playwright for browser automation.
- Browser DevTools.
- PHP syntax checking.
- PHP integration tests where appropriate.

Suggested automated scenarios:

- All pages return successfully.
- No broken internal links.
- No missing local assets.
- No uncaught JavaScript errors.
- Mobile navigation opens and closes.
- Theme switching works.
- Forms reject invalid inputs.
- Forms handle server errors.
- Newsletter duplicate subscriptions are handled.
- Reduced-motion mode works.
- Browser back/forward navigation works.

Automation should complement, not replace, real-device testing.

---

# 16. CHANGE MANAGEMENT AND REGRESSION PREVENTION

This section is mandatory for every coding agent working on the project.

## 16.1 Before every modification

- Inspect the relevant files.
- Identify dependencies.
- Identify affected pages.
- Understand the current behaviour.
- Establish the root cause.
- Avoid speculative fixes.

## 16.2 During modification

- Keep changes focused.
- Avoid unnecessary CSS overrides.
- Avoid duplicate JavaScript initialization.
- Avoid introducing new global variables.
- Preserve existing functionality.
- Follow established naming conventions.
- Document non-obvious lifecycle logic.

## 16.3 After modification

- Check the browser console.
- Check network requests.
- Test affected pages.
- Test shared components on all four pages.
- Test responsive behaviour.
- Test theme switching.
- Test browser tab restoration if animations were changed.
- Check for regressions.

## 16.4 Git workflow

Before major modifications:

1. Commit the known working version.
2. Create a feature branch.
3. Make changes in small logical groups.
4. Test before merging.
5. Keep a rollback point.

Do not make extensive experimental changes directly on the only stable branch.

## 16.5 No superficial fixes

Do not fix a visible issue by simply:

- Hiding the affected section.
- Adding arbitrary delays.
- Increasing z-index values.
- Adding excessive overflow rules.
- Resetting scroll position.
- Disabling all animations.
- Adding repeated CSS overrides.
- Reinitializing every component on every event.

Fix the underlying cause.

---

# 17. CURRENT MIROLEX WEBSITE — PRIORITY AUDIT

The following issues deserve specific investigation in the existing implementation.

These are potential failure areas based on the current architecture, not claims that every issue has already been confirmed.

| Priority | Area | Required investigation |
|---|---|---|
| Critical | ScrollTrigger | Incorrect pin measurements and restoration |
| Critical | Browser visibility | Animations after tab minimization |
| Critical | Initialization | Duplicate event listeners and timelines |
| High | Mobile layout | Overflow and fixed-position conflicts |
| High | Images | Layout shifts during image loading |
| High | Theme | Inconsistent colours and layout changes |
| High | Navigation | Mobile menu and overlay interactions |
| High | CSS | Conflicting selectors across page styles |
| High | PHP forms | Validation, submission and security |
| Medium | Chat assistant | Error isolation and responsive behaviour |
| Medium | Marquee | Seamless looping and reduced motion |
| Medium | Performance | Excessive animation and background effects |
| Medium | Accessibility | Keyboard and screen-reader behaviour |
| Medium | Browser history | Back/forward restoration |

## Specific implementation checks

### A. Homepage

- Verify the animated hero works at all viewport sizes.
- Verify floating images never overlap essential text or buttons.
- Verify scroll-pinned story sections release correctly.
- Verify the animated world map does not create excessive layout height.
- Verify the marquee loops without visible jumps.
- Verify all animations recover after tab restoration.

### B. Markets

- Verify map visuals scale correctly.
- Verify market cards do not create layout overflow.
- Verify status labels are consistent.
- Verify map animations do not interfere with normal scrolling.

### C. Our Work

- Verify the project timeline works on mobile.
- Verify expanding or revealing content does not break ScrollTrigger calculations.
- Verify image proportions remain stable.

### D. Contact

- Verify all form fields work.
- Verify PHP submission states.
- Verify validation errors do not shift the layout excessively.
- Verify newsletter submission is independent of contact form submission.
- Verify chat and WhatsApp controls do not obstruct form fields.

---

# 18. DEFINITION OF DONE

A task is not complete until all applicable requirements are satisfied.

Use this checklist for every significant modification:

- [ ] No new console errors.
- [ ] No broken assets.
- [ ] No broken internal navigation.
- [ ] No duplicate event listeners.
- [ ] No duplicated animation instances.
- [ ] No unintended layout shifts.
- [ ] No horizontal overflow.
- [ ] No broken mobile layouts.
- [ ] No broken dark mode.
- [ ] No inaccessible interactive elements.
- [ ] No broken browser history restoration.
- [ ] No animation failure after tab minimization.
- [ ] No form submission regressions.
- [ ] No PHP security regressions.
- [ ] All affected pages tested.
- [ ] Existing functionality preserved.
- [ ] Changes documented where necessary.

---

# 19. FINAL INSTRUCTION TO ALL CODING AGENTS

Before making changes, read this entire document.

Treat it as the engineering standard for Mirolex Solutions.

Do not assume the existing implementation is correct merely because it currently works in one browser or at one viewport size.

Do not assume an animation is stable merely because it plays correctly on initial page load.

Do not introduce unnecessary frameworks or dependencies.

Do not prioritize decorative animations over website usability.

When an issue is reported:

1. Reproduce it.
2. Identify the root cause.
3. Inspect related code.
4. Implement a targeted correction.
5. Test the correction.
6. Test for regressions.
7. Document any remaining limitations.

When an architectural improvement is necessary, implement it incrementally and preserve existing functionality.

The final objective is a stable, maintainable, responsive and professionally engineered interactive website using HTML, CSS, JavaScript and PHP.

**A visually impressive website that breaks under normal browsing conditions is not production-ready. Stability, consistency and usability are non-negotiable.**