# App maintenance

Read only the relevant section. Composition and shared state live in `src/app/App.tsx`; portfolio views receive data and callbacks through props.

## Views and navigation

- Fresh loads start at the folded cover with manual scroll restoration. Folding returns to the cover with Home selected.
- Exactly one active view. Nav: Home → About → Projects → Work → Contact; initial/return: Home. No concatenated-view anchors.
- After manual scroll back to the cover, the same destination reopens. An open repeat of the same resolved view/root/deep target is inert before frame cancellation or state changes. Root aliases normalize to `view-root`; an explicit project destination navigates when its drawer is closed or a different project is requested. Only an unchanged nav button's pointerdown prevents focus displacement; keyboard buttons and changed destinations keep native behavior.
- Only an already-open change to a different view increments the generic content-entry token. The shared device reveals the new composition center-out without remounting for this effect; cover selection and same-view target/project navigation retain their existing transitions.
- Home: identity header → Three featured projects → Experience → Contact. Work: employment history only, fact-only current VinFast plus safe history; no projects/filters, metrics or honors. Projects: light overview, one tile per independent project, shared drawer. About contains only the portrait, personal introduction and Contact action. Contact asks for a name, email and message.
- Legacy experience/VinFast destinations resolve to Work. The cover note opens About. Only desktop also shows the workplace notification. Keep VinQA project data independent. Home and About keep copy before the portrait in reading order. Compact Home places a 320px portrait after the copy. Compact About shows the portrait first with a bottom fade. Desktop About fades the right edge into the text background. Desktop keeps Home's half-copy/half-portrait spread and About's 46.5/53.5 portrait/copy split.
- Home/Work end with localized semantic Contact footers using About/Projects heading/action conventions. App ends OPEN after content: retain cover/unfold, omit terminal closing/hold/final phases; retain reusable engine closing/call.
- Load shared `pf-*` tokens/primitives in portfolio.css before view CSS. Projects uses the shared light theme; Work uses a charcoal timeline and footer. Project cards and past employers open from the entire row via an accessible arrow button. Only past employers can open the employment drawer with highlights, a reflection and technologies. The timeline follows the interactive screen offset with a static reduced-motion fallback. About keeps its split hero. Contact uses charcoal for both the introduction and form, with yellow accents. Match the device backing to the warm light surface on Home and Projects or the dark surface on About, Work and Contact. Use the Graphite finish and dark translucent notifications.

## Contact

- App owns shared expandedProject, Contact draft and typed VI/EN touched/submitted validation. Use semantic input types, `noValidate`, inline errors/descriptions and safe first-invalid focus. Submit only prepares encoded mailto; no backend, delivery claim or server storage/transmission. Contact uses adjacent columns on desktop and stacks on mobile. Keep four social icons in one row and a direct email link in another. Use shared scoped brand icons. Keep entry Instagram/LinkedIn, final GitHub-left/LinkedIn-right.

Focus/selection changes also follow the [canonical interactive surface](DEVICE.md#interactive-surface-and-navigation).

## Project drawer

- One App-controlled ProjectOverlay with `useId` IDs in higher clipped `screenOverlay`/`screenOverlayPortrait` slot above nav, rendered once only when flat/open. Open directly to details with the Kokonut Smooth Drawer easing, Motion and device-local focus/scroll. Keep the drawer inside the device. Animate from the selected thumbnail and provide horizontal scroll snapping and arrow controls for multiple images. Trap focus, support close/Escape/backdrop, restore focus/inert/overflow on cleanup. Keep fold shading; hide decorative crease when flat.

## About and reusable final

- Controlled official Kokonut Marker Text synchronizes About copies; refresh ink after fold/focus/scroll, retain upstream strokes/timings. Keyboard-enabled final Slide to Confirm returns to entry/Home, no call/audio/external action. Preserve THIRD_PARTY_NOTICES.

## Rain background

- Sole app background: Rain Glass, `scene: 'none'`, transparent stage, one fixed official Kokonut layer behind hardware, pointer-transparent. Reuse unchanged local portrait behind fog; no default Unsplash fetch/new dependencies. Own shader/image/observer/listener/rAF cleanup, hidden/offscreen pause and context restoration.
- No app scene selector, stored Basic/Glow/Orbit restore, scene-image/name wiring or Glow migration. Preserve finish/other mixed preferences, never clear all storage. Retain reusable engine scenes.

Rain pauses during scroll, caps idle rendering around 30 FPS and reduces resolution after sustained slow frames. Local lighting follows Vietnam time. Reduced motion starts with rain off. Switch languages on the cover.

RainGlassBackground requires a same-origin/CORS-enabled `src`; `rain` is 0–1 (default 0.6). Optional `interactive` defaults true; App sets false. It also accepts title, children and className. WebGL2/image failure shows a neutral fallback. Source/license provenance: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md#rain-glass-background).

## Clock

- Shared useVietnamClock/formatVietnamTime: `Asia/Ho_Chi_Minh`, minute-boundary/tab-return updates, one `{ date, time, age }` snapshot for cover/status. Age: completed years since 2005-06-06 on Vietnam civil date, in a battery-shaped pill filled by age / 100 with age-specific accessibility text. No fixed template time or battery API.
