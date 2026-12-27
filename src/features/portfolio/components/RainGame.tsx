import { useEffect, useRef, useState } from 'react'
import { CloudLightning, Umbrella } from 'lucide-react'

const key = 'foldfolio:rain-game:best'
const side = 5
const cells = Array.from({ length: side * side }, (_, i) => i)

function storm(player: number) {
  // Every wave targets the current square and leaves at least one adjacent escape.
  const exit = player % side === 0 ? player + 1 : player - 1
  return cells.filter(i => i === player || (i !== exit && Math.random() < 0.36))
}

export function RainGame({ vi }: { vi: boolean }) {
  const board = useRef<HTMLDivElement>(null)
  const [player, setPlayer] = useState(12)
  const [danger, setDanger] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(key)) || 0 } catch { return 0 }
  })
  const [phase, setPhase] = useState<'ready' | 'playing' | 'paused' | 'lost' | 'won'>('ready')
  const playing = phase === 'playing'
  const position = useRef(12)
  const move = (index: number) => {
    position.current = index
    setPlayer(index)
  }
  const start = () => {
    if (phase !== 'paused') {
      move(12)
      setScore(0)
      setDanger(storm(12))
    }
    setPhase('playing')
    board.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!playing) return
    const pause = () => { if (document.hidden) setPhase('paused') }
    document.addEventListener('visibilitychange', pause)
    const timer = window.setTimeout(() => {
      const hit = danger.includes(position.current)
      const next = score + (hit ? 0 : 1)
      setScore(next)
      if (next > best) {
        setBest(next)
        try { localStorage.setItem(key, String(next)) } catch { /* Session score still works. */ }
      }
      if (hit || next === 20) setPhase(hit ? 'lost' : 'won')
      else setDanger(storm(position.current))
    }, 1500)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', pause)
    }
  }, [playing, danger, score, best])

  return <section className="rain-game">
    <p>{vi ? 'Chạm ô trống hoặc dùng phím mũi tên. Tránh tia sét qua 20 lượt, mỗi lượt 1,5 giây.' : 'Tap an empty tile or use the arrow keys. Dodge lightning for 20 rounds of 1.5 seconds.'}</p>
    <strong>{score} / 20 · {vi ? 'Kỷ lục' : 'Best'} {best}</strong>
    <div ref={board} className="storm-board" tabIndex={0} role="group" aria-label={vi ? 'Sân chơi' : 'Playing field'}
      onKeyDown={event => {
        if (!playing) return
        const directions: Record<string, number> = {
          ArrowUp: -side, ArrowDown: side, ArrowLeft: player % side ? -1 : 0,
          ArrowRight: player % side < side - 1 ? 1 : 0,
        }
        const delta = directions[event.key]
        if (delta === undefined) return
        event.preventDefault()
        if (cells.includes(player + delta)) move(player + delta)
      }}>
      {cells.map(i => <button key={i} tabIndex={-1} disabled={!playing} data-danger={danger.includes(i)}
        aria-label={`${i + 1} ${danger.includes(i) ? '⚡' : ''}`} aria-pressed={i === player}
        onClick={() => { move(i); board.current?.focus({ preventScroll: true }) }}>
        {player === i ? <Umbrella /> : danger.includes(i) ? <CloudLightning /> : null}
      </button>)}
    </div>
    <p role="status">{phase === 'won' ? (vi ? 'Qua cơn mưa rồi!' : 'Clear skies!') : phase === 'lost' ? (vi ? 'Trúng sét rồi!' : 'Lightning struck!') : null}</p>
    <button className="tool-action" onClick={playing ? () => setPhase('paused') : start}>
      {playing ? (vi ? 'Tạm dừng' : 'Pause') : phase === 'paused' ? (vi ? 'Tiếp tục' : 'Resume') : (vi ? 'Chơi 30 giây' : 'Play for 30 seconds')}
    </button>
  </section>
}
