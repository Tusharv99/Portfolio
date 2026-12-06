import { useId } from 'react'
import './StrokeText.css'

// Solid outline and wipe-fill layers adapted from the React Bits StrokeText example.
export default function StrokeText({ text }) {
  const wipeId = `stroke-fill-${useId()}`

  return (
    <span className="stroke-word" aria-hidden="true">
      <span className="stroke-word-size">{text}</span>
      <svg className="stroke-word-svg" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={wipeId}>
            <rect width="100%" height="100%" data-stroke-fill />
          </clipPath>
        </defs>
        <text x="0" y=".74em" fill="currentColor" clipPath={`url(#${wipeId})`}>{text}</text>
        <text className="stroke-word-outline" x="0" y=".74em" fill="none">
          {Array.from(text, (letter, index) => (
            <tspan key={index} data-stroke-char>{letter}</tspan>
          ))}
        </text>
      </svg>
    </span>
  )
}
