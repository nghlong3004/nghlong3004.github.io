import type * as React from "react"
import type { RefObject } from "react"
import type { DeviceRefs } from "../hooks/useDeviceRefs"
import type { FoldfolioProps } from "../types"
import type { Geometry, GeometryState, LiveState } from "../engine/types"
import { Slot } from "./Slot"
import { abs, fill } from "../styles/motion"

export function renderDevice({
    G, b, F, finish, motionOn, status, port, clock, R, halfW, halfH, Ws, mode, measureRef, screenNode, land, inner,
    screenColor, coverNode, rootRef, live, geo, callNode, cRight, cLeaf, hingeBleed, cAll, Ro, Hs,
    navNode, screenOverlayNode, screenInteractiveNode, onInteractiveFocus, signalLevel, wifiLevel,
}: {
    G: Geometry
    b: number
    F: string[]
    finish: FoldfolioProps["finish"]
    motionOn: boolean
    status: FoldfolioProps["status"]
    port: boolean
    clock: string
    R: DeviceRefs
    halfW: number
    halfH: number
    Ws: number
    mode: FoldfolioProps["mode"]
    measureRef: RefObject<HTMLDivElement | null>
    screenNode: React.ReactElement | null
    land: boolean
    inner: GeometryState["inner"]
    screenColor: string
    coverNode: React.ReactElement | null
    rootRef: RefObject<HTMLDivElement | null>
    live: RefObject<LiveState>
    geo: RefObject<GeometryState>
    callNode: React.ReactElement | null
    cRight: string
    cLeaf: string
    hingeBleed: number
    cAll: string
    Ro: number
    Hs: number
    navNode: React.ReactElement | null
    screenOverlayNode: React.ReactElement | null
    screenInteractiveNode?: React.ReactElement | null
    onInteractiveFocus?: React.FocusEventHandler<HTMLDivElement>
    signalLevel: number
    wifiLevel: number
}) {
    // ---------------------------------------------------------------- styles
    const Ri = G.R - b
    const slabBg = `linear-gradient(145deg, ${F[2]} 0%, ${F[0]} 30%, ${F[1]} 55%, ${F[0]} 75%, ${F[3]} 100%)`
    const backing = motionOn ? "var(--ff-screen-color)" : screenColor
    const slabShadow = finish === "graphite"
        ? "inset 0 1px 1px #ffffff52, inset 0 -2px 2px #0008, inset 1px 0 1px #ffffff3d, inset -1px 0 1px #0007"
        : "inset 0 1px 1px rgba(255,255,255,.82), inset 0 -2px 2px rgba(0,0,0,.5), inset 1px 0 1px rgba(255,255,255,.6), inset -1px 0 1px rgba(0,0,0,.42)"
    const bezel = {
        background: "linear-gradient(145deg, #292a2b, #08090a 18%, #050506 76%, #191a1b)",
        boxShadow: "inset 0 1px 1px #000, inset 0 -1px 1px #ffffff40",
    }
    // status bar colour: fixed, or "auto" (reads the screen under it and picks dark/light)
    const tint =
        status.tone === "dark"
            ? "#111"
            : status.tone === "light"
              ? "#fff"
              : "#fff"
    const level = status.batteryLevel
    const charge = level !== undefined && Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0
    const autoTint = status.tone !== "dark" && status.tone !== "light"

    const statusBar = (part: "all" | "left" | "right", interactive = false) =>
        status.show ? (
            <div
                ref={interactive ? R.statusInteractive : undefined}
                data-ffsb={autoTint ? part : undefined}
                aria-hidden={screenInteractiveNode ? interactive ? foldMode : true : undefined}
                style={{
                    ...abs,
                    left: 0,
                    right: 0,
                    top: 0,
                    height: port ? 36 : 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                        part === "right" ? "flex-end" : "space-between",
                    padding: port ? "0 22px" : "0 26px",
                    font: "600 13px/1 'Geist', system-ui, sans-serif",
                    color: tint,
                    letterSpacing: "-.01em",
                    textShadow:
                        status.tone === "light"
                            ? "0 1px 6px rgba(0,0,0,.25)"
                            : "none",
                    pointerEvents: "none",
                    zIndex: 6,
                    visibility: interactive && foldMode ? "hidden" : undefined,
                }}
            >
                {part !== "right" && <span data-ff-status-time="" style={{ display: "inline-flex", height: 22, alignItems: "center", flexShrink: 0 }}>{clock}</span>}
                {part !== "left" && (
                    <span
                        data-ff-status-right=""
                        style={{
                            display: "flex",
                            height: 22,
                            flexShrink: 0,
                            gap: 6,
                            alignItems: "center",
                            fontSize: 12,
                        }}
                    >
                        {status.employerLogo && (
                            <span data-ff-employer="" role="img" aria-label={status.employerLogo.label}
                                style={{ position: "relative", width: 22, height: 22, flexShrink: 0 }}>
                                <img src={status.employerLogo.src} alt="" aria-hidden="true" width="22" height="22"
                                    style={{ ...fill, objectFit: "contain", display: status.employerLogo.srcOnDark
                                        ? autoTint ? "var(--ffsb-logo-normal, none)" : tint === "#111" ? "block" : "none" : "block" }} />
                                {status.employerLogo.srcOnDark && (
                                    <img src={status.employerLogo.srcOnDark} alt="" aria-hidden="true" width="22" height="22"
                                        style={{ ...fill, objectFit: "contain", display: autoTint ? "var(--ffsb-logo-on-dark, block)" : tint === "#111" ? "none" : "block" }} />
                                )}
                            </span>
                        )}
                        {/* Painted Wi-Fi bounds y=.75–13.25 balance around the same y=7 as the bars and age outline. */}
                        <svg data-ff-wifi="" aria-hidden="true" width="18" height="14" viewBox="0 0 18 14"
                            style={{ display: "block", flexShrink: 0 }}>
                            {[
                                "M6.5 9.5 Q9 7.5 11.5 9.5",
                                "M4 7 Q9 3 14 7",
                                "M1.5 4.5 Q9 -1 16.5 4.5",
                            ].map((d, index) => (
                                <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                    style={{ opacity: wifiLevel >= index + 3 ? 1 : 0.22, transition: "opacity .45s ease" }} />
                            ))}
                            <circle cx="9" cy="12" r="1.25" fill="currentColor" />
                        </svg>
                        {/* Center the painted bars (including their unequal heights), not just the SVG box. */}
                        <svg data-ff-signal="" aria-hidden="true" width="21" height="14" viewBox="0 0 21 14" style={{ display: "block", flexShrink: 0 }}>
                            {[4, 6, 8, 10, 12].map((height, index) => (
                                <rect key={index} x={0.7 + index * 4.2} y={13 - height} width="2.8" height={height} rx=".7"
                                    fill="currentColor" style={{ opacity: index < signalLevel ? 1 : 0.22, transition: "opacity .45s ease" }} />
                            ))}
                        </svg>
                        {status.batteryText !== undefined ? (
                            <svg data-ff-battery="" width="30" height="14" viewBox="0 0 30 14"
                                role="img" aria-label={status.batteryLabel || status.batteryText}
                                style={{ display: "block", flexShrink: 0 }}>
                                <rect x=".75" y=".75" width="25.5" height="12.5" rx="3.25"
                                    fill="none" stroke="currentColor" strokeWidth="1.5" />
                                <rect x="28" y="4.5" width="2" height="5" rx="1" fill="currentColor" opacity="0.55" />
                                {charge > 0 && <rect data-ff-battery-fill="" x="2" y="2" width={23 * charge} height="10" rx="1.5"
                                    fill="currentColor" opacity=".48" />}
                                <text x="13.5" y="7" textAnchor="middle" dominantBaseline="central"
                                    fontSize="11" fontWeight="600" style={{ fontVariantNumeric: "tabular-nums" }}
                                    fill="currentColor">
                                    {status.batteryText}
                                </text>
                            </svg>
                        ) : (
                        <svg
                            width="25"
                            height="12"
                            viewBox="0 0 25 12"
                            style={{ display: "block", opacity: 0.95 }}
                            aria-hidden="true"
                        >
                            <rect
                                x="0.75"
                                y="0.75"
                                width="21.5"
                                height="10.5"
                                rx="3.25"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                            <rect
                                x="2.75"
                                y="2.75"
                                width="13.5"
                                height="6.5"
                                rx="1.5"
                                fill="currentColor"
                            />
                            <rect
                                x="23.25"
                                y="4.25"
                                width="1.5"
                                height="3.5"
                                rx="0.75"
                                fill="currentColor"
                                opacity="0.55"
                            />
                        </svg>
                        )}
                    </span>
                )}
            </div>
        ) : null

    // Realistic crease: soft depression + highlight, blends with anything underneath.
    const crease = (side: "left" | "right" | "top" | "bottom", ref: React.Ref<HTMLDivElement>) => {
        // barely-there, like a real foldable in daylight: a soft dip with a faint sheen
        // a wide, very soft dip only (no line, no highlight): you sense the fold, you don't see a seam
        const w = 72
        const grad = (dir: string) =>
            `linear-gradient(${dir}, rgba(0,0,0,0) 0%, rgba(0,0,0,.008) 35%, rgba(0,0,0,.016) 50%, rgba(0,0,0,.008) 65%, rgba(0,0,0,0) 100%)`
        const base: React.CSSProperties = {
            ...abs,
            pointerEvents: "none",
            zIndex: 7,
        }
        if (!port) {
            const left =
                side === "left"
                    ? `calc(100% - ${w / 2}px)`
                    : side === "right"
                      ? `${-w / 2}px`
                      : `calc(50% - ${w / 2}px)`
            return (
                <div
                    ref={ref}
                    data-crease="1"
                    style={{
                        ...base,
                        top: 0,
                        bottom: 0,
                        width: w,
                        left,
                        background: grad("90deg"),
                    }}
                />
            )
        }
        const top =
            side === "top"
                ? `calc(100% - ${w / 2}px)`
                : side === "bottom"
                  ? `${-w / 2}px`
                  : `calc(50% - ${w / 2}px)`
        return (
            <div
                ref={ref}
                data-crease="1"
                style={{
                    ...base,
                    left: 0,
                    right: 0,
                    height: w,
                    top,
                    background: grad("180deg"),
                }}
            />
        )
    }
    // one sheen across the whole display: each half shows its part of a device-wide gradient
    const sheen = (part?: "L" | "R") => (
        <div
            style={{
                ...fill,
                pointerEvents: "none",
                zIndex: 8,
                background:
                    "linear-gradient(118deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,.025) 22%, rgba(255,255,255,0) 38%)",
                backgroundSize: part
                    ? port
                        ? "100% 200%"
                        : "200% 100%"
                    : "100% 100%",
                backgroundPosition:
                    part === "R" ? (port ? "50% 100%" : "100% 50%") : "0 0",
            }}
        />
    )

    // Screen content copies
    const contentCopy = (which: "L" | "R" | "open") => {
        const ref = which === "L" ? R.cL : which === "R" ? R.cR : R.cOpen
        const offX = !port && which === "R" ? -halfW : 0
        const offY = port && which === "R" ? -halfH : 0
        return (
            <div
                ref={ref}
                inert={!!screenInteractiveNode}
                aria-hidden={screenInteractiveNode || which === "L" ? true : undefined}
                style={{
                    ...abs,
                    left: offX,
                    top: offY,
                    width: Ws,
                }}
            >
                <div
                    ref={
                        !screenInteractiveNode && which === (mode === "fold" ? "R" : "open")
                            ? measureRef
                            : undefined
                    }
                    style={{ width: Ws }}
                >
                    <Slot node={screenNode} width={Ws} />
                </div>
            </div>
        )
    }

    // ---------------------------------------------------------------- device (v7: flat pieces)
    // The phone is made of three flat pieces: the right half (never moves), the left half
    // (turns over the hinge while it opens) and the cover (the back of the left half, seen
    // when the phone is closed). Each piece is a single element with its own simple
    // perspective turn — no nested 3D scene — and when the phone is open everything is plain
    // 2D. That keeps every browser/GPU drawing the whole screen reliably.
    const leafBox: React.CSSProperties = land
        ? {
              ...abs,
              left: 0,
              top: 0,
              width: G.W / 2,
              height: G.H,
              transformOrigin: "100% 50%",
          }
        : {
              ...abs,
              left: 0,
              top: 0,
              width: G.W,
              height: G.H / 2,
              transformOrigin: "50% 100%",
          }
    const rightBox: React.CSSProperties = land
        ? {
              ...abs,
              left: G.W / 2,
              top: 0,
              width: G.W / 2,
              height: G.H,
              transformOrigin: "0% 50%",
          }
        : {
              ...abs,
              left: 0,
              top: G.H / 2,
              width: G.W,
              height: G.H / 2,
              transformOrigin: "50% 0%",
          }
    // insets for glass / screen; the hinge side has none so the two screens meet
    const insets = (
        v: number,
        hinge: "L" | "R" | "T" | "B" | "none",
        bleed = 0
    ) => ({
        top: hinge === "T" ? -bleed : v,
        bottom: hinge === "B" ? -bleed : v,
        left: hinge === "L" ? -bleed : v,
        right: hinge === "R" ? -bleed : v,
    })
    // Extend the edge shading past the hinge so it never draws a seam down the display.
    const glassEdge = (hinge: "L" | "R" | "T" | "B" | "none" = "none") => (
        <div aria-hidden="true" style={{
            ...abs, ...insets(0, hinge, 18), borderRadius: "inherit",
            pointerEvents: "none", zIndex: 12,
            boxShadow: "inset 0 0 0 1px #0007, inset 0 3px 6px #0005, inset 0 -1px 2px #0003",
        }} />
    )
    const hingeOfLeaf = land ? "R" : "B"
    const hingeOfRight = land ? "L" : "T"
    const cornerT = "border-radius .35s cubic-bezier(.2,.7,.2,1)"
    const body = (
        corners: string,
        hinge: "L" | "R" | "T" | "B" | "none",
        children: React.ReactNode,
        refs?: [any, any, any],
        extra?: React.ReactNode,
        bleed = 0
    ) => (
        <>
            <div
                ref={refs && refs[0]}
                style={{
                    ...abs,
                    ...insets(0, hinge),
                    borderRadius: corners,
                    background: slabBg,
                    boxShadow: slabShadow,
                    transition: refs ? cornerT : undefined,
                }}
            />
            <div
                ref={refs && refs[1]}
                style={{
                    ...abs,
                    ...insets(G.f, hinge),
                    borderRadius: inner(corners, G.f),
                    ...bezel,
                    // Align the highlight across both halves of the open bezel.
                    backgroundSize: hinge === "none" ? "100% 100%" : land ? "200% 100%" : "100% 200%",
                    backgroundPosition: hinge === "L" || hinge === "T" ? "100% 100%" : "0 0",
                    transition: refs ? cornerT : undefined,
                }}
            />
            <div
                ref={refs && refs[2]}
                style={{
                    ...abs,
                    ...insets(b, hinge, bleed),
                    borderRadius: inner(corners, b),
                    // Let the stationary screen supply the backing under the overlapped edge.
                    ...motionOn && { "--ff-screen-color": screenColor },
                    background: bleed
                        ? `linear-gradient(${land ? "90deg" : "180deg"}, ${backing} calc(100% - ${bleed}px), transparent calc(100% - ${bleed}px))`
                        : backing,
                    overflow: "hidden",
                    contain: "paint",
                    transition: [refs && cornerT, motionOn && "--ff-screen-color 240ms ease-out"].filter(Boolean).join(", ") || undefined,
                }}
            >
                {children}
                {glassEdge(hinge)}
            </div>
            {extra}
        </>
    )
    const shadeGrad = (dir: "front" | "back" | "right") => {
        const d = land ? "90deg" : "180deg"
        if (dir === "front")
            return `linear-gradient(${d}, rgba(0,0,0,.05) 0%, rgba(0,0,0,.55) 100%)`
        if (dir === "back")
            return `linear-gradient(${d}, rgba(0,0,0,.5) 0%, rgba(0,0,0,.05) 100%)`
        return `linear-gradient(${d}, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 70%)`
    }
    // Side buttons (volume + power) on the outer frame
    const sideButtons = (
        <>
            {[
                [0.17, 0.1],
                [0.31, 0.06],
            ].map(([top, h], i) => (
                <div
                    key={i}
                    style={{
                        ...abs,
                        right: -3,
                        width: 5,
                        borderRadius: 3,
                        top: land
                            ? `${top * 100}%`
                            : `${(top * 0.8 + 0.05) * 100}%`,
                        height: `${h * (land ? 100 : 160)}%`,
                        background: `linear-gradient(90deg, ${F[3]}, ${F[2]} 45%, ${F[1]})`,
                        boxShadow: "0 0 0 .5px rgba(0,0,0,.2)",
                    }}
                />
            ))}
        </>
    )

    const foldMode = mode === "fold"

    const floorShadows = (
        <>
            <div
                ref={R.shadow}
                style={{
                    ...abs,
                    left: "50%",
                    top: "100%",
                    marginTop: G.H * 0.045,
                    height: G.H * 0.09,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(closest-side, rgba(0,0,0,.16), rgba(0,0,0,.06) 50%, rgba(0,0,0,0))",
                    width: G.W * 1.05,
                    transform: "translateX(-50%)",
                    transformOrigin: "50% 50%",
                    pointerEvents: "none",
                }}
            />
            <div
                ref={R.shadowC}
                style={{
                    ...abs,
                    left: "50%",
                    top: "100%",
                    marginTop: G.H * 0.012,
                    height: G.H * 0.03,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(closest-side, rgba(0,0,0,.22), rgba(0,0,0,.07) 55%, rgba(0,0,0,0))",
                    width: G.W * 0.86,
                    transform: "translateX(-50%)",
                    transformOrigin: "50% 50%",
                    pointerEvents: "none",
                }}
            />
        </>
    )

    const coverInner = (
        <>
            {coverNode && (
                <div
                    style={{ ...fill, cursor: "pointer" }}
                    onClick={(e) => {
                        // tap the closed phone to unfold it
                        const tg = e.target as HTMLElement
                        if (
                            tg &&
                            tg.closest &&
                            tg.closest("a,button,input,select,textarea")
                        )
                            return
                        const el = rootRef.current
                        if (!el || live.current.k < 0.9) return
                        const top0 =
                            el.getBoundingClientRect().top + window.scrollY
                        window.scrollTo({
                            top: top0 + geo.current.U1 + 2,
                            behavior: "smooth",
                        })
                    }}
                >
                    <Slot
                        node={coverNode}
                        width="100%"
                        style={{ height: "100%" }}
                    />
                </div>
            )}
            {callNode && (
                <div
                    ref={R.call}
                    inert
                    aria-hidden="true"
                    style={{
                        ...fill,
                        opacity: 0,
                        zIndex: 4,
                    }}
                >
                    <Slot
                        node={callNode}
                        width="100%"
                        style={{ height: "100%" }}
                    />
                </div>
            )}
            {sheen()}
        </>
    )

    const device = (
        <div
            ref={R.dev}
            tabIndex={screenInteractiveNode ? -1 : undefined}
            style={{
                ...abs,
                // Temporary focus target while folding. Its full rectangle extends past the closed device.
                outline: "none",
                left: -G.W / 2,
                top: -G.H / 2,
                width: G.W,
                height: G.H,
            }}
        >
            {floorShadows}
            {foldMode ? (
                <>
                    {/* right / bottom half: never moves */}
                    <div ref={R.rightH} style={rightBox}>
                        {body(
                            cRight,
                            hingeOfRight,
                            <>
                                {contentCopy("R")}
                                {land && statusBar("right")}
                                {crease(land ? "right" : "bottom", R.creaseR)}
                                {sheen("R")}
                            </>,
                            [R.rBody, R.rGlass, R.rScreen],
                            <>
                                {sideButtons}
                                <div
                                    ref={R.shR}
                                    style={{
                                        ...fill,
                                        borderRadius: cRight,
                                        background: shadeGrad("right"),
                                        opacity: 0,
                                        pointerEvents: "none",
                                        zIndex: 9,
                                        transition: cornerT,
                                    }}
                                />
                            </>
                        )}
                    </div>
                    {/* left / top half: turns over the hinge */}
                    <div ref={R.leaf} style={{ ...leafBox }}>
                        {body(
                            cLeaf,
                            hingeOfLeaf,
                            <>
                                {contentCopy("L")}
                                {statusBar(land ? "left" : "all")}
                                {crease(land ? "left" : "top", R.creaseL)}
                                {sheen("L")}
                            </>,
                            undefined,
                            <div
                                ref={R.shF}
                                style={{
                                    ...fill,
                                    borderRadius: cLeaf,
                                    background: shadeGrad("front"),
                                    opacity: 0,
                                    pointerEvents: "none",
                                    zIndex: 9,
                                }}
                            />,
                            hingeBleed
                        )}
                    </div>
                    {/* cover: the outside of the left half, lies on the right half when closed */}
                    <div
                        ref={R.cover}
                        style={{ ...rightBox, visibility: "hidden" }}
                    >
                        <div
                            style={{
                                ...fill,
                                borderRadius: cAll,
                                background: slabBg,
                                boxShadow: slabShadow,
                            }}
                        />
                        <div
                            style={{
                                ...abs,
                                inset: G.f,
                                borderRadius: Ro - G.f,
                                ...bezel,
                            }}
                        />
                        <div
                            style={{
                                ...abs,
                                inset: b,
                                borderRadius: Ro - b,
                                background: coverNode ? "#08090a" : screenColor,
                                overflow: "hidden",
                                contain: "paint",
                            }}
                        >
                            {coverInner}
                            {glassEdge()}
                        </div>
                        {sideButtons}
                        <div
                            ref={R.shB}
                            style={{
                                ...fill,
                                borderRadius: cAll,
                                background: shadeGrad("back"),
                                opacity: 0,
                                pointerEvents: "none",
                                zIndex: 9,
                            }}
                        />
                    </div>
                </>
            ) : (
                /* Open mode: one continuous display */
                <div ref={R.openBlk} style={{ ...fill }}>
                    {body(
                        cAll,
                        "none",
                        <>
                            {contentCopy("open")}
                            {sheen()}
                        </>,
                        undefined,
                        sideButtons
                    )}
                </div>
            )}

            {/* nav + status on top of the open display */}
            <div
                ref={R.overlay}
                style={{
                    ...abs,
                    left: b,
                    top: b,
                    width: Ws,
                    height: Hs,
                    borderRadius: Ri,
                    boxShadow: "0 0 0 1px #060708",
                    overflow: screenInteractiveNode ? "clip" : "hidden",
                    pointerEvents: "none",
                    opacity: foldMode ? 0 : 1,
                    zIndex: 10,
                }}
            >
                {screenInteractiveNode && (
                    <div
                        ref={R.cInteractive}
                        data-ff-screen-interactive=""
                        data-ff-fold-inert={foldMode ? "" : undefined}
                        inert={foldMode}
                        aria-hidden={foldMode ? "true" : undefined}
                        onFocusCapture={onInteractiveFocus}
                        style={{ ...abs, left: 0, top: 0, width: Ws, zIndex: 1,
                            visibility: foldMode ? "hidden" : "visible", pointerEvents: "auto" }}
                    >
                        <div ref={measureRef} style={{ width: Ws }}>
                            <Slot node={screenInteractiveNode} width={Ws} />
                        </div>
                    </div>
                )}
                {screenInteractiveNode && glassEdge()}
                {screenInteractiveNode ? statusBar("all", true) : !foldMode && statusBar("all")}
                {navNode && (
                    <div
                        style={{
                            ...abs,
                            left: 0,
                            right: 0,
                            bottom: port ? 16 : 20,
                            display: "flex",
                            justifyContent: "center",
                            pointerEvents: "auto",
                            zIndex: 7,
                        }}
                    >
                        <Slot node={navNode} />
                    </div>
                )}
                {screenOverlayNode && (
                    <div
                        ref={R.screenOverlay}
                        data-ff-screen-overlay=""
                        inert={foldMode}
                        aria-hidden={foldMode ? "true" : undefined}
                        style={{ ...fill, zIndex: 11, pointerEvents: "none", visibility: foldMode ? "hidden" : "visible" }}
                    >
                        {screenOverlayNode}
                    </div>
                )}
            </div>
        </div>
    )


    return { device }
}
