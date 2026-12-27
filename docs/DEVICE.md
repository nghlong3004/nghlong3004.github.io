# Device maintenance

Read only the relevant section. Paths are under `src/features/foldfolio/`; keep the reusable engine independent of app/portfolio content.

## API and integration

Public API: `FoldfolioDevice.tsx`, `FoldfolioProps`/`FoldfolioHandle` in `types.ts`. Slot components forward style to their root. Retain screenPortrait/coverPortrait/callPortrait/navPortrait and reusable nav/nameLeft/nameRight/sceneImages slots.

- Framer integration is a preview/editor shim, not a runtime/CMS; metadata does not supply Vite defaults. Do not add Framer packages.

## Interactive surface and navigation

- All views use one stable canonical `screenInteractive`/`screenInteractivePortrait` DOM across orientations for native caret/selection/focus. Folding screen copies are inert/aria-hidden. Keep clip-only ancestry, engine `focusScreenElement` reveal with preventScroll, viewport remapping and genuine fold focus fallback. Auto-reveal skips nontabbable containers; visual-viewport callbacks follow only still-focused editables. Outside taps must not reset scroll; retain explicit validation/imperative reveal.
- `screenNavigation?: { key: string; target?: string }`: undefined initially keeps cover; new keys open/reset rendered content to view top or intra-view `data-ff-section`, keeping open hardware open. Retain `FoldfolioHandle.scrollToSection(key)`; no hashes, scrollIntoView or device remounts.

- Optional `onFold` enables a separate upward wheel gesture or downward touch pull at the open boundary. The first scroll back from content stops at that boundary. Release below 180 wheel pixels or 112 touch pixels to reopen. A mouse double-click outside the device also requests closing. The caller returns the page to the cover.

## Status

- Clock left; logo-only employer branding, decorative Wi-Fi, cellular bars and age on the right. Optional batteryLevel sets the fill fraction from 0 to 1. App supplies existing light/dark VinFast assets + fact-only label via `status.employerLogo`; choose by resolved right-group tint. Groups: 22px tall; verify painted icon bounds. Five cellular bars intentionally adapt iOS rather than exactly copy Apple UI.
- Cellular/Wi-Fi use independent `useSignalLevel` instances with separate state/timers: cellular every 2–3s, Wi-Fi every 5–7.5s, with a newly randomized delay after each tick. Levels move one step within 2–5; Wi-Fi maps this to a dot + 0–3 active arcs. Both pause while the tab is hidden or status is disabled; no network API. Copies share each icon's level. Mark nested full-width backgrounds `data-ff-surface` for status tint; exclude narrow desktop panels from whole-screen selection.

## Animation and lifecycle

- Idle Float OFF. Rain and indicators may animate idle. The two screen halves transition their backing color together during view changes when screen motion is on. The temporary focus target spans both halves and has no outline. Keep focus indicators on interactive controls. The app maps reduced motion to disabled intro, screen reveals and rain, plus direct scroll tracking. The device retains its fold geometry. Native opening scroll bypasses the additional interpolation. Retain keyboard/focus/labels, no flashes/strobes, complete cleanup.
- Reusable `fold`: unfold → content → close → call; `open`: stays open while page scroll moves content. App overrides terminal phases. Auto orientation uses viewport width/aspect; designs: landscape 976×660, portrait 358×718 (config/constants.ts).
- Call JSX functions renderDevice/renderScenes directly; preserve DOM/slots/refs used by scanner/filter/tint. No extra wrappers or conversion to components.
- geo/live/R and callback refs renderFrame/scan/motionTick/paintScenes/kick own engine state. rAF writes DOM through S, never React state per frame. Preserve render-time callback-ref assignments/dependency arrays unless lifecycle changes are verified.
- `data-ff-motion="composition"` opts a screen into generic semantic header/section/footer reveals. A new generic `data-ff-motion-entry` token opens an already-open different screen through one symmetric content-only clip: left/right in resolved landscape, top/bottom around the visible content offset in portrait. Initial visible groups do not launch their old rise under this aperture; later scroll groups retain the existing scanner. Paused GSAP timelines use the device loop's clock without seeking entry backwards when queued rAF timestamps precede synchronous steps. Scoped contexts retain a full-root `inset(0px)` after entry for observed paint stability, without idle playback or hiding required content/native focus; this is not a proven browser-cause claim. Replacement, detach, active hidden/orientation settling, StrictMode replay and unmount restore prior owned clip state; drawer and hardware remain outside the boundary.
- Declare each useDeviceRefs useRef separately, outside object literals (React Compiler caching). Motion callbacks: owned/cancellable, detached-target guards, StrictMode rearming, nominal reveal/counter timings. Clean up listeners/observers/timers/rAF; handle resize/tab changes.
- Storage/event: `foldfolio:style`; session: `ff-seen`, `ff-warm:*`; snapshot DOM: `ff-pagesnap`.

For changed motion paths, exercise normal/reduce preferences, long content with headings/counters/images/filtered links and relevant StrictMode/resize/tab cleanup. Check fold/open when their timelines are affected; Basic/Glow/Orbit only when reusable scene behavior changes. Do not repeat an unrelated scene/finish/viewport matrix.
