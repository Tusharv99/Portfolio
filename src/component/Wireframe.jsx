import { useEffect, useRef, useState } from 'react'
import { LuPause, LuPlay } from 'react-icons/lu'

const rows = 144
const sides = 16
const tau = Math.PI * 2
const shadeCount = 10

function center(angle) {
  const radius = 1.38 + 0.53 * Math.cos(3 * angle)
  return [radius * Math.cos(2 * angle), radius * Math.sin(2 * angle), 0.53 * Math.sin(3 * angle)]
}

function cross([a, b, c], [x, y, z]) {
  return [b * z - c * y, c * x - a * z, a * y - b * x]
}

function unit([x, y, z]) {
  const length = Math.hypot(x, y, z)
  return [x / length, y / length, z / length]
}

const geometry = Array.from({ length: rows }, (_, row) => {
  const angle = row * tau / rows
  const origin = center(angle)
  const before = center(angle - 0.001)
  const after = center(angle + 0.001)
  const tangent = unit(after.map((value, axis) => value - before[axis]))
  const normal = unit(cross(tangent, [0, 0, 1]))
  const binormal = cross(tangent, normal)
  const thickness = 0.315 + 0.055 * Math.cos(3 * angle)

  return Array.from({ length: sides }, (_, side) => {
    const turn = side * tau / sides
    return origin.map((value, axis) => value + thickness * (normal[axis] * Math.cos(turn) + binormal[axis] * Math.sin(turn)))
  })
})

function drawFrame(context, width, height, rotation, tilt, turn) {
  const scale = Math.min(width * 0.174, height * 0.188)
  const cosine = Math.cos(rotation)
  const sine = Math.sin(rotation)
  const cosTilt = Math.cos(tilt)
  const sinTilt = Math.sin(tilt)
  const cosTurn = Math.cos(turn)
  const sinTurn = Math.sin(turn)
  const projected = geometry.map((ring) => ring.map(([x, y, z]) => {
    const spinX = x * cosine - y * sine
    const spinY = x * sine + y * cosine
    const pitchY = spinY * cosTilt - z * sinTilt
    const pitchZ = spinY * sinTilt + z * cosTilt
    const depth = spinX * sinTurn + pitchZ * cosTurn
    const perspective = 5.6 / (5.6 - depth)

    return [
      width / 2 + (spinX * cosTurn - pitchZ * sinTurn) * scale * perspective,
      height / 2 + pitchY * scale * perspective,
      depth,
    ]
  }))

  const shades = Array.from({ length: shadeCount }, () => new Path2D())

  function line(start, end) {
    const depth = (start[2] + end[2]) / 2
    const shade = Math.min(shadeCount - 1, Math.max(0, Math.floor((depth + 1.92) * 3.05)))
    shades[shade].moveTo(start[0], start[1])
    shades[shade].lineTo(end[0], end[1])
  }

  for (let row = 0; row < rows; row += 1) {
    const ring = projected[row]
    const next = projected[(row + 1) % rows]

    for (let side = 0; side < sides; side += 1) {
      if (row % 3 === 0) line(ring[side], ring[(side + 1) % sides])
      line(ring[side], next[side])
    }
  }

  context.clearRect(0, 0, width, height)
  shades.forEach((path, index) => {
    const light = index / (shadeCount - 1)
    context.strokeStyle = `rgba(${Math.round(107 + light * 88)}, ${Math.round(155 + light * 100)}, ${Math.round(50 + light * 61)}, ${0.12 + light * 0.65})`
    context.lineWidth = 0.55 + light * 0.51
    context.stroke(path)
  })
}

export default function Wireframe() {
  const frame = useRef(null)
  const canvas = useRef(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const animation = useRef({ rotation: -0.69, x: 0, y: 0, targetX: 0, targetY: 0 })

  function move(event) {
    if (paused || event.pointerType === 'touch') return
    const bounds = frame.current.getBoundingClientRect()
    animation.current.targetX = (event.clientX - bounds.left) / bounds.width - 0.5
    animation.current.targetY = (event.clientY - bounds.top) / bounds.height - 0.5
  }

  function resetPointer() {
    animation.current.targetX = 0
    animation.current.targetY = 0
  }

  useEffect(() => {
    const node = canvas.current
    const context = node.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let request = 0
    let visible = true
    let lastTime = 0
    const state = animation.current

    function paint() {
      if (width && height) drawFrame(context, width, height, state.rotation, 0.32 + state.y * 0.92, 0.18 + state.x * 1.20)
    }

    function render(time) {
      request = 0
      if (!visible || paused || document.hidden) return
      const elapsed = lastTime ? Math.min(time - lastTime, 34) : 16
      lastTime = time
      state.rotation += elapsed * 0.00023
      state.x += (state.targetX - state.x) * 0.065
      state.y += (state.targetY - state.y) * 0.065
      paint()
      request = requestAnimationFrame(render)
    }

    function syncAnimation() {
      if (visible && !paused && !document.hidden) {
        if (!request) {
          lastTime = 0
          request = requestAnimationFrame(render)
        }
      } else {
        cancelAnimationFrame(request)
        request = 0
      }
    }

    function resize() {
      const bounds = node.getBoundingClientRect()
      const density = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      node.width = Math.round(width * density)
      node.height = Math.round(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
      paint()
    }

    const sizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncAnimation()
    })

    sizeObserver.observe(node)
    visibilityObserver.observe(node)
    document.addEventListener('visibilitychange', syncAnimation)
    resize()
    syncAnimation()

    return () => {
      cancelAnimationFrame(request)
      sizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', syncAnimation)
    }
  }, [paused])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = (event) => setPaused(event.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  return (
    <figure ref={frame} className="wireframe" onPointerMove={move} onPointerLeave={resetPointer}>
      <div className="wireframe-crosshair" aria-hidden="true" />
      <canvas ref={canvas} aria-hidden="true" />
      <span className="wireframe-corner corner-tl" aria-hidden="true" />
      <span className="wireframe-corner corner-tr" aria-hidden="true" />
      <span className="wireframe-corner corner-bl" aria-hidden="true" />
      <span className="wireframe-corner corner-br" aria-hidden="true" />
      <figcaption><span className="location-dot" /> Wireframe <span className="wireframe-hint">/ Move to rotate</span></figcaption>
      <button type="button" className="motion-toggle" aria-label={paused ? 'Play wireframe animation' : 'Pause wireframe animation'} onClick={() => setPaused(!paused)}>
        {paused ? <LuPlay /> : <LuPause />}
      </button>
    </figure>
  )
}
