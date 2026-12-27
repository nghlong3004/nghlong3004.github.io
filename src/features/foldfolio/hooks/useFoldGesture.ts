import { useEffect, useEffectEvent } from 'react'
import type { RefObject } from 'react'
import type { LiveState } from '../engine/types'

export function useFoldGesture(
  root: RefObject<HTMLDivElement | null>,
  device: RefObject<HTMLDivElement | null>,
  top: RefObject<number>,
  live: RefObject<LiveState>,
  length: number,
  onFold?: () => void,
) {
  const fold = useEffectEvent(() => onFold?.())
  const enabled = Boolean(onFold && length > 0)
  useEffect(() => {
    const stage = root.current
    if (!stage || !enabled) return
    const start = () => top.current + length
    const atTop = () => Math.abs(window.scrollY - start()) <= 1
    let open = window.scrollY >= start() - 1
    let closing = false
    let mouse = false
    let touching = false
    let pulling = false
    let distance = 0
    let touchY: number | undefined
    let lastWheel = -Infinity
    let timer = 0
    const move = (y: number) => window.scrollTo({ top: y, behavior: 'instant' })
    const blocked = () => document.body.style.overflow === 'hidden'
    const schedule = (fn: () => void, delay: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(fn, delay)
    }
    const close = () => {
      window.clearTimeout(timer)
      closing = true
      pulling = open = false
      touchY = undefined
      fold()
      // A touch can interrupt native smooth scrolling before it reaches the cover.
      schedule(() => {
        if (closing) {
          closing = false
          move(top.current)
        }
      }, 1200)
    }
    const settle = () => {
      if (!pulling) return
      pulling = false
      if (distance >= 1) close()
      else move(start())
    }
    const preview = (amount: number) => {
      distance = Math.min(1.6, Math.max(0, amount))
      // The existing hinge reaches flat at 90% of the opening scroll range.
      move(start() - length * distance * .55)
    }
    const settleOpening = () => {
      if (open || closing || touching || live.current.nativeScroll || blocked()) return
      const ratio = (window.scrollY - top.current) / length
      if (ratio > 0 && ratio < 1) move(ratio >= .45 ? start() : top.current)
    }
    const scroll = () => {
      if (closing) {
        if (window.scrollY <= top.current + 1) {
          closing = false
          window.clearTimeout(timer)
        }
        return
      }
      if (pulling || blocked()) return
      window.clearTimeout(timer)
      if (window.scrollY >= start() - 1) open = true
      // Clamp momentum from a gesture that started in the content.
      else if (open) move(start())
      else if (!live.current.nativeScroll) schedule(settleOpening, 180)
    }
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaY || !event.cancelable || blocked()) return
      if (closing) {
        event.preventDefault()
        return
      }
      const fresh = event.timeStamp - lastWheel > 180
      lastWheel = event.timeStamp
      if (!pulling) {
        if (!open || !atTop() || event.deltaY > 0) return
        if (!fresh) {
          event.preventDefault()
          return
        }
        pulling = true
        distance = 0
      }
      event.preventDefault()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      preview(distance - event.deltaY * unit / 180)
      schedule(settle, 160)
    }
    const touchStart = (event: TouchEvent) => {
      touching = true
      touchY = open && atTop() && !blocked() && event.touches.length === 1
        ? event.touches[0].clientY : undefined
    }
    const touchMove = (event: TouchEvent) => {
      if (touchY === undefined || event.touches.length !== 1 || !event.cancelable) return
      const dy = event.touches[0].clientY - touchY
      if (!pulling && dy <= 0) {
        touchY = undefined
        return
      }
      event.preventDefault()
      pulling = true
      preview(dy / 112)
    }
    const touchEnd = () => {
      touching = false
      touchY = undefined
      if (pulling) settle()
      else if (!open && !closing) schedule(settleOpening, 180)
    }
    const cancel = () => {
      distance = 0
      touchEnd()
    }
    const doubleClick = (event: MouseEvent) => {
      if (!open || blocked() || !mouse) return
      if (device.current?.contains(event.target as Node)) return
      close()
    }
    const controller = new AbortController()
    const { signal } = controller
    window.addEventListener('scroll', scroll, { passive: true, signal })
    stage.addEventListener('wheel', wheel, { passive: false, signal })
    stage.addEventListener('touchstart', touchStart, { passive: true, signal })
    stage.addEventListener('touchmove', touchMove, { passive: false, signal })
    stage.addEventListener('touchend', touchEnd, { signal })
    stage.addEventListener('touchcancel', cancel, { signal })
    stage.addEventListener('pointerdown', event => { mouse = event.pointerType === 'mouse' }, { signal })
    stage.addEventListener('dblclick', doubleClick, { signal })
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [device, enabled, length, live, root, top])
}
