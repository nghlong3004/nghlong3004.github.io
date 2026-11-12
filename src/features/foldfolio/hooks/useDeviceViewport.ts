import { useRef, useState } from "react"
import type { RefObject } from "react"
import { useIsoLayoutEffect } from "./useIsoLayoutEffect"

export function useDeviceViewport(rootRef: RefObject<HTMLDivElement | null>, isCanvas: boolean) {
    const [viewport, setViewport] = useState(() => ({
        w: typeof window === "undefined" ? 1200 : window.innerWidth,
        h: isCanvas || typeof window === "undefined" ? 820 : window.innerHeight,
    }))
    // Retain the fallback through effect replay, including when a keyboard is open.
    const fallback = useRef(viewport)
    useIsoLayoutEffect(() => {
        if (typeof window === "undefined") return
        // A stable small viewport fits even with browser chrome visible. Unlike
        // innerHeight/dvh it does not rescale hardware or scroll phases mid-swipe.
        const touch = window.matchMedia("(pointer: coarse)")
        const probe = document.createElement("div")
        probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none;contain:strict;"
        probe.setAttribute("aria-hidden", "true")
        if (!isCanvas) document.body.appendChild(probe)
        const measure = () => {
            const w = rootRef.current?.offsetWidth || window.innerWidth
            const stableHeight = probe.getBoundingClientRect().height
            const previous = fallback.current
            const h = isCanvas ? 820 : !touch.matches ? window.innerHeight
                : stableHeight > 0 ? stableHeight
                // Older browsers without svh: lock height until width changes,
                // rather than guessing how many pixels their toolbars occupy.
                : previous.w === w ? previous.h : window.innerHeight
            fallback.current = { w, h }
            setViewport(p => p.w === w && p.h === h ? p : { w, h })
        }
        // Correct the initial innerHeight before paint, also on a chrome-hidden reload.
        measure()
        window.addEventListener("resize", measure)
        touch.addEventListener("change", measure)
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
        if (rootRef.current) observer?.observe(rootRef.current)
        if (!isCanvas) observer?.observe(probe)
        return () => {
            window.removeEventListener("resize", measure)
            touch.removeEventListener("change", measure)
            observer?.disconnect()
            probe.remove()
        }
    }, [isCanvas])
    return viewport
}
