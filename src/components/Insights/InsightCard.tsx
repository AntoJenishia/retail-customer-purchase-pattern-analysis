import { TerminalBadge } from '../Terminal/TerminalBadge'

interface InsightCardProps {
  metric: string
  text: string
  delayMs?: number
}

export function InsightCard({ metric, text, delayMs = 0 }: InsightCardProps) {
  return (
    <article className="insight-card" style={{ animationDelay: `${delayMs}ms` }}>
      <TerminalBadge label={metric} />
      <p>{text}</p>
      <button
        type="button"
        className="terminal-btn"
        onClick={() => navigator.clipboard.writeText(`${metric} - ${text}`)}
      >
        COPY INSIGHT _
      </button>
    </article>
  )
}
