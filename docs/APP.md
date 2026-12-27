# App maintenance

Read only the relevant section. Composition and shared state live in `src/app/App.tsx`; portfolio views receive data and callbacks through props.

## Views and navigation

- Exactly one active view. Nav: Home → About → Projects → Work → Contact; initial/return: Home. No concatenated-view anchors.
- After manual scroll back to the cover, the same destination reopens. An open repeat of the same resolved view/root/deep target is inert before frame cancellation or state changes. Root aliases normalize to `view-root`; an explicit project destination navigates when its drawer is closed or a different project is requested. Only an unchanged nav button's pointerdown prevents focus displacement; keyboard buttons and changed destinations keep native behavior.
- Only an already-open change to a different view increments the generic content-entry token. The shared device reveals the new composition center-out without remounting for this effect; cover selection and same-view target/project navigation retain their existing transitions.
- Home: identity header → Three featured projects → Experience → Contact. Work: employment history only, fact-only current VinFast plus safe history; no projects/filters, metrics or honors. Projects: light overview, one tile per independent project, shared drawer. About contains only the portrait, personal introduction and Contact action. Contact asks for a name, email and message.
- Legacy experience/VinFast destinations resolve to Work; honors live in Quick View. The cover note opens About. Only desktop also shows the workplace notification. Keep VinQA project data independent. Home and About keep copy before the portrait in reading order. Compact Home places a 320px portrait after the copy. Compact About shows the portrait first with a bottom fade. Desktop About fades the right edge into the text background. Desktop keeps Home's half-copy/half-portrait spread and About's 46.5/53.5 portrait/copy split.
- Home/Work end with localized semantic Contact footers using About/Projects heading/action conventions. App ends OPEN after content: retain cover/unfold, omit terminal closing/hold/final phases; retain reusable engine closing/call.
- Load shared `pf-*` tokens/primitives in portfolio.css before view CSS. Projects uses the shared light theme; Work groups the current-employer fact and safe past experience in one full-width dark history surface, with matching adjacent original-logo/company grids and natural unequal record heights between the light intro and Contact footer. About keeps its split hero. Contact uses charcoal for both the full-width statement and form, with yellow accents. Match the device backing to the warm light surface on Home, Projects and Work or the dark surface on About and Contact. Use the Graphite finish and dark translucent notifications.

Quick View includes notes, metrics and Rain Dodge. The game stores its highest round count locally under `foldfolio:rain-game:best`. Closing the panel ends the game.

## Contact

- App owns shared expandedProject, Contact draft and typed VI/EN touched/submitted validation. Use semantic input types, `noValidate`, inline errors/descriptions and safe first-invalid focus. Submit only prepares encoded mailto; no backend, delivery claim or server storage/transmission. Contact: four social icons in one row, centered email in another; use shared scoped brand icons. Keep entry Instagram/LinkedIn, final GitHub-left/LinkedIn-right.

Focus/selection changes also follow the [canonical interactive surface](DEVICE.md#interactive-surface-and-navigation).

## Project drawer

- One App-controlled ProjectOverlay with `useId` IDs in higher clipped `screenOverlay`/`screenOverlayPortrait` slot above nav, rendered once only when flat/open. Preserve Kokonut Smooth Drawer peek/expanded/easing, Motion, device-local focus/scroll; no body portal, Vaul or drag-to-snap. Animate from the selected thumbnail and provide horizontal scroll snapping and arrow controls for multiple images. Trap focus, support close/Escape/backdrop, restore focus/inert/overflow on cleanup. Keep fold shading; hide decorative crease when flat.

## About and reusable final

- Controlled official Kokonut Marker Text synchronizes About copies; refresh ink after fold/focus/scroll, retain upstream strokes/timings. Keyboard-enabled final Slide to Confirm returns to entry/Home, no call/audio/external action. Preserve THIRD_PARTY_NOTICES.

## Rain background

- Sole app background: Rain Glass, `scene: 'none'`, transparent stage, one fixed official Kokonut layer behind hardware, pointer-transparent. Reuse unchanged local portrait behind fog; no default Unsplash fetch/new dependencies. Own shader/image/observer/listener/rAF cleanup, hidden/offscreen pause and context restoration.
- No app scene selector, stored Basic/Glow/Orbit restore, scene-image/name wiring or Glow migration. Preserve finish/other mixed preferences, never clear all storage. Retain reusable engine scenes.

Rain pauses during scroll, caps idle rendering around 30 FPS and reduces resolution after sustained slow frames. Local lighting follows Vietnam time. Reduced motion starts with rain off. Quick View uses native document flow without the device or WebGL. Switch languages on the cover or in Quick View.

RainGlassBackground requires a same-origin/CORS-enabled `src`; `rain` is 0–1 (default 0.6). Optional `interactive` defaults true; App sets false. It also accepts title, children and className. WebGL2/image failure shows a neutral fallback. Source/license provenance: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md#rain-glass-background).

## Clock

- Shared useVietnamClock/formatVietnamTime: `Asia/Ho_Chi_Minh`, minute-boundary/tab-return updates, one `{ date, time, age }` snapshot for cover/status. Age: completed years since 2005-06-06 on Vietnam civil date, in battery-shaped pill with age/not-battery accessibility text. No fixed template time or battery API.
